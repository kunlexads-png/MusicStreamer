/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { User, Mail, Award, Key, Shield, Zap, CircleCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  const {
    userProfile,
    userStats,
    playlists,
    navigatePage
  } = useMusic();

  const customPlaylistsLength = playlists.filter(pl => pl.createdBy === 'You').length;

  return (
    <div className="max-w-2xl mx-auto space-y-10 pb-32 select-none text-zinc-300">
      {/* 1. Profile Hero with premium custom card styling */}
      <section className="bg-zinc-950/40 border border-zinc-900/60 p-6 md:p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[180px] h-[180px] rounded-full bg-emerald-500/5 blur-[80px]" />

        <img
          src={userProfile.avatarUrl}
          alt="Avatar user"
          className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border border-emerald-500 shadow-xl"
        />

        <div className="space-y-2">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2">
            <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">{userProfile.name}</h2>
            <span className="text-[9px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
              💎 {userProfile.plan.toUpperCase()} MEMBERSHIP
            </span>
          </div>

          <p className="text-xs text-zinc-450 font-mono flex items-center justify-center sm:justify-start gap-1">
            <Mail className="w-3.5 h-3.5 text-zinc-500" />
            <span>{userProfile.email}</span>
          </p>

          <p className="text-[10px] text-zinc-500 italic max-w-md leading-relaxed">
            Acoustic explorer mapping sound spectrums since 2026. Developer of synthesized sound-plucks.
          </p>
        </div>
      </section>

      {/* 2. Custom Perks detailed checklist */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono">Premium Membership Privileges</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4.5 flex gap-3 text-left">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Lossless Audio Synthesizer</h4>
              <p className="text-[10px] text-zinc-450 mt-1 leading-relaxed">
                Generates actual audible sine/triangle waves natively in browser threads with multi-filter low-passes.
              </p>
            </div>
          </div>

          <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4.5 flex gap-3 text-left">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Interactive Equalizer</h4>
              <p className="text-[10px] text-zinc-450 mt-1 leading-relaxed">
                Tune sub-bass, mid-frequency ranges andairy trebles independently to re-balance the synthesizer waves.
              </p>
            </div>
          </div>

          <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4.5 flex gap-3 text-left">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Unlimited Playlists creations</h4>
              <p className="text-[10px] text-zinc-450 mt-1 leading-relaxed">
                Collate over 500 tracks into custom boards and leave comment files as feedback logs.
              </p>
            </div>
          </div>

          <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4.5 flex gap-3 text-left">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Karaoke Lyrics Highlights</h4>
              <p className="text-[10px] text-zinc-450 mt-1 leading-relaxed">
                Auto-scrolls song lyrics file structures synchronously with player seconds timer clocks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Account quick stats */}
      <section className="bg-zinc-950/20 border border-zinc-900/60 p-5 rounded-2xl space-y-4 font-mono text-xs">
        <h3 className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest pb-2 border-b border-zinc-900/40">In-Player milestones</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-left font-mono">
            <p className="text-zinc-550">PL PLAYED REGISTRY</p>
            <p className="text-lg font-bold text-white mt-1">{userStats.recentlyPlayed.length} Tracks</p>
          </div>
          <div className="text-left font-mono">
            <p className="text-zinc-550">PLAYLISTS CREATED</p>
            <p className="text-lg font-bold text-white mt-1">{customPlaylistsLength} Custom list</p>
          </div>
        </div>
      </section>
    </div>
  );
}
