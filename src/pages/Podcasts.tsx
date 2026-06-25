/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import { PodcastChannel, PodcastEpisode } from '../types';
import { Mic, FolderHeart, Play, Pause, BookmarkCheck, BookMarked, Rss, ArrowDownToLine, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Podcasts() {
  const {
    podcasts,
    playTrack,
    currentTrack,
    isPlaying,
    toggleSubscribePodcast,
    navigatePage
  } = useMusic();

  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Categories list
  const categories = ['All', 'Technology & Music', 'Health & Wellness', 'Philosophy & Mind'];

  const handleActiveChannel = (id: string) => {
    setActiveChannelId(id === activeChannelId ? null : id);
  };

  const filteredChannels = podcasts.filter(pod => {
    if (selectedCategory === 'All') return true;
    return pod.category === selectedCategory;
  });

  return (
    <div className="space-y-8 pb-32 select-none text-zinc-300">
      {/* 1. Header and categories capsule */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Mic className="w-6 h-6 text-emerald-400" /> Talk Podcasts & Audiobooks
          </h2>
          <p className="text-xs text-zinc-500">Subscribe to conversational narratives, synthesizers deepdives and sonic detoxins.</p>
        </div>

        <div className="flex flex-wrap gap-1.5 self-start sm:self-center font-mono">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-[10px] rounded-lg transition-all border ${
                selectedCategory === cat
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Channels grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredChannels.map(channel => {
          const isExpanded = activeChannelId === channel.id;
          const subscribed = channel.isSubscribed;

          return (
            <div
              key={channel.id}
              className={`bg-zinc-905 border rounded-2xl p-5 hover:bg-zinc-900/40 transition-all duration-300 shadow-lg text-left flex flex-col justify-between ${
                isExpanded ? 'border-emerald-500/20 bg-zinc-900/50' : 'border-zinc-900'
              }`}
            >
              <div className="flex gap-4 items-start pb-4">
                <img
                  src={channel.imageUrl}
                  alt={channel.title}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shadow-2xl bg-zinc-950 flex-shrink-0"
                />

                <div className="min-w-0 space-y-1">
                  <span className="text-[9px] font-mono font-medium text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25">
                    {channel.category}
                  </span>
                  <h4 className="text-xs md:text-sm font-bold text-white tracking-tight truncate leading-tight pt-1">
                    {channel.title}
                  </h4>
                  <p className="text-[10px] text-zinc-450 truncate">Host: {channel.host}</p>

                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-650">
                    <Users className="w-3 h-3 text-emerald-400" />
                    <span>{(channel.subscribers / 1000).toFixed(1)}k subscribers</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-zinc-450 leading-relaxed max-w-md pb-4 line-clamp-2">
                {channel.description}
              </p>

              {/* Action row */}
              <div className="flex gap-2 items-center pt-2 border-t border-zinc-900/50">
                <button
                  onClick={() => handleActiveChannel(channel.id)}
                  className="flex-1 px-4 py-2 bg-zinc-950 hover:bg-zinc-900 text-[11px] hover:text-white text-zinc-400 border border-zinc-900 rounded-lg text-center font-mono font-medium"
                >
                  {isExpanded ? 'Hide Episode Logs' : `View Episodes (${channel.episodes.length})`}
                </button>

                <button
                  onClick={() => toggleSubscribePodcast(channel.id)}
                  className={`p-2 rounded-lg border transition-all ${
                    subscribed
                      ? 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5'
                      : 'border-zinc-900 text-zinc-550 hover:border-zinc-800'
                  }`}
                  title={subscribed ? 'Subscribed' : 'Subscribe Podcast'}
                >
                  <Rss className="w-4 h-4" />
                </button>
              </div>

              {/* Episodes expand section */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-zinc-850/60 space-y-3 animate-fade-in">
                  <p className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase">Available Episode Logs</p>
                  <div className="space-y-2">
                    {channel.episodes.map(episode => {
                      const isActive = currentTrack && currentTrack.id === episode.id;
                      const activePlaying = isActive && isPlaying;
                      return (
                        <div
                          key={episode.id}
                          className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl hover:border-zinc-850 text-left flex justify-between items-center group transition-all"
                        >
                          <div className="min-w-0 pr-2 flex items-center gap-3">
                            <button
                              onClick={() => playTrack(episode)}
                              className="w-7 h-7 rounded-full bg-zinc-900 hover:bg-emerald-400 flex items-center justify-center text-zinc-500 hover:text-black transition-colors flex-shrink-0"
                            >
                              {activePlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />}
                            </button>
                            <div className="min-w-0">
                              <p className={`text-xs font-semibold truncate ${isActive ? 'text-emerald-400' : 'text-zinc-200'}`}>
                                {episode.title}
                              </p>
                              <p className="text-[9px] text-zinc-500 mt-0.5 line-clamp-1">{episode.description}</p>
                            </div>
                          </div>

                          <span className="text-[9px] font-mono text-zinc-600 flex-shrink-0">
                            {Math.floor(episode.duration / 60)}m
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
