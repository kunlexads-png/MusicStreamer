/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../../context/MusicContext';
import { Search, Globe, ChevronLeft, ChevronRight, User, Settings2, Bell, Heart } from 'lucide-react';

export default function Header() {
  const {
    activePage,
    navigatePage,
    searchQuery,
    setSearchQuery,
    addSearchHistory,
    userProfile,
    setLanguage,
    userStats
  } = useMusic();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (activePage !== 'Search') {
      navigatePage('Search');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      addSearchHistory(searchQuery);
    }
  };

  return (
    <header className="h-16 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900/60 px-6 flex items-center justify-between sticky top-0 z-30 select-none">
      {/* Search Input Box */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search songs, playlists, artists, podcasts..."
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
            className="w-full h-9 bg-zinc-900 hover:bg-zinc-900/80 focus:bg-zinc-900 text-xs text-white pl-10 pr-4 rounded-full border border-transparent focus:border-zinc-800 focus:outline-none transition-all placeholder:text-zinc-500"
          />
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-4">
        {/* Language Multi-Lang Support Selector */}
        <div className="flex items-center gap-1.5 bg-zinc-900 px-2.5 py-1.5 rounded-full border border-zinc-800/40">
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <select
            value={userProfile.language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="text-[10px] font-mono text-zinc-300 bg-transparent border-none outline-none cursor-pointer focus:ring-0"
          >
            <option value="en" className="bg-zinc-950 text-white">EN</option>
            <option value="es" className="bg-zinc-950 text-white">ES</option>
            <option value="fr" className="bg-zinc-950 text-white">FR</option>
            <option value="de" className="bg-zinc-950 text-white">DE</option>
          </select>
        </div>

        {/* Favorite Quick Action */}
        <button
          onClick={() => navigatePage('Library')}
          title="Liked Songs"
          className="p-2 h-9 w-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-emerald-400 rounded-full flex items-center justify-center transition-colors relative border border-zinc-800/40"
        >
          <Heart className="w-4 h-4 fill-emerald-500 text-emerald-500" />
          {userStats.likedTracks.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-[8px] text-white font-mono w-4 h-4 rounded-full flex items-center justify-center scale-90">
              {userStats.likedTracks.length}
            </span>
          )}
        </button>

        {/* Notifications and Settings Settings */}
        <button
          onClick={() => navigatePage('Settings')}
          title="App Settings"
          className="p-2 h-9 w-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-emerald-400 rounded-full flex items-center justify-center transition-colors border border-zinc-800/40"
        >
          <Settings2 className="w-4 h-4" />
        </button>

        {/* User Account Capsule */}
        <div className="h-6 w-[1px] bg-zinc-800" />

        <button
          onClick={() => navigatePage('Profile')}
          className="flex items-center gap-2 pl-1.5 py-1 pr-3 rounded-full bg-zinc-900 hover:bg-zinc-900/80 transition-colors border border-zinc-800/40 cursor-pointer text-left"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
            alt="Main User"
            className="w-6.5 h-6.5 rounded-full border border-emerald-500/20 object-cover"
          />
          <span className="text-[11px] font-semibold text-zinc-200">Kunle Star</span>
        </button>
      </div>
    </header>
  );
}
