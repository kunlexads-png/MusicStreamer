/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Song {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  albumId: string;
  albumName: string;
  albumCover: string;
  duration: number; // in seconds
  genre: string;
  plays: number;
  lyrics?: lyricLine[];
  audioUrl: string; // Dynamic synth generation URL or mock audio
  isLiked?: boolean;
}

export interface lyricLine {
  time: number; // seconds
  text: string;
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  coverUrl: string;
  releaseDate: string;
  genre: string;
  description: string;
  songs: string[]; // Song IDs
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  bio: string;
  followers: number;
  isFollowed?: boolean;
  socials: {
    spotify?: string;
    twitter?: string;
    instagram?: string;
  };
  popularSongs: string[]; // Song IDs
  albums: string[]; // Album IDs
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  createdBy: string;
  songs: string[]; // Song IDs
  isSystem?: boolean; // True if Daily Mix, Discover Weekly, etc.
  comments?: Comment[];
}

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  podcastId: string;
  podcastTitle: string;
  coverUrl: string;
  description: string;
  duration: number; // in seconds
  releaseDate: string;
  plays: number;
  audioUrl: string;
}

export interface PodcastChannel {
  id: string;
  title: string;
  host: string;
  imageUrl: string;
  description: string;
  category: string;
  subscribers: number;
  isSubscribed?: boolean;
  episodes: PodcastEpisode[];
}

export interface ListeningActivity {
  id: string;
  songId?: string;
  podcastId?: string;
  timestamp: string;
  durationPlayed: number;
}

export interface SocialActivity {
  id: string;
  userName: string;
  userAvatar: string;
  actionType: 'listened' | 'liked' | 'followed' | 'playlist';
  targetName: string; // song title, artist, playlist
  timeAgo: string;
}

export interface UserStats {
  totalListeningTime: number; // minutes
  favoriteGenre: string;
  recentlyPlayed: string[]; // Track IDs or Podcast IDs
  likedTracks: string[]; // Track IDs
  savedAlbums: string[]; // Album IDs
  followedArtists: string[]; // Artist IDs
  weeklyActivity: { day: string; minutes: number }[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  plan: 'Free' | 'Premium';
  accentColor: string; // emerald, purple, etc.
  language: 'en' | 'es' | 'fr' | 'de';
}
