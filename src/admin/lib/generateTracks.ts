import type { Track } from '../../data/catalog-types';

// The generated module re-exports the shared type; the CMS never rewrites its definition.
const TRACK_TYPE_EXPORT = `import type { Track } from './catalog-types';
export type { Track } from './catalog-types';`;

const TRACK_FUNCTIONS = `
export function getTrackBySlug(slug: string): Track | undefined {
  return tracks.find(track => track.slug === slug);
}

export function getTrackById(id: number): Track | undefined {
  return tracks.find(track => track.id === id);
}

export function getTracksByAlbum(albumName: string): Track[] {
  return tracks.filter(track => track.album === albumName);
}

export function getAllTracks(): Track[] {
  return tracks;
}

export function getRelatedTracks(trackId: number): Track[] {
  const track = getTrackById(trackId);
  if (!track) return [];
  return track.relatedTracks.map(id => getTrackById(id)).filter((t): t is Track => t !== undefined);
}
`;

export function generateTracksFile(tracks: Track[]): string {
  const dataString = JSON.stringify(tracks, (_, value) => value === null ? undefined : value, 2);
  return `${TRACK_TYPE_EXPORT}\n\nexport const tracks: Track[] = ${dataString};\n${TRACK_FUNCTIONS}`;
}
