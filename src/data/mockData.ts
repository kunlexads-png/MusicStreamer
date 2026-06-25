/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Song, Artist, Album, Playlist, PodcastChannel, SocialActivity, UserStats, UserProfile } from '../types';

// Let's create realistic seeds
export const SEED_ARTISTS: Artist[] = [
  {
    id: 'art-1',
    name: 'Aetherial Echoes',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400',
    bio: 'Pioneers of the Neo-Ambient movement. Blending soaring synth pads with natural acoustics to craft vast, emotional landscapes of sound. Based in Reykjavik.',
    followers: 245102,
    socials: { spotify: 'https://spotify.com', instagram: 'https://instagram.com' },
    popularSongs: [],
    albums: []
  },
  {
    id: 'art-2',
    name: 'Jade Velvet',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    bio: 'Soulful, modern classic jazz singer with a sultry vocal delivery that effortlessly slides over smooth bossa grooves and warm electric pianos.',
    followers: 382400,
    socials: { twitter: 'https://twitter.com', instagram: 'https://instagram.com' },
    popularSongs: [],
    albums: []
  },
  {
    id: 'art-3',
    name: 'Hyperspace Cadets',
    imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=400',
    bio: 'Full throttle cyberpunk synthwave producers creating retro-futuristic anthems straight out of 1980s neon-lit futuristic Tokyo.',
    followers: 129440,
    socials: { spotify: 'https://spotify.com' },
    popularSongs: [],
    albums: []
  },
  {
    id: 'art-4',
    name: 'Verdant Grove',
    imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400',
    bio: 'Acclaimed acoustic indie folk collective weaving lush vocal harmonies over fingerpicked guitars, cello solos, and field recordings of wind and forest.',
    followers: 512218,
    socials: { instagram: 'https://instagram.com' },
    popularSongs: [],
    albums: []
  },
  {
    id: 'art-5',
    name: 'Prism Overdrive',
    imageUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=400',
    bio: 'High energy Future Bass and Hyperpop producer, delivering sparkling cascading synthesizers and chip-tune inspired rhythmic energy.',
    followers: 198421,
    socials: { twitter: 'https://twitter.com', spotify: 'https://spotify.com' },
    popularSongs: [],
    albums: []
  }
];

export const SEED_ALBUMS: Album[] = [
  {
    id: 'alb-1',
    title: 'Aurora Borealis',
    artistId: 'art-1',
    artistName: 'Aetherial Echoes',
    coverUrl: 'https://images.unsplash.com/photo-1518235506717-e1edb106f214?auto=format&fit=crop&q=80&w=400',
    releaseDate: '2025-11-12',
    genre: 'Ambient',
    description: 'An atmospheric soundscape journey mapping the high-altitude physics of the Northern Lights through modular synthesis and live cello.',
    songs: []
  },
  {
    id: 'alb-2',
    title: 'Midnight Whispers',
    artistId: 'art-2',
    artistName: 'Jade Velvet',
    coverUrl: 'https://images.unsplash.com/photo-1484755560693-a4074577af3a?auto=format&fit=crop&q=80&w=400',
    releaseDate: '2026-02-14',
    genre: 'Vocal Jazz',
    description: 'Late-night standard ballads and intimate original songs recapping rain-slicked city alleys and vintage dimly lit speakeasies.',
    songs: []
  },
  {
    id: 'alb-3',
    title: 'Megacity Run 2099',
    artistId: 'art-3',
    artistName: 'Hyperspace Cadets',
    coverUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400',
    releaseDate: '2025-08-10',
    genre: 'Synthwave',
    description: 'A relentless driving fast-paced soundtrack for custom motorcycle racing in simulated holographic highway grids.',
    songs: []
  },
  {
    id: 'alb-4',
    title: 'Whispering Canopy',
    artistId: 'art-4',
    artistName: 'Verdant Grove',
    coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=400',
    releaseDate: '2024-05-18',
    genre: 'Acoustic Folk',
    description: 'Our acoustic songs for firesides, camping trips, and calm woodland wanderings.',
    songs: []
  },
  {
    id: 'alb-5',
    title: 'Pixel Glitch Odyssey',
    artistId: 'art-5',
    artistName: 'Prism Overdrive',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400',
    releaseDate: '2026-04-01',
    genre: 'Future Bass',
    description: 'A vibrant burst of high-speed digital pop, featuring glitch vocals, intense arpeggios, and heavy baseline sweeps.',
    songs: []
  }
];

export const SYNCHRONIZED_LYRICS_SAMPLE = [
  { time: 0, text: "🎵 (Intro Ambient Synthesizer Theme)" },
  { time: 5, text: "I can feel the cold mist falling down..." },
  { time: 10, text: "In the shadow of a glowing, neon town." },
  { time: 15, text: "Wait for the emerald light to show the street," },
  { time: 20, text: "Echoes of yesterday beneath our shifting feet." },
  { time: 25, text: "🎵 (Soaring Musical Climax - Synth Solos)" },
  { time: 35, text: "Will we dissolve into the digital stream?" },
  { time: 40, text: "Or live forever in this emerald-colored dream?" },
  { time: 45, text: "Hold onto the light, don't let it fade away," },
  { time: 50, text: "We're of the twilight, waiting for the day." },
  { time: 55, text: "🎵 (Smooth acoustic outro fades out)" }
];

export const JAZZ_LYRICS_SAMPLE = [
  { time: 0, text: "🎷 (Sultry Saxophone Introduction)" },
  { time: 4, text: "The rain plays a song on the window pane..." },
  { time: 9, text: "Washing the city's crowded streets of pain." },
  { time: 14, text: "You order an espresso, I order a glass of ruby wine," },
  { time: 19, text: "And for a single moment, everything is perfectly fine." },
  { time: 24, text: "In the midnight whisper of a velvet room..." },
  { time: 29, text: "We find our sanctuary, far away from all gloom." },
  { time: 35, text: "🎵 (Double Bass and Piano Duet)" },
  { time: 45, text: "Hold my hand, feel the rhythm of raw jazz play," },
  { time: 51, text: "Until the morning sweepers sweep the shadows away." },
  { time: 56, text: "🎷 (Outro sax solo trailing of)" }
];

export const FOLK_LYRICS_SAMPLE = [
  { time: 0, text: "🌲 (Ambient forest sounds & acoustic fingerpicking)" },
  { time: 5, text: "Rustling maples, smoke from a cedar fire..." },
  { time: 10, text: "Climbing a road that goes a little higher." },
  { time: 15, text: "We leave the radio towers far behind," },
  { time: 20, text: "Nothing but green and peace of mind." },
  { time: 25, text: "Oh, are you listening to the canopy's sound?" },
  { time: 31, text: "Roots of history deep in the mountain ground." },
  { time: 36, text: "🌲 (Harmonica and acoustic banjo interlude)" },
  { time: 46, text: "Home is wherever we set our weary feet," },
  { time: 52, text: "Far from the noise of the concrete street." },
  { time: 58, text: "🌲 (CRICKETS sound & acoustic guitar fades)" }
];

// Seed raw tracks for high-fidelity experience
export const SEED_TRACK_INFO = [
  { title: "Glow in the Atmosphere", albumIndex: 0, id: "tr-1", duration: 180, lyrics: SYNCHRONIZED_LYRICS_SAMPLE },
  { title: "Northern Zenith", albumIndex: 0, id: "tr-2", duration: 240, lyrics: SYNCHRONIZED_LYRICS_SAMPLE },
  { title: "Subzero Dream", albumIndex: 0, id: "tr-3", duration: 195 },
  { title: "Thermal Current", albumIndex: 0, id: "tr-4", duration: 210 },
  { title: "Silent Solar Wind", albumIndex: 0, id: "tr-5", duration: 260 },

  { title: "Rainy Cafe speakeasy", albumIndex: 1, id: "tr-6", duration: 144, lyrics: JAZZ_LYRICS_SAMPLE },
  { title: "Espresso & Raindrops", albumIndex: 1, id: "tr-7", duration: 172, lyrics: JAZZ_LYRICS_SAMPLE },
  { title: "Ruby Wine Waltz", albumIndex: 1, id: "tr-8", duration: 202 },
  { title: "Velvet Midnight Echoes", albumIndex: 1, id: "tr-9", duration: 185 },
  { title: "Bossa Crimson", albumIndex: 1, id: "tr-10", duration: 155 },

  { title: "Synthetic Overdrive", albumIndex: 2, id: "tr-11", duration: 215, lyrics: SYNCHRONIZED_LYRICS_SAMPLE },
  { title: "Vector Highway Ride", albumIndex: 2, id: "tr-12", duration: 188 },
  { title: "Analog Sunset", albumIndex: 2, id: "tr-13", duration: 204 },
  { title: "Grid Runners", albumIndex: 2, id: "tr-14", duration: 196 },
  { title: "Sologlow Horizon", albumIndex: 2, id: "tr-15", duration: 232 },

  { title: "Fireside Maple", albumIndex: 3, id: "tr-16", duration: 220, lyrics: FOLK_LYRICS_SAMPLE },
  { title: "Cedar Smoke Epiphany", albumIndex: 3, id: "tr-17", duration: 245, lyrics: FOLK_LYRICS_SAMPLE },
  { title: "Lush Roots", albumIndex: 3, id: "tr-18", duration: 195 },
  { title: "Whispering Branches", albumIndex: 3, id: "tr-19", duration: 212 },
  { title: "The Mountain Road", albumIndex: 3, id: "tr-20", duration: 230 },

  { title: "Chiptune Sunshine", albumIndex: 4, id: "tr-21", duration: 165, lyrics: SYNCHRONIZED_LYRICS_SAMPLE },
  { title: "Sparkling Arpeggiations", albumIndex: 4, id: "tr-22", duration: 178 },
  { title: "Glitch Dreamscape", albumIndex: 4, id: "tr-23", duration: 150 },
  { title: "Future Hyperjump", albumIndex: 4, id: "tr-24", duration: 182 },
  { title: "Pixel Bounce Beat", albumIndex: 4, id: "tr-25", duration: 168 }
];

export const SEED_PODCASTS: PodcastChannel[] = [
  {
    id: 'pod-1',
    title: 'The Synthwave Chronicles',
    host: 'Major Laser Ray',
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400',
    description: 'Exploring the history, gear, and aesthetic of synthwave, cyberpunk, and outrun culture. Deep interviews with modern producers.',
    category: 'Technology & Music',
    subscribers: 24395,
    isSubscribed: false,
    episodes: [
      {
        id: 'ep-1',
        title: 'Building a Modular Rack for Sci-Fi Pads',
        podcastId: 'pod-1',
        podcastTitle: 'The Synthwave Chronicles',
        coverUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400',
        description: 'Host Major Laser Ray sits down with Eurorack wizards to map out the ideal synthesizer configurations for 1980s cinematic atmosphere.',
        duration: 2100, // 35 min
        releaseDate: '2026-06-10',
        plays: 4022,
        audioUrl: ''
      },
      {
        id: 'ep-2',
        title: 'Cyberpunk Soundscapes: Sound Design in Futurism',
        podcastId: 'pod-1',
        podcastTitle: 'The Synthwave Chronicles',
        coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400',
        description: 'Analyzing how blade runner and retrofuturist aesthetics are translated into electronic wave synthesis.',
        duration: 1850,
        releaseDate: '2026-06-01',
        plays: 5120,
        audioUrl: ''
      }
    ]
  },
  {
    id: 'pod-2',
    title: 'Mindful Soundscapes',
    host: 'Elena Rostova',
    imageUrl: 'https://images.unsplash.com/photo-1518235506717-e1edb106f214?auto=format&fit=crop&q=80&w=400',
    description: 'Weekly guided sound journeys to help you focus, meditate, sleep, and relieve modern city stress.',
    category: 'Health & Wellness',
    subscribers: 61033,
    isSubscribed: true,
    episodes: [
      {
        id: 'ep-3',
        title: 'Deep Focus: Forest Rain & Binaural Bells',
        podcastId: 'pod-2',
        podcastTitle: 'Mindful Soundscapes',
        coverUrl: 'https://images.unsplash.com/photo-1518235506717-e1edb106f214?auto=format&fit=crop&q=80&w=400',
        description: 'Immersive sound recording from the Pacific Northwest rain forests coupled with subtle pink-noise bells pitched at 432Hz.',
        duration: 3600, // 1 hour
        releaseDate: '2026-06-14',
        plays: 12051,
        audioUrl: ''
      },
      {
        id: 'ep-4',
        title: 'Digital Detox: Silent Breathing Routine',
        podcastId: 'pod-2',
        podcastTitle: 'Mindful Soundscapes',
        coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=400',
        description: 'A quiet 15-minute guided session featuring dynamic, slow ocean visual soundscapes and paced breathing ticks.',
        duration: 900,
        releaseDate: '2026-05-25',
        plays: 8430,
        audioUrl: ''
      }
    ]
  }
];

export const SEED_PLAYLISTS: Playlist[] = [
  {
    id: 'pl-1',
    name: 'Emerald Chillout',
    description: 'Smooth, relaxing organic tracks designed to settle you into your creative zone. Styled for study or coding.',
    coverUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=400',
    createdBy: 'Emerald Curators',
    songs: ['tr-1', 'tr-6', 'tr-16', 'tr-7', 'tr-2'],
    isSystem: true,
    comments: [
      {
        id: 'c-1',
        userName: 'Aline_K',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
        content: 'This list helped me finish my thesis code! Unbelievable pacing and flow.',
        timestamp: '2 hours ago',
        likes: 42
      },
      {
        id: 'c-2',
        userName: 'DevZero',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100',
        content: 'Loving the ambient folk transition around track 3. Pure magic.',
        timestamp: '1 day ago',
        likes: 18
      }
    ]
  },
  {
    id: 'pl-2',
    name: 'Cyberpunk Drive Night',
    description: 'Futuristic overdrive synthwaves and grinding basslines for when you need that fast-paced energetic focus.',
    coverUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400',
    createdBy: 'Neon Knights',
    songs: ['tr-11', 'tr-12', 'tr-13', 'tr-14', 'tr-15', 'tr-24'],
    isSystem: true,
    comments: []
  },
  {
    id: 'pl-3',
    name: 'Daily Mix 1',
    description: 'Your hyperdefined capsule of soothing ambient echo and rich acoustic melodies. Refreshed daily.',
    coverUrl: 'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&q=80&w=400',
    createdBy: 'Al Smart Recommendations',
    songs: ['tr-3', 'tr-4', 'tr-8', 'tr-18', 'tr-21'],
    isSystem: true
  },
  {
    id: 'pl-4',
    name: 'Discover Weekly',
    description: 'Weekly musical discoveries made specifically for your ears. Highly experimental future bass and slow-burn bossa.',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=400',
    createdBy: 'Al Smart Recommendations',
    songs: ['tr-5', 'tr-10', 'tr-15', 'tr-20', 'tr-25'],
    isSystem: true
  }
];

export const MOCK_SOCIAL_FEED: SocialActivity[] = [
  {
    id: 'soc-1',
    userName: 'Miles Carter',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    actionType: 'listened',
    targetName: 'Rainy Cafe speakeasy',
    timeAgo: 'Just now'
  },
  {
    id: 'soc-2',
    userName: 'Sophia Chen',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
    actionType: 'liked',
    targetName: 'Aetherial Echoes',
    timeAgo: '5m ago'
  },
  {
    id: 'soc-3',
    userName: 'Kaito Tanaka',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100',
    actionType: 'playlist',
    targetName: 'Emerald Chillout',
    timeAgo: '2h ago'
  },
  {
    id: 'soc-4',
    userName: 'Chloe Miller',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
    actionType: 'followed',
    targetName: 'Jade Velvet',
    timeAgo: '4h ago'
  }
];

export const MOCK_USER_PROFILE: UserProfile = {
  name: 'Kunle Star',
  email: 'kunlex4star@gmail.com',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
  plan: 'Premium',
  accentColor: 'emerald',
  language: 'en'
};

export const MOCK_LISTEN_STATS: UserStats = {
  totalListeningTime: 2450, // mins
  favoriteGenre: 'Emerald Ambient',
  recentlyPlayed: ['tr-1', 'tr-6', 'tr-11', 'tr-16', 'tr-21'],
  likedTracks: ['tr-1', 'tr-6', 'tr-16'],
  savedAlbums: ['alb-1', 'alb-2'],
  followedArtists: ['art-1', 'art-2'],
  weeklyActivity: [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 80 },
    { day: 'Wed', minutes: 120 },
    { day: 'Thu', minutes: 60 },
    { day: 'Fri', minutes: 180 },
    { day: 'Sat', minutes: 210 },
    { day: 'Sun', minutes: 150 }
  ]
};

/**
 * Procedural Music Database Generator
 * Extends the seed data to guarantee:
 * - 500+ songs
 * - 100+ albums
 * - 50+ artists
 * - 30+ playlists
 * - 20+ podcasts
 */
export function generateFullDatabase(): {
  songs: Song[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
  podcasts: PodcastChannel[];
} {
  // Let's create copies we can expand
  const artists: Artist[] = [...SEED_ARTISTS];
  const albums: Album[] = [...SEED_ALBUMS];
  const songs: Song[] = [];
  const podcasts: PodcastChannel[] = [...SEED_PODCASTS];
  const playlists: Playlist[] = [...SEED_PLAYLISTS];

  // 1. Generate up to 52 Artists
  const firstNames = ['Lucas', 'Aria', 'Soren', 'Naomi', 'Elijah', 'Milo', 'Enya', 'Lyra', 'Keon', 'Hale', 'Zephyr', 'Orion', 'Yuna', 'Cassian', 'Nova', 'Lumi', 'Fennec', 'Vesper', 'Ayla', 'Banyan', 'Talon', 'Echo', 'Thorne', 'Selene', 'Isla', 'Rogue', 'Sol'];
  const lastNames = ['Project', 'Soundscape', 'Trio', 'Quartet', 'Frequency', 'Pulse', 'Wave', 'Harmony', 'Duo', 'Collective', 'Orchestra', 'Modulator', 'Chamber', 'Drift', 'Acoustics', 'Theory', 'Ensemble', 'Symphony', 'Knights', 'Alchemists'];
  const artistImages = [
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400'
  ];

  while (artists.length < 55) {
    const fn = firstNames[artists.length % firstNames.length];
    const ln = lastNames[(artists.length * 3) % lastNames.length];
    const name = `${fn} ${ln}`;
    const id = `art-${artists.length + 1}`;
    artists.push({
      id,
      name,
      imageUrl: artistImages[artists.length % artistImages.length],
      bio: `${name} is an award-winning creative performance engine crafting immersive musical directions. Their signature style layers deep structural resonances with contemporary synthesis.`,
      followers: Math.floor(Math.random() * 450000) + 12000,
      socials: { spotify: 'https://spotify.com', twitter: 'https://twitter.com' },
      popularSongs: [],
      albums: []
    });
  }

  // 2. Generate up to 105 albums
  const albumPre = ['Echoes of', 'Journey to', 'Visions of', 'Rhythms of', 'Songs from', 'Tales of', 'Legacy of', 'Sounds of', 'Chronicles of', 'Secrets from', 'Hues of', 'Reflections in'];
  const albumSuf = ['the Void', 'the canopy', 'Neon Grids', 'Deep Oceans', 'Celestial Sky', 'Bossa Night', 'the Forest', 'Speakeasies', 'the Highlands', 'Emerald Groves', 'Silicon Hearts', 'Liquid Dust'];
  const albumCovers = [
    'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1446057032654-9d8885db76c6?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400'
  ];

  const albumLanguages = ['Ambient', 'Vocal Jazz', 'Synthwave', 'Acoustic Folk', 'Future Bass', 'Lofi Hip Hop', 'Techno', 'Indie Rock', 'Neo-Classical', 'Cyberpunk'];

  while (albums.length < 105) {
    const artist = artists[albums.length % artists.length];
    const pre = albumPre[albums.length % albumPre.length];
    const suf = albumSuf[(albums.length * 2) % albumSuf.length];
    const title = `${pre} ${suf}`;
    const id = `alb-${albums.length + 1}`;
    const genre = albumLanguages[albums.length % albumLanguages.length];

    albums.push({
      id,
      title,
      artistId: artist.id,
      artistName: artist.name,
      coverUrl: albumCovers[albums.length % albumCovers.length],
      releaseDate: `202${3 + (albums.length % 4)}-0${(albums.length % 9) + 1}-12`,
      genre,
      description: `A unique sonic masterpiece detailing structural narratives and custom acoustic themes of ${title}. Perfect for focused exploration.`,
      songs: []
    });
  }

  // Map seed tracks first
  for (const trackInfo of SEED_TRACK_INFO) {
    const alb = albums[trackInfo.albumIndex];
    const tr: Song = {
      id: trackInfo.id,
      title: trackInfo.title,
      artistId: alb.artistId,
      artistName: alb.artistName,
      albumId: alb.id,
      albumName: alb.title,
      albumCover: alb.coverUrl,
      duration: trackInfo.duration,
      genre: alb.genre,
      plays: Math.floor(Math.random() * 85000) + 1500,
      audioUrl: '', // Will play dynamic synth music in music engine
      isLiked: MOCK_LISTEN_STATS.likedTracks.includes(trackInfo.id),
      lyrics: trackInfo.lyrics
    };
    songs.push(tr);
    alb.songs.push(tr.id);
  }

  // 3. Generate remaining up to 510 Songs
  const songAdjectives = ['Floating', 'Chasing', 'Deep', 'Liquid', 'Neon', 'Velvet', 'Silent', 'Golden', 'Lost', 'Electric', 'Rustic', 'Spotted', 'Coastal', 'Shattered', 'Infinite', 'Ethereal', 'Magnetic', 'Wandering', 'Subzero', 'Glowing', 'Prismatic', 'Acoustic', 'Hyper'];
  const songNouns = ['Visions', 'Horizon', 'Waltz', 'Heart', 'Skies', 'Whispers', 'Gravity', 'Forest', 'Memory', 'Echoes', 'Vibration', 'Breeze', 'Rain', 'Shadow', 'Drive', 'Pulse', 'Cadence', 'Symphony', 'Dream', 'Journey', 'Storm', 'Waves', 'Glitch'];

  let songCounter = songs.length + 1;
  while (songs.length < 515) {
    const alb = albums[songs.length % albums.length];
    const adj = songAdjectives[songs.length % songAdjectives.length];
    const noun = songNouns[(songs.length * 4) % songNouns.length];
    const title = `${adj} ${noun}`;
    const id = `tr-${songCounter}`;

    const tr: Song = {
      id,
      title,
      artistId: alb.artistId,
      artistName: alb.artistName,
      albumId: alb.id,
      albumName: alb.title,
      albumCover: alb.coverUrl,
      duration: Math.floor(Math.random() * 120) + 150, // 150s to 270s
      genre: alb.genre,
      plays: Math.floor(Math.random() * 25000) + 20,
      audioUrl: '',
      isLiked: false
    };

    songs.push(tr);
    alb.songs.push(tr.id);
    songCounter++;
  }

  // Populate artist collections based on songs and albums
  for (const art of artists) {
    const artAlbums = albums.filter(a => a.artistId === art.id);
    art.albums = artAlbums.map(a => a.id);
    const artSongs = songs.filter(s => s.artistId === art.id);
    art.popularSongs = artSongs.slice(0, 5).map(s => s.id);
  }

  // 4. Generate Podcasts up to 22 Podcasts
  const podcastHosts = ['Dr. Sarah Stone', 'Marcus Vance', 'Luna Sol', 'Dax Vance', 'Clara Sparks', 'Prof. Silas Finch'];
  const podcastTitles = ['The Tech & Vinyl Pod', 'Cosmic Philosophy Hour', 'Lofi Coding Deepdives', 'Future Human Ecology', 'Modern Speakeasy Talks', 'The Acoustic Review'];
  const podcastCategories = ['Music & Technology', 'Philosophy & Mind', 'Education', 'Social Sciences', 'Culture', 'Leisure & Talk'];
  const podcastCovers = [
    'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1518235506717-e1edb106f214?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400'
  ];

  while (podcasts.length < 22) {
    const index = podcasts.length;
    const title = podcastTitles[index % podcastTitles.length] + ` #${index + 1}`;
    const host = podcastHosts[index % podcastHosts.length];
    const category = podcastCategories[index % podcastCategories.length];
    const podId = `pod-${index + 1}`;

    const channel: PodcastChannel = {
      id: podId,
      title,
      host,
      imageUrl: podcastCovers[index % podcastCovers.length],
      description: `Weekly insightful thoughts and interactive acoustic debates hosted by ${host}. Uncovering deep details of ${category.toLowerCase()} and modern culture.`,
      category,
      subscribers: Math.floor(Math.random() * 45000) + 1500,
      isSubscribed: false,
      episodes: []
    };

    // Generate 3 episodes for this channel
    for (let epIdx = 1; epIdx <= 3; epIdx++) {
      channel.episodes.push({
        id: `ep-${podId}-${epIdx}`,
        title: `Episode ${epIdx}: Sound, Soul & Scientific Structures of ${category}`,
        podcastId: podId,
        podcastTitle: title,
        coverUrl: channel.imageUrl,
        description: `Join ${host} for episode ${epIdx} as we break down core themes, speak to global leaders, and showcase custom sonic field logs.`,
        duration: Math.floor(Math.random() * 1800) + 1200, // 20-50 mins
        releaseDate: `2026-06-0${epIdx}`,
        plays: Math.floor(Math.random() * 8000) + 150,
        audioUrl: ''
      });
    }

    podcasts.push(channel);
  }

  // 5. Generate Playlists up to 32
  const playlistNames = ['Morning Green Flow', 'Speakeasy Jazz Warmth', 'Synthwave Circuit Rush', 'Lofi Night Session', 'Rainy Midnight Coffee', 'Coding Overdrive V5', 'Sunday Acoustic Walk', 'Afternoon Ambient Drifts', 'Neon Glitch Cascade', 'Ethereal Soundbath', 'Hyperpop Sugar Rush', 'Deep Indigo Beats', 'Future Bass Oasis', 'Ocean Waves Lullaby', 'Retro Arcade Anthems', 'Mountain Solitude Folk'];
  const playlistCovers = [
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=400'
  ];

  while (playlists.length < 32) {
    const index = playlists.length;
    const name = playlistNames[index % playlistNames.length];
    const plId = `pl-${index + 1}`;

    // Get 8-12 random song ids
    const playlistSongs: string[] = [];
    for (let sIdx = 0; sIdx < 10; sIdx++) {
      const randSong = songs[(index * 7 + sIdx * 19) % songs.length];
      if (!playlistSongs.includes(randSong.id)) {
        playlistSongs.push(randSong.id);
      }
    }

    playlists.push({
      id: plId,
      name,
      description: `A collection of handpicked tunes capturing modern ${name.toLowerCase()} atmospheres for music connoisseurs. Created by Emerald Studio.`,
      coverUrl: playlistCovers[index % playlistCovers.length],
      createdBy: 'Emerald Studio Curators',
      songs: playlistSongs,
      isSystem: index < 10 // first few are system
    });
  }

  return { songs, albums, artists, playlists, podcasts };
}
