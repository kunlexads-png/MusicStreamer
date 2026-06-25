/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import { Play, Pause, Trash2, Heart, CirclePlus, MessageSquare, CornerDownRight, ThumbsUp, Send, UserCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Playlist() {
  const {
    playlists,
    songs,
    pageParams, // This is current active playlist ID
    playTrack,
    currentTrack,
    isPlaying,
    removeSongFromPlaylist,
    addPlaylistComment,
    userStats,
    toggleLikeSong,
    navigatePage
  } = useMusic();

  const [commentText, setCommentText] = useState('');

  // Find target custom/default playlist
  const plId = pageParams || 'pl-1';
  const playlist = playlists.find(p => p.id === plId);

  if (!playlist) {
    return (
      <div className="py-24 text-center select-none text-zinc-300 space-y-4">
        <p className="text-zinc-500 italic text-sm">Discovered no playlist matching ID: {plId}</p>
        <button onClick={() => navigatePage('Library')} className="bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs px-4 py-2 rounded-full">
          Return to Library
        </button>
      </div>
    );
  }

  // Retrieve playlist song items
  const playlistSongs = songs.filter(s => playlist.songs.includes(s.id));

  // Compute stats details
  const totalSeconds = playlistSongs.reduce((sum, s) => sum + s.duration, 0);
  const formattedLength = `${Math.floor(totalSeconds / 60)}m ${totalSeconds % 60}s`;

  const isCurrentPlaylistPlaying = isPlaying && currentTrack && playlist.songs.includes(currentTrack.id);

  const handlePlayAll = () => {
    if (playlistSongs.length === 0) return;
    playTrack(playlistSongs[0], playlistSongs);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addPlaylistComment(playlist.id, commentText);
    setCommentText('');
  };

  return (
    <div className="space-y-8 pb-32 select-none text-zinc-300">
      {/* 1. Playlist Banner Top Cover details */}
      <section className="flex flex-col md:flex-row items-center md:items-end gap-6 pb-6 border-b border-zinc-900/60">
        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="w-40 h-40 md:w-48 md:h-48 rounded-2xl object-cover shadow-2xl border border-zinc-850 shadow-purple-500/5 flex-shrink-0"
        />

        <div className="space-y-3 text-center md:text-left min-w-0 flex-1">
          <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded font-bold uppercase tracking-widest">
            PLAYLIST
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">{playlist.name}</h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">{playlist.description}</p>

          <div className="text-[11px] font-mono text-zinc-500 flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1">
            <span className="text-zinc-300 font-semibold">{playlist.createdBy}</span>
            <span>·</span>
            <span>{playlistSongs.length} Tracks</span>
            <span>·</span>
            <span className="text-zinc-400 font-semibold">{formattedLength} runtime</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3">
            {playlistSongs.length > 0 && (
              <button
                onClick={handlePlayAll}
                className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-mono font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-400/10 active:scale-97 transition-all"
              >
                {isCurrentPlaylistPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current text-black" /> Pause Streaming List
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current text-black translate-x-0.5" /> Start List Stream
                  </>
                )}
              </button>
            )}
            {playlist.createdBy === 'You' && (
              <button
                onClick={() => useMusic().deletePlaylist(playlist.id)}
                className="px-3.5 py-2.5 bg-zinc-950 border border-red-500/20 hover:border-red-500/40 text-red-400 text-[11px] font-mono rounded-xl transition-all flex items-center gap-1.5"
                title="Delete Playlist from Library"
              >
                <Trash2 className="w-4 h-4" /> Delete Playlist
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Tracks Index List Index */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono">Contained tracklists</h3>

        <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl divide-y divide-zinc-900/50 p-2 space-y-0.5">
          {playlistSongs.map((song, idx) => {
            const isSelfPlaying = currentTrack?.id === song.id;
            const active = isSelfPlaying && isPlaying;
            const isLiked = userStats.likedTracks.includes(song.id);

            return (
              <div
                key={song.id}
                className={`flex items-center justify-between p-2.5 rounded-xl group transition-colors ${
                  isSelfPlaying ? 'bg-emerald-950/10 border border-emerald-500/10' : 'hover:bg-zinc-900/20'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <span className="w-5 text-xs font-mono text-zinc-650 text-center group-hover:hidden">
                    {idx + 1}
                  </span>
                  <Play className="w-3.5-h-3.5 text-white hidden group-hover:block cursor-pointer" onClick={() => playTrack(song, playlistSongs)} />

                  <img src={song.albumCover} alt={song.title} className="w-9 h-9 rounded object-cover flex-shrink-0" />

                  <div className="truncate">
                    <p
                      onClick={() => playTrack(song, playlistSongs)}
                      className={`text-xs font-bold truncate cursor-pointer hover:text-emerald-400 ${
                        isSelfPlaying ? 'text-emerald-400' : 'text-zinc-200'
                      }`}
                    >
                      {song.title}
                    </p>
                    <p
                      onClick={() => navigatePage('Artist', song.artistId)}
                      className="text-[10px] text-zinc-500 truncate hover:underline cursor-pointer"
                    >
                      {song.artistName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 pl-3">
                  <span className="text-[10px] font-mono text-zinc-600 truncate hidden sm:block max-w-[100px]">
                    {song.genre}
                  </span>
                  <button
                    onClick={() => toggleLikeSong(song.id)}
                    className={`p-1 ${isLiked ? 'text-emerald-400' : 'text-zinc-655'}`}
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <span className="text-11px font-mono text-zinc-500 min-w-[28px] text-right">
                    {Math.floor(song.duration / 60)}:{(song.duration % 60) < 10 ? '0' : ''}{song.duration % 60}
                  </span>
                  {playlist.createdBy === 'You' && (
                    <button
                      onClick={() => removeSongFromPlaylist(playlist.id, song.id)}
                      title="Remove from playlist"
                      className="text-zinc-600 hover:text-red-400 hidden group-hover:block bg-zinc-950/40 p-1 rounded border border-transparent hover:border-zinc-900"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {playlistSongs.length === 0 && (
            <div className="py-16 text-center space-y-3">
              <p className="text-zinc-650 italic text-xs">This playlist has no songs yet.</p>
              <button onClick={() => navigatePage('Explore')} className="text-xs text-emerald-400 underline font-mono">
                Explore Genres & Add Tracks
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Playlist comments column panel */}
      <section className="bg-zinc-905 border border-zinc-900 p-6 rounded-2xl space-y-6">
        <h3 className="text-xs font-extrabold tracking-wider text-zinc-500 uppercase font-mono flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-emerald-400" /> Community Commentary Board
        </h3>

        {/* Form input to send opinion */}
        <form onSubmit={handleCommentSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Type your review, feedback or acoustic vibe notes..."
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            className="flex-1 bg-zinc-950 text-xs text-white px-3.5 h-10 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-400 border border-zinc-900 placeholder:text-zinc-655"
          />
          <button
            type="submit"
            className="w-10 h-10 bg-emerald-400 hover:bg-emerald-300 text-black rounded-xl flex items-center justify-center transition-all flex-shrink-0 cursor-pointer shadow-lg shadow-emerald-400/5 active:scale-95"
            title="Post comment"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Existing Comments listing */}
        <div className="space-y-4 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
          {playlist.comments && playlist.comments.map(comm => (
            <div key={comm.id} className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-xl space-y-2 flex gap-3 text-left">
              <img src={comm.userAvatar} alt="user" className="w-8 h-8 rounded-full border border-zinc-800 object-cover flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                  {comm.userName} <span className="text-[9px] font-mono font-normal text-zinc-500">· {comm.timestamp}</span>
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">{comm.content}</p>
                <div className="flex items-center gap-1.5 pt-1.5 text-zinc-500 hover:text-emerald-400 cursor-pointer w-max transition-colors text-[10px]">
                  <ThumbsUp className="w-3 h-3" /> <span>{comm.likes} likes</span>
                </div>
              </div>
            </div>
          ))}

          {(!playlist.comments || playlist.comments.length === 0) && (
            <p className="text-[11px] text-zinc-600 italic py-4 text-center">Be the first to share your auditory opinion on this list!</p>
          )}
        </div>
      </section>
    </div>
  );
}
