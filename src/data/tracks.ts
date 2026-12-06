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

export const tracks: Track[] = [
  {
    "id": 4,
    "slug": "old-macdonald-farm-party",
    "title": "Old MacDonald Had a Farm (Farm Party)",
    "subtitle": "A bouncy, modern digital-pop twist on the classic farmyard sing-along.",
    "description": "Revitalizing the world’s favorite farm song with upbeat electronic beats, interactive animal sounds, and a high-energy rhythm that turns a classic into a dance party.",
    "coverImage": "/images/Old-McDonald-had-a-farm.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-03-06",
    "duration": "2:14",
    "bpm": 120,
    "genre": "Kids Pop",
    "ageRange": "2-6 years",
    "mood": "Joyful",
    "routine": "Playtime",
    "isrc": "GX8KD2658865",
    "upc": "5063925085663",
    "album": "The Bloom's House: Party Classics",
    "albumUrl": "/album/the-blooms-house-classics-party",
    "spotifyUrl": "https://open.spotify.com/track/4D66R3Y3zlXfrfID0T2XCD",
    "appleMusicUrl": "https://music.apple.com/us/album/old-macdonald-had-a-farm-farm-party/1881714138",
    "youtubeUrl": "https://youtu.be/usWcgcBCENI",
    "amazonUrl": "https://www.amazon.com/dp/B0GR5JZMFY",
    "otherUrl": "https://push.fm/fl/old-macdonald-had-a-farm",
    "lyricsPreview": [
      "Old MacDonald found a beat!, E-I-E-I-O",
      "And now the farm is dancing sweet!, E-I-E-I-O",
      "I see a Cow inside the barn",
      "He's spinning round, he means no harm!",
      "He doesn't walk, he likes to groove",
      "Watch the way he likes to move!"
    ],
    "lyricsFull": "Who is ready to party?\nLet's go to the farm!\n1, 2, 1-2-3-Go!\n\nOld MacDonald found a beat!\n(E-I-E-I-O!)\nAnd now the farm is dancing sweet!\n(E-I-E-I-O!)\n\nI see a Cow inside the barn\nHe's spinning round, he means no harm!\nHe doesn't walk, he likes to groove\nWatch the way he likes to move!\n\nHe goes Moo-Moo to the left!\n(Slide! Slide!)\nHe goes Moo-Moo to the right!\n(Slide! Slide!)\nMoo-Moo here! Moo-Moo there!\nWaving hands up in the air!\n\nOld MacDonald found a beat!\n(E-I-E-I-O!)\nAnd now the farm is dancing sweet!\n(E-I-E-I-O!)\n\nI see a Duck wearing a hat\n(Quack Quack!)\nHe's bouncing like an acrobat!\nHe jumps in the water, splashes cool\nHe is the captain of the pool!\n\nHe goes Quack-Quack down low!\n(Squat! Squat!)\nHe goes Quack-Quack to and fro!\n(Wiggle! Wiggle!)\nQuack-Quack here! Quack-Quack there!\nWaving feathers in the air!\n(Woo!)\n\nOkay, everybody freeze!\n(Freeze!)\nOkay, everybody freeze!\n(Freeze!)\nDo you hear that sound?\nIt's coming from the mud...\nIs it a pig?\n(Oink Oink!)\nIs he dancing?\n(Yes he is!)\nTurn up the bass!\n\nOld MacDonald found a beat!\n(E-I-E-I-O!)\nAnd now the farm is dancing sweet!\n(E-I-E-I-O!)\n\nMoo-Moo!\n(Cha-cha-cha!)\nQuack-Quack!\n(Cha-cha-cha!)\nOink-Oink!\n(Cha-cha-cha!)\nOld Mac... is back!",
    "educationalBenefits": [
      {
        "title": "Phonological Awareness",
        "description": "Encourages vocal play and mimicry through repetitive animal sounds (E-I-E-I-O), foundational for early speech development."
      },
      {
        "title": "Categorization Skills",
        "description": "Helps toddlers identify and group different animals with their specific sounds and characteristics."
      },
      {
        "title": "Memory & Sequencing",
        "description": "The cumulative nature of the song builds cognitive recall as children remember which animals appeared in which order."
      }
    ],
    "artistNote": "I included this in \"The Bloom's House: Party Classics\" to bridge the gap between what parents already know and my modern sound. It uses familiar animal sounds to anchor the child while the \"Bouncy Beats\" production gets them moving.",
    "relatedTracks": [
      2,
      5,
      10
    ],
    "seo": {
      "title": "Old MacDonald Had a Farm (Modern Remix) - Aly Bouchnak | Kids Dance Song",
      "ogImage": "https://alybouchnak.com/images/Old-McDonald-had-a-farm.webp",
      "keywords": "Old MacDonald Had a Farm, farm songs for kids, Aly Bouchnak, modern nursery rhymes, animal sounds song, kids dance music, The Bloom's House, bouncy beats",
      "canonical": "https://alybouchnak.com/track/old-macdonald-farm-party",
      "description": "Experience Old MacDonald like never before! Aly Bouchnak brings a modern, upbeat digital-pop vibe to the classic farm animal song for kids."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/old-macdonald-farm-party#recording",
      "name": "Old MacDonald Had a Farm (Farm Party)",
      "url": "https://alybouchnak.com/track/old-macdonald-farm-party",
      "duration": "PT2M14S",
      "genre": "Kids Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Party Classics",
        "@id": "https://alybouchnak.com/album/the-blooms-house-classics-party"
      },
      "datePublished": "2026-03-06",
      "isrcCode": "GX8KD2658865",
      "description": "Revitalizing the world’s favorite farm song with upbeat electronic beats, interactive animal sounds, and a high-energy rhythm that turns a classic into a dance party.",
      "image": "https://alybouchnak.com/images/Old-McDonald-had-a-farm.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/09b0f016-1cd4-4a2a-95f3-fa0918f48cbb"
      ]
    },
    "musicbrainzRecordingId": "09b0f016-1cd4-4a2a-95f3-fa0918f48cbb",
    "musicbrainzUrl": "https://musicbrainz.org/recording/09b0f016-1cd4-4a2a-95f3-fa0918f48cbb",
    "isStandaloneRelease": true,
    "releaseGroupId": "df742b15-f793-4bc8-9a15-ebb2f166c854",
    "releaseType": "Single"
  },
  {
    "id": 23,
    "slug": "mary-had-a-little-lamb-school-party",
    "title": "Mary Had a Little Lamb (School Party)",
    "subtitle": "A high-energy, modern synth-pop celebration of a timeless childhood classic.",
    "description": "Turn the classroom into a dance floor with this vibrant, electronic reimagining of Mary’s famous lamb, featuring \"The Bloom’s House\" signature bouncy beats.",
    "coverImage": "/images/mary-little-lamb-school-party-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-02-27",
    "duration": "2:06",
    "bpm": 126,
    "genre": "Digital Pop",
    "ageRange": "2-6 years",
    "mood": "Celebratory",
    "routine": "Playtime",
    "isrc": "GX8KD2657271",
    "upc": "5063925242516",
    "album": "The Bloom's House: Party Classics",
    "albumUrl": "/album/the-blooms-house-classics-party",
    "spotifyUrl": "https://open.spotify.com/track/39mGnlWUZBz5gbx4U9Z1Mk",
    "appleMusicUrl": "https://music.apple.com/us/album/mary-had-a-little-lamb-single/1881748129?uo=4",
    "youtubeUrl": "https://youtu.be/-cp7P3vwvHQ",
    "amazonUrl": "",
    "otherUrl": "https://push.fm/fl/mary-had-a-little-lamb-song",
    "lyricsPreview": [
      "Mary had a little lamb, little lamb, little lamb",
      "Mary had a little lamb, its fleece was white as snow",
      "He followed her to school one day, School one day, school one day",
      "He followed her to school one day, Which was against the rule!"
    ],
    "lyricsFull": "Who is ready for school?\nGrab your backpack!\nBut wait... who is following Mary?\n(Baa!)\n\nMary had a little lamb\nLittle lamb, little lamb\nMary had a little lamb\nHis fleece was white as snow!\nHe followed her to school one day\nSchool one day, school one day\nHe followed her to school one day\nWhich was against the rule!\n(Uh oh!)\n\nHe walked right through the open door\n(Hello!)\nHis hooves went Tap-Tap on the floor\n(Tap-Tap!)\nThe teacher looked and rubbed her eyes...\nBut the children yelled a big SURPRISE!\n\nLook at the Lamb! He is so CUTE!\n(So cute!)\nLook at the Lamb! In his fluffy suit!\n(So fluffy!)\nIt made the children laugh and play\nLaugh and play, laugh and play!\nIt made the children laugh and play\nTo see a Lamb at school!\n(Party time!)\n\nMary had a little lamb\nLittle lamb, little lamb\nMary had a little lamb\nHis fleece was white as snow!\nHe followed her to school one day\nSchool one day, school one day\nHe followed her to school one day\nWhich was against the rule!\n\nEverybody dance with the Lamb!\nShow me your fluffy hands!\n(Wiggle Wiggle!)\nShow me your fluffy tail!\n(Shake Shake!)\nGo Mary! Go Lamb!\n(Yay!)\n\nThe teacher said \"You cannot stay!\"\n\"You have to go outside and play!\"\nBut the Lamb just smiled and tapped his feet\nHe was dancing to the happy beat!\n(He loves the song!)\n\nLook at the Lamb! He is so CUTE!\n(So cute!)\nLook at the Lamb! In his fluffy suit!\n(So fluffy!)\nIt made the children laugh and play\nLaugh and play, laugh and play!\nIt made the children laugh and play\nTo see a Lamb at school!\n\nYou are the cutest Lamb in the world!\n(Baa!)\nSee you tomorrow!\n(Bye bye!)",
    "educationalBenefits": [
      {
        "title": "Narrative Recall",
        "description": "Strengthens the ability to follow a story arc (Mary going to school) through rhythmic repetition."
      },
      {
        "title": "Social-Emotional Learning",
        "description": "Explores themes of companionship and the bond between children and animals."
      },
      {
        "title": "Rhythmic Entrainment",
        "description": "The steady 128 BPM pulse helps children synchronize their movements to a constant beat, improving physical coordination."
      },
      {
        "title": "Social Bonding",
        "description": "Promotes group singing and shared musical experiences."
      }
    ],
    "artistNote": "I produced this version to bridge the gap between \"nursery rhyme\" and \"dance track.\" It’s designed for those high-energy moments in a classroom or living room where kids need a beat they can actually move to.",
    "relatedTracks": [
      4,
      11,
      9
    ],
    "seo": {
      "title": "Mary Had a Little Lamb (School Party) | Classic Nursery Rhyme | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/mary-little-lamb-school-party-cover.webp",
      "keywords": "Mary Had a Little Lamb, kids party songs, Aly Bouchnak, electronic pop for kids, modern nursery rhymes, school songs for toddlers, bouncy beats.",
      "canonical": "https://alybouchnak.com/track/mary-had-a-little-lamb-school-party",
      "description": "Dance along to Mary Had a Little Lamb! Aly Bouchnak’s \"School Party\" version is a modern, electronic pop hit for toddlers and school-age kids."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/mary-had-a-little-lamb-school-party#recording",
      "name": "Mary Had a Little Lamb (School Party)",
      "url": "https://alybouchnak.com/track/mary-had-a-little-lamb-school-party",
      "duration": "PT2M06S",
      "genre": "Digital Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Party Classics",
        "@id": "https://alybouchnak.com/album/the-blooms-house-classics-party"
      },
      "datePublished": "2026-02-27",
      "isrcCode": "GX8KD2657271",
      "description": "Turn the classroom into a dance floor with this vibrant, electronic reimagining of Mary’s famous lamb, featuring \"The Bloom’s House\" signature bouncy beats.",
      "image": "https://alybouchnak.com/images/mary-little-lamb-school-party-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/31676dfb-e5a5-456d-9b59-0356804300e7"
      ]
    },
    "musicbrainzRecordingId": "31676dfb-e5a5-456d-9b59-0356804300e7",
    "musicbrainzUrl": "https://musicbrainz.org/recording/31676dfb-e5a5-456d-9b59-0356804300e7",
    "isStandaloneRelease": true,
    "releaseGroupId": "87207293-ac27-4703-8baa-70fe42f02e39",
    "releaseType": "Single"
  },
  {
    "id": 22,
    "slug": "body-party-head-shoulders",
    "title": "The Body Party (Head & Shoulders)",
    "subtitle": "Body parts movement song (Ages 2–6)",
    "description": "A party version of \"Head, Shoulders, Knees and Toes\" that gets children moving while learning body parts and developing coordination.",
    "coverImage": "/images/head-shoulders-knees-and-toes.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-04-24",
    "duration": "2:10",
    "bpm": 110,
    "genre": "Kids Pop",
    "ageRange": "2-6 years",
    "mood": "Energetic",
    "routine": "Movement",
    "isrc": "GX8LD2631231",
    "upc": "5063941237718",
    "album": "The Bloom's House: Party Classics",
    "albumUrl": "/album/the-blooms-house-classics-party",
    "spotifyUrl": "https://open.spotify.com/track/6D1rxF4uHKmEJ0Mf776OBH?si=e9b43ffa581242b7",
    "appleMusicUrl": "https://music.apple.com/us/song/the-body-party-head-shoulders/1885613947",
    "youtubeUrl": "https://youtu.be/iHQtkDluGgA",
    "amazonUrl": "https://music.amazon.ca/tracks/B0GSS5PVQ1",
    "otherUrl": "https://push.fm/fl/blooms-party-classics",
    "lyricsPreview": [
      "Head, Shoulders, Knees and Toes!, (Knees and Toes!)",
      "And Eyes! And Ears! And Mouth and Nose!",
      "Head, Shoulders, Knees and Toes!, (Knees and Toes!)"
    ],
    "lyricsFull": "Okay everybody!\nCheck your energy!\n(Full!)\nCheck your smiles!\n(Check!)\nIt's time to move your body... from the top... to the bottom!\n\nHead, Shoulders, Knees and Toes!\n(Knees and Toes!)\nHead, Shoulders, Knees and Toes!\n(Knees and Toes!)\nAnd Eyes! And Ears! And Mouth and Nose!\nHead, Shoulders, Knees and Toes!\n(Knees and Toes!)\n\nI love my body!\n(Yay!)\nI love to move!\n(Yay!)\nFrom the top of my head...\nDown to my shoes!\n(Woo!)\nIt’s a Body Party!\n\nLet’s do it again!\nHead, Shoulders, Knees and Toes!\n(Clap! Clap!)\nHead, Shoulders, Knees and Toes!\n(Clap! Clap!)\nAnd Eyes! And Ears! And Mouth and Nose!\nHead, Shoulders, Knees and Toes!\n(Yeah!)\n\nWhoa... the record is slowing down\nCan you move in Sloooooow Moooooootion?\nHeaaaaaad...\nShouuuuulders...\nKneeeees....\nAnd Toooooes....\n(You look like an astronaut!)\n\nOkay... speed it up!\n1... 2... 1, 2, 3, GO!\nHeadShouldersKneesandToes!\n(Knees and Toes!)\nHeadShouldersKneesandToes!\n(Knees and Toes!)\nHeadShouldersKneesandToes!\n(Woo!)\n\nGive your knees a hug!\n(Good job knees!)\nGive your toes a wiggle!\n(Good job toes!)\nWe are healthy and strong!\n(Yay!)",
    "educationalBenefits": [
      {
        "title": "Body Awareness",
        "description": "Teaches children to identify different body parts through song."
      },
      {
        "title": "Motor Coordination",
        "description": "Develops ability to touch body parts while singing and moving."
      },
      {
        "title": "Vocabulary Building",
        "description": "Expands body part vocabulary in a fun, memorable way."
      },
      {
        "title": "Speed Processing",
        "description": "Challenges children with progressively faster tempos."
      }
    ],
    "artistNote": "The challenge here was keeping it educational while making it party-worthy. Speeding up the tempo creates excitement while reinforcing body part knowledge.",
    "relatedTracks": [
      6,
      7,
      9
    ],
    "seo": {
      "title": "The Body Party (Head & Shoulders) | Kids Body Parts Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/head-shoulders-knees-and-toes.webp",
      "keywords": "head shoulders knees and toes, body parts song for kids, movement song, toddler body awareness, kids coordination song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/body-party-head-shoulders",
      "description": "Party version of the classic body parts song. Kids learn head, shoulders, knees and toes while dancing. Ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/body-party-head-shoulders#recording",
      "name": "The Body Party (Head & Shoulders)",
      "url": "https://alybouchnak.com/track/body-party-head-shoulders",
      "duration": "PT2M10S",
      "genre": "Kids Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Party Classics",
        "@id": "https://alybouchnak.com/album/the-blooms-house-classics-party"
      },
      "datePublished": "2026-04-24",
      "isrcCode": "GX8LD2631231",
      "description": "A party version of \"Head, Shoulders, Knees and Toes\" that gets children moving while learning body parts and developing coordination.",
      "image": "https://alybouchnak.com/images/head-shoulders-knees-and-toes.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/e7aa2fe4-af8c-4f39-8756-d333e3ec38db"
      ]
    },
    "musicbrainzRecordingId": "e7aa2fe4-af8c-4f39-8756-d333e3ec38db",
    "musicbrainzUrl": "https://musicbrainz.org/recording/e7aa2fe4-af8c-4f39-8756-d333e3ec38db",
    "isStandaloneRelease": false
  },
  {
    "id": 3,
    "slug": "boom-teka-boom",
    "title": "Boom Teka Boom (Wake Up Song)",
    "subtitle": "Morning wake-up anthem with rhythmic energy (Ages 2–6)",
    "description": "A high-energy wake-up song with rhythmic beats to start the day positively. Perfect for morning routines and getting toddlers moving.",
    "coverImage": "/images/boom-teka-boom-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-30",
    "duration": "2:09",
    "bpm": 120,
    "genre": "Children's Music, Pop, Electronic",
    "ageRange": "2-6 years",
    "mood": "Energetic",
    "routine": "Transition",
    "isrc": "GXJ2E2565871",
    "upc": "5063893188977",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/43ezNyM5fkmq2ivXQw0lwn",
    "appleMusicUrl": "https://music.apple.com/us/song/boom-teka-boom-wake-up-song/1863464670",
    "youtubeUrl": "https://youtu.be/g7UvUxsWOek",
    "amazonUrl": "https://music.amazon.com/tracks/B0GCBD4YGZ",
    "otherUrl": "https://push.fm/fl/boom-teka-boom",
    "lyricsPreview": [
      "Wake up, sunshine",
      "It is a new day",
      "Time to get moving",
      "Time to go and play!",
      "Yay! Hooray!",
      "Boom Boom Boom! Teka-Boom Teka-Boom! STOMP!"
    ],
    "lyricsFull": "Boom Boom Boom! Teka-Boom Teka-Boom! STOMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\n\nBoom Boom Boom Boom\nBoom Boom Boom Boom\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\n\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! STOMP!\n\nBoom Boom Boom Boom\nBoom Boom Boom Boom\n\nWake up, sunshine\nIt is a new day\nTime to get moving\nTime to go and play!\nYay! Hooray!\n\nStretch your arms up\nWiggle your nose\nShake your sleepy shoulders\nTouch your tiny toes!\nYay! Hooray!\n\nRaise your hands up\nReaching to the sky\nLift your body, JUMP!\nSay to sleep, \"Goodbye!\"\nIt's time to play\nYay! Hooray!\n\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\n\nBoom Boom Boom Boom\nBoom Boom Boom Boom\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\n\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\nBoom Boom Boom! Teka-Boom Teka-Boom! CLAP!\n\nBoom Boom Boom Boom\nBoom Boom Boom Boom\n\nYou're a bouncy ball now\nRed, yellow, blue!\nFull of happy energy\nThere's so much you can do!\nYay! Hooray!\n\nRaise your hands up\nReaching to the sky\nLift your body, JUMP!\nSay to sleep, \"Goodbye!\"\nIt's time to play\nYay! Hooray!\n\nShhh... listen now\nCan you hear the beat?\nGetting ready, getting set\nFrom your head down to your feet\nHere it comes!\n1... 2... 3... GO!\n\nBoom Boom Boom! Teka-Boom Teka-Boom! JUMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! JUMP!\nBoom Boom Boom! Teka-Boom Teka-Boom! JUMP!\n\nBoom Boom Boom Boom\nBoom Boom Boom Boom\nJUMP!\n\nAll the sleep is gone\nWe're ready for the day\nSinging all the way\nYay! Hooray!\n\nYay! Hooray!\n\nBoom Boom Boom! Teka-Boom Teka-Boom! DONE!\n\nDONE!",
    "educationalBenefits": [
      {
        "title": "Morning Routine",
        "description": "Helps establish consistent wake-up routines and transitions from sleep to activity."
      },
      {
        "title": "Gross Motor Skills",
        "description": "Encourages stretching and movement to activate the body."
      },
      {
        "title": "Energy Boost",
        "description": "Provides musical stimulation to increase alertness and engagement."
      }
    ],
    "artistNote": "This song was inspired by watching parents struggle to wake up sleepy toddlers. I wanted to create something that makes the morning transition fun rather than a battle.",
    "relatedTracks": [
      6,
      4,
      7
    ],
    "seo": {
      "title": "Boom Teka Boom | Wake Up Song for Kids | Morning Routine | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/boom-teka-boom-cover.webp",
      "keywords": "wake up song, morning song for kids, toddler routine song, energetic kids music, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/boom-teka-boom",
      "description": "Energetic wake-up song for toddlers. Perfect morning routine music to get kids moving and ready for the day."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/boom-teka-boom#recording",
      "name": "Boom Teka Boom (Wake Up Song)",
      "url": "https://alybouchnak.com/track/boom-teka-boom",
      "duration": "PT2M09S",
      "genre": "Children's Music, Pop, Electronic",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-01-30",
      "isrcCode": "GXJ2E2565871",
      "description": "A high-energy wake-up song with rhythmic beats to start the day positively. Perfect for morning routines and getting toddlers moving.",
      "image": "https://alybouchnak.com/images/boom-teka-boom-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/d0002499-4c70-4423-8fee-6df8b5c86d2b"
      ]
    },
    "musicbrainzRecordingId": "d0002499-4c70-4423-8fee-6df8b5c86d2b",
    "musicbrainzUrl": "https://musicbrainz.org/recording/d0002499-4c70-4423-8fee-6df8b5c86d2b",
    "isStandaloneRelease": false
  },
  {
    "id": 19,
    "slug": "dimming-light-soft-sleepy-music",
    "title": "The Dimming Light | Soft Sleepy Music",
    "subtitle": "Gentle sleep transition music (Ages 0–3)",
    "description": "Soft, gradually fading melodies that mimic the natural dimming of light at sunset, helping children transition from alertness to sleepiness naturally.",
    "coverImage": "/images/The-Dimming-Light.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "3:20",
    "bpm": 68,
    "genre": "Children's Lullabies, Sleep Music",
    "ageRange": "0-3 years",
    "mood": "Transitional",
    "routine": "Bedtime",
    "isrc": "GXJ2E2542577",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/4rweKYtoCcrpw8uh8B1t4K",
    "appleMusicUrl": "https://music.apple.com/us/song/the-dimming-light-soft-sleepy-music/1862214090",
    "youtubeUrl": "https://youtu.be/YOHYPx2yY9M",
    "amazonUrl": "https://music.amazon.com/tracks/B0G8498XST",
    "lyricsPreview": [
      "Goodnight, little eyes... the room grows dim",
      "Shapes turn soft... at the quiet rim",
      "Edges fall... into evening's hue",
      "Slowly fading... out of view"
    ],
    "lyricsFull": "Goodnight, little eyes... the room grows dim\nShapes turn soft... at the quiet rim\nEdges fall... into evening's hue\nSlowly fading... out of view\n\nGoodnight, tiny lights... they drift away\nSoft and low... at the edge of day\nColors blur... in a gentle slide\nShadows finding... where they hide\n\nGoodnight... goodnight... sinking low\nEverything softer... as we let go\nGoodnight... goodnight... all grows slight\nFalling gently... into night\n\nGoodnight... dim light... fading slow\nQuiet world... begins to go",
    "educationalBenefits": [
      {
        "title": "Circadian Rhythm",
        "description": "Supports natural sleep-wake cycle through sunset associations."
      },
      {
        "title": "Transition Support",
        "description": "Helps children transition from active play to sleep readiness."
      },
      {
        "title": "Sensory Integration",
        "description": "Connects visual and auditory experiences of sunset."
      },
      {
        "title": "Calming Cues",
        "description": "Creates environmental cues that signal sleep time."
      }
    ],
    "artistNote": "I wanted to capture that magical twilight hour when the world gets quieter and softer. The gradual fade in the music mirrors the natural dimming of daylight, signaling to the body that rest is coming.",
    "relatedTracks": [
      12,
      13,
      15
    ],
    "seo": {
      "title": "The Dimming Light | Soft Sleepy Music | Sunset Sleep | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Dimming-Light.webp",
      "keywords": "sunset sleep music, dimming light lullaby, sleep transition music, twilight sleep aid, evening sleep song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/dimming-light-soft-sleepy-music",
      "description": "Gentle fading melodies mimicking sunset. Helps children transition naturally to sleepiness. Ages 0-3."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/dimming-light-soft-sleepy-music#recording",
      "name": "The Dimming Light | Soft Sleepy Music",
      "url": "https://alybouchnak.com/track/dimming-light-soft-sleepy-music",
      "duration": "PT3M20S",
      "genre": "Children's Lullabies, Sleep Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2542577",
      "description": "Soft, gradually fading melodies that mimic the natural dimming of light at sunset, helping children transition from alertness to sleepiness naturally.",
      "image": "https://alybouchnak.com/images/The-Dimming-Light.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/8c48c13b-b219-41d1-ab56-889357b97d61"
      ]
    },
    "musicbrainzRecordingId": "8c48c13b-b219-41d1-ab56-889357b97d61",
    "musicbrainzUrl": "https://musicbrainz.org/recording/8c48c13b-b219-41d1-ab56-889357b97d61",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 17,
    "slug": "protective-shadow-night-drone",
    "title": "The Protective Shadow | Night Drone for Sleep",
    "subtitle": "Protective drone sleep music (Ages 0–3)",
    "description": "A protective drone frequency that creates a feeling of being watched over and safe, using low-frequency tones that mimic the comforting presence of a caregiver.",
    "coverImage": "/images/The-Protective-Shadow.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "3:30",
    "bpm": 50,
    "genre": "Children's Drone, Sleep Music",
    "ageRange": "0-3 years",
    "mood": "Protective",
    "routine": "Bedtime",
    "isrc": "GXJ2E2505077",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/6wFAyvQ45lR7vIMaOm8DwQ",
    "appleMusicUrl": "https://music.apple.com/us/song/the-protective-shadow-night-drone-for-sleep/1862214092",
    "youtubeUrl": "https://youtu.be/Ik94oiUKb04",
    "amazonUrl": "https://music.amazon.com/tracks/B0G83QZC2K",
    "lyricsPreview": [
      "Safe in the dark, I'm here with you",
      "Warm as the night, Soft, gentle, true",
      "Deep in the hush, Shadows fall low",
      "Quiet and slow, Where safe feelings grow"
    ],
    "lyricsFull": "Safe in the dark\nI'm here with you\nWarm as the night\nSoft, gentle, true\nDeep in the hush\nShadows fall low\nQuiet and slow\nWhere safe feelings grow\n\nWarm is the room\nCalm is the air\nDeep is the peace\nHolding you there\nSafe in the still\nNothing to fear\nSoft as a sigh\nWhen someone is near\n\nSafe and warm\nDeep and slow\nRest in the place\nWhere soft shadows go\nWarm and deep\nSafe and low\nHeld in the dark by the hum below\n\nSafe... warm... deep... we stay\nLow hum guarding through the way",
    "educationalBenefits": [
      {
        "title": "Security Building",
        "description": "Creates feeling of safety and protection during sleep."
      },
      {
        "title": "Anxiety Reduction",
        "description": "Reduces nighttime fears through protective auditory cues."
      },
      {
        "title": "Attachment Security",
        "description": "Supports secure attachment even when caregiver is not present."
      },
      {
        "title": "Deep Relaxation",
        "description": "Promotes profound physical and mental relaxation."
      }
    ],
    "artistNote": "I wanted to create an auditory security blanket. The low drone frequency mimics the feeling of someone standing nearby, providing comfort for children who fear the dark.",
    "relatedTracks": [
      12,
      15,
      16
    ],
    "seo": {
      "title": "The Protective Shadow | Night Drone for Sleep | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Protective-Shadow.webp",
      "keywords": "sleep drone, protective sleep music, night drone for kids, low frequency sleep, anxiety reducing music, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/protective-shadow-night-drone",
      "description": "Protective drone frequency for sleep. Creates feeling of being watched over and safe. Low-frequency comfort tones. Ages 0-3."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/protective-shadow-night-drone#recording",
      "name": "The Protective Shadow | Night Drone for Sleep",
      "url": "https://alybouchnak.com/track/protective-shadow-night-drone",
      "duration": "PT3M30S",
      "genre": "Children's Drone, Sleep Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2505077",
      "description": "A protective drone frequency that creates a feeling of being watched over and safe, using low-frequency tones that mimic the comforting presence of a caregiver.",
      "image": "https://alybouchnak.com/images/The-Protective-Shadow.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/2f821c16-f050-497a-864a-31d653c8ba30"
      ]
    },
    "musicbrainzRecordingId": "2f821c16-f050-497a-864a-31d653c8ba30",
    "musicbrainzUrl": "https://musicbrainz.org/recording/2f821c16-f050-497a-864a-31d653c8ba30",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 15,
    "slug": "ancient-tongue-deep-sleep-humming",
    "title": "The Ancient Tongue | Deep Sleep Humming",
    "subtitle": "Meditative humming lullaby (Ages 0–3)",
    "description": "A meditative track featuring gentle humming frequencies that resonate with the natural calming frequencies of the human voice, promoting deep and restorative sleep.",
    "coverImage": "/images/The-Ancient-Tongue.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "3:15",
    "bpm": 68,
    "genre": "Children's Meditation, Sleep Music",
    "ageRange": "0-3 years",
    "mood": "Meditative",
    "routine": "Bedtime",
    "isrc": "GXJ2E2555627",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/0q1UQBw4TIX1EwVhfr7fag",
    "appleMusicUrl": "https://music.apple.com/us/song/the-ancient-tongue-deep-sleep-humming/1862214091",
    "youtubeUrl": "https://youtu.be/G0Rc96D3Ydw",
    "amazonUrl": "https://music.amazon.com/tracks/B0G83WB4JD",
    "lyricsPreview": [
      "(Instrumental)"
    ],
    "lyricsFull": "(Instrumental)",
    "educationalBenefits": [
      {
        "title": "Resonance Therapy",
        "description": "Uses vocal frequencies to promote physical and emotional calm."
      },
      {
        "title": "Breathing Regulation",
        "description": "Encourages deep, rhythmic breathing patterns."
      },
      {
        "title": "Nervous System Regulation",
        "description": "Supports parasympathetic nervous system activation."
      },
      {
        "title": "Deep Sleep Support",
        "description": "Facilitates transition to deeper sleep stages."
      }
    ],
    "artistNote": "I studied the science of vocal resonance and how humming affects the vagus nerve. The ancient human practice of humming to soothe babies transcends culture and time.",
    "relatedTracks": [
      12,
      14,
      16
    ],
    "seo": {
      "title": "The Ancient Tongue | Deep Sleep Humming | Meditation | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Ancient-Tongue.webp",
      "keywords": "sleep humming, meditation for babies, deep sleep music, vocal resonance sleep, calming frequencies, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/ancient-tongue-deep-sleep-humming",
      "description": "Meditative humming frequencies for deep sleep. Vocal resonance promotes calm and restorative rest. Ages 0-3."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/ancient-tongue-deep-sleep-humming#recording",
      "name": "The Ancient Tongue | Deep Sleep Humming",
      "url": "https://alybouchnak.com/track/ancient-tongue-deep-sleep-humming",
      "duration": "PT3M15S",
      "genre": "Children's Meditation, Sleep Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2555627",
      "description": "A meditative track featuring gentle humming frequencies that resonate with the natural calming frequencies of the human voice, promoting deep and restorative sleep.",
      "image": "https://alybouchnak.com/images/The-Ancient-Tongue.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/f9469640-05cf-4950-825d-0159184d899b"
      ]
    },
    "musicbrainzRecordingId": "f9469640-05cf-4950-825d-0159184d899b",
    "musicbrainzUrl": "https://musicbrainz.org/recording/f9469640-05cf-4950-825d-0159184d899b",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 16,
    "slug": "infinite-loop-continuous-sleep-aid",
    "title": "The Infinite Loop | Continuous Sleep Aid",
    "subtitle": "Seamless looping sleep music (Ages 0–3)",
    "description": "Designed to loop seamlessly throughout the night, this track provides continuous gentle background music that maintains sleep without disruptive transitions.",
    "coverImage": "/images/The-Infinite-Loop.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "2:15",
    "bpm": 48,
    "ageRange": "0-3 years",
    "mood": "Sleep",
    "routine": "Bedtime",
    "isrc": "GXJ2E2577222",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/7vE93klmC1XiDGu4fGmZi1",
    "appleMusicUrl": "https://music.apple.com/us/song/the-infinite-loop-continuous-sleep-aid/1862214095",
    "youtubeUrl": "https://youtu.be/DU5gFbJWnRc",
    "amazonUrl": "https://music.amazon.com/tracks/B0G847T4J7",
    "lyricsPreview": [
      "(Instrumental)"
    ],
    "lyricsFull": "(Instrumental)",
    "educationalBenefits": [
      {
        "title": "Sleep Maintenance",
        "description": "Helps maintain sleep throughout the night without disturbances."
      },
      {
        "title": "Consistent Environment",
        "description": "Provides stable auditory environment for better sleep quality."
      },
      {
        "title": "Nighttime Security",
        "description": "Offers continuous comfort for children who wake during night."
      },
      {
        "title": "Sleep Architecture",
        "description": "Supports healthy sleep cycle progression."
      }
    ],
    "artistNote": "The challenge was creating music that could loop infinitely without becoming repetitive or annoying. I used generative ambient techniques so it feels fresh even after hours of play.",
    "relatedTracks": [
      12,
      15,
      17
    ],
    "seo": {
      "title": "The Infinite Loop | Continuous Sleep Aid | Ambient | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Infinite-Loop.webp",
      "keywords": "continuous sleep music, looping lullaby, ambient sleep, all night sleep aid, seamless sleep music, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/infinite-loop-continuous-sleep-aid",
      "description": "Seamless looping sleep music for all-night use. Maintains peaceful sleep without disruptive transitions. Ages 0-3."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/infinite-loop-continuous-sleep-aid#recording",
      "name": "The Infinite Loop | Continuous Sleep Aid",
      "url": "https://alybouchnak.com/track/infinite-loop-continuous-sleep-aid",
      "duration": "PT2M15S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2577222",
      "description": "Designed to loop seamlessly throughout the night, this track provides continuous gentle background music that maintains sleep without disruptive transitions.",
      "image": "https://alybouchnak.com/images/The-Infinite-Loop.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/4a7de8fd-f0c1-4414-9756-d001b88a582f"
      ]
    },
    "musicbrainzRecordingId": "4a7de8fd-f0c1-4414-9756-d001b88a582f",
    "musicbrainzUrl": "https://musicbrainz.org/recording/4a7de8fd-f0c1-4414-9756-d001b88a582f",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 14,
    "slug": "sacred-shush-baby-shusher",
    "title": "The Sacred Shush | Baby Shusher Sound",
    "subtitle": "Traditional shushing sleep aid (Ages 0–1)",
    "description": "Based on the traditional \"shushing\" technique used by parents worldwide, this track combines gentle shushing sounds with soft melodies to calm fussy babies.",
    "coverImage": "/images/The-Sacred-Shush.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "3:05",
    "bpm": 66,
    "genre": "Children's Sleep, White Noise",
    "ageRange": "0-4 years",
    "mood": "Tranquil",
    "routine": "Bedtime",
    "isrc": "GXJ2E2509998",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/58YiaJMZPZKxTAX9t6OkGK",
    "appleMusicUrl": "https://music.apple.com/us/song/the-sacred-shush-baby-shusher-sound/1862214089",
    "youtubeUrl": "https://youtu.be/TeG37XixnbA",
    "amazonUrl": "https://music.amazon.com/tracks/B0G844SQNW",
    "lyricsPreview": [
      "Shh, The sea is soft tonight",
      "Shh, Flow drifting in the light",
      "Soft winds circle, low and slow",
      "Shaa-sway where the quiet blows"
    ],
    "lyricsFull": "Shhh\nThe sea is soft tonight\nSssh\nFlow drifting in the light\nSoft winds circle, low and slow\nShaa-sway where the quiet blows\n\nShhh\nThe air moves round your face\nSiiih-sigh in a gentle pace\nSlow breeze rising, slow breeze fall\nShhh-around you, covering all\n\nShhh\nYou're safe in this sound\nSoft waves rolling all around\nShhh\nThe hush that holds you tight\nSteady seas through the silent night\n\nShhh\nSlow air... drifting near\nShhh\nSoft wind... always here",
    "educationalBenefits": [
      {
        "title": "Calming Reflex",
        "description": "Activates the calming reflex in infants through rhythmic shushing."
      },
      {
        "title": "Sleep Induction",
        "description": "Helps induce sleep states in fussy or overtired babies."
      },
      {
        "title": "Womb Association",
        "description": "Mimics sounds heard in utero for comfort and familiarity."
      },
      {
        "title": "Parent Support",
        "description": "Provides consistent shushing when parents need a break."
      }
    ],
    "artistNote": "I interviewed parents from different cultures and found that shushing is universal. This track combines that ancient wisdom with gentle musical elements for modern parents who need a break from constant shushing.",
    "relatedTracks": [
      12,
      13,
      15
    ],
    "seo": {
      "title": "The Sacred Shush | Baby Shusher Sound | Sleep Aid | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Sacred-Shush.webp",
      "keywords": "baby shusher, shushing sound, baby sleep aid, white noise for babies, infant calming, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/sacred-shush-baby-shusher",
      "description": "Traditional shushing technique combined with soft melodies. Calms fussy babies and promotes sleep. Perfect for ages 0-1."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/sacred-shush-baby-shusher#recording",
      "name": "The Sacred Shush | Baby Shusher Sound",
      "url": "https://alybouchnak.com/track/sacred-shush-baby-shusher",
      "duration": "PT3M05S",
      "genre": "Children's Sleep, White Noise",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2509998",
      "description": "Based on the traditional \"shushing\" technique used by parents worldwide, this track combines gentle shushing sounds with soft melodies to calm fussy babies.",
      "image": "https://alybouchnak.com/images/The-Sacred-Shush.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/91bcb466-41b6-407d-8f26-a435b0dceba2"
      ]
    },
    "musicbrainzRecordingId": "91bcb466-41b6-407d-8f26-a435b0dceba2",
    "musicbrainzUrl": "https://musicbrainz.org/recording/91bcb466-41b6-407d-8f26-a435b0dceba2",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 5,
    "slug": "the-wise-mice",
    "title": "The Wise Mice (Memory Game)",
    "subtitle": "Cumulative memory song for cognitive skills (Ages 2–6)",
    "description": "A cumulative memory song that enhances sequencing and cognitive skills. Children repeat growing sequences of mouse actions, building working memory.",
    "coverImage": "/images/the-wise-mice-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-02-11",
    "duration": "2:20",
    "bpm": 115,
    "genre": "Children's Music",
    "ageRange": "2-6 years",
    "mood": "Playful",
    "routine": "Learning",
    "isrc": "GX89G2624756",
    "upc": "5063907926106",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/3McW2hD8aFsXOx6pcru9IW",
    "appleMusicUrl": "https://music.apple.com/us/song/the-wise-mice-memory-game/1877091609",
    "youtubeUrl": "https://youtu.be/QHI7vPGAgY4",
    "amazonUrl": "https://music.amazon.com/tracks/B0GN4CFSLX",
    "otherUrl": "https://push.fm/fl/the-wise-mice",
    "lyricsPreview": [
      "Did you see the dog that woofed",
      "That chased the cat that meowed",
      "That scared the mice so wise",
      "That nibbled the bag of rice",
      "That I won as a prize?"
    ],
    "lyricsFull": "Did you see the wise mice\nNibbled the bag of rice\nThat I won as a prize?\n\nDid you see the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the dog that woofed\nThat chased the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the stick that hit\nThat hit the dog that woofed\nThat chased the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the fire that burned\nThat burned the stick that hit\nThat hit the dog that woofed\nThat chased the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the water that splashed\nThat put out the fire that burned\nThat burned the stick that hit\nThat hit the dog that woofed\nThat chased the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the cow that mooed\nThat drank the water that splashed\nThat put out the fire that burned\nThat burned the stick that hit\nThat hit the dog that woofed\nThat chased the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see\nThe cow that mooed\nThat drank the water that splashed\nThat put out the fire that burned\nThat burned the stick that hit\n(Woof)\nThat chased the cat that meowed\nThat scared the mice so wise\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the wise mice\nThat nibbled the bag of rice\nThat I won as a prize?\n\nDid you see the wise mice?\nDid you see the wise mice?\n\nDid you see the wise mice?",
    "educationalBenefits": [
      {
        "title": "Working Memory",
        "description": "Builds capacity to hold and manipulate information in short-term memory."
      },
      {
        "title": "Sequencing Skills",
        "description": "Develops understanding of order and patterns."
      },
      {
        "title": "Cognitive Flexibility",
        "description": "Practices switching between remembering and adding new information."
      }
    ],
    "artistNote": "Memory games are powerful tools for cognitive development. I created this cumulative song to make working memory training feel like play rather than work.",
    "relatedTracks": [
      9,
      2,
      10
    ],
    "seo": {
      "title": "The Wise Mice | Memory Game Song | Cognitive Development | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/the-wise-mice-cover.webp",
      "keywords": "memory game song, cognitive development music, sequencing song, educational kids music, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/the-wise-mice",
      "description": "Cumulative memory song for kids ages 2-6. Build working memory and sequencing skills through playful mouse actions."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/the-wise-mice#recording",
      "name": "The Wise Mice (Memory Game)",
      "url": "https://alybouchnak.com/track/the-wise-mice",
      "duration": "PT2M20S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-02-11",
      "isrcCode": "GX89G2624756",
      "description": "A cumulative memory song that enhances sequencing and cognitive skills. Children repeat growing sequences of mouse actions, building working memory.",
      "image": "https://alybouchnak.com/images/the-wise-mice-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/512854cf-fd9f-428e-9834-47772bf71be3"
      ]
    },
    "musicbrainzRecordingId": "512854cf-fd9f-428e-9834-47772bf71be3",
    "musicbrainzUrl": "https://musicbrainz.org/recording/512854cf-fd9f-428e-9834-47772bf71be3",
    "isStandaloneRelease": false
  },
  {
    "id": 8,
    "slug": "nanny-papa",
    "title": "Nanny & Papa (Funny Bunny Family)",
    "subtitle": "Heartwarming family celebration song (Ages 2–6)",
    "description": "A heartwarming celebration of grandparent relationships. This song honors the special bond between children and their Nanny and Papa through joyful lyrics and warm melodies.",
    "coverImage": "/images/nanny-and-papa-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-02-11",
    "duration": "2:34",
    "bpm": 90,
    "genre": "Nursery Rhymes",
    "ageRange": "2-6 years",
    "mood": "Joyful",
    "routine": "Celebration",
    "isrc": "GXBDS2573588",
    "upc": "5063907265434",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/7hvodloW3JqfVKI4yJLQT6",
    "appleMusicUrl": "https://music.apple.com/us/song/nanny-papa-funny-bunny-family/1870774446",
    "youtubeUrl": "https://youtu.be/PKQHTPmkmVY",
    "amazonUrl": "https://music.amazon.com/tracks/B0GJTMS9YS",
    "otherUrl": "https://push.fm/fl/nanny-and-papa",
    "lyricsPreview": [
      "Nanny, Papa, sing with me",
      "Funny-bunny family!",
      "Giggles jumping one-two-three",
      "Love is all we ever see",
      "Nanny, Papa, hold me tight",
      "Shiny smiles like morning light",
      "Cuddles make the world feel right—",
      "My sweet family day and night"
    ],
    "lyricsFull": "Nanny is my granny\nAny tiny funny bunny\nI just want she buy to me\n\nNanny is a canny\nMany money, shiny penny\nCalls me honey—cute as can be\n\nNanny, Papa, sing with me\nFunny-bunny family!\nGiggles jumping one-two-three\nLove is all we ever see\n\nNanny, Papa, hold me tight\nShiny smiles like morning light\nCuddles make the world feel right—\nMy sweet family day and night\n\nPapa is my hero\nLifts me high from one to zero\nSpins me 'round so full of glee\n\nPapa's strong and steady\nHugs are warm and always ready\nKeeps me safe as safe can be\n\nNanny, Papa, sing with me\nFunny-bunny family!\nGiggles jumping one-two-three\nLove is all we ever see\n\nNanny is my granny\nAny tiny funny bunny\nI just want she buy to me\n\nNanny is a canny\nMany money, shiny penny\nCalls me honey—cute as can be\n\nTick-tock, tick-tock, bedtime near\nEveryone I love is here\nSnuggle close and have no fear\nWhisper dreams into my ear\n\nNanny, Papa, sing with me\nFunny-bunny family!\nGiggles jumping one-two-three\nLove is all we ever see\n\nNanny, Papa, hold me tight\nShiny smiles like morning light\nCuddles make the world feel right—\nMy sweet family day and night\n\nNighty-night, my family\nFunny-bunny family",
    "educationalBenefits": [
      {
        "title": "Family Bonds",
        "description": "Strengthens emotional connections with extended family members."
      },
      {
        "title": "Intergenerational Love",
        "description": "Celebrates the unique grandparent-grandchild relationship."
      },
      {
        "title": "Emotional Expression",
        "description": "Encourages expressing love and gratitude for family."
      }
    ],
    "artistNote": "Grandparents hold such a special place in children's hearts. This song is my tribute to the Nannys and Papas who shower their grandchildren with unconditional love.",
    "relatedTracks": [
      2,
      6,
      20
    ],
    "seo": {
      "title": "Nanny & Papa | Grandparent Song | Family Love | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/nanny-and-papa-cover.webp",
      "keywords": "grandparent song, nanny papa song, family love song, grandparents day song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/nanny-papa",
      "description": "Heartwarming song celebrating grandparent relationships. Perfect for honoring Nanny and Papa bonds with children."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/nanny-papa#recording",
      "name": "Nanny & Papa (Funny Bunny Family)",
      "url": "https://alybouchnak.com/track/nanny-papa",
      "duration": "PT2M34S",
      "genre": "Nursery Rhymes",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-02-11",
      "isrcCode": "GXBDS2573588",
      "description": "A heartwarming celebration of grandparent relationships. This song honors the special bond between children and their Nanny and Papa through joyful lyrics and warm melodies.",
      "image": "https://alybouchnak.com/images/nanny-and-papa-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/4ed7ee9b-2f8c-4371-9ca1-17f849a4904d"
      ]
    },
    "musicbrainzRecordingId": "4ed7ee9b-2f8c-4371-9ca1-17f849a4904d",
    "musicbrainzUrl": "https://musicbrainz.org/recording/4ed7ee9b-2f8c-4371-9ca1-17f849a4904d",
    "isStandaloneRelease": false
  },
  {
    "id": 24,
    "slug": "brave-hello",
    "title": "Brave Hello",
    "subtitle": "A Social-Emotional song for greetings and confidence (Ages 2–6)",
    "description": "Helping little ones find their (Brave Hello) This track uses a gentle but bouncy rhythm to teach toddlers how to greet others with confidence, making social transitions easier for both kids and parents.",
    "coverImage": "/images/Brave-Hello--Aly-Bouchnak-Cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-05-22",
    "duration": "2:42",
    "bpm": 122,
    "genre": "Children's Music",
    "ageRange": "4-8 years",
    "mood": "Upbeat",
    "routine": "Transition",
    "isrc": "GX38U2681607",
    "upc": "5063958741116",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/67icq0dHJrVVPY8G1Lig2w",
    "appleMusicUrl": "https://music.apple.com/us/song/brave-hello/1893407756",
    "youtubeUrl": "https://youtu.be/t5_lPS6o2aA",
    "amazonUrl": "https://amazon.com/music/player/albums/B0GX76998P?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_o2DPX2ouM4hAU30N0TPkfajyp",
    "otherUrl": "https://push.fm/fl/brave-hello",
    "lyricsPreview": [
      "Deep breath in, and a smile so wide",
      "I’ve got my 'Brave Hello' inside",
      "Wave your hand, and say it clear"
    ],
    "lyricsFull": "Deep breath in, and a smile so wide\nI’ve got my 'Brave Hello' inside\nWave your hand, and say it clear\nI’m so happy to be here!\n\nSometimes I feel a little shy\nWhen a new friend passes by\nBut I remember what to do\nI say 'Hello! How are you?'\n\nBrave Hello, Brave Hello\nWatch my confidence start to grow\nBrave Hello, Brave Hello\nEverywhere that I may go\n\nTo my teacher, to my friend\nOn the love, we can depend\nWith a wave and a happy face\nI feel brave in every place!",
    "educationalBenefits": [
      {
        "title": "Social Confidence",
        "description": "Models positive greeting behaviors to reduce social anxiety."
      },
      {
        "title": "Emotional Regulation",
        "description": "Uses deep breathing cues to help children manage 'shyness' or jitters."
      },
      {
        "title": "Communication Skills",
        "description": "Encourages clear verbal and non-verbal (waving) communication."
      }
    ],
    "artistNote": "I wrote 'Brave Hello' to be a 'pocket-tool' for parents. Meeting new people can be scary for a 4-year-old, so I wanted to give them a catchy rhythm they can hum to feel brave during those first-day-of-school moments.",
    "relatedTracks": [
      8,
      11,
      7
    ],
    "seo": {
      "title": "Brave Hello | Social-Emotional Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/Brave-Hello--Aly-Bouchnak-Cover.webp",
      "keywords": "social-emotional song, brave hello, toddler music, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/brave-hello",
      "description": "Helping little ones find their (Brave Hello) This track uses a gentle but bouncy rhythm to teach toddlers how to greet others with confidence, making social transitions easier for both kids and parents."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/brave-hello#recording",
      "name": "Brave Hello",
      "url": "https://alybouchnak.com/track/brave-hello",
      "duration": "PT2M42S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-05-22",
      "isrcCode": "GX38U2681607",
      "description": "Helping little ones find their (Brave Hello) This track uses a gentle but bouncy rhythm to teach toddlers how to greet others with confidence, making social transitions easier for both kids and parents.",
      "image": "https://alybouchnak.com/images/Brave-Hello--Aly-Bouchnak-Cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/74d640fd-0be5-4704-b0ae-8363d6c47f7b"
      ]
    },
    "musicbrainzRecordingId": "74d640fd-0be5-4704-b0ae-8363d6c47f7b",
    "musicbrainzUrl": "https://musicbrainz.org/recording/74d640fd-0be5-4704-b0ae-8363d6c47f7b",
    "isStandaloneRelease": false
  },
  {
    "id": 2,
    "slug": "pet-pop-animal-song",
    "title": "Pet-Pop | The Animal Song",
    "subtitle": "Fun pet animal movement song (Ages 2–6)",
    "description": "A lively song about different pets and their sounds, encouraging children to mimic animal movements and sounds. Perfect for pet-themed activities and learning about domestic animals.",
    "coverImage": "/images/pet-pop-animal-song-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2025-12-19",
    "duration": "2:10",
    "bpm": 128,
    "genre": "Children's Music, Pop, Nursery Rhymes",
    "ageRange": "2-6 years",
    "mood": "Playful",
    "routine": "Playtime",
    "isrc": "GXHZG2515365",
    "upc": "5063863307490",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/4hEpXU03NdZQYmv456JoiI",
    "appleMusicUrl": "https://music.apple.com/us/song/pet-pop-the-animal-song/1857066272",
    "youtubeUrl": "https://youtu.be/enNB5x7nT7M",
    "amazonUrl": "https://music.amazon.com/tracks/B0G4ND7L97",
    "otherUrl": "https://push.fm/fl/pet-pop",
    "lyricsPreview": [
      "My doggie make a sound goes woof woof woof",
      "My doggie likes to run goes run run run",
      "All day long",
      "My kitty make a sound goes meow meow meow",
      "My kitty likes to sleep goes shh shh shh",
      "All day long"
    ],
    "lyricsFull": "My doggie make a sound goes woof woof woof\nWoof woof woof\nWoof woof woof\nMy doggie likes to run goes run run run\nAll day long\n\nMy kitty make a sound goes meow meow meow\nMeow meow meow\nMeow meow meow\nMy kitty likes to sleep goes shh shh shh\nAll day long\n\nMy ducky make a sound goes quack quack quack\nQuack quack quack\nQuack quack quack\nMy ducky likes to go goes splash splash splash\nAll day long\n\nMy birdie make a sound goes tweet tweet tweet\nTweet tweet tweet\nTweet tweet tweet\nMy birdie likes to fly goes up up up\nAll day long\n\nMy cow make a sound goes moo moo moo\nMoo moo moo\nMoo moo moo\nMy cow likes to eat goes munch munch munch\nAll day long\n\nMy doggie make a sound goes woof woof woof\nWoof woof woof\nWoof woof woof\nMy doggie likes to run goes run run run\nAll day long\n\nMy friends make sounds goes meow meow meow\nQuack quack quack\nTweet tweet tweet\nMoo moo moo\nAll day long",
    "educationalBenefits": [
      {
        "title": "Animal Recognition",
        "description": "Helps children learn about different pets and their characteristic sounds."
      },
      {
        "title": "Sound Association",
        "description": "Builds understanding of animal sounds and their corresponding pets."
      },
      {
        "title": "Motor Skills",
        "description": "Develops coordination through animal movement imitation activities."
      },
      {
        "title": "Social Skills",
        "description": "Encourages group participation and shared animal role-play experiences."
      }
    ],
    "artistNote": "This song came from observing how fascinated children are by pets. I wanted to create something that celebrates the special bond between kids and their furry (or feathery, or scaly) friends.",
    "relatedTracks": [
      10,
      4,
      11
    ],
    "seo": {
      "title": "Pet-Pop | The Animal Song | Kids Pet Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/pet-pop-animal-song-cover.webp",
      "keywords": "pet song, animal sounds for kids, dog cat song, kids animal song, pet animal sounds, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/pet-pop-animal-song",
      "description": "Learn pet animal sounds with this fun movement song for kids ages 2-6. Perfect for pet-themed activities and learning about domestic animals."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/pet-pop-animal-song#recording",
      "name": "Pet-Pop | The Animal Song",
      "url": "https://alybouchnak.com/track/pet-pop-animal-song",
      "duration": "PT2M10S",
      "genre": "Children's Music, Pop, Nursery Rhymes",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2025-12-19",
      "isrcCode": "GXHZG2515365",
      "description": "A lively song about different pets and their sounds, encouraging children to mimic animal movements and sounds. Perfect for pet-themed activities and learning about domestic animals.",
      "image": "https://alybouchnak.com/images/pet-pop-animal-song-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/244d822b-9cf6-4997-bec2-39b8c6c346e0"
      ]
    },
    "musicbrainzRecordingId": "244d822b-9cf6-4997-bec2-39b8c6c346e0",
    "musicbrainzUrl": "https://musicbrainz.org/recording/244d822b-9cf6-4997-bec2-39b8c6c346e0",
    "isStandaloneRelease": true,
    "releaseGroupId": "14966f0b-0fe8-417a-b936-0c5247de62b9",
    "releaseType": "Single"
  },
  {
    "id": 18,
    "slug": "liquid-room-brown-noise-womb",
    "title": "The Liquid Room | Brown Noise Womb Sound",
    "subtitle": "Womb-like brown noise sleep aid (Ages 0–1)",
    "description": "Recreates the familiar sounds of the womb with brown noise and liquid-like frequencies, providing newborns with the comforting sounds they heard before birth.",
    "coverImage": "/images/The-Liquid-Room.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "3:40",
    "bpm": 74,
    "ageRange": "0-4 years",
    "mood": "Sleep",
    "routine": "Bedtime",
    "isrc": "GXJ2E2518383",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/3rUZ2E4FbIOUsrofXfjeta",
    "appleMusicUrl": "https://music.apple.com/us/song/the-liquid-room-brown-noise-womb-sound/1862214093",
    "youtubeUrl": "https://youtu.be/4yIbfJahJSc",
    "amazonUrl": "https://music.amazon.com/tracks/B0G83LCQWV",
    "lyricsPreview": [
      "(instrumental)"
    ],
    "lyricsFull": "(instrumental)",
    "educationalBenefits": [
      {
        "title": "Womb Comfort",
        "description": "Recreates familiar prenatal auditory environment for newborns."
      },
      {
        "title": "Noise Masking",
        "description": "Blocks out disruptive environmental sounds for better sleep."
      },
      {
        "title": "Transition Support",
        "description": "Helps newborns adjust to life outside the womb."
      },
      {
        "title": "Calming Reflex",
        "description": "Triggers natural calming responses through familiar frequencies."
      }
    ],
    "artistNote": "I studied recordings from inside the womb and worked with sound engineers to recreate those exact frequencies. For newborns, this is not just music, it is coming home.",
    "relatedTracks": [
      12,
      14,
      17
    ],
    "seo": {
      "title": "The Liquid Room | Brown Noise Womb Sound | Newborn Sleep | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Liquid-Room.webp",
      "keywords": "womb sounds, brown noise for babies, newborn sleep aid, prenatal sound recreation, infant white noise, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/liquid-room-brown-noise-womb",
      "description": "Womb-like brown noise for newborns. Recreates prenatal sounds for comfort and better sleep. Perfect for ages 0-1."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/liquid-room-brown-noise-womb#recording",
      "name": "The Liquid Room | Brown Noise Womb Sound",
      "url": "https://alybouchnak.com/track/liquid-room-brown-noise-womb",
      "duration": "PT3M40S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2518383",
      "description": "Recreates the familiar sounds of the womb with brown noise and liquid-like frequencies, providing newborns with the comforting sounds they heard before birth.",
      "image": "https://alybouchnak.com/images/The-Liquid-Room.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/af47ff62-aa8b-4c4a-b1ba-2192a0a3fc54"
      ]
    },
    "musicbrainzRecordingId": "af47ff62-aa8b-4c4a-b1ba-2192a0a3fc54",
    "musicbrainzUrl": "https://musicbrainz.org/recording/af47ff62-aa8b-4c4a-b1ba-2192a0a3fc54",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 21,
    "slug": "wheels-on-the-bus-party-ride",
    "title": "The Wheels on the Bus (Party Ride)",
    "subtitle": "Transportation movement song (Ages 2–6)",
    "description": "An energetic party version of the classic \"The Wheels on the Bus\" with modern beats and fun sound effects that get children moving and singing about bus adventures.",
    "coverImage": "/images/The-Wheels-on-the-Bus--Party-Ride.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-03-27",
    "duration": "2:19",
    "bpm": 124,
    "genre": "Kids Pop",
    "ageRange": "2-6 years",
    "mood": "Energetic",
    "routine": "Movement",
    "isrc": "GX8LD2630428",
    "upc": "5063907564377",
    "album": "The Bloom's House: Party Classics",
    "albumUrl": "/album/the-blooms-house-classics-party",
    "spotifyUrl": "https://open.spotify.com/track/0tVC0lMX5AbXlFXJFMr0h1",
    "appleMusicUrl": "https://music.apple.com/eg/song/the-wheels-on-the-bus-party-ride/1882443457",
    "youtubeUrl": "https://youtu.be/pyIb7Cbgs9M",
    "amazonUrl": "https://music.amazon.ca/tracks/B0GRCQ598V",
    "otherUrl": "https://push.fm/fl/the-wheels-on-the-bus-party-ride-aly-bouchnak",
    "lyricsPreview": [
      "The wheels on the bus go round and round",
      "Round and round, round and round",
      "The wheels on the bus go round and round",
      "All through the town"
    ],
    "lyricsFull": "The Party Bus is here!\nI have a ticket for you... and you... and you!\nCome on inside!\nLet's roll!\n\nThe wheels on the bus go round and round\nRound and round, round and round\nThe wheels on the bus go round and round\nAll through the town!\n(Roll your hands!)\n\nThe wipers on the bus go Swish, Swish, Swish\nSwish, Swish, Swish!\nSwish, Swish, Swish!\nThe wipers on the bus go Swish, Swish, Swish\nAll through the town!\n(Side to side!)\n\nWe are riding on the bus!\n(Yeah!)\nIt’s a party just for us!\n(Woo!)\nThe sun is shining down...\nAll through the town!\n(Yay!)\n\nThe horn on the bus goes Beep, Beep, Beep\nBeep, Beep, Beep!\nBeep, Beep, Beep!\nThe horn on the bus goes Beep, Beep, Beep\nAll through the town!\n(Make some noise!)\n\nThe people on the bus go Up and Down!\n(Jump Up!)\nUp and Down!\n(Get Low!)\nUp and Down!\n(Jump Up!)\nThe people on the bus go Up and Down\nAll through the town!\n\nWe are stopped at a red light\n(Shhh...)\nWho is driving the bus?\nIs it a Bear?\n(No!)\nIs it a Cat?\n(No!)\nIt's the DJ!\nAnd the Driver on the bus says...\nEVERYBODY DANCE!\n\n(Go Bus! Go Bus! Go Bus!)\n(Wiggle your wheels!)\n\nThe wheels on the bus go round and round!\n(Round and round!)\nWe are here!\n(Ding Dong!)\nThanks for the ride!",
    "educationalBenefits": [
      {
        "title": "Transportation Awareness",
        "description": "Teaches children about buses and transportation concepts."
      },
      {
        "title": "Sound Effects",
        "description": "Develops understanding of vehicle sounds through repetition."
      },
      {
        "title": "Movement Coordination",
        "description": "Encourages physical actions matching song lyrics."
      },
      {
        "title": "Sequencing Skills",
        "description": "Builds understanding of patterns through verse repetition."
      }
    ],
    "artistNote": "I remember doing all the hand motions to this song as a kid. I wanted to keep that interactive spirit but add beats that make both kids and parents want to dance together.",
    "relatedTracks": [
      3,
      4,
      5
    ],
    "seo": {
      "title": "The Wheels on the Bus (Party Ride) | Kids Transportation Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Wheels-on-the-Bus--Party-Ride.webp",
      "keywords": "wheels on the bus, transportation song for kids, bus song, kids vehicle song, toddler movement song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/wheels-on-the-bus-party-ride",
      "description": "Energetic party version of the classic bus song. Kids learn vehicle sounds while dancing to modern beats. Perfect for ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/wheels-on-the-bus-party-ride#recording",
      "name": "The Wheels on the Bus (Party Ride)",
      "url": "https://alybouchnak.com/track/wheels-on-the-bus-party-ride",
      "duration": "PT2M19S",
      "genre": "Kids Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Party Classics",
        "@id": "https://alybouchnak.com/album/the-blooms-house-classics-party"
      },
      "datePublished": "2026-03-27",
      "isrcCode": "GX8LD2630428",
      "description": "An energetic party version of the classic \"The Wheels on the Bus\" with modern beats and fun sound effects that get children moving and singing about bus adventures.",
      "image": "https://alybouchnak.com/images/The-Wheels-on-the-Bus--Party-Ride.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/74c99441-ad72-47a9-b7e8-9d4d2385c5a9"
      ]
    },
    "musicbrainzRecordingId": "74c99441-ad72-47a9-b7e8-9d4d2385c5a9",
    "musicbrainzUrl": "https://musicbrainz.org/recording/74c99441-ad72-47a9-b7e8-9d4d2385c5a9",
    "isStandaloneRelease": true,
    "releaseGroupId": "977c93bd-3c32-48e7-a90f-d92adc5e78cf",
    "releaseType": "Single"
  },
  {
    "id": 11,
    "slug": "zakzooka-the-bear",
    "title": "Zakzooka The Bear",
    "subtitle": "Friendly bear adventure song (Ages 2–6)",
    "description": "An adventurous song about Zakzooka the bear and his forest friends, teaching about bears, friendship, and woodland animals through storytelling.",
    "coverImage": "/images/Zakzooka-The-Bear--Aly-Bouchnak.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-05-13",
    "duration": "2:21",
    "bpm": 124,
    "genre": "Children's Music",
    "ageRange": "2-6 years",
    "mood": "Joyful",
    "routine": "Playtime",
    "isrc": "GX8LD2691082",
    "upc": "5063941025018",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/6jEWDrYSdLa01onxvHMsIA",
    "appleMusicUrl": "https://music.apple.com/au/song/zakzooka-the-bear/1884963800",
    "youtubeUrl": "https://youtu.be/OfhWCsIOOb4?si=HWS6_eNhc4dnM4-1",
    "amazonUrl": "https://music.amazon.ca/tracks/B0GSH3NPJG",
    "otherUrl": "https://push.fm/fl/zakzooka-the-bear",
    "lyricsPreview": [
      "Zakzooka is a dizzy, whizzy, fuzzy bear",
      "He has a wiggly tummy and messy, messy hair!",
      "He eats the yummy food, he is always in a mood",
      "For fishy, mushy, sushi... it is so good!",
      "Zak, Zak, Zak, Zak Zak, Zak, Zoo-ooo! (We love you!)",
      "Zak, Zak, Zak, Zak Zak, Zak, Zoo-Kaa! (He's the bear!)"
    ],
    "lyricsFull": "(Roar!)\nWho is that bear?\n(It's Zakzooka!)\nLet's go!\n\nZakzooka is a dizzy, whizzy, fuzzy bear\nHe has a wiggly tummy and messy, messy hair!\n\nHe eats the yummy food, he is always in a mood\nFor fishy, mushy, sushi... it is so good!\n(Yum, yum, yum!)\n\nZak, Zak, Zak, Zak\nZak, Zak, Zoo-ooo!\n(We love you!)\nZak, Zak, Zak, Zak\nZak, Zak, Zoo-Kaa!\n(He's the bear!)\nZak, Zak, Zak, Zak\nZak, Zak, Zoo-ooo!\nZak-Zoo-Ka!\n\nHe has no fear, he flies up in the air\n(Fly, fly, fly!)\nHe swims inside the water, splashing everywhere\n(Splash, splash, splash!)\nNow stomp your feet like a big fuzzy bear\n(Stomp! Stomp!)\nAnd roar like Zakzooka if you dare!\n(ROAR!)\n\nAre you ready to roar?\n(Yeah!)\nAre you ready for more?\n(Let's go!)\n\nZak, Zak, Zak, Zak\nZak, Zak, Zoo-ooo!\n(We love you!)\nZak, Zak, Zak, Zak\nZak, Zak, Zoo-Kaa!\n(He's the bear!)\nZak, Zak, Zak, Zak\nZak, Zak, Zoo-ooo!\nZak-Zoo-Ka!\n\nFishy, mushy, sushi!\n(Sushi!)\nFishy, mushy, sushi!\n(Sushi!)\nDizzy, whizzy, fuzzy!\n(Fuzzy!)\nWho is the bear?\n(Zakzooka!)\n\nZak, Zak, Zoo-ooo...\nZak, Zak, Zoo-Kaa...\n(Bye bye bear!)",
    "educationalBenefits": [
      {
        "title": "Storytelling Skills",
        "description": "Develops narrative understanding through song storytelling."
      },
      {
        "title": "Friendship Values",
        "description": "Teaches about friendship and helping others."
      },
      {
        "title": "Forest Animals",
        "description": "Introduces children to woodland creatures and their habitats."
      },
      {
        "title": "Character Development",
        "description": "Builds understanding of personality traits through Zakzooka."
      }
    ],
    "artistNote": "Creating Zakzooka as a character was so much fun. I wanted a bear who was gentle, adventurous, and always ready to help friends. Kids need heroes they can relate to!",
    "relatedTracks": [
      23,
      1,
      10
    ],
    "seo": {
      "title": "Zakzooka The Bear | Kids Forest Adventure Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/Zakzooka-The-Bear--Aly-Bouchnak.webp",
      "keywords": "bear song for kids, forest adventure song, Zakzooka, woodland animals song, kids story song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/zakzooka-the-bear",
      "description": "Adventurous bear song teaching friendship and forest animals. Follow Zakzooka through woodland adventures. Ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/zakzooka-the-bear#recording",
      "name": "Zakzooka The Bear",
      "url": "https://alybouchnak.com/track/zakzooka-the-bear",
      "duration": "PT2M21S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-05-13",
      "isrcCode": "GX8LD2691082",
      "description": "An adventurous song about Zakzooka the bear and his forest friends, teaching about bears, friendship, and woodland animals through storytelling.",
      "image": "https://alybouchnak.com/images/Zakzooka-The-Bear--Aly-Bouchnak.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/e210ac04-fd05-4f99-be7c-e6bf52aba4ab"
      ]
    },
    "musicbrainzRecordingId": "e210ac04-fd05-4f99-be7c-e6bf52aba4ab",
    "musicbrainzUrl": "https://musicbrainz.org/recording/e210ac04-fd05-4f99-be7c-e6bf52aba4ab",
    "isStandaloneRelease": true,
    "releaseGroupId": "827dee41-2999-4c68-9532-5f659f891988",
    "releaseType": "Single"
  },
  {
    "id": 13,
    "slug": "pendulum-rocking-lullaby",
    "title": "The Pendulum | Rocking Lullaby for Baby",
    "subtitle": "Soothing rocking motion song (Ages 0–2)",
    "description": "A gentle lullaby with rhythmic pendulum-like melodies that mimic the natural rocking motion, perfect for calming babies and promoting deep sleep.",
    "coverImage": "/images/The-Pendulum.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "3:10",
    "bpm": 69,
    "genre": "Children's Lullabies, Infant Sleep",
    "ageRange": "0-2 years",
    "mood": "Soothing",
    "routine": "Bedtime",
    "isrc": "GXJ2E2572277",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/44dRcJxlSugjiuDlS26t5R",
    "appleMusicUrl": "https://music.apple.com/us/song/the-pendulum-rocking-lullaby-for-baby/1862214088",
    "youtubeUrl": "https://youtu.be/2qDoKkWon4Q",
    "amazonUrl": "https://music.amazon.com/tracks/B0G84FNPMC",
    "lyricsPreview": [
      "Back and forth... we sway so slow",
      "Moving soft... from high to low",
      "Side to side... the quiet air",
      "Cradle swing... you're resting there"
    ],
    "lyricsFull": "Back and forth... we sway so slow\nMoving soft... from high to low\nSide to side... the quiet air\nCradle swing... you're resting there\n\nLeft to right... the night is warm\nSteady waves... a gentle form\nSlow we drift... with every roll\nSoft and low... your settling soul\n\nBack and forth... high to low\nHere we swing... in an easy flow\nRow by row... the moments glide\nYou and me... side to side\n\n(Slow and low)\nSlow and low... we drift again\n(We drift again)\n(Back and forth)\nBack and forth... like a tender wind\nSide to side... in a peaceful bend",
    "educationalBenefits": [
      {
        "title": "Sensory Development",
        "description": "Supports vestibular system development through rhythmic patterns."
      },
      {
        "title": "Sleep Association",
        "description": "Creates positive sleep associations with calming music."
      },
      {
        "title": "Rhythm Recognition",
        "description": "Develops internal sense of rhythm and timing."
      },
      {
        "title": "Calm Transition",
        "description": "Helps babies transition from alert to sleep states."
      }
    ],
    "artistNote": "I researched how rocking motion affects infant brain development and created this song to mimic that natural soothing rhythm. The pendulum metaphor represents both the physical rocking and the gentle passage into sleep.",
    "relatedTracks": [
      12,
      14,
      15
    ],
    "seo": {
      "title": "The Pendulum | Rocking Lullaby for Baby | Sleep Music | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Pendulum.webp",
      "keywords": "rocking lullaby, baby sleep song, infant sleep music, pendulum sleep aid, gentle rocking song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/pendulum-rocking-lullaby",
      "description": "Gentle rocking lullaby mimicking natural motion. Rhythmic melodies calm babies and promote deep sleep. Perfect for ages 0-2."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/pendulum-rocking-lullaby#recording",
      "name": "The Pendulum | Rocking Lullaby for Baby",
      "url": "https://alybouchnak.com/track/pendulum-rocking-lullaby",
      "duration": "PT3M10S",
      "genre": "Children's Lullabies, Infant Sleep",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2572277",
      "description": "A gentle lullaby with rhythmic pendulum-like melodies that mimic the natural rocking motion, perfect for calming babies and promoting deep sleep.",
      "image": "https://alybouchnak.com/images/The-Pendulum.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/53151ab4-a873-4241-a0f6-203f2ec5a06e"
      ]
    },
    "musicbrainzRecordingId": "53151ab4-a873-4241-a0f6-203f2ec5a06e",
    "musicbrainzUrl": "https://musicbrainz.org/recording/53151ab4-a873-4241-a0f6-203f2ec5a06e",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 10,
    "slug": "duckie-song",
    "title": "The Duckie Song",
    "subtitle": "Animal adventure song (Ages 2–6)",
    "description": "A sweet and playful song about a little duck's adventures, perfect for teaching about ducks and water animals while encouraging imagination.",
    "coverImage": "/images/The-Duckie-Song-Aly-Bouchnak.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-05-01",
    "duration": "2:32",
    "bpm": 116,
    "genre": "Kids Pop",
    "ageRange": "4-8 years",
    "mood": "Upbeat",
    "routine": "Playtime",
    "isrc": "GX8LD2660078",
    "upc": "5063941614571",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/6vdJ4sQN6EUuVQ6iFwWfIe",
    "appleMusicUrl": "https://music.apple.com/us/song/the-duckie-song/1885087615",
    "youtubeUrl": "https://youtu.be/QITLXsVyW00",
    "amazonUrl": "https://music.amazon.com/tracks/B0GSH6NMTP",
    "otherUrl": "https://push.fm/fl/the-duckie-song",
    "lyricsPreview": [
      "The duckie is walking, ( See! Like dis! )",
      "She’s walking slowly, ( See! Like dis! )",
      "She keeps on quacking, ( Hear! Like dis! )",
      "Oh, how sweet she is, ( See! Like dis! )"
    ],
    "lyricsFull": "The duckie is walking, ( See! Like dis! )\nShe’s walking slowly, ( See! Like dis! )\nShe keeps on quacking, ( Hear! Like dis! )\nOh, how sweet she is, ( See! Like dis! )\n\nAnd She sing ( Singing! Like dis! )\n\nQuack quack quacky quack quack \nQuack quack quacky quack quack \n\nShe has a baby, ( Tiny! Like dis! )\nHis feet are so tiny, ( Tiny! Like dis! )\nHe runs behind her, ( See! Like dis! )\nOh, how sweet he is, ( See! Like dis! )\n\nAnd they sing, Singing! Like dis!\n\nQuack quack quacky quack quack \nQuack quack quacky quack quack \n\nHere comes Daddy Duck, ( Walks like dis! )\nHe spots the foxy, ( Hiding! Like dis! )\nHe puffs his chest out, ( Big! Like dis! )\nThe foxy runs away, ( Fast! Like dis! )\n\nHere come Gram and Gramps, ( See! Like dis! )\nThey walk with a stick, ( See! Like dis! )\nThey’re waddling slowly, ( Slowly! Like dis! )\nAnd quack along too, ( Quacking! Like dis! )\n\nAnd they all sing, ( Singing! Like dis! )\n\nQuack quack quacky quack quack \nQuack quack quacky quack quack \n\nThe duckie is walking, ( See! Like dis! )\nShe’s walking slowly, ( See! Like dis! )\nShe keeps on quacking, ( Hear! Like dis!)\nOh, how sweet she is, ( See! Like dis!)",
    "educationalBenefits": [
      {
        "title": "Animal Knowledge",
        "description": "Teaches children about ducks and their characteristics."
      },
      {
        "title": "Imaginative Play",
        "description": "Encourages creative storytelling and pretend play."
      },
      {
        "title": "Sound Recognition",
        "description": "Develops understanding of duck sounds and water themes."
      },
      {
        "title": "Nature Awareness",
        "description": "Introduces concepts of ponds, rain, and water environments."
      }
    ],
    "artistNote": "Watching ducks at a local pond with my nephew inspired this song. The way children connect with animals is magical, and I wanted to capture that wonder.",
    "relatedTracks": [
      23,
      1,
      11
    ],
    "seo": {
      "title": "The Duckie Song | Kids Water Animal Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Duckie-Song-Aly-Bouchnak.webp",
      "keywords": "duck song for kids, duckie song, water animal song, pond song, kids animal adventure, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/duckie-song",
      "description": "Sweet duck adventure song for kids. Learn about ducks and water animals through playful storytelling. Ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/duckie-song#recording",
      "name": "The Duckie Song",
      "url": "https://alybouchnak.com/track/duckie-song",
      "duration": "PT2M32S",
      "genre": "Kids Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-05-01",
      "isrcCode": "GX8LD2660078",
      "description": "A sweet and playful song about a little duck's adventures, perfect for teaching about ducks and water animals while encouraging imagination.",
      "image": "https://alybouchnak.com/images/The-Duckie-Song-Aly-Bouchnak.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/c3197bfd-5586-49f1-824b-4d8170304516"
      ]
    },
    "musicbrainzRecordingId": "c3197bfd-5586-49f1-824b-4d8170304516",
    "musicbrainzUrl": "https://musicbrainz.org/recording/c3197bfd-5586-49f1-824b-4d8170304516",
    "isStandaloneRelease": true,
    "releaseGroupId": "93eae2fb-9090-40d2-829c-76b0290e3bb3",
    "releaseType": "Single"
  },
  {
    "id": 9,
    "slug": "alphabet-song",
    "title": "The Alphabet Song",
    "subtitle": "Letter learning song (Ages 2–6)",
    "description": "A modern, upbeat version of the classic alphabet song that makes learning ABCs fun and engaging with contemporary beats and catchy melody.",
    "coverImage": "/images/The-Alphabet-Song--Aly-Bouchnak.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-04-15",
    "duration": "2:55",
    "bpm": 106,
    "genre": "Nursery Rhymes",
    "ageRange": "2-6 years",
    "mood": "Upbeat",
    "routine": "Learning",
    "isrc": "GX8LD2663207",
    "upc": "5063941576312",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/2qJzVLZpmILTOBfsDUjPvf",
    "appleMusicUrl": "https://music.apple.com/eg/song/the-alphabet-song-abc-song/1885054199",
    "youtubeUrl": "https://youtu.be/OGx3h0r52pQ",
    "amazonUrl": "#",
    "otherUrl": "https://push.fm/fl/the-alphabet-song-abc-song",
    "lyricsPreview": [
      "A is for apple, juicy and sweet",
      "B is for ball, bounce bounce your feet",
      "C is for cuddle, snuggle up tight",
      "D is for dream, sleep all night"
    ],
    "lyricsFull": "A, B, C, D\nCome and sing with me\n\nA is for apple, juicy and sweet\nB is for ball, bounce bounce your feet\nC is for cuddle, snuggle up tight\nD is for dream, sleep all night\n\nE is for earth, green and blue\nF is for family, me and you\nG is for garden, watch it grow\nH is for happy, say hello (Hello!)\n\nA B C D E F G\nH I J K L M N O P\nQ R S T U V\nW X Y and Z\nSinging with my family\n\nI is for ice cream, cold and yummy\nJ is for jump, wiggle your tummy\nK is for kiss on your cheek\nL is for love every week\n\nM is for music, dance around\nN is for night, quiet sound\nO is for ocean, splash and play\nP is for party, hip hooray (Yay!)\n\nA B C D E F G\nH I J K L M N O P\nQ R S T U V\nW X Y and Z\nSinging with my family\n\nQ is for quiet, go to sleep (Beep-beep-beep)\nR is for robot, beep-beep-beep\nS is for sunshine, shining bright\nT is for twinkle, starry light\n\nU is for up, touch the sky\nV is for island, playing hide\nW is for world, big and round\nX is for xylophone, happy sound\nY is for you, my best friend\nZ is for zoom, that's the end\n\nThat's the end\nA B C",
    "educationalBenefits": [
      {
        "title": "Letter Recognition",
        "description": "Teaches all 26 letters of the alphabet in order."
      },
      {
        "title": "Phonemic Awareness",
        "description": "Introduces letter-sound associations through examples."
      },
      {
        "title": "Memory Skills",
        "description": "Builds memorization through melodic repetition."
      },
      {
        "title": "Pre-Reading Skills",
        "description": "Establishes foundation for future reading and writing."
      }
    ],
    "artistNote": "I wanted to create an alphabet song that parents actually enjoy hearing on repeat. The modern beat keeps it fresh while maintaining the educational foundation.",
    "relatedTracks": [
      4,
      23,
      7
    ],
    "seo": {
      "title": "The Alphabet Song | ABC Learning Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Alphabet-Song--Aly-Bouchnak.webp",
      "keywords": "alphabet song, ABC song for kids, learn letters song, kids educational music, toddler alphabet, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/alphabet-song",
      "description": "Modern upbeat alphabet song for kids. Learn ABCs with fun beats and letter examples. Perfect for early literacy ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/alphabet-song#recording",
      "name": "The Alphabet Song",
      "url": "https://alybouchnak.com/track/alphabet-song",
      "duration": "PT2M55S",
      "genre": "Nursery Rhymes",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-04-15",
      "isrcCode": "GX8LD2663207",
      "description": "A modern, upbeat version of the classic alphabet song that makes learning ABCs fun and engaging with contemporary beats and catchy melody.",
      "image": "https://alybouchnak.com/images/The-Alphabet-Song--Aly-Bouchnak.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/bb66d33a-1e3b-4ec9-a2f4-4acfa373d0c5"
      ]
    },
    "musicbrainzRecordingId": "bb66d33a-1e3b-4ec9-a2f4-4acfa373d0c5",
    "musicbrainzUrl": "https://musicbrainz.org/recording/bb66d33a-1e3b-4ec9-a2f4-4acfa373d0c5",
    "isStandaloneRelease": true,
    "releaseGroupId": "d87d586b-40e9-43d1-86ae-57814f7cfe70",
    "releaseType": "Single"
  },
  {
    "id": 6,
    "slug": "the-yummy-spoon",
    "title": "The Yummy Spoon (Open Wide)",
    "subtitle": "Mealtime encouragement song for picky eaters (Ages 2–6)",
    "description": "A playful mealtime song that encourages trying new foods and makes eating fun. Perfect for reducing picky eating and creating positive mealtime associations.",
    "coverImage": "/images/the-yummy-spoon-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-03-11",
    "duration": "1:41",
    "bpm": 128,
    "genre": "Nursery Rhymes",
    "ageRange": "2-6 years",
    "mood": "Playful",
    "routine": "Mealtime",
    "isrc": "GX89G2661676",
    "upc": "5063906910496",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/4VJ293dOvhuyYnGiCCpjZA",
    "appleMusicUrl": "https://music.apple.com/gb/song/the-yummy-spoon-open-wide/1877228063",
    "youtubeUrl": "https://youtu.be/NpgZc4itpNs",
    "amazonUrl": "https://music.amazon.in/tracks/B0GN4L74ZX",
    "otherUrl": "https://push.fm/fl/the-yummy-spoon-mealtime-song",
    "lyricsPreview": [
      "Here comes the spoon, floating like a balloon",
      "Round and round the table, singing you a tune!",
      "Open wide, it's coming soon",
      "Zoom-zoom-zoom, the yummy spoon!",
      "Yummy, yummy, in my tummy",
      "Makes me giggle, bright and sunny!",
      "Yummy, yummy, food so funny",
      "Eat it up with Mummy!"
    ],
    "lyricsFull": "Ready? Are you ready?\nOne-two-three-four!\n\nRound and round\nOne-two-three-four!\n\nHere comes the spoon, floating like a balloon\nRound and round the table, singing you a tune!\nOpen wide, it's coming soon\nZoom-zoom-zoom, the yummy spoon!\n\nYummy, yummy, in my tummy\nMakes me giggle, bright and sunny!\nYummy, yummy, food so funny\nEat it up with Mummy!\n\nYummy, yummy, in my tummy\nMakes me giggle, bright and sunny!\nYummy, yummy, food so funny\nEat it up with Mummy!\n\nHere come the peas — crunchy and round\nRolling 'cross your plate, they bounce around!\nHere come the carrots — sweet and bright\nTake a bite and shine so bright!\n\nHere comes the airplane — zoom!\nRound the clouds and in your room!\nUp to the moon and back it flew\nLanding softly — boop on you!\n\nYummy, yummy, in my tummy\nMakes me laugh and feel so sunny!\nYummy, yummy, in my tummy\nI'm so strong with Mummy!\n\nYummy, yummy, in my tummy\nMakes me giggle, bright and sunny!\nYummy, yummy, food so funny",
    "educationalBenefits": [
      {
        "title": "Positive Mealtime",
        "description": "Creates joyful associations with eating and trying new foods."
      },
      {
        "title": "Nutrition Awareness",
        "description": "Introduces healthy food choices in a fun context."
      },
      {
        "title": "Cooperation",
        "description": "Encourages participation in family meal routines."
      }
    ],
    "artistNote": "As a parent, I know the struggle of mealtime battles. This song transforms eating from a chore into a playful adventure with the Yummy Spoon.",
    "relatedTracks": [
      3,
      10,
      11
    ],
    "seo": {
      "title": "The Yummy Spoon | Mealtime Song for Picky Eaters | Healthy Eating | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/the-yummy-spoon-cover.webp",
      "keywords": "mealtime song, picky eater song, healthy eating for kids, toddler mealtime, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/the-yummy-spoon",
      "description": "Playful mealtime song to encourage healthy eating. Perfect for reducing picky eating and making meals fun for toddlers."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/the-yummy-spoon#recording",
      "name": "The Yummy Spoon (Open Wide)",
      "url": "https://alybouchnak.com/track/the-yummy-spoon",
      "duration": "PT1M41S",
      "genre": "Nursery Rhymes",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-03-11",
      "isrcCode": "GX89G2661676",
      "description": "A playful mealtime song that encourages trying new foods and makes eating fun. Perfect for reducing picky eating and creating positive mealtime associations.",
      "image": "https://alybouchnak.com/images/the-yummy-spoon-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/a7fee9ff-6ef6-4d02-be44-bc1f932f5217"
      ]
    },
    "musicbrainzRecordingId": "a7fee9ff-6ef6-4d02-be44-bc1f932f5217",
    "musicbrainzUrl": "https://musicbrainz.org/recording/a7fee9ff-6ef6-4d02-be44-bc1f932f5217",
    "isStandaloneRelease": false
  },
  {
    "id": 7,
    "slug": "happy-party-edition",
    "title": "If You're Happy and You Know It (Party Edition)",
    "subtitle": "Emotions and actions celebration song (Ages 2–6)",
    "description": "A high-energy party version of the classic \"If You're Happy and You Know It\" that encourages children to express emotions through movement and celebrate together.",
    "coverImage": "/images/If-you-happy-and-you-know-it.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-04-10",
    "duration": "2:33",
    "bpm": 122,
    "genre": "Kids Pop",
    "ageRange": "2-6 years",
    "mood": "Celebratory",
    "routine": "Playtime",
    "isrc": "GX8LD2681741",
    "upc": "5063925895088",
    "album": "The Bloom's House: Party Classics",
    "albumUrl": "/album/the-blooms-house-classics-party",
    "spotifyUrl": "https://open.spotify.com/track/1abRucTZCtBbAjWdH1q6bR",
    "appleMusicUrl": "https://music.apple.com/us/album/1885613941",
    "youtubeUrl": "https://youtu.be/kims0olyI34",
    "amazonUrl": "https://music.amazon.ca/tracks/B0GR5WNM82",
    "otherUrl": "https://push.fm/fl/if-you-are-happy-and-you-know-it",
    "lyricsPreview": [
      "If you're happy and you know it, clap your hands (Clap! Clap!)",
      "If you're Happy and you know it, and you really want to show it...",
      "If you're happy and you know it, clap your hands (Clap! Clap!)",
      "If you're Excited and you know it, Stomp your Feet! (Stomp! Stomp!)",
      "If you're Excited and you know it, and you really want to show it...",
      "If you're Excited and you know it, Stomp your Feet! (Stomp! Stomp!)"
    ],
    "lyricsFull": "I see a lot of smiles today!\nBut I need to check your energy levels...\nAre you ready to blast off?\n1, 2, 1-2-3-GO!\n\nI woke up feeling sunny inside\nA happy feeling that I cannot hide\nI got my dancing shoes on my feet\nI’m moving to the rhythm of the beat!\n\nIf you're Happy and you know it, Clap your Hands!\n(Clap! Clap!)\nIf you're Happy and you know it, Clap your Hands!\n(Clap! Clap!)\nIf you're Happy and you know it, and you really want to show it...\nIf you're Happy and you know it, Clap your Hands!\n(Clap! Clap!)\n\nNow we are warming up the machine\nThe happiest machine you've ever seen!\nWe need some power, we need some noise\nCalling all the girls and the boys!\n\nIf you're Excited and you know it, Stomp your Feet!\n(Stomp! Stomp!)\nIf you're Excited and you know it, Stomp your Feet!\n(Stomp! Stomp!)\nIf you're Excited and you know it, and you really want to show it...\nIf you're Excited and you know it, Stomp your Feet!\n(Stomp! Stomp!)\n\nWait a minute...\nI think we are getting TOO excited\nMy heart is going Boom Boom Boom\nLet's take a \"Magic Breath.\"\n\n(Ahhh...)\nOkay... now let's get SILLY!\n\nIf you're Silly and you know it, Shake it All About!\n(Wiggle-Wiggle-Wiggle!) [Funny Sound Effect]\nIf you're Silly and you know it, Shake it All About!\n(Wiggle-Wiggle-Wiggle!)\nIf you're Silly and you know it, and you really want to show it...\nIf you're Silly and you know it, Shake it All About!\n(Wiggle-Wiggle-Wiggle!)\n\nIf you're Happy and you know it, shout HOORAY!\n(HOORAY!)\nIf you're Happy and you know it, shout HOORAY!\n(HOORAY!)\nWe are happy!\n(Yeah!)\nSee you next time!\n(Bye bye!)",
    "educationalBenefits": [
      {
        "title": "Emotional Expression",
        "description": "Teaches children to recognize and express happiness and other emotions."
      },
      {
        "title": "Following Directions",
        "description": "Builds listening skills through action-based instructions."
      },
      {
        "title": "Motor Skills",
        "description": "Develops coordination through clapping, stomping, and movement."
      },
      {
        "title": "Social Engagement",
        "description": "Encourages group participation and shared celebration."
      }
    ],
    "artistNote": "This song is all about joy and celebration. I wanted to create a version that builds excitement while teaching kids that expressing emotions through movement is healthy and fun.",
    "relatedTracks": [
      3,
      4,
      6
    ],
    "seo": {
      "title": "If You're Happy and You Know It (Party Edition) | Kids Action Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/If-you-happy-and-you-know-it.webp",
      "keywords": "if youre happy and you know it, emotions song for kids, action song, clap your hands song, toddler celebration song, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/happy-party-edition",
      "description": "High-energy party version of the classic emotions song. Kids learn to express feelings through movement and celebration. Ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/happy-party-edition#recording",
      "name": "If You're Happy and You Know It (Party Edition)",
      "url": "https://alybouchnak.com/track/happy-party-edition",
      "duration": "PT2M33S",
      "genre": "Kids Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Party Classics",
        "@id": "https://alybouchnak.com/album/the-blooms-house-classics-party"
      },
      "datePublished": "2026-04-10",
      "isrcCode": "GX8LD2681741",
      "description": "A high-energy party version of the classic \"If You're Happy and You Know It\" that encourages children to express emotions through movement and celebrate together.",
      "image": "https://alybouchnak.com/images/If-you-happy-and-you-know-it.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/4c0acb9e-0bbf-47d1-9b94-03ea012063a1"
      ]
    },
    "musicbrainzRecordingId": "4c0acb9e-0bbf-47d1-9b94-03ea012063a1",
    "musicbrainzUrl": "https://musicbrainz.org/recording/4c0acb9e-0bbf-47d1-9b94-03ea012063a1",
    "releaseGroupId": "84d21e04-af8b-4292-a8d4-14449813d45b",
    "isStandaloneRelease": true,
    "releaseType": "Single"
  },
  {
    "id": 1,
    "slug": "five-little-monkeys-jungle-party",
    "title": "Five Little Monkeys (Jungle Party)",
    "subtitle": "Counting and jumping jungle song (Ages 2–6)",
    "description": "A lively jungle-themed version of \"Five Little Monkeys\" with energetic beats that encourage counting, jumping, and playful monkey movements.",
    "coverImage": "/images/Five-little-monkeys-jumping-on-the-bed.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-03-20",
    "duration": "2:25",
    "bpm": 110,
    "genre": "Kids Pop",
    "ageRange": "2-6 years",
    "mood": "Energetic",
    "routine": "Playtime",
    "isrc": "GX8LD2671883",
    "upc": "5063925856317",
    "album": "The Bloom's House: Party Classics",
    "albumUrl": "/album/the-blooms-house-classics-party",
    "spotifyUrl": "https://open.spotify.com/track/5728UpmjJsbMadkt6XtJFT",
    "appleMusicUrl": "https://music.apple.com/gb/song/five-little-monkeys-jungle-party/1881834319",
    "youtubeUrl": "https://youtu.be/WA-1DNUTWXI?si=sOZVFDMn_gn9fTDa",
    "amazonUrl": "https://music.amazon.ca/tracks/B0GR6C71H6",
    "otherUrl": "https://push.fm/fl/five-little-monkeys-jungle-party-aly-bouchnak",
    "lyricsPreview": [
      "Five little monkeys jumping on the bed!",
      "(Jump! Jump! Jump! Jump!)",
      "One fell off and bumped his head!",
      "Mama called the Doctor and the Doctor said...",
      "NO! MORE! MONKEYS! JUMPING ON THE BED!"
    ],
    "lyricsFull": "Welcome to the Jungle Disco!\nWe are going to bounce!\nShow me your Monkey hands!\n(Ooh-Ooh-Ah-Ah!)\n\nFive little monkeys jumping on the bed!\n(Jump! Jump! Jump! Jump!)\nOne fell off and bumped his head!\n(Oh no!)\nMama called the Doctor and the Doctor said...\n\nAre you ready for the rule?\n(Here it comes!)\n1, 2, 3...\n\nNO! MORE! MONKEYS!\nJUMPING ON THE BED!\n\n(Jump to the rhythm!)\n(Jump to the rhythm!)\n\nFour little monkeys jumping on the bed!\n(Jump! Jump! Jump! Jump!)\nOne fell off and bumped his head!\n(Whoopsie!)\nMama called the Doctor and the Doctor said...\n\nAre you ready for the rule?\n1, 2, 3...\nNO! MORE! MONKEYS!\nJUMPING ON THE BED!\n\n(Wiggle your tails!)\n(Side to side!)\nOkay monkeys... let's cool down\nThe sun is setting in the jungle\n(Phew...)\nTake a deep breath...\nWait... the sun is coming back up!\nIt's time for the SUPER JUMP!\n\nOne little monkey jumping on the bed!\n(Super Jump! Super Jump!)\nHe fell off and bumped his head!\nMama called the Doctor and the Doctor said...\nPut those monkeys straight to bed!\n(Awww....)\nJust kidding!\n(Party!)\nNO MORE JUMPING!",
    "educationalBenefits": [
      {
        "title": "Counting Skills",
        "description": "Teaches counting backwards from five to one through repetitive lyrics."
      },
      {
        "title": "Motor Development",
        "description": "Develops jumping and coordination through monkey movement activities."
      },
      {
        "title": "Following Instructions",
        "description": "Builds listening skills and ability to follow sequential directions."
      },
      {
        "title": "Cause & Effect",
        "description": "Teaches consequences through the falling off the bed narrative."
      }
    ],
    "artistNote": "The challenge was making the countdown engaging throughout. Adding the jungle party chorus gives kids something to look forward to between each verse.",
    "relatedTracks": [
      10,
      11,
      6
    ],
    "seo": {
      "title": "Five Little Monkeys (Jungle Party) | Counting Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/Five-little-monkeys-jumping-on-the-bed.webp",
      "keywords": "five little monkeys, counting song for kids, monkey song, kids jumping song, toddler counting, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/five-little-monkeys-jungle-party",
      "description": "Jungle party version of the classic counting song. Kids learn to count down from 5 while jumping and dancing. Ages 2-6."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/five-little-monkeys-jungle-party#recording",
      "name": "Five Little Monkeys (Jungle Party)",
      "url": "https://alybouchnak.com/track/five-little-monkeys-jungle-party",
      "duration": "PT2M25S",
      "genre": "Kids Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Party Classics",
        "@id": "https://alybouchnak.com/album/the-blooms-house-classics-party"
      },
      "datePublished": "2026-03-20",
      "isrcCode": "GX8LD2671883",
      "description": "A lively jungle-themed version of \"Five Little Monkeys\" with energetic beats that encourage counting, jumping, and playful monkey movements.",
      "image": "https://alybouchnak.com/images/Five-little-monkeys-jumping-on-the-bed.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/32f9a798-0a94-405a-ae45-bf53eb7c0a03"
      ]
    },
    "musicbrainzRecordingId": "32f9a798-0a94-405a-ae45-bf53eb7c0a03",
    "musicbrainzUrl": "https://musicbrainz.org/recording/32f9a798-0a94-405a-ae45-bf53eb7c0a03",
    "isStandaloneRelease": true,
    "releaseGroupId": "34b3b823-8a56-487f-83d7-c1ad2df8b48b",
    "releaseType": "Single"
  },
  {
    "id": 20,
    "slug": "the-funny-bunny-jump",
    "title": "The Funny Bunny Jump (Freeze Dance)",
    "subtitle": "The ultimate high-energy freeze dance for active toddler play.",
    "description": "A high-octane, interactive electronic pop track designed to get kids moving, stomping, and practicing their listening skills with a fun \"freeze\" game.",
    "coverImage": "/images/the-funny-bunny-jump-cover.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-04-03",
    "duration": "1:50",
    "bpm": 97,
    "genre": "Kids Electronic Pop",
    "ageRange": "1-8 years",
    "mood": "Energetic",
    "routine": "Playtime",
    "isrc": "GX89G2614392",
    "upc": "5063907299958",
    "album": "The Bloom’s House: Volume 1",
    "albumUrl": "/album/the-blooms-house-volume-1",
    "spotifyUrl": "https://open.spotify.com/track/5QMXRYwsSuv9N5d1pXpsS2",
    "appleMusicUrl": "https://music.apple.com/gb/song/1877020720",
    "youtubeUrl": "https://www.youtube.com/watch?v=b6ON3HuB-DE",
    "amazonUrl": "https://music.amazon.com/tracks/B0GN5DNC95",
    "otherUrl": "https://push.fm/fl/the-funny-bunny-jump",
    "lyricsPreview": [
      "Really Really Fun! (Jump and clap!)",
      "Very very awesome! (Jump and clap!)",
      "Funny Honey bunny! (Jump and clap!)",
      "Silly silly gaming! (Jump and clap!)"
    ],
    "lyricsFull": "Are you ready? Here we go!\n\nReally Really Fun! (Jump and clap!)\nVery very awesome! (Jump and clap!)\nFunny Honey bunny! (Jump and clap!)\nSilly silly gaming! (Jump and clap!)\n\nLike a little hero! (Jump and clap!)\nLike a mini kangaroo! (Jump and clap!)\nRun a little faster! (Jump and clap!)\nYou are the master! (Jump and clap!)\n\nEverybody MOVE! (Yeah!)\nStomp! Stomp! Happy feet!\nHands up high! Touch the sky!\nPick me up! Fly so high!\n(We are flying!)\n\nSuper duper happy! (Jump and clap!)\nFeeling kinda snappy! (Jump and clap!)\nBouncing like a ball! (Jump and clap!)\nHaving a ball! (Jump and clap!)\n\nNow... Wiggle to the left...\nWiggle to the right...\nShake it all around...\nWith all your might!\nWiggle, wiggle, wiggle...\nAND...\n\n...Freeze.\n\nAre you ready?\n\nAre you ready??\n1, 2, 3, GO!\n\nREALLY REALLY FUN! (JUMP AND CLAP!)\nVERY VERY AWESOME! (JUMP AND CLAP!)\nEverybody MOVE!\nStomp! Stomp! Happy feet!\nYEAH!\n\nGreat job!",
    "educationalBenefits": [
      {
        "title": "Inhibitory Control",
        "description": "The \"Freeze\" mechanic helps children develop the ability to stop an action on command, a core executive function."
      },
      {
        "title": "Gross Motor Skills",
        "description": "Encourages physical development through stomping, jumping, and \"flying\" movements."
      },
      {
        "title": "Auditory Processing",
        "description": "Sharpens listening skills as children must pay close attention to the music cues to know when to stop and start."
      }
    ],
    "artistNote": "I wrote this to be the \"viral\" engine of the brand. It combines the classic \"Freeze Dance\" mechanic with modern, punchy production to solve the \"rainy day\" problem for parents who need an instant energy release for their kids.",
    "relatedTracks": [
      23,
      11,
      10
    ],
    "seo": {
      "title": "The Funny Bunny Jump (Freeze Dance) - Aly Bouchnak | Kids Exercise Song",
      "ogImage": "https://alybouchnak.com/images/the-funny-bunny-jump-cover.webp",
      "keywords": "freeze dance for kids, funny bunny jump, Aly Bouchnak, toddler exercise songs, active play music, nursery rhymes, electronic pop for kids, Hobby the bunny, The Bloom's House",
      "canonical": "https://alybouchnak.com/track/the-funny-bunny-jump",
      "description": "Get moving with \"The Funny Bunny Jump!\" The best high-energy freeze dance song for toddlers and preschoolers to stay active and have fun."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/the-funny-bunny-jump#recording",
      "name": "The Funny Bunny Jump (Freeze Dance)",
      "url": "https://alybouchnak.com/track/the-funny-bunny-jump",
      "duration": "PT1M50S",
      "genre": "Kids Electronic Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom’s House: Volume 1",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-1"
      },
      "datePublished": "2026-04-03",
      "isrcCode": "GX89G2614392",
      "description": "A high-octane, interactive electronic pop track designed to get kids moving, stomping, and practicing their listening skills with a fun \"freeze\" game.",
      "image": "https://alybouchnak.com/images/the-funny-bunny-jump-cover.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/218e4350-2ebf-4ded-8d9c-5d959bf23595"
      ]
    },
    "musicbrainzRecordingId": "218e4350-2ebf-4ded-8d9c-5d959bf23595",
    "musicbrainzUrl": "https://musicbrainz.org/recording/218e4350-2ebf-4ded-8d9c-5d959bf23595",
    "isStandaloneRelease": true,
    "releaseGroupId": "89972a68-af3c-4e07-b49b-1872fbe7f8dc",
    "releaseType": "Single"
  },
  {
    "id": 12,
    "slug": "safe-container-calm-bedtime",
    "title": "The Safe Container | Calm Bedtime Routine",
    "subtitle": "Gentle sleep preparation song (Ages 0–3)",
    "description": "A soothing lullaby that creates a feeling of safety and security, helping children transition from active play to peaceful sleep through gentle melodies and calming rhythms.",
    "coverImage": "/images/The-Safe-Container.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-01-09",
    "duration": "2:45",
    "bpm": 68,
    "genre": "Children's Lullabies, Sleep Music",
    "ageRange": "0-3 years",
    "mood": "Calming",
    "routine": "Bedtime",
    "isrc": "GXJ2E2568126",
    "upc": "5063893028990",
    "album": "Tuned for Dreams",
    "albumUrl": "/album/tuned-for-dreams",
    "spotifyUrl": "https://open.spotify.com/track/28ycLvXb40POUWBgxbOO4k",
    "appleMusicUrl": "https://music.apple.com/us/song/the-safe-container-calm-bedtime-routine/1862214087",
    "youtubeUrl": "https://youtu.be/mO_bhECagMU",
    "amazonUrl": "https://music.amazon.com/tracks/B0G83BPSWJ",
    "lyricsPreview": [
      "Mm-mm, you are here, my love, I'm near",
      "Low and warm, I stay right here",
      "La-la, mellow light so slow",
      "Gentle room in a sleepy glow"
    ],
    "lyricsFull": "Mm-mm, you are here, my love, I'm near\nLow and warm, I stay right here\nLa-la, mellow light so slow\nGentle room in a sleepy glow\n\nMm-mm, little one, you feel, you see\nSoft and safe with the room and me\nLa-la, hush of the window air\nTiny hands in the evening air\n\nI am here, you are here\nClose and calm, my melody near\nLo-lo, sway with the quiet night\nSafe inside this tender light\n\nMm-mm, la-la, slow we stay\nDrifting down in a gentle way\nI am here, you are here\nMm-mm you are here",
    "educationalBenefits": [
      {
        "title": "Sleep Routine",
        "description": "Establishes consistent bedtime rituals and sleep associations."
      },
      {
        "title": "Emotional Security",
        "description": "Builds feelings of safety and comfort for peaceful sleep."
      },
      {
        "title": "Relaxation Skills",
        "description": "Teaches calming techniques for self-soothing."
      },
      {
        "title": "Parent-Child Bonding",
        "description": "Strengthens attachment through shared bedtime routines."
      }
    ],
    "artistNote": "I studied the concept of psychological safety and how important it is for children to feel contained and secure. This song was designed to create that feeling of being held, even when parents step out of the room.",
    "relatedTracks": [
      13,
      14,
      15
    ],
    "seo": {
      "title": "The Safe Container | Calm Bedtime Routine | Sleep Music | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/The-Safe-Container.webp",
      "keywords": "bedtime song, sleep music for kids, lullaby, calm bedtime routine, baby sleep aid, Aly Bouchnak",
      "canonical": "https://alybouchnak.com/track/safe-container-calm-bedtime",
      "description": "Soothing lullaby for bedtime routine. Creates feelings of safety and security for peaceful sleep. Perfect for ages 0-3."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/safe-container-calm-bedtime#recording",
      "name": "The Safe Container | Calm Bedtime Routine",
      "url": "https://alybouchnak.com/track/safe-container-calm-bedtime",
      "duration": "PT2M45S",
      "genre": "Children's Lullabies, Sleep Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Tuned for Dreams",
        "@id": "https://alybouchnak.com/album/tuned-for-dreams"
      },
      "datePublished": "2026-01-09",
      "isrcCode": "GXJ2E2568126",
      "description": "A soothing lullaby that creates a feeling of safety and security, helping children transition from active play to peaceful sleep through gentle melodies and calming rhythms.",
      "image": "https://alybouchnak.com/images/The-Safe-Container.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/f963b3f5-39d9-4df9-8efa-2aef0ccf72c9"
      ]
    },
    "musicbrainzRecordingId": "f963b3f5-39d9-4df9-8efa-2aef0ccf72c9",
    "musicbrainzUrl": "https://musicbrainz.org/recording/f963b3f5-39d9-4df9-8efa-2aef0ccf72c9",
    "isStandaloneRelease": false,
    "otherUrl": ""
  },
  {
    "id": 25,
    "slug": "hobby-the-bunny",
    "title": "Hobby The Bunny",
    "subtitle": "A Hoppy Bunny Dance Adventure",
    "description": "Meet Hobby the Bunny in a hopping dance song with carrots, wiggling noses and high, low, left and right movement cues.",
    "coverImage": "/images/release-21cead45-05f0-4e7d-9181-f3042062cb23.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-06-10",
    "duration": "2:12",
    "bpm": 110,
    "genre": "Children's Music",
    "ageRange": "1-6 years",
    "mood": "Playful",
    "routine": "Movement",
    "isrc": "GX38U2666437",
    "upc": "5063958788531",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "#",
    "appleMusicUrl": "#",
    "youtubeUrl": "#",
    "amazonUrl": "#",
    "otherUrl": "https://push.fm/ps/hobby-the-bunny",
    "lyricsPreview": [
      "(Hop!)",
      "(Here I come!)",
      "I'm a little bunny, soft and small",
      "(Hoppy! Hoppy!)",
      "I can jump and hop, best of all!",
      "(Watch me go!)"
    ],
    "lyricsFull": "(Hop!)\n(Here I come!)\n\nI'm a little bunny, soft and small\n(Hoppy! Hoppy!)\nI can jump and hop, best of all!\n(Watch me go!)\nWith my fluffy tail so white\n(Hoppy! Hoppy!)\nI go hopping day and night!\n\nHop, hop, hop!\nI'm Hobby the Bunny!\nHop, hop, hop!\nSo hoppy and funny!\nHop, hop, hop!\nCome dance with me!\nHoppy, Hobby, Bunny, WHEE!\n\nI eat carrots, crunch, crunch, crunch!\n(Hoppy! Hoppy!)\nYummy orange for my lunch!\n(Munch, munch, munch!)\nEars stand up and ears go down\n(Hoppy! Hoppy!)\nBest hopper in the town!\n\nHop, hop, hop!\nI'm Hobby the Bunny!\nHop, hop, hop!\nSo hoppy and funny!\nHop, hop, hop!\nHop up and down with me!\nHoppy, Hobby, Bunny, WHEE!\n\nListen close... and hop with me!\nHop up HIGH! (Touch the sky!)\nHop down LOW! (To and fro!)\nHop to the LEFT!\nHop to the RIGHT!\nWiggle your nose... with all... your... might!\n(One... Two... Three... GO!)\n\n(Go Hobby! Go Hobby!)\nHop, hop, hop!\nI'm Hobby the Bunny!\nHop, hop, hop!\nSo hoppy and funny!\nHop, hop, hop!\nHop up and down with me!\nHoppy, Hobby, Bunny, WHEE!\n\n(Everybody hop now!)\n(Hop! Hop! Hop!)\nHoppy, Hobby, Bunny, WHEE!\nHoppy, Hobby, Bunny, WHEE!",
    "educationalBenefits": [
      {
        "title": "Movement Coordination & Motor Skills",
        "description": "“Hobby The Bunny” encourages children to jump, hop, wiggle, and move in different directions through interactive prompts and rhythmic cues. These physical actions help support balance, body coordination, spatial awareness, and gross motor skill development in a playful way."
      },
      {
        "title": "Rhythm Recognition & Listening Skills",
        "description": "The song’s repetitive hooks, stop-and-start gameplay, and rhythmic call-and-response structure help children develop timing, musical anticipation, and active listening abilities. The changing musical cues encourage kids to pay attention and react in real time."
      },
      {
        "title": "Memory & Pattern Recognition",
        "description": "Repeated phrases like “Hop, hop, hop!” and recurring movement sequences strengthen auditory memory and pattern recognition. Predictable repetition helps toddlers feel confident participating while improving cognitive recall through music."
      },
      {
        "title": "Confidence Through Interactive Play",
        "description": "By inviting children to sing, dance, and imitate Hobby the Bunny, the song creates a low-pressure environment for self-expression and participation. This type of guided musical play can help shy children feel more confident joining group activities."
      },
      {
        "title": "Imaginative Roleplay & Creativity",
        "description": "The bunny character encourages pretend play and imaginative storytelling. Children naturally imitate animals and create their own playful scenarios while dancing along, supporting creative thinking and emotional engagement."
      }
    ],
    "artistNote": "I wanted Hobby The Bunny to feel like pure kinetic joy — the kind of song where kids instantly start bouncing before they even understand the lyrics. The goal was to combine movement, humor, and repetition into a playful character children can physically imitate and emotionally connect with.",
    "relatedTracks": [
      11,
      10,
      20
    ],
    "seo": {
      "title": "Hobby The Bunny | Kids Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/release-21cead45-05f0-4e7d-9181-f3042062cb23.jpg",
      "keywords": "kids bunny song, bunny dance song, hopping song for kids, preschool dance music, toddler movement song, kids tropical house music, interactive kids songs, bunny nursery rhyme, kids workout song, fun songs for toddlers, movement songs for preschoolers, family dance music, hopping bunny song, kids party music, educational dance songs",
      "canonical": "https://alybouchnak.com/track/hobby-the-bunny",
      "description": "Meet Hobby the Bunny in a hopping dance song with carrots, wiggling noses and high, low, left and right movement cues."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/hobby-the-bunny#recording",
      "name": "Hobby The Bunny",
      "url": "https://alybouchnak.com/track/hobby-the-bunny",
      "duration": "PT2M12S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-06-10",
      "isrcCode": "GX38U2666437",
      "description": "Meet Hobby the Bunny in a hopping dance song with carrots, wiggling noses and high, low, left and right movement cues.",
      "image": "https://alybouchnak.com/images/release-21cead45-05f0-4e7d-9181-f3042062cb23.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/cef73ac6-c8a1-4500-ac80-0373eeee6281"
      ]
    },
    "musicbrainzRecordingId": "cef73ac6-c8a1-4500-ac80-0373eeee6281",
    "musicbrainzUrl": "https://musicbrainz.org/recording/cef73ac6-c8a1-4500-ac80-0373eeee6281",
    "isStandaloneRelease": false
  },
  {
    "id": 26,
    "slug": "boss-bath",
    "title": "Boss Bath",
    "coverImage": "/images/my-little-love-cover.jpg",
    "artist": "Aly Bouchnak",
    "genre": "Digital Pop",
    "ageRange": "0-16 years",
    "mood": "Playful",
    "routine": "Bath Time",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "https://open.spotify.com/album/4uZEGRMcbXIGJ1SmokuCXe",
    "appleMusicUrl": "https://music.apple.com/us/album/1893583370",
    "youtubeUrl": "https://www.youtube.com/playlist?list=OLAK5uy_l74p7qwh9fN-bpypdpXOsrqu4sKorK3XY",
    "amazonUrl": "https://www.amazon.com/gp/product/B0GX79RTJF",
    "otherUrl": "https://push.fm/fl/alybouchnak",
    "lyricsPreview": [
      "It’s time for bath, A bubbly bath",
      "Splashy-splashy laugh!",
      "Let’s do a scrub,, And rub-a-rub",
      "And clean the messy stuff!",
      "Bubbles in the air, Duckies everywhere",
      "And pour some soap on hair!"
    ],
    "educationalBenefits": [
      {
        "title": "",
        "description": ""
      }
    ],
    "relatedTracks": [
      3,
      9,
      6
    ],
    "seo": {
      "title": "Boss Bath | Kids Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/my-little-love-cover.jpg",
      "keywords": "",
      "canonical": "https://alybouchnak.com/track/boss-bath",
      "description": "A bubbly bath-time sing-along with duckies, frogs, fish, scrubbing and splashing. Everybody wash-wash—even the boss!"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/boss-bath#recording",
      "name": "Boss Bath",
      "url": "https://alybouchnak.com/track/boss-bath",
      "duration": "PT3M32S",
      "genre": "Digital Pop",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-06-26",
      "isrcCode": "GX38U2660781",
      "description": "A bubbly bath-time sing-along with duckies, frogs, fish, scrubbing and splashing. Everybody wash-wash—even the boss!",
      "image": "https://alybouchnak.com/images/my-little-love-cover.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/2cbd176f-d18b-4203-9001-d6423345bd85"
      ]
    },
    "musicbrainzRecordingId": "2cbd176f-d18b-4203-9001-d6423345bd85",
    "isrc": "GX38U2660781",
    "musicbrainzUrl": "https://musicbrainz.org/recording/2cbd176f-d18b-4203-9001-d6423345bd85",
    "releaseDate": "2026-06-26",
    "duration": "3:32",
    "lyricsFull": "It’s time for bath, A bubbly bath\nSplashy-splashy laugh!\nLet’s do a scrub,, And rub-a-rub\nAnd clean the messy stuff!\nBubbles in the air, Duckies everywhere\nAnd pour some soap on hair!\nWe wash with care, Clean over here\nClean over there!\n\nDid you see the duckie-duck\nFloating there lucky-luck?\nDid you see the duckie-duck\nFloating there lucky-luck?\nEverybody wash-wash Even the boss!\nIt’s time for bath, A bubbly bath\nSplashing in a class!\n\nJump little frog, Splash on the log\nHoppy-hoppy jog!\nWe scrub the toes, We wash the nose\nAnd shiny-shiny grows!\nBubbles pop and fly, Froggy jumps so high\nAnd soap falls from the sky!\nNow rinse the hair, Shake everywhere\nSplash water everywhere!\n\nDid you see the froggy-frog\nJumping like a soggy log?\nDid you see the froggy-frog\nJumping like a soggy log?\nEverybody wash-wash Even the boss!\nIt’s time for bath, A bubbly bath\nSplashing in a class!\n\nSwim little fish, Swishy-swishy swish\nSoap makes every wish!\nWe wash the back, We scrub the crack\nNo spots left to attack!\nBubbles float around, Fishy makes a sound\nBlowing circles round and round!\nWe rinse the foam, From head to home\nNow everybody’s chrome!\n\nDid you see the fishie-fish\nSwimming in a soapy dish?\nDid you see the fishie-fish\nSwimming in a soapy dish?\nEverybody wash-wash Even the boss!\nIt’s time for bath, A bubbly bath\nSplashing in a class!\n\nIt’s time for bath, A bubbly bath\nSplashy-splashy laugh!\nLet’s do a scrub,, And rub-a-rub\nAnd clean the messy stuff!\nBubbles in the air, Duckies everywhere\nAnd pour some soap on hair!",
    "bpm": 0,
    "artistNote": "",
    "description": "A bubbly bath-time sing-along with duckies, frogs, fish, scrubbing and splashing. Everybody wash-wash—even the boss!",
    "isStandaloneRelease": false,
    "subtitle": "Music by Aly Bouchnak",
    "upc": ""
  },
  {
    "id": 27,
    "slug": "the-babble-beat",
    "title": "The Babble Beat",
    "coverImage": "/images/my-little-love-cover.jpg",
    "artist": "Aly Bouchnak",
    "genre": "Children's Music",
    "ageRange": "1-3 years",
    "mood": "Playful",
    "routine": "Learning",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "lyricsPreview": [
      "Listen to my special beat!",
      "Listen to my special beat!",
      "I like to talk, I like to sing",
      "I make a sound like a bouncy spring!",
      "My lips go pop, my tongue goes click",
      "I make up words, it’s a magic trick!"
    ],
    "educationalBenefits": [
      {
        "title": "",
        "description": ""
      }
    ],
    "relatedTracks": [
      11,
      20,
      25
    ],
    "seo": {
      "title": "The Babble Beat | Kids Song | Aly Bouchnak",
      "ogImage": "https://alybouchnak.com/images/my-little-love-cover.jpg",
      "keywords": "",
      "canonical": "https://alybouchnak.com/track/the-babble-beat",
      "description": "A playful call-and-response song that turns babbling, popping bubbles, bird sounds and invented words into a dance beat."
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/the-babble-beat#recording",
      "name": "The Babble Beat",
      "url": "https://alybouchnak.com/track/the-babble-beat",
      "duration": "PT1M56S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-07-15",
      "isrcCode": "GX5MX2639207",
      "description": "A playful call-and-response song that turns babbling, popping bubbles, bird sounds and invented words into a dance beat.",
      "image": "https://alybouchnak.com/images/my-little-love-cover.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/261d3eb1-9a50-42bc-bb7d-09ec84aec888"
      ]
    },
    "musicbrainzRecordingId": "261d3eb1-9a50-42bc-bb7d-09ec84aec888",
    "isrc": "GX5MX2639207",
    "musicbrainzUrl": "https://musicbrainz.org/recording/261d3eb1-9a50-42bc-bb7d-09ec84aec888",
    "releaseDate": "2026-07-15",
    "duration": "1:56",
    "lyricsFull": "Listen to my special beat!\n\nListen to my special beat!\n\nI like to talk, I like to sing\nI make a sound like a bouncy spring!\nMy lips go pop, my tongue goes click\nI make up words, it’s a magic trick!\n\nWhat are you saying, little one?\n\nI'm making music, having fun!\n\nI say, Ba-Ba-Ba!\n(Ba-Ba-Ba-Ba-Ba-Ba-Ba!)\nI say, Da-Da-Da!\n(i say Da-Da-Da-Da-Da!)\nDa-Da-Da!\nBibble-obble, Wobble-bop!\n(Don't stop!)\nBibble-obble, Wobble-bop!\nEverybody dance to the Babble Bop!\n\nI see a bird, I say \"Tweet-Tweet\"\nBut then I turn it into a beat!\nTweet-tweet-twa! Twa-twa-twoo!\nNow I want to hear from YOU!\n\nI say, Ma-Ma-Ma!\n(Ma-Ma-Ma-Ma-Ma-Ma-Ma!)\nMa-Ma-Ma\nI say, La-La-La-La-La!\n(La-La-La!)\nBibble-obble, Wobble-bop!\n(Don't stop!)\nBibble-obble, Wobble-bop!\nEverybody dance to the Babble Bop!\n\nOkay, freeze!\nNow... make a sound like a popping bubble!\nBop! Bop! Bop!\n(Bop! Bop! Bop!)\nMake a sound like a wiggly jelly!\nWibble... Wobble... Wibble...\n\nAre you ready to wobble?\nDa-da-da\nBa-ba-ba\nMa-ma-ma\nMa-ma-ma\nBibble-obble, Wobble-bop!\n(Don't stop!)\nBibble-obble, Wobble-bop!\n(Don't stop!)\nBibble-obble, Wobble-bop!\nYeah! Bibble-obble, Wobble-bop!\n\nThat was silly",
    "bpm": 0,
    "artistNote": "",
    "description": "A playful call-and-response song that turns babbling, popping bubbles, bird sounds and invented words into a dance beat.",
    "isStandaloneRelease": false,
    "spotifyUrl": "https://open.spotify.com/album/7Hb61Tqqj1cefeNJ5Le21h",
    "appleMusicUrl": "https://music.apple.com/eg/album/6781052445",
    "youtubeUrl": "https://www.youtube.com/playlist?list=OLAK5uy_mgQyIQX1x9kG6V-GEat4qLtB8ZEMovef8",
    "amazonUrl": "https://music.amazon.in/albums/B0H5CG3NDM",
    "otherUrl": "",
    "subtitle": "Music by Aly Bouchnak",
    "upc": ""
  },
  {
    "id": 28,
    "slug": "cool-gang",
    "title": "Cool Gang",
    "subtitle": "Music by Aly Bouchnak",
    "description": "Join the Cool Gang in a friendship dance song about welcoming someone new, helping a friend, sharing toys and celebrating the team.",
    "coverImage": "/images/release-ef400481-323d-4090-922f-9d3f375a2e20.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-07-31",
    "duration": "2:24",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Energetic",
    "isrc": "GXBDS2684603",
    "upc": "5064011224317",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "https://open.spotify.com/album/7MpHD5F6fllOTOAGa1uZbI",
    "appleMusicUrl": "https://music.apple.com/eg/album/6782240578",
    "youtubeUrl": "",
    "lyricsPreview": [
      "Yo! This is Aly Bouchnak!",
      "Welcome to the Bloom’s House!",
      "Do you want to be in the Cool Gang?",
      "(BET!)",
      "Then show me your vibes! Let’s go!",
      "One for the squad, two for the team"
    ],
    "lyricsFull": "Yo! This is Aly Bouchnak!\nWelcome to the Bloom’s House!\nDo you want to be in the Cool Gang?\n(BET!)\nThen show me your vibes! Let’s go!\n\nOne for the squad, two for the team\nLiving out the Best Friend Dream\nWe don’t walk, yeah, we got that stride\nMain Character energy, side by side!\nGot the Rizz—and here’s the deal\nCool Gang love is the way we feel!\n\nWe’re the Cool Gang, shout it out!\nThe realest crew you’ll ever see\nStomp your feet, let it out\nShow the world what we’re about\nNo cap, no cap—side by side\nYou’re the Main Character. Own your ride\n\nIs it a W? (W!)\nIs it a Big, Big W? (W!)\nNo cap! (No Cap!)\nDoing it the W! W! Way!\n\nMain Character vibes! (Vibes!)\nMain Character crew! (Crew!)\nBet! Bet! Bet!\nYou’re Cool Gang too!\n\nLook to the left, give a nod\nLook to the right, that’s the squad\nNo Cap, we’re the golden crew\nThere’s always room for someone new\nHelp a friend, share a toy\nCool Gang love—that’s the real joy!\n\nOkay Gang, show me the code!\nStep one: Hands in the middle! (Wait for it...)\nStep two: Jump on three!\nOne...\nTwo...\nThree...\n\nThree\nJUMP!\nTHAT’S A W!\n\nWe’re the Cool Gang, shout it out!\nThe realest crew you’ll ever see\nStomp your feet, let it out\nShow the world what we’re about\nNo cap, no cap—side by side\nYou’re the Main Character. Own your ride\n\nIs it a W? (W!)\nIs it a Big, Big W? (W!)\nNo cap! (No Cap!)\nDoing it the W! W! Way!\n\nMain Character vibes! (Vibes!)\nMain Character crew! (Crew!)\nBet! Bet! Bet!\nYou’re Cool Gang too!\n\nCool Gang... We Move\nBest Friends... No Cap\nCool Gang... Stay cool out there\nBloom’s House...",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Cool Gang | Aly Bouchnak",
      "description": "Join the Cool Gang in a friendship dance song about welcoming someone new, helping a friend, sharing toys and celebrating the team.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/cool-gang",
      "ogImage": "https://alybouchnak.com/images/release-ef400481-323d-4090-922f-9d3f375a2e20.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/cool-gang#recording",
      "name": "Cool Gang",
      "url": "https://alybouchnak.com/track/cool-gang",
      "duration": "PT2M24S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-07-31",
      "isrcCode": "GXBDS2684603",
      "description": "Join the Cool Gang in a friendship dance song about welcoming someone new, helping a friend, sharing toys and celebrating the team.",
      "image": "https://alybouchnak.com/images/release-ef400481-323d-4090-922f-9d3f375a2e20.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/0cef27b3-cf4b-4799-9e1e-bc6f2356fa28"
      ]
    },
    "musicbrainzRecordingId": "0cef27b3-cf4b-4799-9e1e-bc6f2356fa28",
    "musicbrainzUrl": "https://musicbrainz.org/recording/0cef27b3-cf4b-4799-9e1e-bc6f2356fa28",
    "isStandaloneRelease": false,
    "amazonUrl": "https://www.amazon.fr/gp/product/B0H62Z8N3H",
    "routine": "Celebration",
    "otherUrl": ""
  },
  {
    "id": 29,
    "slug": "bock-bock-chicken",
    "title": "Bock Bock Chicken",
    "subtitle": "Music by Aly Bouchnak",
    "description": "Bock Bock Chicken by Aly Bouchnak. Explore the recording and its releases in The Bloom's House catalog.",
    "coverImage": "/images/release-e63d33d3-95ec-4585-8df1-c0677e75e7ac.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2025-09-16",
    "duration": "1:56",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "",
    "isrc": "GXF972564744",
    "upc": "",
    "album": "Boom Teka Boom (Wake Up Song)",
    "albumUrl": "/album/boom-teka-boom-wake-up-song",
    "spotifyUrl": "https://open.spotify.com/album/4ZLn6itB4aA41vUP9k7g5m",
    "appleMusicUrl": "",
    "youtubeUrl": "https://www.youtube.com/watch?v=rvmLSLbVJ_k",
    "lyricsPreview": [],
    "lyricsFull": "",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Bock Bock Chicken | Aly Bouchnak",
      "description": "Bock Bock Chicken by Aly Bouchnak. Recording details and release information.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/bock-bock-chicken",
      "ogImage": "https://alybouchnak.com/images/release-e63d33d3-95ec-4585-8df1-c0677e75e7ac.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/bock-bock-chicken#recording",
      "name": "Bock Bock Chicken",
      "url": "https://alybouchnak.com/track/bock-bock-chicken",
      "duration": "PT1M56S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "Boom Teka Boom (Wake Up Song)",
        "@id": "https://alybouchnak.com/album/boom-teka-boom-wake-up-song"
      },
      "datePublished": "2025-09-16",
      "isrcCode": "GXF972564744",
      "description": "Bock Bock Chicken by Aly Bouchnak. Explore the recording and its releases in The Bloom's House catalog.",
      "image": "https://alybouchnak.com/images/release-e63d33d3-95ec-4585-8df1-c0677e75e7ac.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/1616455e-fad6-4426-a15c-3652b31479f5"
      ]
    },
    "musicbrainzRecordingId": "1616455e-fad6-4426-a15c-3652b31479f5",
    "musicbrainzUrl": "https://musicbrainz.org/recording/1616455e-fad6-4426-a15c-3652b31479f5",
    "isStandaloneRelease": true,
    "releaseGroupId": "2b91ba78-2649-44d0-ae5b-a8b16d1966fe",
    "releaseType": "Single",
    "amazonUrl": "",
    "otherUrl": ""
  },
  {
    "id": 30,
    "slug": "who-is-daddys-favorite",
    "title": "Who is Daddy’s Favorite?",
    "subtitle": "Music by Aly Bouchnak",
    "description": "A funny call-and-response family song celebrating Daddy, with spelling, tickles, silly household rules and a dance-like-a-dad break.",
    "coverImage": "/images/release-5d431a2e-5bf9-4cc3-a308-9fd25fce7fc9.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-08-28",
    "duration": "3:19",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Playful",
    "isrc": "GX5MY2685965",
    "upc": "5064010254025",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "https://open.spotify.com/album/2ZfmJSfFxu74Y78sCJKIRO",
    "appleMusicUrl": "https://music.apple.com/us/album/6794532759",
    "youtubeUrl": "https://www.youtube.com/watch?v=JzP0P-eG7g4",
    "lyricsPreview": [
      "\"Honey, I'm home! Alright crew... who wants to make some noise?\"",
      "Who’s Daddy’s favorite? (ME!)",
      "Who’s Daddy’s pride and joy? (ME!)",
      "Who’s the Big Guy's #1 girl or boy? (ME!)",
      "Who gets the treats? (ME!)",
      "Who gets the toys? (ME!)"
    ],
    "lyricsFull": "\"Honey, I'm home! Alright crew... who wants to make some noise?\"\n\nWho’s Daddy’s favorite? (ME!)\nWho’s Daddy’s pride and joy? (ME!)\nWho’s the Big Guy's #1 girl or boy? (ME!)\nWho gets the treats? (ME!)\nWho gets the toys? (ME!)\nThe one who fills this house with joy and noise!\n\nD-A-D-D-Y! That's my guy!\nD-A-D-D-Y! My oh my!\n\nWho’s the human stroller when your legs are \"broken\"? (DADDY!)\nWho’s the money tree where the \"bank\" is always open? (DADDY!)\nWho eats the crusts so you can have the middle?\nWho solves the \"Why? Why? Why?\" tiny riddle?\nWho says \"Ask your Mom\" when the answer is No?\nAnd who’s the personal taxi... ready to GO!\n\nHe’s a jungle gym!\nHe’s a tickle machine!\nThe silliest guy that you’ve ever seen!\nHoly moly! Guacamole!\nDaddy, Daddy, Daddy, WHAT?\n\nWho’s Daddy’s favorite? (ME!)\nWho’s Daddy’s pride and joy? (ME!)\nWho’s the Big Guy's #1 girl or boy?\n(MEEE!)\n\nAlright kids... Pop-quiz! Time for the rules!\nDon't touch the... (THERMOSTAT!)\nDon't leave the... (LIGHTS ON!)\nMoney doesn't... (GROW ON TREES!)\nAnd don't put your finger in your... (NOSE!)\nOkey-dokey? (ARTICHOKEY!)\nNow... 1, 2, 3...\nDANCE LIKE A DAD!\n\nWho's the pitcher and the hitter and the umpire too?\nWho forgets the lyrics but sings 'em loud for you?\nWho’s the one who’s stuck? (DADDY!)\nWho’s the one out of luck? (DADDY!)\nAnd who spent his last buck on a giant rubber duck? (DADDY!)\nWho’s your best friend? (DADDY!)\nLove you ‘til the end? (DADDY!)\nNow give him a hug—yeah, squeeze him tight!\n\nWho’s Daddy’s favorite? (ME!)\nWho’s Daddy’s pride and joy? (ME!)\nWho’s the Big Guy's #1 girl or boy?\nWho gets the treats? (ME!)\nWho gets the toys? (ME!)\nThe one who fills this house with joy and noise!\nOh Daddy .  You're the best\n\"Don't make me turn this car around!\"\n\"I'm just resting my eyes...\"\nDaddy!\n\nDaddy",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Who is Daddy’s Favorite? | Aly Bouchnak",
      "description": "A funny call-and-response family song celebrating Daddy, with spelling, tickles, silly household rules and a dance-like-a-dad break.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/who-is-daddys-favorite",
      "ogImage": "https://alybouchnak.com/images/release-5d431a2e-5bf9-4cc3-a308-9fd25fce7fc9.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/who-is-daddys-favorite#recording",
      "name": "Who is Daddy’s Favorite?",
      "url": "https://alybouchnak.com/track/who-is-daddys-favorite",
      "duration": "PT3M19S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-08-28",
      "isrcCode": "GX5MY2685965",
      "description": "A funny call-and-response family song celebrating Daddy, with spelling, tickles, silly household rules and a dance-like-a-dad break.",
      "image": "https://alybouchnak.com/images/release-5d431a2e-5bf9-4cc3-a308-9fd25fce7fc9.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/250bcf9c-e14c-456c-a424-731d3f17bb11"
      ]
    },
    "musicbrainzRecordingId": "250bcf9c-e14c-456c-a424-731d3f17bb11",
    "musicbrainzUrl": "https://musicbrainz.org/recording/250bcf9c-e14c-456c-a424-731d3f17bb11",
    "isStandaloneRelease": false,
    "amazonUrl": "https://www.amazon.com/gp/product/B0HBCKFS9L",
    "routine": "Celebration",
    "otherUrl": ""
  },
  {
    "id": 31,
    "slug": "laylas-coming",
    "title": "Layla's Coming",
    "subtitle": "Music by Aly Bouchnak",
    "description": "Layla arrives on her light-up scooter in a movement song with glowing wheels, scooter slides, helmet taps, wiggles and freeze-dance cues.",
    "coverImage": "/images/release-dbc6724f-345d-416c-a79d-8d67db5a6acc.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "",
    "duration": "2:32",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Energetic",
    "isrc": "GXJ2E2651404",
    "upc": "",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "",
    "appleMusicUrl": "",
    "youtubeUrl": "",
    "lyricsPreview": [
      "Wait... do you hear that?",
      "Look down the street!",
      "I think... I think she’s coming!",
      "(Round the corner... go, go, go!)",
      "Layla’s cruising 'round the corner, everybody hide!",
      "(Hide! Hide! Hide!)"
    ],
    "lyricsFull": "Wait... do you hear that?\nLook down the street!\nI think... I think she’s coming!\n(Round the corner... go, go, go!)\n\nLayla’s cruising 'round the corner, everybody hide!\n(Hide! Hide! Hide!)\nLayla’s cruising 'round the corner, everybody hide!\n(Hide! Hide! Hide!)\nShe’s a speedy little mover, riding on a light-up scooter!\nLayla’s cruising 'round the corner, everybody hide!\n\nShe’ll be flashing glowing wheels when she comes!\n(Whoosh! Whoosh!)\nStomp your feet and feel the beat of the drums!\n(Boom! Boom!)\nShe’s the coolest in the crowd, and her playlist’s playing LOUD!\n\nWait... did she bring the speaker?!\n(SHE BROUGHT THE SPEAKER!)\n\nHold on...\nEverybody stop\nEverybody freeze...\n(SHE IS HERE!)\n\nLayla! Layla!\n(Whoosh! Whoosh!)\nGlowing wheels and a speaker too!\nLayla! Layla!\n(Boom! Boom!)\nRound the corner, she's coming for you!\n(Round the corner, GO! GO! GO!)\n\nNow do the Scooter Slide!\n(Slide! Slide!)\nNow do the Helmet Tap!\n(Tap! Tap!)\nDo the Scooter Slide!\n(Slide! Slide!)\nNow do the Wiggle Turn!\n(Turn! Turn!)\n\nUh oh. She’s going too fast. The bass is too heavy!\nFaster! Faster!\n(Spin! Spin! Spin!)\n(Jump! Jump! Jump!)\n\nFREEZE!\n...AGAIN!!!\n\nLayla! Layla!\n(Whoosh! Whoosh!)\nGlowing wheels and a speaker too!\nLayla! Layla!\n(Boom! Boom!)\nRound the corner, she's coming for you!\n(Round the corner, GO! GO! GO!)\n\nPhew. Good job, crew\nWait... do you hear that?\nShe’s coming back!\n(Round the corner, GO! GO! GO!)",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Layla's Coming | Aly Bouchnak",
      "description": "Layla arrives on her light-up scooter in a movement song with glowing wheels, scooter slides, helmet taps, wiggles and freeze-dance cues.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/laylas-coming",
      "ogImage": "https://alybouchnak.com/images/release-dbc6724f-345d-416c-a79d-8d67db5a6acc.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/laylas-coming#recording",
      "name": "Layla's Coming",
      "url": "https://alybouchnak.com/track/laylas-coming",
      "duration": "PT2M32S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-10-15",
      "isrcCode": "GXJ2E2651404",
      "description": "Layla arrives on her light-up scooter in a movement song with glowing wheels, scooter slides, helmet taps, wiggles and freeze-dance cues.",
      "image": "https://alybouchnak.com/images/release-dbc6724f-345d-416c-a79d-8d67db5a6acc.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/353f3da5-fe78-49c4-ac67-33e873a0a49f",
        "https://soundcloud.com/aly-bouchnak/layla-s-coming"
      ]
    },
    "musicbrainzRecordingId": "353f3da5-fe78-49c4-ac67-33e873a0a49f",
    "musicbrainzUrl": "https://musicbrainz.org/recording/353f3da5-fe78-49c4-ac67-33e873a0a49f",
    "isStandaloneRelease": false,
    "amazonUrl": "",
    "routine": "Movement",
    "otherUrl": "",
    "independentSoundCloud": {
      "date": "2026-10-15",
      "url": "https://soundcloud.com/aly-bouchnak/layla-s-coming"
    },
    "soundOnExpected": true
  },
  {
    "id": 32,
    "slug": "silly-goodbye-dance-see-you-later-alligator",
    "title": "Silly Goodbye Dance",
    "subtitle": "A preschool goodbye song with animal actions",
    "description": "Silly Goodbye Dance by Aly Bouchnak is a playful goodbye song for preschool circle time, daycare, and playtime. Wave, hop like a kangaroo, stomp like a dinosaur, and join the animal call-and-response.",
    "coverImage": "/images/silly-goodbye-dance-soundon.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-12-04",
    "duration": "2:37",
    "bpm": 129,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Playful",
    "isrc": "GXFHP2678212",
    "upc": "5064084303704",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "https://open.spotify.com/track/6Jvo1HOj8a1SPtJGBSZKQ4",
    "appleMusicUrl": "",
    "youtubeUrl": "https://music.youtube.com/browse/MPREb_UARgbv7VpRQ",
    "lyricsPreview": [],
    "lyricsFull": "",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Silly Goodbye Dance | Aly Bouchnak",
      "description": "Silly Goodbye Dance by Aly Bouchnak is a playful goodbye song for preschool circle time, daycare, and playtime. Wave, hop like a kangaroo, stomp like a dinosaur, and join the animal call-and-response.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/silly-goodbye-dance-see-you-later-alligator",
      "ogImage": "https://alybouchnak.com/images/silly-goodbye-dance-soundon.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/silly-goodbye-dance-see-you-later-alligator#recording",
      "name": "Silly Goodbye Dance",
      "url": "https://alybouchnak.com/track/silly-goodbye-dance-see-you-later-alligator",
      "duration": "PT2M37S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-09-25",
      "isrcCode": "GXFHP2678212",
      "description": "Silly Goodbye Dance by Aly Bouchnak is a playful goodbye song for preschool circle time, daycare, and playtime. Wave, hop like a kangaroo, stomp like a dinosaur, and join the animal call-and-response.",
      "recordingOf": {
        "@type": "MusicComposition",
        "name": "Silly Goodbye Dance",
        "iswcCode": "T-341.831.906-5"
      },
      "image": "https://alybouchnak.com/images/silly-goodbye-dance-soundon.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/4155dd91-54da-4b31-940a-5c60d15caf8b",
        "https://soundcloud.com/aly-bouchnak/silly-goodbye-dance-see-you-later-alligator"
      ]
    },
    "musicbrainzRecordingId": "4155dd91-54da-4b31-940a-5c60d15caf8b",
    "musicbrainzUrl": "https://musicbrainz.org/recording/4155dd91-54da-4b31-940a-5c60d15caf8b",
    "isStandaloneRelease": true,
    "amazonUrl": "",
    "routine": "Transition",
    "otherUrl": "https://sndo.ffm.to/4ko3n94",
    "releaseStatus": "available",
    "iswc": "T-341.831.906-5",
    "independentSoundCloud": {
      "date": "2026-09-25",
      "url": "https://soundcloud.com/aly-bouchnak/silly-goodbye-dance-see-you-later-alligator"
    },
    "releaseType": "Single"
  },
  {
    "id": 33,
    "slug": "my-little-love",
    "title": "My Little Love",
    "subtitle": "Music by Aly Bouchnak",
    "description": "A family dance song for mamas, papas and little ones, with warm hugs, tiny dancing feet, a freeze break and a funky beat.",
    "coverImage": "/images/my-little-love-cover.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-08-14",
    "duration": "2:59",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Playful",
    "isrc": "GX5MY2603036",
    "upc": "5064011593673",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "https://open.spotify.com/album/12bISkWiAE0A467nBh65Yj",
    "appleMusicUrl": "https://music.apple.com/us/album/6788861011",
    "youtubeUrl": "https://www.youtube.com/playlist?list=OLAK5uy_lz6eT2uj7eRJzAjF5jeSkuVeVFQIsO7J8",
    "lyricsPreview": [
      "Yeah! We got a special vibe today!",
      "For all the Mamas, the Papas, and the little ones!",
      "Are you ready to move?",
      "Are you ready to groove?",
      "Let me see you bounce!",
      "1, 2, 1, 2, 3, Let's GO!"
    ],
    "lyricsFull": "Yeah! We got a special vibe today!\nFor all the Mamas, the Papas, and the little ones!\nAre you ready to move?\nAre you ready to groove?\nLet me see you bounce!\n1, 2, 1, 2, 3, Let's GO!\n\nYou’re my Sweet Pea\nMy whole world, can’t you see?\nNothing else matters to me\n(Put your hands up!)\nYou are my Everything\n\nSafe in my arms\nSo cozy and so warm\nMy little lucky charm\n(Yeah, that's right!)\nYou are my Little Love\n\nYou’re my Sunshine bright!\n(Shine! Shine!)\nYou make the world so light!\n(So bright!)\nEverything’s gonna be alright!\nLet’s hug with all our might!\n\nLook at those tiny feet\nMoving to the funky beat!\nYou make my life complete\n(So sweet!)\nYou are my Everything\n\nWe spin around the floor\nThen we ask for more!\nOpen up every door\n(Let's go! Let's go!)\nYou are my Little Love\n\nWhoa, whoa, whoa... Hold up!\nFreeze!\n\nDon't move a muscle...\nNow... Wiggle your fingers!\nWiggle your toes!\n\nAre you ready for the drop?!\nI said... ARE YOU READY?!\nMAKE SOME NOISE!\n\nYou’re my Cutie Pie!\n(Cutie Pie!)\nThe apple of my eye!\n(My, oh my!)\nYou make my spirit fly!\nYou are my Everything!\n\nYeah!\nJust dance with your baby!\nHold 'em tight!\nAll night!\nDon't stop! Don't stop!\n\nMy Little Love...\nYeah...\nWe out",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "My Little Love | Aly Bouchnak",
      "description": "A family dance song for mamas, papas and little ones, with warm hugs, tiny dancing feet, a freeze break and a funky beat.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/my-little-love",
      "ogImage": "https://alybouchnak.com/images/my-little-love-cover.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/my-little-love#recording",
      "name": "My Little Love",
      "url": "https://alybouchnak.com/track/my-little-love",
      "duration": "PT2M59S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-08-14",
      "isrcCode": "GX5MY2603036",
      "description": "A family dance song for mamas, papas and little ones, with warm hugs, tiny dancing feet, a freeze break and a funky beat.",
      "image": "https://alybouchnak.com/images/my-little-love-cover.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/429a7557-31b7-444c-8dce-61bc93032c49"
      ]
    },
    "musicbrainzRecordingId": "429a7557-31b7-444c-8dce-61bc93032c49",
    "musicbrainzUrl": "https://musicbrainz.org/recording/429a7557-31b7-444c-8dce-61bc93032c49",
    "isStandaloneRelease": false,
    "amazonUrl": "https://music.amazon.ca/albums/B0H83TB29P",
    "routine": "Movement",
    "otherUrl": ""
  },
  {
    "id": 34,
    "slug": "llama-drama-in-pajamas",
    "title": "Llama (Drama in Pajamas)",
    "subtitle": "Music by Aly Bouchnak",
    "description": "A playful bedtime story about a llama in polka-dot pajamas, with stop-and-go cues, putting toys away, turning book pages and a quiet goodnight.",
    "coverImage": "/images/llama-drama-in-pajamas-soundon.webp",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-12-18T06:00:00Z",
    "duration": "2:47",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Transitional",
    "isrc": "GXFHP2629495",
    "upc": "5064084305135",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "",
    "appleMusicUrl": "",
    "youtubeUrl": "",
    "lyricsPreview": [
      "Llama! (STOP!)",
      "Mama! (GO!)",
      "Pajama! (STOP!)",
      "Alabama! (GO!)",
      "There’s a Llama, lives in Alabama",
      "Wiggling around in his polka-dot pajama!"
    ],
    "lyricsFull": "Llama! (STOP!)\nMama! (GO!)\nPajama! (STOP!)\nAlabama! (GO!)\n\nThere’s a Llama, lives in Alabama\nWiggling around in his polka-dot pajama!\nHe’s waiting for his Mama, for the end of the day\nTo take the toys and put them all away!\nIs he sleepy? (NO!)\nIs he ready? (YES!)\nPut the llama-pajama to the test!\n\nLlama, Llama – Drama in Pajamas!\nBanana, Banana – all the way from Bahamas!\nA bedtime story, a whole panorama\nNo more drama for the Llama in Alabama!\n\nLlama, Llama – Drama in Pajamas!\n\nLeo’s got the book\nMax is in the bed\nVisions of bananas dancing in his head!\nFrom the islands, way out in the sea\nA story for you and a story for me!\nOne page! (FLIP!)\nTwo pages! (FLIP!)\nBedtime’s coming... don't you let it slip!\n\nNow... the Llama is... waiting...\n(Wait for it...)\nDRAMA!\nNow... the Llama is... eating...\n(Wait for it...)\nBANANA!\n\nIs everybody ready for the story?\n3... 2... 1... SHHHH!\nSilence for one beat\n\nLlama...\nPajama...\nBanana...\nBahamas...\nNo more drama...\n\nGoodnight, Llama",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Llama (Drama in Pajamas) | Aly Bouchnak",
      "description": "A playful bedtime story about a llama in polka-dot pajamas, with stop-and-go cues, putting toys away, turning book pages and a quiet goodnight.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/llama-drama-in-pajamas",
      "ogImage": "https://alybouchnak.com/images/llama-drama-in-pajamas-soundon.webp"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/llama-drama-in-pajamas#recording",
      "name": "Llama (Drama in Pajamas)",
      "url": "https://alybouchnak.com/track/llama-drama-in-pajamas",
      "duration": "PT2M47S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-10-09",
      "isrcCode": "GXFHP2629495",
      "description": "A playful bedtime story about a llama in polka-dot pajamas, with stop-and-go cues, putting toys away, turning book pages and a quiet goodnight.",
      "recordingOf": {
        "@type": "MusicComposition",
        "name": "Llama (Drama in Pajamas)",
        "iswcCode": "T-341.831.849-3"
      },
      "image": "https://alybouchnak.com/images/llama-drama-in-pajamas-soundon.webp",
      "sameAs": [
        "https://musicbrainz.org/recording/918159d7-f659-4d7c-9291-5a7a00e97e63",
        "https://soundcloud.com/aly-bouchnak/llama-drama-in-pajamas"
      ]
    },
    "musicbrainzRecordingId": "918159d7-f659-4d7c-9291-5a7a00e97e63",
    "musicbrainzUrl": "https://musicbrainz.org/recording/918159d7-f659-4d7c-9291-5a7a00e97e63",
    "isStandaloneRelease": true,
    "amazonUrl": "",
    "routine": "Bedtime",
    "otherUrl": "",
    "releaseStatus": "announced",
    "iswc": "T-341.831.849-3",
    "independentSoundCloud": {
      "date": "2026-10-09",
      "url": "https://soundcloud.com/aly-bouchnak/llama-drama-in-pajamas"
    },
    "releaseType": "Single"
  },
  {
    "id": 35,
    "slug": "billy-boy",
    "title": "Billy Boy",
    "subtitle": "Music by Aly Bouchnak",
    "description": "A modern Billy Boy sing-along about exploring the sky, sea, moon and park, with jumping, spinning and a playful dance drop.",
    "coverImage": "/images/release-7d43efd4-4693-4de5-a3e2-07d1a0fac646.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "",
    "duration": "2:07",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Energetic",
    "isrc": "GXF972681613",
    "upc": "",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "",
    "appleMusicUrl": "",
    "youtubeUrl": "",
    "lyricsPreview": [
      "Oh, where have you been, Billy Boy, Billy Boy?",
      "Oh, where have you been, charming Billy?",
      "I have been to the sky",
      "I have been to the sea",
      "He’s a young thing",
      "And cannot leave his mommy!"
    ],
    "lyricsFull": "Oh, where have you been, Billy Boy, Billy Boy?\nOh, where have you been, charming Billy?\n\nI have been to the sky\nI have been to the sea\nHe’s a young thing\nAnd cannot leave his mommy!\nWAIT FOR THE DROP!\n\nHe’s the one! (Billy Boy!)\nOn the run! (Billy Boy!)\nHe’s the joy of the house—\nAnd he’s having all the fun!\nB-B-Billy!\nB-B-Billy!\nHe’s our charming Billy Boy!\n\nI been to the moon!\nI been to the park!\nI saw a light\nIn the dark!\nI saw a fish\nI saw a tree\nEverything's waiting\nJUST FOR ME!\n\nIs he jumping? (BILLY!)\nIs he spinning? (BILLY!)\nIs he winning? (BILLY!)\nGO BILLY, GO!\n\nHe’s the one! (Billy Boy!)\nOn the run! (Billy Boy!)\nHe’s the joy of the house—\nAnd he’s having all the fun!\nB-B-Billy!\nB-B-Billy!\nHe’s our charming Billy Boy!\n\nBilly Boy...\nCharming Billy...\nHe’s back",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Billy Boy | Aly Bouchnak",
      "description": "A modern Billy Boy sing-along about exploring the sky, sea, moon and park, with jumping, spinning and a playful dance drop.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/billy-boy",
      "ogImage": "https://alybouchnak.com/images/release-7d43efd4-4693-4de5-a3e2-07d1a0fac646.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/billy-boy#recording",
      "name": "Billy Boy",
      "url": "https://alybouchnak.com/track/billy-boy",
      "duration": "PT2M07S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-09-11",
      "isrcCode": "GXF972681613",
      "description": "A modern Billy Boy sing-along about exploring the sky, sea, moon and park, with jumping, spinning and a playful dance drop.",
      "image": "https://alybouchnak.com/images/release-7d43efd4-4693-4de5-a3e2-07d1a0fac646.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/cfa20fd7-6247-48b2-b8b4-063825d3b200",
        "https://soundcloud.com/aly-bouchnak/billy-boy"
      ]
    },
    "musicbrainzRecordingId": "cfa20fd7-6247-48b2-b8b4-063825d3b200",
    "musicbrainzUrl": "https://musicbrainz.org/recording/cfa20fd7-6247-48b2-b8b4-063825d3b200",
    "isStandaloneRelease": false,
    "amazonUrl": "",
    "routine": "Playtime",
    "otherUrl": "",
    "independentSoundCloud": {
      "date": "2026-09-11",
      "url": "https://soundcloud.com/aly-bouchnak/billy-boy"
    }
  },
  {
    "id": 36,
    "slug": "bock-bock-chicken-2026",
    "title": "Bock Bock Chicken",
    "subtitle": "Music by Aly Bouchnak",
    "description": "A chicken dance song with a yellow banana, blue pajamas, wing wiggling, tail shaking and a playful “Bock-bock” refrain.",
    "coverImage": "/images/release-6b90db63-49d2-4d3b-9450-438bc0ceaa99.jpg",
    "artist": "Aly Bouchnak",
    "releaseDate": "2026-07-10",
    "duration": "2:29",
    "bpm": 0,
    "genre": "Children's Music",
    "ageRange": "",
    "mood": "Playful",
    "isrc": "GX5MY2662913",
    "upc": "5064011809538",
    "album": "The Bloom's House: Volume 2",
    "albumUrl": "/album/the-blooms-house-volume-2",
    "spotifyUrl": "",
    "appleMusicUrl": "https://music.apple.com/us/album/bock-bock-chicken-single/6792094739?uo=4",
    "youtubeUrl": "https://www.youtube.com/watch?v=CqGv6u77i8M",
    "lyricsPreview": [
      "Bock Bock Bock Ba-Bock",
      "Bock-bock-bock-bock chicken!",
      "Bock-bock-bock Holding a yellow banana!",
      "Bock-bock-bock-bock chicken!",
      "Bock-bock I'm jumping in my",
      "Bluuuuue"
    ],
    "lyricsFull": "Bock Bock Bock Ba-Bock\nBock-bock-bock-bock chicken!\nBock-bock-bock Holding a yellow banana!\nBock-bock-bock-bock chicken!\nBock-bock I'm jumping in my\nBluuuuue\nPajamas!\n\nBock-bock chicken!\nWith a banana! (Bock-bock-bock)\nI'm jumping in my blue pajamas! (Let's Bock)\nBock-bock chicken!\nWith a banana! (Bock-bock-bock)\nI'm jumping in my blue pajamas! (And Bock)\n\nWiggle my wings and shake my tail!\nHop on the couch, I will not fail!\nFlap-flap-flap and drop it low!\nThat is how the chickens go!\n\nBock-bock chicken!\nWith a banana! (Bock-bock-bock)\nI'm jumping in my blue pajamas! (Like a duck)\nBock-bock chicken!\nWith a banana! (Bock-bock-bock)\nI'm jumping in my blue pajamas! (I'm stuck, I'm stuck)\n\nBock (ba-bock) ba-bock (bock) chickens!\nBock (bock) bock (banana)\nBock (ba-bock) ba-bock (bock) chickens!\n(Jumping in) my (pajamas!)\n\nBock-bock chicken!\nBock-bock-bock-bock chickens!\nBock-bock-bock-bock chicken!\n(Jumping in) my (pajamas!)\n\nBock-bock chicken!\nWith a banana! (Bock-bock-bock)\nI'm jumping in my blue pajamas! (And Cluck)\nBock-bock chicken!\nWith a banana! (Bock-bock-bock)\nI'm jumping in my blue pajamas!\n\nBock Ba-Bock Ba-Bock Bock-Bock Bock-Bock!\nChicken dancing nonstop!\n\nBa-Ba Ba-Ba Ba-Ba Bock Bock-Bock!\nBa-Ba Ba-Ba Ba-Ba Bock Bock-Bock!\nBock-Bock Bock-Bock! Bock Bock-Bock!\n\nBock-bock-bock-bock chicken!\nBock-bock Holding a yellow banana!\nBock-bock-bock-bock chicken!\nBock-bock I'm jumping in my\nBluuuuuuuuuuuuue\nPajamas!\n\nBa-Ba Ba-Ba Ba-Ba Bock Bock-Bock!\nBock-Bock! Bock Bock-Bock! (Bock)\nBock Ba-Bock Ba-Bock Bock-Bock-Bock!\nBock-Bock Bock-Bock! Bock-Bock!\nBock-Bock Bock-Bock! Bock-Bock!\nBock-Bock Bock-Bock! Bock-Bock!\nBa-Ba Ba-Ba Ba-Ba Bock Bock-Bock!\nBock Bock Bock!\nBock! Bock!\nBock!\nBock!",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "Bock Bock Chicken | Aly Bouchnak",
      "description": "A chicken dance song with a yellow banana, blue pajamas, wing wiggling, tail shaking and a playful “Bock-bock” refrain.",
      "keywords": "Aly Bouchnak, The Blooms House, childrens music",
      "canonical": "https://alybouchnak.com/track/bock-bock-chicken-2026",
      "ogImage": "https://alybouchnak.com/images/release-6b90db63-49d2-4d3b-9450-438bc0ceaa99.jpg"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/bock-bock-chicken-2026#recording",
      "name": "Bock Bock Chicken",
      "url": "https://alybouchnak.com/track/bock-bock-chicken-2026",
      "duration": "PT2M29S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "inAlbum": {
        "@type": "MusicAlbum",
        "name": "The Bloom's House: Volume 2",
        "@id": "https://alybouchnak.com/album/the-blooms-house-volume-2"
      },
      "datePublished": "2026-07-10",
      "isrcCode": "GX5MY2662913",
      "description": "A chicken dance song with a yellow banana, blue pajamas, wing wiggling, tail shaking and a playful “Bock-bock” refrain.",
      "image": "https://alybouchnak.com/images/release-6b90db63-49d2-4d3b-9450-438bc0ceaa99.jpg",
      "sameAs": [
        "https://musicbrainz.org/recording/f0319532-c9ca-4f56-b724-eea2c49793ec"
      ]
    },
    "musicbrainzRecordingId": "f0319532-c9ca-4f56-b724-eea2c49793ec",
    "musicbrainzUrl": "https://musicbrainz.org/recording/f0319532-c9ca-4f56-b724-eea2c49793ec",
    "isStandaloneRelease": true,
    "releaseGroupId": "c52d9440-eee4-4431-8b78-a7a9c76c99d0",
    "releaseType": "Single",
    "amazonUrl": "",
    "routine": "Movement",
    "otherUrl": ""
  },
  {
    "id": 37,
    "slug": "the-wiggity-twist",
    "artist": "Aly Bouchnak",
    "bpm": 0,
    "ageRange": "",
    "mood": "",
    "album": "",
    "albumUrl": "",
    "spotifyUrl": "",
    "appleMusicUrl": "",
    "youtubeUrl": "",
    "lyricsPreview": [],
    "lyricsFull": "",
    "educationalBenefits": [],
    "artistNote": "",
    "relatedTracks": [],
    "seo": {
      "title": "The Wiggity Twist | Aly Bouchnak",
      "description": "The Wiggity Twist by Aly Bouchnak turns little wiggles into an easy dance break. It is the first single from The Bloom’s House: Volume 3.",
      "keywords": "",
      "canonical": "https://alybouchnak.com/track/the-wiggity-twist",
      "ogImage": "https://alybouchnak.com/images/the-wiggity-twist-soundon.webp"
    },
    "trackSchema": {
      "@context": "https://schema.org",
      "@type": "MusicRecording",
      "@id": "https://alybouchnak.com/track/the-wiggity-twist#recording",
      "name": "The Wiggity Twist",
      "url": "https://alybouchnak.com/track/the-wiggity-twist",
      "duration": "PT2M57S",
      "genre": "Children's Music",
      "byArtist": {
        "@type": "Person",
        "@id": "https://alybouchnak.com/#artist",
        "name": "Aly Bouchnak"
      },
      "isrcCode": "QT8CS2683527",
      "description": "The Wiggity Twist by Aly Bouchnak turns little wiggles into an easy dance break. It is the first single from The Bloom’s House: Volume 3.",
      "recordingOf": {
        "@type": "MusicComposition",
        "name": "The Wiggity Twist",
        "iswcCode": "T-346.080.359-8"
      },
      "image": "https://alybouchnak.com/images/the-wiggity-twist-soundon.webp",
      "sameAs": []
    },
    "title": "The Wiggity Twist",
    "subtitle": "A wiggle dance for toddlers and preschoolers",
    "description": "The Wiggity Twist by Aly Bouchnak turns little wiggles into an easy dance break. It is the first single from The Bloom’s House: Volume 3.",
    "releaseDate": "2027-01-01",
    "releaseStatus": "announced",
    "coverImage": "/images/the-wiggity-twist-soundon.webp",
    "duration": "2:57",
    "genre": "Children's Music",
    "routine": "Movement",
    "upc": "5064084980530",
    "isrc": "QT8CS2683527",
    "iswc": "T-346.080.359-8",
    "otherUrl": "https://sndo.ffm.to/m5alnro",
    "isStandaloneRelease": true,
    "releaseType": "Single",
    "amazonUrl": ""
  }
];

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
