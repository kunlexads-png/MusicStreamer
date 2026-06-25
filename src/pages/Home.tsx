/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { Song, Album, Artist } from '../types';
import { Play, Pause, Heart, Sparkles, TrendingUp, Compass, Flame, Music2, Star, Quote, ArrowRight, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const {
    songs,
    albums,
    artists,
    playlists,
    playTrack,
    currentTrack,
    isPlaying,
    togglePlay,
    navigatePage,
    t,
    toggleLikeSong,
    userStats
  } = useMusic();

  // Pick top 3 albums as featured hero candidates
  const featuredAlbums = albums.slice(0, 3);
  // Pick heavy plays tracks as trending
  const trendingSongs = songs.slice(0, 5);
  // Popular artists
  const topArtists = artists.slice(0, 5);

  const handlePlayAlbum = (alb: Album) => {
    // Get all songs belonging to the album
    const albSongs = songs.filter(s => alb.songs.includes(s.id));
    if (albSongs.length > 0) {
      playTrack(albSongs[0], albSongs); // starts playback, sets queue
    }
  };

  const isAlbumPlaying = (alb: Album) => {
    return isPlaying && currentTrack && alb.songs.includes(currentTrack.id);
  };

  return (
    <div className="space-y-10 pb-20 select-none text-zinc-300">
      {/* 1. Dynamic Immersive Hero Section Carousel */}
      <section className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800/40 p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-purple-500/5 blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=400"
            alt="Feature Banner"
            className="w-48 h-48 md:w-56 md:h-56 rounded-2xl object-cover shadow-2xl border border-zinc-800 shadow-emerald-500/5 rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
          />
        </div>

        <div className="flex-1 space-y-4 relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono font-medium text-emerald-400">
            <Sparkles className="w-3.5 h-3.5" /> SPECIAL SELECTION BY EMERALD AI
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Aurora Borealis <span className="text-emerald-400 font-normal">Soundtrack</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-lg leading-relaxed">
            Pioneered by Aetherial Echoes, this rich collection maps the deep cold frequencies of Northern skies into soft modular synthesizer vibrations.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            <button
              onClick={() => handlePlayAlbum(albums[0])}
              className="px-6 py-3 bg-emerald-400 hover:bg-emerald-300 text-black text-sm font-semibold rounded-full flex items-center gap-2 shadow-lg shadow-emerald-400/15 active:scale-95 transition-all cursor-pointer"
            >
              {isAlbumPlaying(albums[0]) ? (
                <>
                  <Pause className="w-4 h-4 fill-current" /> Pause Soundtrack
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current translate-x-0.5" /> Stream Album Now
                </>
              )}
            </button>
            <button
              onClick={() => navigatePage('Explore')}
              className="px-5 py-3 bg-zinc-900 hover:bg-zinc-800/80 text-white text-sm font-medium rounded-full flex items-center gap-1.5 border border-zinc-800 transition-colors"
            >
              <span>Explore Genres</span>
              <ArrowRight className="w-4 h-4 text-zinc-500" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Featured Album Covers Row */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white tracking-tight">FEATURED NEW RELEASES</h3>
          </div>
          <button onClick={() => navigatePage('Explore')} className="text-xs text-zinc-500 hover:text-emerald-400 font-mono flex items-center gap-1">
            See Releases <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {featuredAlbums.map(alb => {
            const active = isAlbumPlaying(alb);
            return (
              <div
                key={alb.id}
                className="bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-900/60 hover:border-zinc-800/80 p-4 rounded-2xl group transition-all duration-300 shadow-md text-left flex flex-col justify-between"
              >
                <div className="relative rounded-xl overflow-hidden aspect-square mb-3 bg-zinc-950">
                  <img
                    src={alb.coverUrl}
                    alt={alb.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <button
                      onClick={() => handlePlayAlbum(alb)}
                      className="w-11 h-11 bg-emerald-400 text-black rounded-full flex items-center justify-center shadow-lg hover:bg-emerald-300 scale-90 group-hover:scale-100 transition-all cursor-pointer"
                    >
                      {active ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
                    </button>
                  </div>
                </div>

                <div className="truncate">
                  <h4
                    onClick={() => navigatePage('Album', alb.id)}
                    className="text-xs font-bold text-zinc-100 truncate hover:text-emerald-400 cursor-pointer"
                  >
                    {alb.title}
                  </h4>
                  <p
                    onClick={() => navigatePage('Artist', alb.artistId)}
                    className="text-[10px] text-zinc-500 truncate hover:underline cursor-pointer"
                  >
                    {alb.artistName}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Quick Mock Genres Link Card */}
          <div
            onClick={() => navigatePage('Explore')}
            className="col-span-2 sm:col-span-3 md:col-span-2 bg-gradient-to-br from-indigo-950/20 via-purple-950/20 to-zinc-900 border border-purple-950/30 p-5 rounded-2xl flex flex-col justify-between cursor-pointer group hover:border-purple-500/20 transition-all duration-300"
          >
            <div>
              <span className="text-[10px] text-purple-400 font-mono uppercase tracking-wider">Lively Genres</span>
              <h4 className="text-lg font-extrabold text-white tracking-tight mt-1">Neon Beats & Speakeasies</h4>
              <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
                Filter from over 10 custom premium categories including Synthwave, Lofi Night, Acoustic Woodland and Vocal Jazz lounges.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-white pt-4">
              <span className="font-semibold text-emerald-400 group-hover:underline">Tune Sliders</span>
              <Compass className="w-4 h-4 text-purple-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Columns: Trending Songs AND Featured Artists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Trending Track Index */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500" />
            <h3 className="text-lg font-bold text-white tracking-tight">TRENDING TUNES</h3>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl overflow-hidden divide-y divide-zinc-900/50 p-2 space-y-1">
            {trendingSongs.map((song, idx) => {
              const isCurrent = currentTrack && currentTrack.id === song.id;
              const active = isCurrent && isPlaying;
              const isLiked = userStats.likedTracks.includes(song.id);

              return (
                <div
                  key={song.id}
                  className={`flex items-center justify-between p-2.5 rounded-xl group transition-colors ${
                    isCurrent ? 'bg-emerald-950/10 border border-emerald-500/10' : 'hover:bg-zinc-900/30'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span className="w-4 text-xs font-mono text-zinc-600 text-center font-semibold">
                      {idx + 1}
                    </span>

                    <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0 bg-zinc-900">
                      <img src={song.albumCover} alt={song.title} className="w-full h-full object-cover" />
                      <button
                        onClick={() => playTrack(song, trendingSongs)}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {active ? <Pause className="w-4.5 h-4.5 text-emerald-400" /> : <Play className="w-4.5 h-4.5 text-white" />}
                      </button>
                    </div>

                    <div className="truncate">
                      <p
                        onClick={() => playTrack(song, trendingSongs)}
                        className={`text-xs font-bold truncate cursor-pointer hover:text-emerald-400 ${
                          isCurrent ? 'text-emerald-400' : 'text-zinc-200'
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
                    <span className="text-[10px] font-mono text-zinc-500 hidden sm:block">
                      {Math.floor(song.plays / 1000)}k plays
                    </span>
                    <button
                      onClick={() => toggleLikeSong(song.id)}
                      className={`p-1 hover:bg-zinc-900 rounded ${isLiked ? 'text-emerald-400' : 'text-zinc-500'}`}
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                    </button>
                    <span className="text-xs font-mono text-zinc-500 min-w-[28px] text-right">
                      {Math.floor(song.duration / 60)}:{(song.duration % 60) < 10 ? '0' : ''}{song.duration % 60}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Column: Top Artists Profile Lists */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-bold text-white tracking-tight">FEATURED PROFILES</h3>
          </div>

          <div className="space-y-2 bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-2xl flex flex-col justify-between h-auto">
            {topArtists.map(art => {
              const following = art.isFollowed;
              return (
                <div
                  key={art.id}
                  className="flex items-center justify-between p-1.5 hover:bg-zinc-900/20 rounded-xl transition-all"
                >
                  <div
                    onClick={() => navigatePage('Artist', art.id)}
                    className="flex items-center gap-3 truncate cursor-pointer group flex-1"
                  >
                    <img
                      src={art.imageUrl}
                      alt={art.name}
                      className="w-10 h-10 rounded-full object-cover border border-zinc-800 group-hover:border-emerald-400/40 transition-colors"
                    />
                    <div className="truncate">
                      <p className="text-xs font-bold text-zinc-200 group-hover:text-emerald-400 truncate">
                        {art.name}
                      </p>
                      <p className="text-[9px] text-zinc-500 font-mono">
                        {(art.followers / 1000).toFixed(0)}k Followers
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => useMusic().toggleFollowArtist(art.id)}
                    className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all ${
                      following
                        ? 'border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black font-semibold'
                        : 'border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    {following ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })}

            {/* Quick quote decoration */}
            <div className="text-[10px] text-zinc-600 font-mono italic text-center pt-3 border-t border-zinc-900/60 flex items-center gap-1.5 justify-center">
              <Quote className="w-3 h-3 text-emerald-400" /> Verified acoustic engineers under license.
            </div>
          </div>
        </div>
      </div>

      {/* 4. Elegant Testimonial Showcase CTA Block */}
      <section className="bg-gradient-to-r from-emerald-950/20 to-purple-950/20 rounded-3xl border border-emerald-500/10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <h4 className="text-sm font-mono text-purple-400 uppercase tracking-wider font-semibold">Join Premium Streaming</h4>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Hi-Res Audio synthesizer rendering on all browser environments!
          </h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Unlocks full 3-band interactive equalizer knobs, unlimited custom playlists creation, karaoke lyrics alignment, and premium background wave oscillators. No credit card required.
          </p>
        </div>
        <button
          onClick={() => navigatePage('Profile')}
          className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-emerald-400 text-xs font-mono font-medium rounded-xl whitespace-nowrap shadow-lg shadow-black/20"
        >
          💎 VIEW PROFILE PERKS
        </button>
      </section>
    </div>
  );
}
