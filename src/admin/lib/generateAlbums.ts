import type { Album } from '../../data/catalog-types';

// The generated module re-exports the shared type; the CMS never rewrites its definition.
const ALBUM_TYPE_EXPORT = `import type { Album } from './catalog-types';
export type { Album } from './catalog-types';`;

const ALBUM_FUNCTIONS = `
export function getAlbumBySlug(slug: string): Album | undefined {
  return albums.find(album => album.slug === slug);
}

export function getAllAlbums(): Album[] {
  return albums;
}
`;

export function generateAlbumsFile(albums: Album[]): string {
  const dataString = JSON.stringify(albums, (_, value) => value === null ? undefined : value, 2);
  return `${ALBUM_TYPE_EXPORT}\n\nexport const albums: Album[] = ${dataString};\n${ALBUM_FUNCTIONS}`;
}
