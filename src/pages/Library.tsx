/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import { Song, Playlist, Album, Artist } from '../types';
import { Play, Pause, Heart, ListMusic, Music, Star, ArrowDownToLine, Trash2, Sliders, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Library() {
  const {
    playlists,
    albums,
    artists,
    songs,
    userStats,
    playTrack,
    currentTrack,
    isPlaying,
    navigatePage,
    downloadedIds,
    toggleDownloadTrack,
    toggleLikeSong
  } = useMusic();

  const [activeTab, setActiveTab] = useState<'playlists' | 'albums' | 'artists' | 'downloads'>('playlists');

  // Filter lists based on user statistics refs
  const customUserPlaylists = playlists.filter(pl => pl.createdBy === 'You' || pl.isSystem);
  const savedAlbums = albums.filter(alb => userStats.savedAlbums.includes(alb.id));
  const followedArtists = artists.filter(art => userStats.followedArtists.includes(art.id) || art.isFollowed);
  const likedSongsList = songs.filter(s => userStats.likedTracks.includes(s.id) || s.isLiked);
  const offlineSongs = songs.filter(s => downloadedIds.includes(s.id));

  const tabItems = [
    { key: 'playlists', label: 'Playlists', count: customUserPlaylists.length },
    { key: 'albums', label: 'Saved Albums', count: savedAlbums.length },
    { key: 'artists', label: 'Followed Artists', count: followedArtists.length },
    { key: 'downloads', label: 'Offline Downloads', count: offlineSongs.length }
  ];

  return (
    <div className="space-y-8 pb-20 select-none text-zinc-300">
      {/* Page Header Header */}
      <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
        <ListMusic className="w-6 h-6 text-emerald-400" /> My Audio Library
      </h2>

      {/* Tabs list capsule selection */}
      <div className="flex border-b border-zinc-900/60 pb-1 flex-wrap gap-2">
        {tabItems.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4.5 py-2 text-xs font-semibold tracking-tight rounded-full transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === tab.key
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg shadow-emerald-500/2'
                : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-[10px] bg-zinc-900 px-1.5 py-0.5 rounded-full text-zinc-500 font-mono">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab content renders */}

      {/* 1. Playlists Tab Content */}
      {activeTab === 'playlists' && (
        <div className="space-y-6">
          {/* Liked songs quick card banner banner */}
          <div className="bg-gradient-to-br from-emerald-950/20 to-purple-950/20 border border-emerald-500/10 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded">Core Favorites</span>
              <h3 className="text-lg font-bold text-white tracking-tight">Liked Tracks Package</h3>
              <p className="text-xs text-zinc-500 max-w-md">
                All songs saved by clicking Heart icons in the bottom player or other pages are collated here. Total: {likedSongsList.length} Tracks.
              </p>
            </div>
            {likedSongsList.length > 0 ? (
              <button
                onClick={() => playTrack(likedSongsList[0], likedSongsList)}
                className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-semibold font-mono rounded-xl tracking-tight flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <Play className="w-4 h-4 fill-current translate-x-0.5" /> Play All {likedSongsList.length} Tracks
              </button>
            ) : (
              <span className="text-xs text-zinc-600 italic">No saved songs yet</span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {customUserPlaylists.map(playlist => (
              <div
                key={playlist.id}
                onClick={() => navigatePage('Playlist', playlist.id)}
                className="bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer group transition-all"
              >
                <div className="relative aspect-square rounded-lg overflow-hidden mb-3 bg-zinc-900 shadow-md">
                  <img src={playlist.coverUrl} alt="Cover" className="w-full h-full object-cover group-hover:scale-103 duration-500 transition-all" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <button className="w-10 h-10 bg-emerald-400 text-black rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all">
                      <Play className="w-4 h-4 fill-current translate-x-0.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-200 truncate group-hover:text-emerald-400">{playlist.name}</h4>
                  <p className="text-[10px] text-zinc-500 truncate mt-0.5">By {playlist.createdBy} · {playlist.songs.length} tracks</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Albums Tab Content */}
      {activeTab === 'albums' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {savedAlbums.map(album => (
            <div
              key={album.id}
              onClick={() => navigatePage('Album', album.id)}
              className="bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer group transition-all"
            >
              <img src={album.coverUrl} alt="Alb" className="w-full aspect-square rounded-lg object-cover mb-3 bg-zinc-900" />
              <h4 className="text-xs font-bold text-zinc-200 truncate group-hover:text-emerald-400">{album.title}</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5 truncate">{album.artistName}</p>
            </div>
          ))}

          {savedAlbums.length === 0 && (
            <div className="col-span-full py-20 text-center space-y-3">
              <p className="text-zinc-650 italic text-xs">No saved release albums found. Bookmark albums in the Album Pages details!</p>
              <button onClick={() => navigatePage('Home')} className="bg-zinc-900 text-emerald-400 text-xs px-3.5 py-1.5 rounded-full border border-zinc-800 hover:text-white">
                Find Albums To Save
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. Artists Tab Content */}
      {activeTab === 'artists' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {followedArtists.map(artist => (
            <div
              key={artist.id}
              onClick={() => navigatePage('Artist', artist.id)}
              className="bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer text-center group transition-all"
            >
              <img src={artist.imageUrl} alt="Art avatar" className="w-20 h-20 rounded-full mx-auto object-cover mb-3 border border-zinc-850 group-hover:border-emerald-500/25 transition-all" />
              <h4 className="text-xs font-bold text-zinc-200 truncate group-hover:text-emerald-400">{artist.name}</h4>
              <p className="text-[9px] text-emerald-400 font-mono tracking-wide mt-1 uppercase">VERIFIED BAND</p>
            </div>
          ))}

          {followedArtists.length === 0 && (
            <div className="col-span-full py-20 text-center space-y-3">
              <p className="text-zinc-650 italic text-xs">No artists followed. Search and click Follow in Artist Profiles details!</p>
              <button onClick={() => navigatePage('Home')} className="bg-zinc-900 text-emerald-400 text-xs px-3.5 py-1.5 rounded-full border border-zinc-800">
                Explore Bands
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. Downloads Tab Content */}
      {activeTab === 'downloads' && (
        <div className="space-y-4">
          <div className="bg-zinc-950/20 border border-zinc-900/60 rounded-3xl p-4 flex items-center justify-between gap-4">
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              <span className="text-emerald-400 font-semibold">Offline Download Simulation</span> is running. These tracks are locally precached inside indexed browser sandboxes. Toggle storage blocks in row rows.
            </p>
            <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
              {offlineSongs.length} SONGS SYNCD
            </span>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl divide-y divide-zinc-900/50 p-2 space-y-0.5">
            {offlineSongs.map((song, idx) => {
              const active = currentTrack && currentTrack.id === song.id && isPlaying;
              return (
                <div key={song.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-900/20 group">
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span className="w-4 text-xs font-mono text-zinc-650 text-center">{idx + 1}</span>
                    <div className="relative w-9 h-9 rounded overflow-hidden flex-shrink-0 bg-zinc-900">
                      <img src={song.albumCover} alt="Downloaded" className="w-full h-full object-cover" />
                      <button
                        onClick={() => playTrack(song, offlineSongs)}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {active ? <Pause className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4 text-white" />}
                      </button>
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold text-zinc-200 truncate">{song.title}</p>
                      <p className="text-[10px] text-zinc-500 truncate">{song.artistName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-3">
                    <span className="text-[9px] font-mono text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-1.5 py-0.5 rounded">
                      Offline Mode
                    </span>
                    <button
                      onClick={() => toggleDownloadTrack(song.id)}
                      title="Delete Download cache"
                      className="text-zinc-600 hover:text-red-400 p-1 bg-zinc-950/40 hover:bg-zinc-900 border border-transparent hover:border-zinc-900 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {offlineSongs.length === 0 && (
              <div className="py-16 text-center space-y-2">
                <ArrowDownToLine className="w-10 h-10 text-zinc-700 mx-auto" />
                <p className="text-zinc-655 text-xs italic">Your downloaded folder is completely quiet. Press the Download Arrow in the bottom player bar next to liking heart!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
