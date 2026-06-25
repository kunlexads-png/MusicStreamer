/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMusic } from '../../context/MusicContext';
import { Home, Compass, Search, Mic, FolderHeart, LayoutDashboard, PlusCircle, Headset, Globe, Trash2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Sidebar() {
  const {
    activePage,
    navigatePage,
    pageParams,
    playlists,
    createPlaylist,
    t,
    userStats,
    songs
  } = useMusic();

  const [isCreating, setIsCreating] = useState(false);
  const [newPlName, setNewPlName] = useState('');

  const menuItems = [
    { name: 'Home', icon: Home, page: 'Home' },
    { name: 'Explore', icon: Compass, page: 'Explore' },
    { name: 'Search', icon: Search, page: 'Search' },
    { name: 'Podcasts', icon: Mic, page: 'Podcasts' },
    { name: 'Library', icon: FolderHeart, page: 'Library' },
    { name: 'Dashboard', icon: LayoutDashboard, page: 'Dashboard' }
  ];

  const handleCreatePlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlName.trim()) return;
    const newId = createPlaylist(newPlName, 'Your customizable soundtrack of premium tunes.');
    setNewPlName('');
    setIsCreating(false);
    navigatePage('Playlist', newId);
  };

  // Filter out system recommendations for the sidebar lists
  const customUserPlaylists = playlists.filter(pl => pl.createdBy === 'You');

  return (
    <aside id="sidebar-panel" className="w-64 bg-zinc-950 border-r border-zinc-900 flex flex-col h-full text-zinc-300 overflow-hidden select-none">
      {/* Brand Logo Header */}
      <div className="p-6 flex items-center gap-3 border-b border-zinc-900/60">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-purple-600 flex items-center justify-center shadow-lg shadow-emerald-500/10">
          <Headset className="w-6 h-6 text-black" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1">
            Emerald<span className="text-emerald-400 font-normal">Music</span>
          </h1>
          <p className="text-[10px] text-zinc-500 tracking-wider uppercase font-mono">Hi-Res Audio Player</p>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="px-4 py-6 space-y-1.5 overflow-y-auto flex-1 scrollbar-thin">
        <p className="px-3 text-[10px] font-mono tracking-wider text-zinc-600 uppercase mb-2">Discover</p>
        {menuItems.map(item => {
          const isActive = activePage === item.page;
          const Icon = item.icon;
          return (
            <button
              key={item.page}
              id={`sidebar-btn-${item.page}`}
              onClick={() => navigatePage(item.page)}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-lg text-sm font-medium transition-all group duration-300 relative ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-950/40 to-zinc-900 text-emerald-400 border-l-2 border-emerald-500'
                  : 'hover:bg-zinc-900/50 hover:text-white text-zinc-400'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
              <span>{item.name === 'Dashboard' ? t('dashboard') : t(item.name.toLowerCase() as any)}</span>
              {isActive && (
                <span className="absolute right-3.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
              )}
            </button>
          );
        })}

        {/* Favorite Metrics Indicator / User Stats Widget hook */}
        <div className="mt-8 pt-4 border-t border-zinc-900/50">
          <div className="px-3 flex items-center justify-between text-[10px] font-mono tracking-wider text-zinc-600 uppercase mb-3">
            <span>Playlists</span>
            <button
              onClick={() => setIsCreating(true)}
              className="text-emerald-400 hover:text-white transition-colors"
              title="Create Custom Playlist"
            >
              <PlusCircle className="w-4 h-4" />
            </button>
          </div>

          {/* Create Playlist Modal Form input inline */}
          <AnimatePresence>
            {isCreating && (
              <motion.form
                onSubmit={handleCreatePlaylistSubmit}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="px-3 py-2 bg-zinc-900/60 rounded-lg mb-3 border border-emerald-500/20"
              >
                <input
                  type="text"
                  placeholder="My Playlist Name..."
                  value={newPlName}
                  onChange={e => setNewPlName(e.target.value)}
                  autoFocus
                  className="w-full text-xs text-white bg-zinc-950 px-2 py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <div className="flex justify-end gap-1.5 mt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="text-[10px] px-2 py-1 bg-zinc-800 text-zinc-400 rounded hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="text-[10px] px-2 py-1 bg-emerald-500 text-black rounded font-medium hover:bg-emerald-400"
                  >
                    Create
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="space-y-1">
            <button
              onClick={() => navigatePage('Library')}
              className="w-full flex items-center justify-between px-3 py-2 text-xs rounded text-zinc-400 hover:text-white hover:bg-zinc-900/30 transition-all"
            >
              <span className="flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                <span>Liked Songs</span>
              </span>
              <span className="text-[10px] font-mono text-zinc-600">{userStats.likedTracks.length}</span>
            </button>

            {customUserPlaylists.map(pl => (
              <button
                key={pl.id}
                onClick={() => navigatePage('Playlist', pl.id)}
                className={`w-full text-left px-3 py-2 text-xs rounded truncate flex items-center justify-between group transition-all ${
                  activePage === 'Playlist' && pageParams === pl.id
                    ? 'text-emerald-400 font-medium bg-zinc-900'
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/20'
                }`}
              >
                <span className="truncate pr-2"># {pl.name}</span>
                <span className="text-[10px] text-zinc-600 font-mono scale-90 opacity-0 group-hover:opacity-100 transition-opacity">
                  {pl.songs.length}
                </span>
              </button>
            ))}

            {customUserPlaylists.length === 0 && !isCreating && (
              <p className="px-3 text-[11px] text-zinc-600 italic">No custom lists. Create one!</p>
            )}
          </div>
        </div>
      </div>

      {/* User Status / App Settings Indicator Footer Footer */}
      <div className="p-4 bg-zinc-950 border-t border-zinc-900 flex items-center justify-between gap-2">
        <button
          onClick={() => navigatePage('Profile')}
          className="flex items-center gap-3 truncate text-left hover:opacity-80 transition-opacity cursor-pointer group"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
            alt="My Avatar"
            className="w-9 h-9 rounded-full border border-emerald-500/20 group-hover:border-emerald-400 object-cover"
          />
          <div className="truncate">
            <p className="text-xs font-semibold text-white truncate">Kunle Star</p>
            <p className="text-[10px] text-emerald-400 font-mono tracking-wider flex items-center gap-1">
              PRO ACCOUNT
            </p>
          </div>
        </button>
      </div>
    </aside>
  );
}
