/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMusic } from '../context/MusicContext';
import { Settings, Globe, HelpCircle, Keyboard, PlayCircle, ToggleLeft, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function SettingsView() {
  const {
    userProfile,
    setLanguage
  } = useMusic();

  const hotkeys = [
    { key: '[ Space ]', action: 'Toggle Play / Pause synth sequence' },
    { key: '[ Ctrl + Arrow Right ]', action: 'Skip and Play next queue item' },
    { key: '[ Ctrl + Arrow Left ]', action: 'Select and Play previous history item' },
    { key: '[ Arrow Up ]', action: 'Increment volume levels by 5%' },
    { key: '[ Arrow Down ]', action: 'Decrement volume levels by 5%' },
    { key: '[ Esc ]', action: 'Close interactive full-screen lyrics panel' }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-10 pb-32 select-none text-zinc-300">
      {/* 1. Header Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-emerald-400" /> Platform Preferences
        </h2>
        <p className="text-xs text-zinc-500">Configure language localizations or review keyboard player controls.</p>
      </div>

      {/* 2. Language localization block */}
      <section className="bg-zinc-950/40 border border-zinc-900/60 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl text-left">
        <div className="space-y-1 max-w-sm">
          <h4 className="text-sm font-bold text-zinc-200 flex items-center gap-1.5">
            <Globe className="w-4.5 h-4.5 text-emerald-400" /> Language Dictionary
          </h4>
          <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
            Recalibrates interface labels dynamically matching English, Spanish, French or German translations.
          </p>
        </div>

        <div className="flex bg-zinc-900 border border-zinc-800 px-3 py-2 rounded-xl flex-shrink-0">
          <select
            value={userProfile.language}
            onChange={e => setLanguage(e.target.value as any)}
            className="text-xs font-mono text-zinc-300 bg-transparent border-none outline-none cursor-pointer focus:ring-0"
          >
            <option value="en" className="bg-zinc-950 text-white">English (EN)</option>
            <option value="es" className="bg-zinc-950 text-white">Español (ES)</option>
            <option value="fr" className="bg-zinc-950 text-white">Français (FR)</option>
            <option value="de" className="bg-zinc-950 text-white">Deutsch (DE)</option>
          </select>
        </div>
      </section>

      {/* 3. Keyboard shortcuts instruction guide */}
      <section className="space-y-4">
        <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-mono flex items-center gap-1.5">
          <Keyboard className="w-4 h-4 text-purple-400" /> Keyboard Hotkey maps
        </h3>

        <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-2xl divide-y divide-zinc-900/50 overflow-hidden font-mono text-[11px]">
          {hotkeys.map(hot => (
            <div key={hot.key} className="flex justify-between p-3.5 hover:bg-zinc-900/15 text-left">
              <span className="text-emerald-400 font-bold whitespace-nowrap">{hot.key}</span>
              <span className="text-zinc-400 pl-4">{hot.action}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Infrastructure indicators disclaimer */}
      <section className="bg-gradient-to-r from-purple-950/10 to-transparent border-l border-purple-500 p-4.5 rounded-r-2xl flex gap-3 text-left">
        <ShieldAlert className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5 animate-pulse" />
        <div>
          <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wide">Developer Sandbox Notice</h4>
          <p className="text-[10px] text-zinc-500 leading-relaxed font-sans mt-0.5">
            This workspace persistence utilizes localStorage for user stats and customized lists edits. Pressing 'Clear Storage' in Chrome DevTools will reset state parameters to baseline seeds.
          </p>
        </div>
      </section>
    </div>
  );
}
