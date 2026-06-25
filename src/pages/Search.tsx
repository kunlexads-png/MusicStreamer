/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { Play, Pause, Search as SearchIcon, Trash2, Heart, Music, Mic, FolderHeart, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Search() {
  const {
    songs,
    albums,
    artists,
    playlists,
    podcasts,
    searchQuery,
    setSearchQuery,
    searchHistory,
    clearSearchHistory,
    addSearchHistory,
    playTrack,
    currentTrack,
    isPlaying,
    toggleLikeSong,
    userStats,
    navigatePage
  } = useMusic();

  const handleRecentClick = (q: string) => {
    setSearchQuery(q);
  };

  const handleClear = () => {
    clearSearchHistory();
  };

  const trendingQueries = ['Study lofis', 'Ambient cold pads', 'Speakeasy acoustic cello', 'Synthwave cyber waves', 'Future bass sparkle'];

  // Filter logic
  const filteredSongs = songs.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.artistName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredArtists = artists.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAlbums = albums.filter(al =>
    al.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPodcasts = podcasts.filter(pod =>
    pod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pod.host.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filterTotalCount = filteredSongs.length + filteredArtists.length + filteredAlbums.length;

  return (
    <div className="space-y-8 pb-20 select-none text-zinc-300">
      {/* 1. Default State: Show History and Trendings if Search query empty */}
      {searchQuery.trim() === '' ? (
        <div className="space-y-8 animate-fade-in">
          {/* Search History Row */}
          {searchHistory.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono">Recent Searches</h3>
                <button
                  onClick={handleClear}
                  className="text-[10px] font-mono text-red-400 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear History
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {searchHistory.map(hist => (
                  <button
                    key={hist}
                    onClick={() => handleRecentClick(hist)}
                    className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/60 rounded-full text-xs text-zinc-300 transition-colors cursor-pointer"
                  >
                    {hist}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches Grid */}
          <div className="space-y-3 font-mono">
            <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase">Hot Search Queries</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {trendingQueries.map((trend, idx) => (
                <button
                  key={trend}
                  onClick={() => setSearchQuery(trend)}
                  className="flex items-center gap-3 p-3 bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded-xl text-left transition-all"
                >
                  <span className="text-xs font-mono font-bold text-emerald-400 w-5">0{idx + 1}</span>
                  <span className="text-xs font-semibold text-zinc-300 truncate">{trend}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt card */}
          <div className="flex flex-col items-center justify-center p-12 bg-zinc-950/20 border border-zinc-900/60 rounded-3xl text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-zinc-900/40 border border-zinc-850 flex items-center justify-center">
              <SearchIcon className="w-6 h-6 text-zinc-500" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-400">Search is synchronized & fast!</h4>
              <p className="text-xs text-zinc-650 max-w-sm mx-auto mt-1 leading-relaxed">
                Type song tracks, artists names, custom genres, podcast host handles, or release albums into the top bar. Suggestions will render instantly.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Result summary matching: "{searchQuery}"</span>
            <span>{filterTotalCount} items discovered</span>
          </div>

          {/* 2. List results segmented */}

          {/* Songs results */}
          {filteredSongs.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
                <Music className="w-4 h-4 text-emerald-400" /> Songs Discovered ({filteredSongs.length})
              </h3>
              <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl divide-y divide-zinc-900/50 p-2 space-y-0.5">
                {filteredSongs.slice(0, 10).map((song, idx) => {
                  const active = currentTrack && currentTrack.id === song.id && isPlaying;
                  const isLiked = userStats.likedTracks.includes(song.id);
                  return (
                    <div
                      key={song.id}
                      className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-900/30 group transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <span className="w-5 text-[10px] font-mono text-zinc-600 text-center">{idx + 1}</span>

                        <div className="relative w-8.5 h-8.5 rounded overflow-hidden flex-shrink-0 bg-zinc-900">
                          <img src={song.albumCover} alt="Searched" className="w-full h-full object-cover" />
                          <button
                            onClick={() => playTrack(song, filteredSongs)}
                            className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            {active ? <Pause className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4 text-white" />}
                          </button>
                        </div>

                        <div className="truncate">
                          <p onClick={() => playTrack(song, filteredSongs)} className={`text-xs font-bold truncate cursor-pointer hover:text-emerald-400 ${active ? 'text-emerald-400' : 'text-zinc-200'}`}>
                            {song.title}
                          </p>
                          <p onClick={() => navigatePage('Artist', song.artistId)} className="text-[10px] text-zinc-400 truncate hover:underline cursor-pointer">
                            {song.artistName}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pl-3">
                        <span className="text-[9px] font-mono text-zinc-600 bg-zinc-900 px-1.5 py-0.5 rounded hidden sm:block">
                          {song.genre}
                        </span>
                        <button
                          onClick={() => toggleLikeSong(song.id)}
                          className={`p-1 ${isLiked ? 'text-emerald-400' : 'text-zinc-500'}`}
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                        </button>
                        <span className="text-11px font-mono text-zinc-500 min-w-[28px] text-right">
                          {Math.floor(song.duration / 60)}:{(song.duration % 60) < 10 ? '0' : ''}{song.duration % 60}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Grid row for Artists and Albums */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Artists */}
            {filteredArtists.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-purple-400" /> Artists profiles ({filteredArtists.length})
                </h3>
                <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl p-4 divide-y divide-zinc-900/50 space-y-2">
                  {filteredArtists.slice(0, 5).map(art => (
                    <div key={art.id} className="flex items-center justify-between py-1.5 first:pt-0 last:pb-0">
                      <button
                        onClick={() => navigatePage('Artist', art.id)}
                        className="flex items-center gap-3 truncate text-left group"
                      >
                        <img src={art.imageUrl} alt="Searched art" className="w-9 h-9 rounded-full object-cover border border-zinc-900 group-hover:border-emerald-500/35" />
                        <span className="text-xs font-bold text-zinc-200 group-hover:text-emerald-400 truncate">{art.name}</span>
                      </button>
                      <span className="text-[9px] font-mono text-zinc-500">{(art.followers / 1000).toFixed(0)}k followers</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Albums */}
            {filteredAlbums.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
                  <FolderHeart className="w-4 h-4 text-emerald-400" /> Release Albums ({filteredAlbums.length})
                </h3>
                <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl p-4 divide-y divide-zinc-900/50 space-y-2">
                  {filteredAlbums.slice(0, 5).map(alb => (
                    <div key={alb.id} className="flex items-center justify-between py-1.5 first:pt-0 last:pb-0">
                      <button
                        onClick={() => navigatePage('Album', alb.id)}
                        className="flex items-center gap-3 truncate text-left group"
                      >
                        <img src={alb.coverUrl} alt="Searched alb" className="w-9 h-9 rounded object-cover border border-zinc-900 group-hover:border-purple-500/35" />
                        <div>
                          <p className="text-xs font-bold text-zinc-200 group-hover:text-emerald-400 truncate">{alb.title}</p>
                          <p className="text-[9px] text-zinc-500 truncate">{alb.artistName}</p>
                        </div>
                      </button>
                      <span className="text-[9px] font-mono text-zinc-500">{alb.songs.length} Tracks</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Podcasts */}
          {filteredPodcasts.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-purple-400" /> Podcast Channels ({filteredPodcasts.length})
              </h3>
              <div className="bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredPodcasts.slice(0, 4).map(channel => (
                  <button
                    key={channel.id}
                    onClick={() => navigatePage('Podcasts', channel.id)}
                    className="flex gap-3 hover:bg-zinc-900/40 p-2 rounded-xl text-left border border-transparent hover:border-zinc-900"
                  >
                    <img src={channel.imageUrl} alt={channel.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-zinc-200 truncate">{channel.title}</p>
                      <p className="text-[10px] text-zinc-500 truncate">Host: {channel.host}</p>
                      <p className="text-[9px] text-emerald-400 font-mono italic mt-0.5">{channel.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* No results prompt */}
          {filterTotalCount === 0 && filteredPodcasts.length === 0 && (
            <div className="py-20 text-center space-y-3">
              <p className="text-zinc-600 italic">No exact catalog matched. Try typing something broader, e.g. "Ambient" or "Speed"</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-emerald-400 underline font-mono select-none"
              >
                Clear Search & Try Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
