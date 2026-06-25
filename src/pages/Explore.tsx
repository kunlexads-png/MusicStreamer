/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { Song } from '../types';
import { Play, Pause, Compass, SlidersHorizontal, Sparkles, Heart, Activity, Waves, Flame, Zap, BrainCircuit, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

export default function Explore() {
  const {
    songs,
    recommendationVibe,
    setRecommendationVibe,
    getAIRecommendedSongs,
    getAIDiscoverWeekly,
    getAIDailyMix,
    playTrack,
    currentTrack,
    isPlaying,
    toggleLikeSong,
    userStats,
    setSearchQuery,
    navigatePage
  } = useMusic();

  const handleSliderChange = (key: 'chill' | 'energy' | 'focus', val: number) => {
    setRecommendationVibe(prev => ({
      ...prev,
      [key]: val
    }));
  };

  const aiSongs = getAIRecommendedSongs();
  const discoverWeekly = getAIDiscoverWeekly();
  const dailyMix = getAIDailyMix();

  // Pick unique genres from current tracks db
  const genres = [
    { name: 'Ambient', icon: Waves, color: 'from-blue-600 to-emerald-500', img: 'https://images.unsplash.com/photo-1518235506717-e1edb106f214?auto=format&fit=crop&q=80&w=300' },
    { name: 'Vocal Jazz', icon: Coffee, color: 'from-amber-600 to-rose-500', img: 'https://images.unsplash.com/photo-1484755560693-a4074577af3a?auto=format&fit=crop&q=80&w=300' },
    { name: 'Synthwave', icon: Flame, color: 'from-purple-600 to-pink-500', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300' },
    { name: 'Acoustic Folk', icon: Compass, color: 'from-yellow-600 to-green-500', img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=300' },
    { name: 'Future Bass', icon: Zap, color: 'from-emerald-600 to-cyan-500', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300' }
  ];

  const handleGenreClick = (name: string) => {
    setSearchQuery(name);
    navigatePage('Search');
  };

  return (
    <div className="space-y-12 pb-20 select-none text-zinc-300">
      {/* Page Header Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Compass className="w-6 h-6 text-emerald-400" /> Explore Music Horizons
        </h2>
        <p className="text-xs text-zinc-500">Filter premium sound styles or tune our custom acoustic smart model.</p>
      </div>

      {/* 1. Genre Bento Grids Cards */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono">Lively Acoustic Categories</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {genres.map(g => {
            const Icon = g.icon;
            return (
              <div
                key={g.name}
                onClick={() => handleGenreClick(g.name)}
                className="relative h-28 rounded-2xl overflow-hidden cursor-pointer group shadow-lg border border-zinc-900"
              >
                {/* Background image & gradient overlay */}
                <img
                  src={g.img}
                  alt={g.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 filter brightness-60"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${g.color} opacity-40 group-hover:opacity-50 transition-opacity`} />

                {/* Content */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between z-10">
                  <Icon className="w-5 h-5 text-white/90" />
                  <h4 className="text-sm font-bold text-white tracking-tight group-hover:underline">
                    {g.name}
                  </h4>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Interactive AI Music recommendations sliders */}
      <section className="bg-zinc-900 border border-zinc-800/40 p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[240px] h-[240px] rounded-full bg-purple-500/5 blur-[90px] pointer-events-none" />

        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between pb-6 border-b border-zinc-800/60 mb-6">
          <div className="space-y-1.5 flex-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono font-medium text-emerald-400">
              <BrainCircuit className="w-3.5 h-3.5" /> EMERALD MULTI-VIBE ALGORITHM
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">AI recommendation Engine</h3>
            <p className="text-xs text-zinc-500 max-w-md">
              Balancing sliders recalculates mathematical scoring of all tracks in the database in real-time. Tune parameters to adjust streaming suggestions.
            </p>
          </div>

          {/* AI Sliders cluster */}
          <div className="w-full md:w-auto space-y-4 flex-shrink-0 min-w-[280px]">
            {/* Slider Chill */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-zinc-500">Chill Mood</span>
                <span className="text-emerald-400 font-semibold">{recommendationVibe.chill}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={recommendationVibe.chill}
                onChange={e => handleSliderChange('chill', parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-950 accent-emerald-400 appearance-none cursor-pointer rounded-lg"
              />
            </div>

            {/* Slider Energy */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-zinc-500">High Energy</span>
                <span className="text-purple-400 font-semibold">{recommendationVibe.energy}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={recommendationVibe.energy}
                onChange={e => handleSliderChange('energy', parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-950 accent-purple-400 appearance-none cursor-pointer rounded-lg"
              />
            </div>

            {/* Slider Focus */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-zinc-500">Flow State / Focus</span>
                <span className="text-emerald-400 font-semibold">{recommendationVibe.focus}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={recommendationVibe.focus}
                onChange={e => handleSliderChange('focus', parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-950 accent-emerald-400 appearance-none cursor-pointer rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Dynamic score results */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-mono tracking-wider text-zinc-500 uppercase flex items-center gap-1.5 pb-2">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" /> Re-calibrated scoring output:
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {aiSongs.slice(0, 8).map(song => {
              const active = currentTrack && currentTrack.id === song.id && isPlaying;
              const isLiked = userStats.likedTracks.includes(song.id);
              return (
                <div
                  key={song.id}
                  className="flex items-center justify-between p-2 hover:bg-zinc-950/80 rounded-xl bg-zinc-950/30 border border-zinc-900/40 group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="relative w-9 h-9 rounded overflow-hidden flex-shrink-0 bg-zinc-900">
                      <img src={song.albumCover} alt="AI output" className="w-full h-full object-cover" />
                      <button
                        onClick={() => playTrack(song, aiSongs)}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {active ? <Pause className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4 text-white" />}
                      </button>
                    </div>

                    <div className="truncate">
                      <p className={`text-xs font-bold truncate ${active ? 'text-emerald-400' : 'text-zinc-200'}`}>
                        {song.title}
                      </p>
                      <p className="text-[10px] text-zinc-500 truncate">{song.artistName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-2">
                    <span className="text-[9px] font-mono bg-zinc-900 px-1.5 py-0.5 rounded text-zinc-600">
                      {song.genre}
                    </span>
                    <button
                      onClick={() => toggleLikeSong(song.id)}
                      className={`p-1 text-zinc-500 hover:text-emerald-400 ${isLiked ? 'text-emerald-400' : ''}`}
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Discover Weekly and Daily Mixtures Folder Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Discover Weekly */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono">Discover Weekly capsule</h3>
            <span className="text-[9px] font-mono text-zinc-600">Fresh items monthly</span>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-3xl space-y-3">
            {discoverWeekly.slice(0, 4).map(song => (
              <div key={song.id} className="flex items-center justify-between group">
                <button
                  onClick={() => playTrack(song, discoverWeekly)}
                  className="flex items-center gap-3 text-left min-w-0"
                >
                  <img src={song.albumCover} alt="Discover item" className="w-10 h-10 rounded object-cover" />
                  <div className="truncate">
                    <p className="text-xs font-semibold text-zinc-200 group-hover:text-emerald-400 truncate">{song.title}</p>
                    <p className="text-[10px] text-zinc-500 truncate">{song.artistName}</p>
                  </div>
                </button>
                <div className="text-[9px] font-mono text-zinc-600 bg-zinc-900 px-1.5 py-0.5 rounded">
                  {song.genre}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Mixes */}
        <div className="space-y-4">
          <div className="flex items-center justify-between font-mono">
            <h3 className="text-sm font-bold text-white tracking-tight uppercase">Your Private Daily Mix</h3>
            <span className="text-[9px] text-zinc-600">Customized mix</span>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-3xl space-y-3">
            {dailyMix.slice(0, 4).map(song => (
              <div key={song.id} className="flex items-center justify-between group">
                <button
                  onClick={() => playTrack(song, dailyMix)}
                  className="flex items-center gap-3 text-left min-w-0"
                >
                  <img src={song.albumCover} alt="Daily mix" className="w-10 h-10 rounded object-cover" />
                  <div className="truncate">
                    <p className="text-xs font-semibold text-zinc-200 group-hover:text-emerald-400 truncate">{song.title}</p>
                    <p className="text-[10px] text-zinc-500 truncate">{song.artistName}</p>
                  </div>
                </button>
                <button
                  onClick={() => toggleLikeSong(song.id)}
                  className={`p-1 ${userStats.likedTracks.includes(song.id) ? 'text-emerald-400' : 'text-zinc-600'}`}
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
