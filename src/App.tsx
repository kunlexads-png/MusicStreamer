/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MusicProvider, useMusic } from './context/MusicContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import PlayerBar from './components/player/PlayerBar';

// Page Imports
import Home from './pages/Home';
import Explore from './pages/Explore';
import Search from './pages/Search';
import Library from './pages/Library';
import Playlist from './pages/Playlist';
import Artist from './pages/Artist';
import Album from './pages/Album';
import Podcasts from './pages/Podcasts';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import SettingsView from './pages/Settings';

import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { activePage } = useMusic();

  // Render the matching view state component
  const renderActivePage = () => {
    switch (activePage) {
      case 'Home':
        return <Home key="home-page" />;
      case 'Explore':
        return <Explore key="explore-page" />;
      case 'Search':
        return <Search key="search-page" />;
      case 'Library':
        return <Library key="library-page" />;
      case 'Playlist':
        return <Playlist key="playlist-page" />;
      case 'Artist':
        return <Artist key="artist-page" />;
      case 'Album':
        return <Album key="album-page" />;
      case 'Podcasts':
        return <Podcasts key="podcasts-page" />;
      case 'Dashboard':
        return <Dashboard key="dashboard-page" />;
      case 'Profile':
        return <Profile key="profile-page" />;
      case 'Settings':
        return <SettingsView key="settings-page" />;
      default:
        return <Home key="fallback-page" />;
    }
  };

  return (
    <div id="app-shell" className="h-screen w-screen bg-[#07070a] text-zinc-300 flex overflow-hidden">
      {/* 1. Left Navigation Sidebar Drawer */}
      <Sidebar />

      {/* 2. Main content block containing sticky header, view contents, bottom padding */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Top Header Controls bar */}
        <Header />

        {/* Dynamic active page viewer area */}
        <main
          id="main-stage"
          className="flex-1 overflow-y-auto px-6 py-8 pb-32 scrollbar-thin scrollbar-track-zinc-950 scrollbar-thumb-zinc-900"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="max-w-7xl mx-auto w-full"
            >
              {renderActivePage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3. Global sticky media player player console */}
      <PlayerBar />
    </div>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <AppContent />
    </MusicProvider>
  );
}

