// The canonical public catalog contracts. CMS generation replaces only the data modules.

export interface Track {
  musicbrainzRecordingId?: string;
  musicbrainzUrl?: string;
  releaseGroupId?: string;
  releaseType?: 'Single';
  releaseStatus?: 'announced' | 'available';
  soundOnExpected?: boolean;
  independentSoundCloud?: { url?: string; date?: string };
  isStandaloneRelease?: boolean;
  // Internal identifier
  id: number;
  slug: string;

  // Basic track info
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  artist: string;
  releaseDate: string;
  duration: string;
  bpm: number;
  genre?: string;
  ageRange: string;
  mood: string;
  routine?: 'Playtime' | 'Bedtime' | 'Bath Time' | 'Mealtime' | 'Cleanup' | 'Transition' | 'Learning' | 'Celebration' | 'Movement';

  // International codes
  isrc: string; // International Standard Recording Code
  iswc?: string; // International Standard Musical Work Code (composition)
  upc: string;  // Universal Product Code (album)

  // Album info
  album: string;
  albumUrl: string;

  // Streaming URLs
  spotifyUrl: string;
  appleMusicUrl: string;
  youtubeUrl: string;
  amazonUrl?: string;
  otherUrl?: string; // Link to push.fm or other streaming platforms

  // Lyrics (preview array for display, full text for SEO/lyrics page)
  lyricsPreview: string[];
  lyricsFull: string;

  // Educational content
  educationalBenefits: {
    title: string;
    description: string;
  }[];

  // Artist insights
  artistNote: string;

  // Related tracks (by id)
  relatedTracks: number[];

  // Complete SEO metadata
  seo: {
    title: string;
    description: string;
    keywords: string;
    canonical: string;
    ogImage: string;
  };

  // Schema.org structured data
  trackSchema: {
    '@context': string;
    '@type': string;
    '@id': string;
    name: string;
    url: string;
    duration: string;
    genre: string;
    byArtist: {
      '@type': string;
      '@id'?: string;
      name: string;
    };
    inAlbum?: {
      '@type': string;
      name: string;
      '@id': string;
    };
    datePublished?: string;
    isrcCode?: string;
    recordingOf?: {
      '@type': 'MusicComposition';
      name: string;
      iswcCode: string;
    };
    description: string;
    image: string;
    sameAs?: string[];
  };
}

export interface Album {
  musicbrainzReleaseGroupId?: string;
  musicbrainzUrl?: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  artist: string;
  releaseDate: string;
  genre: string;
  ageRange: string;
  mood: string;
  spotifyUrl: string;
  appleMusicUrl: string;
  youtubeUrl: string;
  amazonUrl?: string;
  otherUrl?: string; // Link to push.fm or other streaming platforms
  trackCount: number;
  duration: string;
  upc: string;
  educationalBenefits: {
    title: string;
    description: string;
  }[];
  // Extended content for album pages
  artistNote?: string;
  scienceFramework?: string;
  trackIds?: number[];
  relatedAlbums?: {
    id: number;
    title: string;
    cover: string;
    description: string;
    link: string;
  }[];
  // For Discography compatibility
  id?: number;
  type?: string;
  date?: string;
  image?: string;
  link?: string;
  status?: 'available' | 'coming-soon' | 'unverified';
  lyrics?: string;
}
