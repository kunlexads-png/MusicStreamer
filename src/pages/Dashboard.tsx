/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { LayoutDashboard, Clock, Heart, Headphones, Sparkles, Flame, UserCheck, Timer, Compass, Users, Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const {
    songs,
    artists,
    userStats,
    socialFeed,
    playTrack,
    currentTrack,
    isPlaying,
    navigatePage
  } = useMusic();

  const recentlyPlayedSongs = songs.filter(s => userStats.recentlyPlayed.includes(s.id)).slice(0, 5);
  const favoriteArtists = artists.slice(2, 6);

  // SVG favorite genre ratio calculations
  const genresRatio = [
    { name: 'Ambient Wave', percent: 45, color: '#10b981' }, // emerald
    { name: 'Retro Synth', percent: 25, color: '#a855f7' },  // purple
    { name: 'Acoustic Folk', percent: 18, color: '#eab308' }, // yellow
    { name: 'Future Bass', percent: 12, color: '#06b6d4' }   // cyan
  ];

  // SVG Weekly activity data coordinates
  const weekData = userStats.weeklyActivity || [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 80 },
    { day: 'Wed', minutes: 120 },
    { day: 'Thu', minutes: 60 },
    { day: 'Fri', minutes: 180 },
    { day: 'Sat', minutes: 210 },
    { day: 'Sun', minutes: 150 }
  ];

  const maxMinutes = Math.max(...weekData.map(d => d.minutes));

  return (
    <div className="space-y-8 pb-32 select-none text-zinc-300">
      {/* 1. Header Row and Quick Totals Widgets */}
      <div className="space-y-1">
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6 text-emerald-400" /> Auditory Analytical Room
        </h2>
        <p className="text-xs text-zinc-500">Live indicators recapping listening stats, personalized styles and social feeds.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Time Widget */}
        <div className="bg-zinc-950/40 border border-zinc-900/60 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Timer className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase">Listening Duration</p>
            <h3 className="text-lg font-extrabold text-white tracking-tight mt-0.5">{userStats.totalListeningTime} minutes</h3>
          </div>
        </div>

        {/* Favorite Genre Badge */}
        <div className="bg-zinc-950/40 border border-zinc-900/60 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
            <Compass className="w-5.5 h-5.5 animate-spin-slow" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase">Core Aesthetic</p>
            <h3 className="text-lg font-extrabold text-white tracking-tight mt-0.5">{userStats.favoriteGenre}</h3>
          </div>
        </div>

        {/* Total Likes */}
        <div className="bg-zinc-950/40 border border-zinc-900/60 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Heart className="w-5.5 h-5.5 fill-current" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase">Liked Catalog</p>
            <h3 className="text-lg font-extrabold text-white tracking-tight mt-0.5">{userStats.likedTracks.length} Items</h3>
          </div>
        </div>

        {/* Followed Artists */}
        <div className="bg-zinc-950/40 border border-zinc-900/60 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <UserCheck className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase">Followed Bands</p>
            <h3 className="text-lg font-extrabold text-white tracking-tight mt-0.5">{userStats.followedArtists.length} Artists</h3>
          </div>
        </div>
      </div>

      {/* 2. Visual Graphs Matrix Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pure-SVG donut Favorite Genres circle */}
        <div className="bg-zinc-905 border border-zinc-900/80 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-white tracking-wider uppercase font-mono mb-4">Aesthetic Genre ratio</h3>
            <p className="text-xs text-zinc-500 mb-6">Percentage metric dividing overall streaming ticks by structural category categories.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 justify-around">
            {/* SVG circle */}
            <div className="relative w-40 h-40 flex items-center justify-center flex-shrink-0">
              <svg width="160" height="160" viewBox="0 0 160 160" className="-rotate-90">
                {/* Donut sectors */}
                {/* Sector 1 (45%) -> length = 45 * 3.14 * 2 = 282 * 0.45 = 126.9 */}
                <circle cx="80" cy="80" r="45" fill="transparent" stroke="#27272a" strokeWidth="20" />
                <circle
                  cx="80"
                  cy="80"
                  r="45"
                  fill="transparent"
                  stroke="#10b981"
                  strokeWidth="20"
                  strokeDasharray="126.9 282.6"
                  strokeDashoffset="0"
                />
                {/* Sector 2 (25%) -> length = 70.6 */}
                <circle
                  cx="80"
                  cy="80"
                  r="45"
                  fill="transparent"
                  stroke="#a855f7"
                  strokeWidth="20"
                  strokeDasharray="70.6 282.6"
                  strokeDashoffset="-126.9"
                />
                {/* Sector 3 (18%) -> length = 50.8 */}
                <circle
                  cx="80"
                  cy="80"
                  r="45"
                  fill="transparent"
                  stroke="#eab308"
                  strokeWidth="20"
                  strokeDasharray="50.8 282.6"
                  strokeDashoffset="-197.5"
                />
                {/* Sector 4 (12%) -> length = 33.9 */}
                <circle
                  cx="80"
                  cy="80"
                  r="45"
                  fill="transparent"
                  stroke="#06b6d4"
                  strokeWidth="20"
                  strokeDasharray="33.9 282.6"
                  strokeDashoffset="-248.3"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-white tracking-tight">HIFI</span>
                <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase">ACTIVE</span>
              </div>
            </div>

            {/* Labels */}
            <div className="space-y-2 w-full max-w-[200px] text-left">
              {genresRatio.map(item => (
                <div key={item.name} className="flex justify-between items-center text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-zinc-300">{item.name}</span>
                  </div>
                  <span className="text-zinc-550 font-mono">{item.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pure-SVG Custom Bar Chart Weekly Activity */}
        <div className="bg-zinc-950/40 border border-zinc-900/60 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-white tracking-wider uppercase font-mono mb-4">Acoustic Weekly load</h3>
            <p className="text-xs text-zinc-500 mb-6">Total calculated streaming minutes tracked daily.</p>
          </div>

          <div className="h-40 flex items-end justify-between font-mono px-2 text-[10px] text-zinc-500">
            {weekData.map(day => {
              const rectHeight = (day.minutes / maxMinutes) * 110; // scale to max 110px
              return (
                <div key={day.day} className="flex flex-col items-center gap-2 group cursor-pointer flex-1">
                  <div className="text-[9px] text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {day.minutes}m
                  </div>
                  <div className="w-7 bg-zinc-900 group-hover:bg-zinc-800 rounded-t-md h-[110px] flex items-end overflow-hidden border border-zinc-900/60 transition-colors">
                    {/* Filling animated gradient wrapper */}
                    <div
                      className="w-full bg-gradient-to-t from-emerald-600 to-purple-400 rounded-t group-hover:brightness-110 transition-all duration-500"
                      style={{ height: `${rectHeight}px` }}
                    />
                  </div>
                  <span>{day.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Recently Played list AND Social Activtiy Friends Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recently Played */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-400" /> Recently Played
          </h3>

          <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl p-2 space-y-1">
            {recentlyPlayedSongs.map((song, idx) => {
              const active = currentTrack && currentTrack.id === song.id && isPlaying;
              return (
                <div key={song.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-900/20 group">
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span className="w-4 text-xs font-mono text-zinc-650 text-center">{idx + 1}</span>
                    <Play className="w-3.5 h-3.5 text-white hidden group-hover:block cursor-pointer" onClick={() => playTrack(song, recentlyPlayedSongs)} />

                    <img src={song.albumCover} alt="Recent" className="w-8.5 h-8.5 rounded object-cover" />
                    <div className="truncate text-left">
                      <p className={`text-xs font-bold truncate ${active ? 'text-emerald-400' : 'text-zinc-200'}`}>{song.title}</p>
                      <p className="text-[10px] text-zinc-500 truncate">{song.artistName}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => playTrack(song, recentlyPlayedSongs)}
                    className="text-[10px] text-emerald-400 font-mono hover:underline hidden group-hover:block px-3.5 py-1 hover:bg-zinc-900 rounded select-none cursor-pointer"
                  >
                    Play Track
                  </button>
                </div>
              );
            })}

            {recentlyPlayedSongs.length === 0 && (
              <p className="text-zinc-650 text-xs italic py-10 text-center">No plays recorded. Find some tracks to stream!</p>
            )}
          </div>
        </div>

        {/* Social Activity Feeds */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
            <Users className="w-4 h-4 text-purple-400" /> Active Friends Stream
          </h3>

          <div className="bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-2xl space-y-4 max-h-72 overflow-y-auto scrollbar-thin">
            {socialFeed.map(act => (
              <div key={act.id} className="flex gap-3 text-left">
                <img src={act.userAvatar} alt="feed users" className="w-7 h-7 rounded-full object-cover border border-zinc-800 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-zinc-300 truncate">
                    {act.userName}
                  </p>
                  <p className="text-[10px] text-zinc-500 leading-normal">
                    {act.actionType === 'listened' && 'is listening to '}
                    {act.actionType === 'liked' && 'liked artist '}
                    {act.actionType === 'playlist' && 'cloned list '}
                    {act.actionType === 'followed' && 'began following '}
                    <span className="text-emerald-400 font-medium">{act.targetName}</span>
                  </p>
                  <span className="text-[8px] font-mono text-zinc-650">{act.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
