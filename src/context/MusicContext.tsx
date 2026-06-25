/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode, useRef } from 'react';
import { Song, Artist, Album, Playlist, PodcastChannel, PodcastEpisode, SocialActivity, UserStats, UserProfile, Comment } from '../types';
import { generateFullDatabase, MOCK_SOCIAL_FEED, MOCK_LISTEN_STATS, MOCK_USER_PROFILE } from '../data/mockData';
import { audioSynthInstance } from '../utils/audioSynth';

// Multi-language Translation Dictionary
const TRANSLATIONS = {
  en: {
    discover: 'Discover',
    explore: 'Explore',
    library: 'My Library',
    search: 'Search',
    podcasts: 'Podcasts',
    dashboard: 'Listening Room',
    settings: 'Settings',
    profile: 'Profile',
    lyrics: 'Lyrics',
    queue: 'Next Up',
    trending: 'Trending Now',
    recommended: 'AI Recommended',
    playlists: 'Playlists',
    artists: 'Artists',
    albums: 'Albums',
    songs: 'Songs',
    recentlyPlayed: 'Recently Played',
    favoriteGenres: 'Favorite Genres',
    weeklyImpact: 'Weekly Activity',
    listeningTime: 'Listening Time',
    premiumPlan: 'Premium Stream Active'
  },
  es: {
    discover: 'Descubrir',
    explore: 'Explorar',
    library: 'Mi Biblioteca',
    search: 'Buscar',
    podcasts: 'Podcasts',
    dashboard: 'Sala de Escucha',
    settings: 'Configuración',
    profile: 'Perfil',
    lyrics: 'Letras',
    queue: 'Siguiente',
    trending: 'Tendencias',
    recommended: 'AI Recomendados',
    playlists: 'Listas de reproducción',
    artists: 'Artistas',
    albums: 'Álbumes',
    songs: 'Canciones',
    recentlyPlayed: 'Escuchado recientemente',
    favoriteGenres: 'Géneros Favoritos',
    weeklyImpact: 'Actividad Semanal',
    listeningTime: 'Tiempo de Escucha',
    premiumPlan: 'Plan Premium Activo'
  },
  fr: {
    discover: 'Découvrir',
    explore: 'Explorer',
    library: 'Ma Bibliothèque',
    search: 'Recherche',
    podcasts: 'Podcasts',
    dashboard: "Espace d'écoute",
    settings: 'Paramètres',
    profile: 'Profil',
    lyrics: 'Paroles',
    queue: 'À suivre',
    trending: 'Tendances actuelles',
    recommended: 'Recommandé par l\'IA',
    playlists: 'Playlists',
    artists: 'Artistes',
    albums: 'Albums',
    songs: 'Chansons',
    recentlyPlayed: 'Récemment écoutés',
    favoriteGenres: 'Genres Préférés',
    weeklyImpact: 'Activité Hebdomadaire',
    listeningTime: "Temps d'écoute",
    premiumPlan: 'Plan Premium Actif'
  },
  de: {
    discover: 'Entdecken',
    explore: 'Erkunden',
    library: 'Meine Bibliothek',
    search: 'Suche',
    podcasts: 'Podcasts',
    dashboard: 'Hörraum',
    settings: 'Einstellungen',
    profile: 'Profil',
    lyrics: 'Songtexte',
    queue: 'Als nächstes',
    trending: 'Im Trend',
    recommended: 'KI Recommandiert',
    playlists: 'Playlists',
    artists: 'Künstler',
    albums: 'Alben',
    songs: 'Songs',
    recentlyPlayed: 'Zuletzt gespielt',
    favoriteGenres: 'Lieblingsgenres',
    weeklyImpact: 'Wöchentliche Aktivität',
    listeningTime: 'Hörzeit',
    premiumPlan: 'Premium-Plan Aktiv'
  }
};

interface MusicContextType {
  // Navigation
  activePage: string;
  navigatePage: (page: string, params?: any) => void;
  pageParams: any;

  // Data collections
  songs: Song[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
  podcasts: PodcastChannel[];
  socialFeed: SocialActivity[];
  userStats: UserStats;
  userProfile: UserProfile;

  // Active Music Player State
  currentTrack: Song | PodcastEpisode | null;
  isTrackLoading: boolean;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playbackSpeed: number;
  isShuffle: boolean;
  repeatMode: 'none' | 'all' | 'one';
  queue: (Song | PodcastEpisode)[];
  pastQueue: (Song | PodcastEpisode)[];

  // Equalizer & Audio Vis State
  eqBass: number;
  eqMid: number;
  eqTreble: number;
  updateEQSettings: (bass: number, mid: number, treble: number) => void;

  // Methods for music interaction
  playTrack: (track: Song | PodcastEpisode, customQueue?: (Song | PodcastEpisode)[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  seekTime: (seconds: number) => void;
  setVolumeLevel: (lvl: number) => void;
  toggleMute: () => void;
  setSpeedRate: (rate: number) => void;
  toggleShuffleMode: () => void;
  cycleRepeatMode: () => void;
  addToQueue: (track: Song | PodcastEpisode) => void;
  removeFromQueue: (id: string) => void;
  reorderQueue: (startIndex: number, endIndex: number) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchHistory: string[];
  clearSearchHistory: () => void;
  addSearchHistory: (q: string) => void;

  // Interaction Systems
  toggleLikeSong: (songId: string) => void;
  toggleFollowArtist: (artistId: string) => void;
  toggleSubscribePodcast: (podcastId: string) => void;

  // Custom Playlist Management
  createPlaylist: (name: string, description: string) => string;
  editPlaylist: (id: string, name: string, description: string) => void;
  deletePlaylist: (id: string) => void;
  addSongToPlaylist: (playlistId: string, songId: string) => void;
  removeSongFromPlaylist: (playlistId: string, songId: string) => void;
  reorderPlaylistSongs: (playlistId: string, startIndex: number, endIndex: number) => void;
  addPlaylistComment: (playlistId: string, text: string) => void;

  // AI Recommendation Engine
  recommendationVibe: { chill: number; energy: number; focus: number };
  setRecommendationVibe: React.Dispatch<React.SetStateAction<{ chill: number; energy: number; focus: number }>>;
  getAIRecommendedSongs: () => Song[];
  getAIDiscoverWeekly: () => Song[];
  getAIDailyMix: () => Song[];

  // Localization
  t: (key: keyof typeof TRANSLATIONS['en']) => string;
  setLanguage: (lang: 'en' | 'es' | 'fr' | 'de') => void;

  // Offline Download Simulator
  downloadedIds: string[];
  toggleDownloadTrack: (id: string) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: ReactNode }) {
  // Generate our full visual database
  const [db, setDb] = useState(() => {
    const cached = localStorage.getItem('emerald_music_db');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        // Fallback
      }
    }
    const generated = generateFullDatabase();
    localStorage.setItem('emerald_music_db', JSON.stringify(generated));
    return generated;
  });

  const { songs, albums, artists, playlists, podcasts } = db;

  // User Profile and Stats from localStorage or seed
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const cached = localStorage.getItem('emerald_profile');
    return cached ? JSON.parse(cached) : MOCK_USER_PROFILE;
  });

  const [userStats, setUserStats] = useState<UserStats>(() => {
    const cached = localStorage.getItem('emerald_stats');
    return cached ? JSON.parse(cached) : MOCK_LISTEN_STATS;
  });

  // Offline downloads helper
  const [downloadedIds, setDownloadedIds] = useState<string[]>(() => {
    const cached = localStorage.getItem('emerald_downloads');
    return cached ? JSON.parse(cached) : ['tr-1', 'tr-6', 'tr-11'];
  });

  // Page Routing State
  const [activePage, setActivePage] = useState<string>('Home');
  const [pageParams, setPageParams] = useState<any>(null);

  // Music Player states
  const [currentTrack, setCurrentTrack] = useState<(Song | PodcastEpisode) | null>(null);
  const [isTrackLoading, setIsTrackLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(180);
  const [volume, setVolume] = useState<number>(0.75);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<'none' | 'all' | 'one'>('none');
  const [queue, setQueue] = useState<(Song | PodcastEpisode)[]>([]);
  const [pastQueue, setPastQueue] = useState<(Song | PodcastEpisode)[]>([]);

  // Search State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchHistory, setSearchHistory] = useState<string[]>(['ambient chills', 'Jade Velvet', 'speakeasy', 'synthwave']);

  // EQ state
  const [eqBass, setEqBass] = useState<number>(3);
  const [eqMid, setEqMid] = useState<number>(-1);
  const [eqTreble, setEqTreble] = useState<number>(2);

  // AI sliders
  const [recommendationVibe, setRecommendationVibe] = useState({ chill: 50, energy: 30, focus: 80 });

  // Social activities list
  const [socialFeed, setSocialFeed] = useState<SocialActivity[]>(MOCK_SOCIAL_FEED);

  // Playback timer ref
  const intervalRef = useRef<any>(null);

  // Local storage persistence helpers
  const saveDb = (updatedDb: typeof db) => {
    setDb(updatedDb);
    localStorage.setItem('emerald_music_db', JSON.stringify(updatedDb));
  };

  useEffect(() => {
    localStorage.setItem('emerald_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('emerald_stats', JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem('emerald_downloads', JSON.stringify(downloadedIds));
  }, [downloadedIds]);

  // Audio Synth initialization helper
  useEffect(() => {
    audioSynthInstance.init();
    audioSynthInstance.setVolume(isMuted ? 0 : volume);
    audioSynthInstance.updateEQ(eqBass, eqMid, eqTreble);
  }, []);

  // Sync EQ logic
  const updateEQSettings = (bass: number, mid: number, treble: number) => {
    setEqBass(bass);
    setEqMid(mid);
    setEqTreble(treble);
    audioSynthInstance.updateEQ(bass, mid, treble);
  };

  // Language translation helper
  const t = (key: keyof typeof TRANSLATIONS['en']): string => {
    const lang = userProfile.language || 'en';
    const dict = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    return (dict as any)[key] || (TRANSLATIONS['en'] as any)[key] || '';
  };

  const setLanguage = (lang: 'en' | 'es' | 'fr' | 'de') => {
    setUserProfile(prev => ({ ...prev, language: lang }));
  };

  // Sound play interval simulator
  useEffect(() => {
    if (isPlaying && currentTrack) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          const nextTime = prev + playbackSpeed;
          if (nextTime >= duration) {
            clearInterval(intervalRef.current);
            // Finished playing
            onTrackFinished();
            return 0;
          }
          // Increment listening time stat tracker occasionally
          if (Math.random() < 0.05) {
            setUserStats(s => ({
              ...s,
              totalListeningTime: s.totalListeningTime + 1
            }));
          }
          return nextTime;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, currentTrack, duration, playbackSpeed]);

  const onTrackFinished = () => {
    if (repeatMode === 'one') {
      setCurrentTime(0);
      setIsPlaying(true);
      audioSynthInstance.start();
    } else {
      playNext();
    }
  };

  // Simulate streaming background social feed changes
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random track from DB
      const randomSong = songs[Math.floor(Math.random() * songs.length)];
      const names = ['Miles Carter', 'Sophia Chen', 'Kaito Tanaka', 'Chloe Miller', 'Liam Vance', 'Eva Dupont'];
      const avatars = [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
        'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400'
      ];
      const actions: ('listened' | 'liked' | 'playlist')[] = ['listened', 'liked', 'playlist'];
      const targetName = randomSong.title;

      const newAct: SocialActivity = {
        id: `soc-dyn-${Date.now()}`,
        userName: names[Math.floor(Math.random() * names.length)],
        userAvatar: avatars[Math.floor(Math.random() * avatars.length)],
        actionType: actions[Math.floor(Math.random() * actions.length)],
        targetName,
        timeAgo: 'Just now'
      };

      setSocialFeed(feed => [newAct, ...feed.slice(0, 8)]);
    }, 45000); // every 45 secs

    return () => clearInterval(interval);
  }, [songs]);

  // Player handlers
  const playTrack = useCallback((track: Song | PodcastEpisode, customQueue?: (Song | PodcastEpisode)[]) => {
    setIsTrackLoading(true);
    setTimeout(() => {
      setCurrentTrack(track);
      setDuration(track.duration);
      setCurrentTime(0);
      setIsPlaying(true);
      setIsTrackLoading(false);

      // Start Synthesized sequence in background
      audioSynthInstance.start();
      audioSynthInstance.setVolume(isMuted ? 0 : volume);

      // Set Queue if passed, else build queue around current album/playlist context
      if (customQueue && customQueue.length > 0) {
        setQueue(customQueue.filter(t => t.id !== track.id));
      } else {
        // Queue dynamically populated with similar songs
        const trackGenre = 'genre' in track ? (track as any).genre : 'Ambient';
        const matchingSongs = songs.filter(s => s.genre === trackGenre && s.id !== track.id);
        setQueue(matchingSongs.slice(0, 15));
      }

      // Add to recently played stats
      setUserStats(prev => {
        const history = [track.id, ...prev.recentlyPlayed.filter(id => id !== track.id)].slice(0, 20);
        return { ...prev, recentlyPlayed: history };
      });
    }, 400); // Smooth buffer delay
  }, [songs, isMuted, volume]);

  const togglePlay = () => {
    if (!currentTrack) {
      // Play first song in list
      if (songs.length > 0) {
        playTrack(songs[0]);
      }
      return;
    }
    if (isPlaying) {
      setIsPlaying(false);
      audioSynthInstance.stop();
    } else {
      setIsPlaying(true);
      audioSynthInstance.start();
      audioSynthInstance.setVolume(isMuted ? 0 : volume);
    }
  };

  const playNext = () => {
    if (queue.length === 0) {
      if (repeatMode === 'all' && currentTrack) {
        // Rollback to play past Queue
        const allPlayed = [...pastQueue, currentTrack];
        if (allPlayed.length > 0) {
          const first = allPlayed[0];
          setPastQueue([]);
          playTrack(first, allPlayed.slice(1));
        }
      } else {
        setIsPlaying(false);
        audioSynthInstance.stop();
        setCurrentTime(0);
      }
      return;
    }

    let nextTrack = queue[0];
    let nextQueue = queue.slice(1);

    if (isShuffle) {
      const randIndex = Math.floor(Math.random() * queue.length);
      nextTrack = queue[randIndex];
      nextQueue = queue.filter((_, idx) => idx !== randIndex);
    }

    if (currentTrack) {
      setPastQueue(prev => [...prev, currentTrack]);
    }

    setCurrentTrack(nextTrack);
    setDuration(nextTrack.duration);
    setCurrentTime(0);
    setIsPlaying(true);
    setQueue(nextQueue);
    audioSynthInstance.start();
  };

  const playPrev = () => {
    if (pastQueue.length === 0) {
      setCurrentTime(0);
      return;
    }

    const prevTrack = pastQueue[pastQueue.length - 1];
    setPastQueue(prev => prev.slice(0, -1));

    if (currentTrack) {
      setQueue(q => [currentTrack, ...q]);
    }

    setCurrentTrack(prevTrack);
    setDuration(prevTrack.duration);
    setCurrentTime(0);
    setIsPlaying(true);
    audioSynthInstance.start();
  };

  const seekTime = (seconds: number) => {
    setCurrentTime(Math.min(duration, Math.max(0, seconds)));
  };

  const setVolumeLevel = (lvl: number) => {
    const fixed = Math.max(0, Math.min(1, lvl));
    setVolume(fixed);
    if (fixed > 0) setIsMuted(false);
    audioSynthInstance.setVolume(isMuted ? 0 : fixed);
  };

  const toggleMute = () => {
    setIsMuted(prev => {
      const nextMute = !prev;
      audioSynthInstance.setVolume(nextMute ? 0 : volume);
      return nextMute;
    });
  };

  const setSpeedRate = (rate: number) => {
    setPlaybackSpeed(Math.max(0.5, Math.min(2.0, rate)));
  };

  const toggleShuffleMode = () => {
    setIsShuffle(prev => !prev);
  };

  const cycleRepeatMode = () => {
    setRepeatMode(prev => {
      if (prev === 'none') return 'all';
      if (prev === 'all') return 'one';
      return 'none';
    });
  };

  const addToQueue = (track: Song | PodcastEpisode) => {
    // Prevent duplicated items in active line
    if (queue.some(q => q.id === track.id)) return;
    setQueue(prev => [...prev, track]);
  };

  const removeFromQueue = (id: string) => {
    setQueue(prev => prev.filter(q => q.id !== id));
  };

  const reorderQueue = (startIndex: number, endIndex: number) => {
    const result = Array.from(queue);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setQueue(result);
  };

  // Search History Management
  const addSearchHistory = (q: string) => {
    if (!q.trim()) return;
    setSearchHistory(prev => {
      const filtered = prev.filter(h => h !== q);
      return [q, ...filtered].slice(0, 10);
    });
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  // Interaction systems (Follow & Likes)
  const toggleLikeSong = (songId: string) => {
    // Toggle in context databases
    const updatedSongs = songs.map(s => {
      if (s.id === songId) {
        const nextLiked = !s.isLiked;
        return { ...s, isLiked: nextLiked };
      }
      return s;
    });

    const isCurrentlyLiked = userStats.likedTracks.includes(songId);
    let nextLikedTracks = [];
    if (isCurrentlyLiked) {
      nextLikedTracks = userStats.likedTracks.filter(id => id !== songId);
    } else {
      nextLikedTracks = [...userStats.likedTracks, songId];
      // Generate a dynamic social activity
      const songRef = songs.find(s => s.id === songId);
      if (songRef) {
        setSocialFeed(feed => [{
          id: `soc-liked-${Date.now()}`,
          userName: 'You',
          userAvatar: userProfile.avatarUrl,
          actionType: 'liked',
          targetName: songRef.title,
          timeAgo: 'Just now'
        }, ...feed]);
      }
    }

    setUserStats(prev => ({ ...prev, likedTracks: nextLikedTracks }));
    saveDb({ ...db, songs: updatedSongs });
  };

  const toggleFollowArtist = (artistId: string) => {
    const updatedArtists = artists.map(art => {
      if (art.id === artistId) {
        const nextCol = !art.isFollowed;
        return { ...art, isFollowed: nextCol, followers: nextCol ? art.followers + 1 : art.followers - 1 };
      }
      return art;
    });

    const isFollowing = userStats.followedArtists.includes(artistId);
    let nextFollowed = [];
    if (isFollowing) {
      nextFollowed = userStats.followedArtists.filter(id => id !== artistId);
    } else {
      nextFollowed = [...userStats.followedArtists, artistId];
      const artRef = artists.find(a => a.id === artistId);
      if (artRef) {
        setSocialFeed(feed => [{
          id: `soc-fol-${Date.now()}`,
          userName: 'You',
          userAvatar: userProfile.avatarUrl,
          actionType: 'followed',
          targetName: artRef.name,
          timeAgo: 'Just now'
        }, ...feed]);
      }
    }

    setUserStats(prev => ({ ...prev, followedArtists: nextFollowed }));
    saveDb({ ...db, artists: updatedArtists });
  };

  const toggleSubscribePodcast = (podId: string) => {
    const updatedPodcasts = podcasts.map(pod => {
      if (pod.id === podId) {
        const nextSub = !pod.isSubscribed;
        return { ...pod, isSubscribed: nextSub, subscribers: nextSub ? pod.subscribers + 1 : pod.subscribers - 1 };
      }
      return pod;
    });
    saveDb({ ...db, podcasts: updatedPodcasts });
  };

  // Offline downloads trigger
  const toggleDownloadTrack = (id: string) => {
    if (downloadedIds.includes(id)) {
      setDownloadedIds(prev => prev.filter(dId => dId !== id));
    } else {
      setDownloadedIds(prev => [...prev, id]);
    }
  };

  // Playlist management
  const createPlaylist = (name: string, description: string): string => {
    const newId = `pl-custom-${Date.now()}`;
    const newPl: Playlist = {
      id: newId,
      name,
      description,
      coverUrl: 'https://images.unsplash.com/photo-1487180142328-054b783fc471?auto=format&fit=crop&q=80&w=400',
      createdBy: 'You',
      songs: [],
      comments: []
    };

    saveDb({ ...db, playlists: [...playlists, newPl] });
    return newId;
  };

  const editPlaylist = (id: string, name: string, description: string) => {
    const list = playlists.map(pl => {
      if (pl.id === id) {
        return { ...pl, name, description };
      }
      return pl;
    });
    saveDb({ ...db, playlists: list });
  };

  const deletePlaylist = (id: string) => {
    saveDb({ ...db, playlists: playlists.filter(pl => pl.id !== id) });
    if (activePage === 'Playlist' && pageParams === id) {
      setActivePage('Library');
    }
  };

  const addSongToPlaylist = (playlistId: string, songId: string) => {
    const list = playlists.map(pl => {
      if (pl.id === playlistId) {
        if (pl.songs.includes(songId)) return pl;
        return { ...pl, songs: [...pl.songs, songId] };
      }
      return pl;
    });
    saveDb({ ...db, playlists: list });
  };

  const removeSongFromPlaylist = (playlistId: string, songId: string) => {
    const list = playlists.map(pl => {
      if (pl.id === playlistId) {
        return { ...pl, songs: pl.songs.filter(id => id !== songId) };
      }
      return pl;
    });
    saveDb({ ...db, playlists: list });
  };

  const reorderPlaylistSongs = (playlistId: string, startIndex: number, endIndex: number) => {
    const targetPlaylist = playlists.find(p => p.id === playlistId);
    if (!targetPlaylist) return;

    const songsList = Array.from(targetPlaylist.songs);
    const [removed] = songsList.splice(startIndex, 1);
    songsList.splice(endIndex, 0, removed);

    const list = playlists.map(pl => {
      if (pl.id === playlistId) {
        return { ...pl, songs: songsList };
      }
      return pl;
    });
    saveDb({ ...db, playlists: list });
  };

  const addPlaylistComment = (playlistId: string, text: string) => {
    if (!text.trim()) return;
    const newComment: Comment = {
      id: `comm-${Date.now()}`,
      userName: userProfile.name,
      userAvatar: userProfile.avatarUrl,
      content: text,
      timestamp: 'Just now',
      likes: 0
    };

    const list = playlists.map(pl => {
      if (pl.id === playlistId) {
        const comments = pl.comments ? [newComment, ...pl.comments] : [newComment];
        return { ...pl, comments };
      }
      return pl;
    });
    saveDb({ ...db, playlists: list });
  };

  // Routing navigation helper
  const navigatePage = (page: string, params?: any) => {
    setActivePage(page);
    setPageParams(params || null);
  };

  // Deterministic AI recommendations engine that uses sliders to weight tracks!
  const getAIRecommendedSongs = (): Song[] => {
    // Formula weight based on sliders (chill, energy, focus)
    // Ambient / Vocal Jazz fit 'chill'.
    // Future Bass / Synthwave / Hyperpop fit 'energy'.
    // Lofi / Ambient / Neo-classical fit 'focus'.
    const { chill, energy, focus } = recommendationVibe;

    return songs
      .map(song => {
        let score = 0;
        const g = song.genre.toLowerCase();

        // Chill scoring
        if (g.includes('ambient') || g.includes('jazz') || g.includes('lofi')) {
          score += chill * 1.5;
        }
        // Energy scoring
        if (g.includes('wave') || g.includes('bass') || g.includes('pop') || g.includes('hype')) {
          score += energy * 1.5;
        }
        // Focus scoring
        if (g.includes('classical') || g.includes('folk') || g.includes('ambient') || g.includes('lofi')) {
          score += focus * 1.5;
        }

        // Add user profile preference bias
        if (userStats.likedTracks.includes(song.id)) {
          score += 40;
        }

        return { song, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 15)
      .map(entry => entry.song);
  };

  const getAIDiscoverWeekly = (): Song[] => {
    // Unique list focused on songs user has NOT played, weighted towards favorite genre
    const interestGenre = userStats.favoriteGenre.toLowerCase();
    return songs
      .filter(s => !userStats.recentlyPlayed.includes(s.id))
      .map(s => {
        let score = Math.random() * 50;
        if (s.genre.toLowerCase().includes(interestGenre)) score += 50;
        return { s, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map(entry => entry.s);
  };

  const getAIDailyMix = (): Song[] => {
    // Blends recently played with liked tracks and general favorites
    const mix: Song[] = [];
    const liked = songs.filter(s => userStats.likedTracks.includes(s.id));
    const recent = songs.filter(s => userStats.recentlyPlayed.includes(s.id));

    liked.slice(0, 5).forEach(s => mix.push(s));
    recent.slice(0, 5).forEach(s => {
      if (!mix.some(m => m.id === s.id)) mix.push(s);
    });

    // Pad to 15 tracks
    let padIdx = 0;
    while (mix.length < 15 && padIdx < songs.length) {
      const candidate = songs[padIdx];
      if (!mix.some(m => m.id === candidate.id)) {
        mix.push(candidate);
      }
      padIdx++;
    }

    return mix;
  };

  return (
    <MusicContext.Provider value={{
      activePage,
      navigatePage,
      pageParams,
      songs,
      albums,
      artists,
      playlists,
      podcasts,
      socialFeed,
      userStats,
      userProfile,
      currentTrack,
      isTrackLoading,
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      playbackSpeed,
      isShuffle,
      repeatMode,
      queue,
      pastQueue,
      eqBass,
      eqMid,
      eqTreble,
      updateEQSettings,
      playTrack,
      togglePlay,
      playNext,
      playPrev,
      seekTime,
      setVolumeLevel,
      toggleMute,
      setSpeedRate,
      toggleShuffleMode,
      cycleRepeatMode,
      addToQueue,
      removeFromQueue,
      reorderQueue,
      searchQuery,
      setSearchQuery,
      searchHistory,
      clearSearchHistory,
      addSearchHistory,
      toggleLikeSong,
      toggleFollowArtist,
      toggleSubscribePodcast,
      createPlaylist,
      editPlaylist,
      deletePlaylist,
      addSongToPlaylist,
      removeSongFromPlaylist,
      reorderPlaylistSongs,
      addPlaylistComment,
      recommendationVibe,
      setRecommendationVibe,
      getAIRecommendedSongs,
      getAIDiscoverWeekly,
      getAIDailyMix,
      t,
      setLanguage,
      downloadedIds,
      toggleDownloadTrack
    }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
}
