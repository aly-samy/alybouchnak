import { generateTracksFile } from '../src/admin/lib/generateTracks.ts';
import { generateAlbumsFile } from '../src/admin/lib/generateAlbums.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readData } from '../scripts/read-data.js';
const tracks = readData('src/data/tracks.ts', 'tracks');
const albums = readData('src/data/albums.ts', 'albums');
const catalog = JSON.parse(fs.readFileSync('src/data/musicbrainz-catalog.json', 'utf8'));

const distributor = JSON.parse(fs.readFileSync('src/data/distributor-catalog.json', 'utf8'));
const excludedEps = [...distributor.cancelledEps, ...distributor.shelvedEps];
test('MusicBrainz release groups appear once, except excluded EPs', () => {
  const cancelled = new Set(excludedEps.map(r => r.groupId));
  const cancelledUpcs = new Set(excludedEps.map(r => r.upc));
  const publicGroups = [...albums.map(a => a.musicbrainzReleaseGroupId), ...tracks.filter(t => t.isStandaloneRelease).map(t => t.releaseGroupId)].filter(Boolean);
  const expected = catalog.releases.filter(r => !cancelled.has(r.groupId) && !cancelledUpcs.has(r.barcode)).map(r => r.groupId);
  assert.equal(publicGroups.length, expected.length);
  assert.equal(new Set(publicGroups).size, expected.length);
  assert.deepEqual(publicGroups.sort(), expected.sort());
});
test('excluded EP metadata and routes cannot return through the CMS or MusicBrainz data', () => {
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  const redirects = fs.readFileSync('dist/_redirects', 'utf8');
  const reference = fs.readFileSync('src/data/catalog-reference.json', 'utf8');
  for (const { groupId, upc, trackSlug } of excludedEps) {
    assert.ok(!albums.some(a => a.musicbrainzReleaseGroupId === groupId || a.upc === upc));
    assert.ok(!tracks.some(t => t.upc === upc));
    assert.ok(!reference.includes(upc));
    assert.ok(!sitemap.includes(`/album/${trackSlug}</loc>`) && !sitemap.includes(`/album/${trackSlug}/</loc>`));
    const cancelled = distributor.cancelledEps.some(legacy => legacy.trackSlug === trackSlug);
    for (const suffix of ['', '/']) {
      assert.ok(redirects.includes(`/album/${trackSlug}${suffix} /track/${trackSlug}/ ${cancelled ? 301 : 302}`));
      if (cancelled) {
        assert.ok(redirects.includes(`/track/${trackSlug}-2026${suffix} /track/${trackSlug}/ 301`));
        assert.ok(!sitemap.includes(`/track/${trackSlug}-2026${suffix}</loc>`));
      }
    }
    assert.ok(tracks.some(t => t.slug === trackSlug));
  }
});
test('distributor single metadata takes precedence without inventing UPCs or live links', () => {
  for (const { trackSlug, createTrack, ...metadata } of distributor.singles) {
    const track = tracks.find(t => t.slug === trackSlug);
    assert.equal(track.isStandaloneRelease, Boolean(metadata.releaseDate));
    assert.equal(track.releaseType, 'Single');
    if (!metadata.releaseDate) {
      const reference = JSON.parse(fs.readFileSync('src/data/catalog-reference.json', 'utf8'));
      assert.equal(track.releaseDate, '');
      assert.ok(!reference.releases.some(r => r.href === `/track/${trackSlug}`));
      assert.ok(!('datePublished' in track.trackSchema));
      for (const key of ['spotifyUrl', 'appleMusicUrl', 'youtubeUrl', 'amazonUrl', 'otherUrl']) assert.ok(!track[key]);
    }
    for (const [key, value] of Object.entries(metadata)) assert.deepEqual(track[key], value, key);
    if (!metadata.upc) assert.equal(track.upc, '');
    if (metadata.iswc) {
      assert.equal(track.trackSchema.recordingOf['@type'], 'MusicComposition');
      assert.equal(track.trackSchema.recordingOf.iswcCode, metadata.iswc);
      assert.ok(!('iswcCode' in track.trackSchema));
    }
  }
});
test('album and EP tracks preserve MusicBrainz order, counts and recording identities', () => {
  const byId = new Map(tracks.map(t => [t.id, t]));
  const recordings = new Map(catalog.recordings.map(r => [r.id, r]));
  for (const album of albums) {
    const release = catalog.releases.find(r => r.groupId === album.musicbrainzReleaseGroupId);
    assert.equal(album.type, release.type, album.title);
    assert.equal(album.trackCount, release.tracks.length, album.title);
    assert.equal(album.trackIds.length, release.tracks.length, album.title);
    release.tracks.forEach((entry, index) => {
      const track = byId.get(album.trackIds[index]);
      assert.ok(track, `${album.title}: missing track`);
      const source = recordings.get(entry.recordingId);
      assert.ok(track.musicbrainzRecordingId === entry.recordingId || source.isrcs.includes(track.isrc), `${album.title}: wrong track order`);
    });
  }
});
test('slugs, IDs, covers and primary album links are valid', () => {
  for (const items of [albums, tracks]) {
    assert.equal(new Set(items.map(i => i.slug)).size, items.length);
    assert.equal(new Set(items.map(i => i.id)).size, items.length);
    for (const item of items) assert.ok(fs.existsSync(`public${item.coverImage}`), item.title);
  }
  for (const track of tracks) if (track.albumUrl) assert.ok(albums.some(a => `/album/${a.slug}` === track.albumUrl), track.title);
});
test('both Bock Bock Chicken recordings retain separate identifiers and pages', () => {
  const versions = tracks.filter(t => t.title === 'Bock Bock Chicken');
  assert.equal(versions.length, 2);
  assert.deepEqual(versions.map(t => t.isrc).sort(), ['GXF972564744', 'GX5MY2662913'].sort());
  assert.notEqual(versions[0].slug, versions[1].slug);
});
test('streaming placeholders are not published, and schemas match release dates', () => {
  for (const item of [...albums, ...tracks]) {
    for (const key of ['spotifyUrl', 'appleMusicUrl', 'youtubeUrl', 'amazonUrl']) assert.ok(!/placeholder/i.test(item[key] || ''), item.title);
  }
  for (const track of tracks) assert.equal(track.trackSchema.datePublished, track.independentSoundCloud ? track.independentSoundCloud.date : (track.releaseStatus !== 'announced' ? track.releaseDate.slice(0, 10) || undefined : undefined));
});
test('card summaries contain no full lyrics, artist notes or JSON-LD', () => {
  const source = fs.readFileSync('src/data/catalog-summaries.ts', 'utf8');
  for (const field of ['lyricsFull', 'trackSchema', 'artistNote', 'scienceFramework']) assert.ok(!source.includes(`"${field}"`));
});
test('artist-supplied lyrics and identifiers survive catalog reconciliation', () => {
  for (const update of readData('src/data/artist-catalog.ts', 'artistUpdates')) {
    const track = tracks.find(t => t.musicbrainzRecordingId === update.recordingId);
    const single = distributor.singles.find(entry => entry.trackSlug === track.slug);
    assert.equal(track.lyricsFull, single?.lyricsFull ?? update.lyrics);
    assert.equal(track.description, single?.description ?? update.description);
    if (update.isrc) assert.equal(track.isrc, update.isrc);
  }
});

test('upcoming previews distinguish a scheduled single from undated teasers', () => {
  const html = fs.readFileSync('dist/discography/index.html', 'utf8');
  const releasePage = fs.readFileSync('dist/track/the-wiggity-twist/index.html', 'utf8');
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  for (const title of ['Bees in My Knees', 'Dancing Like a Duck']) assert.ok(html.includes(title));
  for (const file of [html, sitemap, fs.readFileSync('dist/music-catalog.json', 'utf8')]) {
    for (const date of ['2027-01-15', '2027-01-29']) assert.ok(!file.includes(date));
  }
  assert.ok(html.includes('The Wiggity Twist') || new Date().toISOString().slice(0, 10) > '2027-01-01');
  assert.ok(releasePage.includes('5064084980530') && releasePage.includes('QT8CS2683527'));
  for (const slug of ['bees-in-my-knees', 'dancing-like-a-duck']) assert.ok(!sitemap.includes('/track/' + slug));
  assert.ok(sitemap.includes('/track/the-wiggity-twist/'));
});

test('a held product preserves its recording without publishing old or unconfirmed release metadata', () => {
  const reference = JSON.parse(fs.readFileSync('src/data/catalog-reference.json', 'utf8'));
  const musicSchema = JSON.parse(fs.readFileSync('dist/music-catalog.json', 'utf8'))['@graph'];
  for (const product of distributor.shelvedEps) {
    const track = tracks.find(t => t.slug === product.trackSlug);
    assert.ok(track.lyricsFull && track.musicbrainzRecordingId && track.isrc);
    assert.ok(!track.releaseDate && !track.upc && !track.isStandaloneRelease);
    assert.ok(!reference.releases.some(r => r.href === `/track/${track.slug}`));
    assert.ok(reference.recordings.some(r => r.slug === track.slug && r.date === (track.independentSoundCloud?.date || '')));
    const schema = musicSchema.find(r => r['@id'] === track.trackSchema['@id']);
    assert.equal(schema.isrcCode, track.isrc);
    assert.equal(schema.datePublished, track.independentSoundCloud?.date);
  }
});

test('independent SoundCloud publications never overwrite SoundOn product dates or claim old EP availability', () => {
  const reference = JSON.parse(fs.readFileSync('src/data/catalog-reference.json', 'utf8'));
  for (const { trackSlug, ...publication } of distributor.independentSoundCloud) {
    const track = tracks.find(t => t.slug === trackSlug);
    const single = distributor.singles.find(r => r.trackSlug === trackSlug);
    assert.deepEqual(track.independentSoundCloud, publication);
    assert.equal(track.releaseDate, single?.releaseDate || '');
    assert.equal(track.upc, single?.upc || '');
    assert.equal(track.trackSchema.datePublished, publication.date);
    assert.equal(reference.recordings.find(r => r.slug === trackSlug).date, publication.date || '');
    const html = fs.readFileSync(`dist/track/${trackSlug}/index.html`, 'utf8');
    assert.ok(html.includes('Released independently on SoundCloud'));
    if (publication.url) {
      assert.ok(track.trackSchema.sameAs.includes(publication.url));
      assert.ok(html.includes(`href="${publication.url}">Listen on SoundCloud`));
    }
  }
});

test('Billy Boy keeps its SoundCloud recording without an unissued RouteNote EP', () => {
  const recording = tracks.find(t => t.slug === 'billy-boy');
  const html = fs.readFileSync('dist/track/billy-boy/index.html', 'utf8');
  assert.equal(recording.independentSoundCloud.url, 'https://soundcloud.com/aly-bouchnak/billy-boy');
  assert.equal(recording.independentSoundCloud.date, '2026-09-11');
  assert.ok(!recording.releaseStatus && !recording.soundOnExpected && !recording.upc);
  assert.ok(!/SoundOn release date|5064011078002/.test(html));
  assert.ok(!albums.some(a => a.slug === 'billy-boy' || a.upc === '5064011078002'));
});

test('Volume 2 is a track-list reference, not a claim that the whole album is live', () => {
  const collection = albums.find(a => a.slug === 'the-blooms-house-volume-2');
  assert.equal(collection.status, 'unverified');
  assert.ok(!collection.spotifyUrl && !collection.appleMusicUrl);
  const html = fs.readFileSync('dist/album/the-blooms-house-volume-2/index.html', 'utf8');
  assert.ok(html.includes('The complete collection is not confirmed'));
  assert.ok(!html.includes('"datePublished"'));
});

test('Neon/admin generators re-export the shared catalog types without rewriting them', () => {
  for (const [generated, type, moduleName] of [
    [generateTracksFile(tracks), 'Track', 'tracks'],
    [generateAlbumsFile(albums), 'Album', 'albums'],
  ]) {
    const shared = fs.readFileSync('src/data/catalog-types.ts', 'utf8');
    assert.ok(shared.includes(`export interface ${type}`));
    assert.ok(generated.includes(`import type { ${type} } from './catalog-types'`));
    assert.ok(generated.includes(`export type { ${type} } from './catalog-types'`));
    assert.ok(!generated.includes(`interface ${type}`));
    assert.ok(generated.includes(`export const ${moduleName}:`));
  }
});
