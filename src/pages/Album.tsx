/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { Song, Album as AlbumType } from '../types';
import { Play, Pause, Heart, Star, Calendar, Disc, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function Album() {
  const {
    albums,
    songs,
    pageParams, // Contains Active Album ID
    playTrack,
    currentTrack,
    isPlaying,
    navigatePage,
    userStats,
    toggleLikeSong
  } = useMusic();

  const albId = pageParams || 'alb-1';
  const album = albums.find(a => a.id === albId);

  if (!album) {
    return (
      <div className="py-24 text-center select-none text-zinc-300 space-y-4">
        <p className="text-zinc-500 italic text-sm">Discovered no album matching ID: {albId}</p>
        <button onClick={() => navigatePage('Home')} className="bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs px-4 py-2 rounded-full">
          Return Home
        </button>
      </div>
    );
  }

  // Get matching songs for this album
  const albumSongs = songs.filter(s => album.songs.includes(s.id));

  const totalSecs = albumSongs.reduce((sum, s) => sum + s.duration, 0);
  const formattedRuntime = `${Math.floor(totalSecs / 60)} minutes`;

  const isCurrentAlbumPlaying = isPlaying && currentTrack && album.songs.includes(currentTrack.id);

  const handlePlayAlbum = () => {
    if (albumSongs.length === 0) return;
    playTrack(albumSongs[0], albumSongs);
  };

  return (
    <div className="space-y-10 pb-32 select-none text-zinc-300">
      {/* 1. Header Banner Album Cover details */}
      <section className="flex flex-col md:flex-row items-center md:items-end gap-6 pb-6 border-b border-zinc-900/60">
        <img
          src={album.coverUrl}
          alt={album.title}
          className="w-40 h-40 md:w-48 md:h-48 rounded-2xl object-cover shadow-2xl border border-zinc-850 flex-shrink-0"
        />

        <div className="space-y-3 text-center md:text-left min-w-0 flex-1">
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded font-semibold uppercase tracking-wider">
            RELEASE ALBUM
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">{album.title}</h2>

          <p
            onClick={() => navigatePage('Artist', album.artistId)}
            className="text-sm font-semibold text-emerald-400 hover:underline cursor-pointer"
          >
            {album.artistName}
          </p>

          <div className="text-[11px] font-mono text-zinc-500 flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1">
            <span>Released: {album.releaseDate}</span>
            <span>·</span>
            <span>Genre: {album.genre}</span>
            <span>·</span>
            <span>{albumSongs.length} Tracks</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            {albumSongs.length > 0 && (
              <button
                onClick={handlePlayAlbum}
                className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-mono font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-400/5 transition-all"
              >
                {isCurrentAlbumPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current text-black" /> Pause Album
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current text-black translate-x-0.5" /> Stream Tracklist
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Track list rows */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono">Tracks in Album</h3>

        <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl divide-y divide-zinc-900/50 p-2 space-y-0.5">
          {albumSongs.map((song, idx) => {
            const isSelfPlaying = currentTrack?.id === song.id;
            const active = isSelfPlaying && isPlaying;
            const isLiked = userStats.likedTracks.includes(song.id);

            return (
              <div
                key={song.id}
                className={`flex items-center justify-between p-2.5 rounded-xl group transition-all duration-300 ${
                  isSelfPlaying ? 'bg-emerald-950/10 border border-emerald-500/10' : 'hover:bg-zinc-900/20'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <span className="w-5 text-xs font-mono text-zinc-650 text-center group-hover:hidden">
                    {idx + 1}
                  </span>
                  <Play className="w-3.5 h-3.5 text-white hidden group-hover:block cursor-pointer" onClick={() => playTrack(song, albumSongs)} />

                  <div className="truncate">
                    <p
                      onClick={() => playTrack(song, albumSongs)}
                      className={`text-xs font-semibold truncate cursor-pointer hover:text-emerald-400 ${
                        isSelfPlaying ? 'text-emerald-400 font-extrabold' : 'text-zinc-200'
                      }`}
                    >
                      {song.title}
                    </p>
                    <p className="text-[10px] text-zinc-550 truncate">Plays: {song.plays.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-3">
                  <button
                    onClick={() => toggleLikeSong(song.id)}
                    className={`p-1 ${isLiked ? 'text-emerald-400' : 'text-zinc-600'}`}
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <span className="text-11px font-mono text-zinc-500 min-w-[28px] text-right">
                    {Math.floor(song.duration / 60)}:{(song.duration % 60) < 10 ? '0' : ''}{song.duration % 65}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Description detail footer */}
      {album.description && (
        <section className="bg-zinc-950/20 border border-zinc-900/60 p-5 rounded-2xl flex gap-3 text-left">
          <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-mono tracking-wider font-semibold text-zinc-400 uppercase">Reviewer Liner Summaries</h4>
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed font-sans">{album.description}</p>
          </div>
        </section>
      )}
    </div>
  );
}
