/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { Song, Artist as ArtistType } from '../types';
import { Play, Pause, Heart, Star, Activity, BadgeCheck, Globe, Instagram, Twitter } from 'lucide-react';
import { motion } from 'motion/react';

export default function Artist() {
  const {
    artists,
    songs,
    pageParams, // Active Artist ID
    playTrack,
    currentTrack,
    isPlaying,
    togglePlay,
    navigatePage,
    userStats,
    toggleFollowArtist,
    toggleLikeSong
  } = useMusic();

  const artId = pageParams || 'art-1';
  const artist = artists.find(a => a.id === artId);

  if (!artist) {
    return (
      <div className="py-24 text-center select-none text-zinc-300 space-y-4">
        <p className="text-zinc-500 italic text-sm">Discovered no artist profile matching: {artId}</p>
        <button onClick={() => navigatePage('Home')} className="bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs px-4 py-2 rounded-full">
          Return Home
        </button>
      </div>
    );
  }

  // Find all songs that belong to this artist
  const artistSongs = songs.filter(s => s.artistId === artist.id);
  const featuredAlbums = useMusic().albums.filter(a => a.artistId === artist.id);

  const popularTrackList = artistSongs.slice(0, 6);

  const following = artist.isFollowed || userStats.followedArtists.includes(artist.id);

  const handlePlayArtistPopular = () => {
    if (popularTrackList.length === 0) return;
    playTrack(popularTrackList[0], popularTrackList);
  };

  const isCurrentArtistPlaying = isPlaying && currentTrack && currentTrack.artistId === artist.id;

  return (
    <div className="space-y-10 pb-32 select-none text-zinc-300">
      {/* 1. Verified Hero Banner with relative backgrounds */}
      <section className="relative h-60 md:h-72 rounded-3xl overflow-hidden shadow-2xl border border-zinc-900 flex items-end">
        {/* Background image & deep gradients */}
        <img
          src={artist.imageUrl}
          alt={artist.name}
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        {/* Content detail overlay */}
        <div className="relative z-10 p-6 md:p-8 space-y-3">
          <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider">
            <BadgeCheck className="w-3.5 h-3.5" /> Verified artist stream
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">{artist.name}</h2>

          <p className="text-xs text-zinc-300 font-mono">
            {(artist.followers / 1000).toFixed(0)}k Monthly Listeners · Reykjavik, Iceland
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {popularTrackList.length > 0 && (
              <button
                onClick={handlePlayArtistPopular}
                className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-mono font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95 transition-all"
              >
                {isCurrentArtistPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current text-black" /> Pause Catalogue
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current text-black translate-x-0.5" /> Stream Popular Songs
                  </>
                )}
              </button>
            )}

            <button
              onClick={() => toggleFollowArtist(artist.id)}
              className={`text-xs font-mono px-4 py-2.5 rounded-xl border transition-all ${
                following
                  ? 'border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black font-semibold'
                  : 'border-zinc-800 text-zinc-400 hover:border-zinc-750 hover:text-white'
              }`}
            >
              {following ? 'Following Artist' : 'Follow Band'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Grid split: popular songs AND biography details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Popular list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-emerald-400" /> Popular Tracks
          </h3>

          <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl divide-y divide-zinc-900/50 p-2 space-y-0.5">
            {popularTrackList.map((song, idx) => {
              const active = currentTrack && currentTrack.id === song.id && isPlaying;
              const isLiked = userStats.likedTracks.includes(song.id);
              return (
                <div
                  key={song.id}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-900/30 group transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span className="w-4 text-[11px] font-mono text-zinc-650 text-center">{idx + 1}</span>
                    <Play className="w-3.5 h-3.5 text-white hidden group-hover:block cursor-pointer" onClick={() => playTrack(song, popularTrackList)} />

                    <img src={song.albumCover} alt="artist track" className="w-9 h-9 rounded object-cover flex-shrink-0 bg-zinc-900" />
                    <div className="truncate">
                      <p className={`text-xs font-bold truncate ${active ? 'text-emerald-400 font-extrabold' : 'text-zinc-200'}`}>
                        {song.title}
                      </p>
                      <p className="text-[10px] text-zinc-500 truncate">{song.albumName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-2">
                    <span className="text-[10px] font-mono text-zinc-650 hidden sm:block">
                      {(song.plays / 1000).toFixed(0)}k plays
                    </span>
                    <button
                      onClick={() => toggleLikeSong(song.id)}
                      className={`p-1.5 text-zinc-600 hover:text-emerald-400 ${isLiked ? 'text-emerald-400' : ''}`}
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
        </div>

        {/* Biography & Social buttons */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono flex items-center gap-1.5">
            <Star className="w-4 h-4 text-purple-400" /> Band Biography
          </h3>

          <div className="bg-zinc-950/40 border border-zinc-900/60 p-5 rounded-2xl space-y-4 h-auto text-left flex flex-col justify-between">
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              {artist.bio}
            </p>

            <div className="pt-4 border-t border-zinc-900/50 space-y-2">
              <p className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase">Social Connect Handles</p>
              <div className="flex gap-2">
                <button className="p-2 bg-zinc-900 hover:bg-zinc-850 hover:text-emerald-400 rounded-lg text-zinc-400 transition-colors border border-zinc-800">
                  <Globe className="w-4 h-4" />
                </button>
                <button className="p-2 bg-zinc-900 hover:bg-zinc-850 hover:text-emerald-400 rounded-lg text-zinc-400 transition-colors border border-zinc-800">
                  <Instagram className="w-4 h-4" />
                </button>
                <button className="p-2 bg-zinc-900 hover:bg-zinc-850 hover:text-emerald-400 rounded-lg text-zinc-400 transition-colors border border-zinc-800">
                  <Twitter className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Released Album Covers row */}
      {featuredAlbums.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono">Released Albums ({featuredAlbums.length})</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {featuredAlbums.map(alb => (
              <div
                key={alb.id}
                onClick={() => navigatePage('Album', alb.id)}
                className="bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-4 rounded-xl cursor-pointer group transition-all"
              >
                <img src={alb.coverUrl} alt="Cover alb" className="w-full aspect-square rounded-lg object-cover mb-3" />
                <h4 className="text-xs font-bold text-zinc-200 truncate group-hover:text-emerald-400">{alb.title}</h4>
                <p className="text-[10px] text-zinc-500 mt-0.5">{alb.songs.length} Tracks · {alb.releaseDate.split('-')[0]}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
