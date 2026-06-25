/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { useMusic } from '../../context/MusicContext';
import {
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Volume2, VolumeX,
  Sparkles, Sliders, Music4, HelpCircle, ChevronUp, ChevronDown, ListMusic,
  ArrowDownToLine, CheckCircle2, Languages, Clock, ArrowRight, Gauge, Mic
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    playbackSpeed,
    isShuffle,
    repeatMode,
    queue,
    playTrack,
    togglePlay,
    playNext,
    playPrev,
    seekTime,
    setVolumeLevel,
    toggleMute,
    setSpeedRate,
    toggleShuffleMode,
    cycleRepeatMode,
    toggleLikeSong,
    downloadedIds,
    toggleDownloadTrack,
    eqBass,
    eqMid,
    eqTreble,
    updateEQSettings
  } = useMusic();

  const [isEqOpen, setIsEqOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [isLyricsOpen, setIsLyricsOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  // Helper to format time (e.g. 150 -> 2:30)
  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Canvas Equallizer Visualizer loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = 120;
    canvas.height = 36;

    let bars = 16;
    let barWidth = 4;
    let barGap = 3;
    let frequencies = new Array(bars).fill(2);

    const render = () => {
      ctx.clearRect(0,0, canvas.width, canvas.height);

      // Create beautiful color gradients
      const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.2)'); // Emerald light
      grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.8)'); // Emerald intense
      grad.addColorStop(1, 'rgba(168, 85, 247, 1)'); // Purple accent

      for (let i = 0; i < bars; i++) {
        if (isPlaying) {
          // Dynamic frequency calculation combining seed sin waves + EQ modifiers!
          const bassBoost = (i < 4 ? eqBass : 0) * 0.8;
          const midBoost = (i >= 4 && i < 11 ? eqMid : 0) * 0.5;
          const trebleBoost = (i >= 11 ? eqTreble : 0) * 0.5;
          const boostFactor = Math.max(0.2, 1 + (bassBoost + midBoost + trebleBoost) / 10);

          const sinVal = Math.sin(Date.now() * 0.006 + i * 0.4) * 12;
          const cosVal = Math.cos(Date.now() * 0.003 - i * 0.25) * 8;
          let targetHeight = Math.max(4, 16 + sinVal + cosVal) * boostFactor;
          targetHeight = Math.min(canvas.height - 2, targetHeight);

          // Interpolation for fluid motion
          frequencies[i] += (targetHeight - frequencies[i]) * 0.25;
        } else {
          // Decay quietly
          frequencies[i] += (2 - frequencies[i]) * 0.1;
        }

        const h = frequencies[i];
        const x = i * (barWidth + barGap) + 4;
        const y = canvas.height - h;

        // Render sleek rounded bar caps
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, h, 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, eqBass, eqMid, eqTreble]);

  // Keyboard shortcut bounds listener
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight' && e.ctrlKey) {
        e.preventDefault();
        playNext();
      } else if (e.code === 'ArrowLeft' && e.ctrlKey) {
        e.preventDefault();
        playPrev();
      } else if (e.code === 'ArrowUp') {
        e.preventDefault();
        setVolumeLevel(volume + 0.05);
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        setVolumeLevel(volume - 0.05);
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [togglePlay, playNext, playPrev, volume]);

  const isCurrentTrackDownloaded = currentTrack ? downloadedIds.includes(currentTrack.id) : false;

  // Render synchronized text lines highlights
  const activeLyricsLineIndex = (() => {
    if (!currentTrack || !currentTrack.lyrics) return -1;
    const lines = currentTrack.lyrics;
    let matchIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (currentTime >= lines[i].time) {
        matchIdx = i;
      } else {
        break;
      }
    }
    return matchIdx;
  })();

  const activeLyricsText = (() => {
    if (!currentTrack || !currentTrack.lyrics || activeLyricsLineIndex === -1) {
      return "Listen thoroughly to the synthesized waves...";
    }
    return currentTrack.lyrics[activeLyricsLineIndex].text;
  })();

  const parsedDuration = duration || 180;
  const progressRatio = (currentTime / parsedDuration) * 100;

  const handleProgressBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    seekTime(val);
  };

  return (
    <>
      <footer id="bottom-player-bar" className="fixed bottom-0 left-0 right-0 h-24 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900/80 px-6 flex items-center justify-between z-40 select-none">
        {/* Glow neon atmospheric light */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

        {/* Left Section: Active Track Metadata details */}
        <div className="flex items-center gap-4 w-1/4 min-w-[240px]">
          {currentTrack ? (
            <>
              <div className="relative group flex-shrink-0 cursor-pointer" onClick={() => setIsLyricsOpen(true)}>
                <img
                  src={currentTrack.coverUrl || (currentTrack as any).albumCover}
                  alt={currentTrack.title}
                  className="w-14 h-14 rounded-lg object-cover shadow-md border border-zinc-900 shadow-zinc-950"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-opacity duration-200">
                  <Mic className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <div className="truncate flex-1">
                <h4 className="text-sm font-semibold text-white truncate hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => setIsLyricsOpen(true)}>
                  {currentTrack.title}
                </h4>
                <p className="text-xs text-zinc-400 truncate hover:underline cursor-pointer">
                  {currentTrack.artistName || (currentTrack as any).host || 'Emeral Artist'}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0 ml-1">
                {/* Save Favorites Song/Episode Action */}
                <button
                  onClick={() => toggleLikeSong(currentTrack.id)}
                  className={`p-1.5 rounded-full hover:bg-zinc-900 transition-colors ${
                    (currentTrack as any).isLiked || useMusic().userStats.likedTracks.includes(currentTrack.id)
                      ? 'text-emerald-400'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  title="Like Song"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </button>

                {/* Offline Mode Toggler */}
                <button
                  onClick={() => toggleDownloadTrack(currentTrack.id)}
                  className={`p-1.5 rounded-full hover:bg-zinc-900 transition-colors ${
                    isCurrentTrackDownloaded ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  title={isCurrentTrackDownloaded ? 'Downloaded Offline' : 'Simulate Offline Download'}
                >
                  {isCurrentTrackDownloaded ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <ArrowDownToLine className="w-5 h-5" />
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-900">
                <Music4 className="w-6 h-6 text-zinc-600" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-400">Not Streaming</h4>
                <p className="text-[10px] text-zinc-600 font-mono">Select a track to start synth</p>
              </div>
            </div>
          )}
        </div>

        {/* Center Section: Core Player Controls & Timeline Slider */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-xl px-4">
          {/* Quick interactive lyrics preview tooltip banner */}
          {currentTrack && !isLyricsOpen && (
            <div className="text-[11px] text-emerald-400/80 italic font-mono truncate max-w-[400px] hover:text-emerald-300 h-4.5 cursor-pointer" onClick={() => setIsLyricsOpen(true)}>
              "{activeLyricsText}"
            </div>
          )}

          {/* Button cluster */}
          <div className="flex items-center gap-5">
            {/* Shuffle button */}
            <button
              onClick={toggleShuffleMode}
              className={`p-1.5 rounded-full transition-colors ${
                isShuffle ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Shuffle queue"
            >
              <Shuffle className="w-4.5 h-4.5" />
            </button>

            {/* Prev button */}
            <button
              onClick={playPrev}
              className="p-1.5 rounded-full text-zinc-400 hover:text-white transition-colors"
              title="Previous"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>

            {/* Master Play/Pause toggle */}
            <button
              onClick={togglePlay}
              className="w-10 h-10 bg-emerald-400 hover:bg-emerald-300 rounded-full flex items-center justify-center text-black font-semibold shadow-lg shadow-emerald-400/20 active:scale-95 transition-all cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-black fill-current" />
              ) : (
                <Play className="w-5 h-5 text-black fill-current translate-x-0.5" />
              )}
            </button>

            {/* Next button */}
            <button
              onClick={playNext}
              className="p-1.5 rounded-full text-zinc-400 hover:text-white transition-colors"
              title="Next"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>

            {/* Repeat trigger button */}
            <button
              onClick={cycleRepeatMode}
              className={`p-1.5 rounded-full transition-colors relative ${
                repeatMode !== 'none' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Repeat cycle"
            >
              <Repeat className="w-4.5 h-4.5" />
              {repeatMode === 'one' && (
                <span className="absolute -top-1 -right-1.5 bg-emerald-500 text-[7px] text-black font-extrabold px-1 rounded">1</span>
              )}
              {repeatMode === 'all' && (
                <span className="absolute -top-1 -right-1.5 bg-purple-500 text-[7px] text-white font-extrabold px-1 rounded">ALL</span>
              )}
            </button>
          </div>

          {/* Timeline slider row */}
          <div className="w-full flex items-center gap-3">
            <span className="text-[10px] font-mono text-zinc-500 min-w-[32px] text-right">
              {formatTime(currentTime)}
            </span>

            <div className="relative flex-1 group h-4 flex items-center">
              <input
                type="range"
                min="0"
                max={parsedDuration}
                value={currentTime}
                onChange={handleProgressBarChange}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer focus:outline-none accent-emerald-400 group-hover:h-1.5 transition-all"
                style={{
                  background: `linear-gradient(to right, #10b981 ${progressRatio}%, #27272a ${progressRatio}%)`
                }}
              />
            </div>

            <span className="text-[10px] font-mono text-zinc-500 min-w-[32px]">
              {formatTime(parsedDuration)}
            </span>
          </div>
        </div>

        {/* Right Section: Multi-EQ popups, Canvas Wave visualizer, Volume bar */}
        <div className="flex items-center justify-end gap-4 w-1/4 min-w-[240px]">
          {/* Wave Visualizer Box */}
          <div className="hidden md:block mr-2">
            <canvas ref={canvasRef} className="h-9 w-[120px] rounded-lg border border-zinc-900/50 bg-black/40" title="Equalized Sound-Spectrum" />
          </div>

          {/* Speed Rate Capsule */}
          <button
            onClick={() => {
              const next = playbackSpeed === 1.0 ? 1.25 : playbackSpeed === 1.25 ? 1.5 : playbackSpeed === 1.5 ? 2.0 : playbackSpeed === 2.0 ? 0.75 : 1.0;
              setSpeedRate(next);
            }}
            id="speed-selector"
            className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 py-1 rounded text-[10px] font-mono font-medium text-zinc-400 hover:text-white transition-colors"
            title="Adjust Synthesizer Octave Speed"
          >
            <Gauge className="w-3 h-3 text-emerald-400" />
            <span>{playbackSpeed}x</span>
          </button>

          {/* Equalizer Controls toggler */}
          <button
            onClick={() => {
              setIsEqOpen(!isEqOpen);
              setIsQueueOpen(false);
            }}
            className={`p-2 rounded-full hover:bg-zinc-900 transition-colors ${isEqOpen ? 'text-emerald-400 bg-zinc-900/80 border border-emerald-500/20' : 'text-zinc-400 hover:text-white'}`}
            title="Equalizer Controls"
          >
            <Sliders className="w-4.5 h-4.5" />
          </button>

          {/* Queue toggler */}
          <button
            onClick={() => {
              setIsQueueOpen(!isQueueOpen);
              setIsEqOpen(false);
            }}
            className={`p-2 rounded-full hover:bg-zinc-900 transition-colors relative ${isQueueOpen ? 'text-purple-400 bg-zinc-900/80 border border-purple-500/20' : 'text-zinc-400 hover:text-white'}`}
            title="Up Next Queue"
          >
            <ListMusic className="w-4.5 h-4.5" />
            {queue.length > 0 && (
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-purple-500 ring-2 ring-zinc-950" />
            )}
          </button>

          {/* Volume Group */}
          <div className="flex items-center gap-2 group/vol">
            <button
              onClick={toggleMute}
              className="p-1.5 text-zinc-400 hover:text-white transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4.5 h-4.5 text-red-400" />
              ) : (
                <Volume2 className="w-4.5 h-4.5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolumeLevel(parseFloat(e.target.value))}
              className="w-16 md:w-20 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer focus:outline-none accent-emerald-400"
              style={{
                background: `linear-gradient(to right, #10b981 ${(isMuted ? 0 : volume) * 100}%, #27272a ${(isMuted ? 0 : volume) * 100}%)`
              }}
            />
          </div>
        </div>
      </footer>

      {/* FLYOUT OVERLAYS */}

      {/* 1. Equalizer Popover Drawer */}
      <AnimatePresence>
        {isEqOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-26 right-6 w-72 bg-zinc-950 border border-zinc-800/80 rounded-2xl p-5 shadow-2xl z-50 select-none text-zinc-300"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
              <h3 className="text-xs font-semibold text-white tracking-wider uppercase font-mono flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-400" /> Studio Equalizer
              </h3>
              <button
                onClick={() => setIsEqOpen(false)}
                className="text-[10px] text-zinc-500 hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="space-y-4">
              {/* Bass Slider */}
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-zinc-400">Sub-Bass (200Hz)</span>
                  <span className="text-emerald-400 font-semibold">{eqBass > 0 ? `+${eqBass}` : eqBass} dB</span>
                </div>
                <input
                  type="range"
                  min="-10"
                  max="10"
                  value={eqBass}
                  onChange={(e) => updateEQSettings(parseInt(e.target.value), eqMid, eqTreble)}
                  className="w-full h-1 bg-zinc-900 accent-emerald-400 appearance-none cursor-pointer rounded-lg"
                />
              </div>

              {/* Mids Slider */}
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-zinc-400">Vocal Mids (1kHz)</span>
                  <span className="text-purple-400 font-semibold">{eqMid > 0 ? `+${eqMid}` : eqMid} dB</span>
                </div>
                <input
                  type="range"
                  min="-10"
                  max="10"
                  value={eqMid}
                  onChange={(e) => updateEQSettings(eqBass, parseInt(e.target.value), eqTreble)}
                  className="w-full h-1 bg-zinc-900 accent-purple-400 appearance-none cursor-pointer rounded-lg"
                />
              </div>

              {/* Treble Slider */}
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-zinc-400">Airy Treble (5kHz)</span>
                  <span className="text-emerald-400 font-semibold">{eqTreble > 0 ? `+${eqTreble}` : eqTreble} dB</span>
                </div>
                <input
                  type="range"
                  min="-10"
                  max="10"
                  value={eqTreble}
                  onChange={(e) => updateEQSettings(eqBass, eqMid, parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-900 accent-emerald-400 appearance-none cursor-pointer rounded-lg"
                />
              </div>
            </div>

            <p className="text-[9px] text-zinc-500 font-mono mt-4 border-t border-zinc-900 pt-3 italic text-center">
              Re-balances live procedural synthesizer frequencies.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Interactive Playlist Queue Drawer */}
      <AnimatePresence>
        {isQueueOpen && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed bottom-26 right-6 top-16 w-80 bg-zinc-950/95 backdrop-blur-md border border-zinc-800/80 rounded-2xl shadow-2xl z-50 select-none text-zinc-300 flex flex-col overflow-hidden"
          >
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-white tracking-wider uppercase font-mono flex items-center gap-1.5">
                <ListMusic className="w-4 h-4 text-purple-400" /> Play Queue ({queue.length + (currentTrack ? 1 : 0)})
              </h3>
              <button
                onClick={() => setIsQueueOpen(false)}
                className="text-[10px] text-zinc-500 hover:text-white"
              >
                Hide
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
              {currentTrack && (
                <div className="p-2.5 bg-emerald-950/20 border border-emerald-500/20 rounded-lg">
                  <p className="text-[9px] font-mono uppercase tracking-wider text-emerald-400 mb-1.5">Now Stream Playing</p>
                  <div className="flex items-center gap-2.5">
                    <img
                      src={currentTrack.coverUrl || (currentTrack as any).albumCover}
                      alt="Queue active"
                      className="w-9 h-9 rounded object-cover"
                    />
                    <div className="truncate flex-1">
                      <p className="text-xs font-semibold text-white truncate">{currentTrack.title}</p>
                      <p className="text-[10px] text-zinc-400 truncate">{currentTrack.artistName || (currentTrack as any).host}</p>
                    </div>
                  </div>
                </div>
              )}

              <p className="text-[10px] font-mono tracking-wider text-zinc-600 uppercase">Up Next</p>
              <div className="space-y-1.5">
                {queue.map((item, idx) => (
                  <div
                    key={item.id + '-' + idx}
                    className="flex items-center justify-between p-2 hover:bg-zinc-900 rounded-lg group text-left transition-colors"
                  >
                    <button
                      onClick={() => playTrack(item, queue)}
                      className="flex items-center gap-2.5 flex-1 min-w-0"
                    >
                      <span className="text-[10px] font-mono text-zinc-600 w-4 group-hover:hidden">{idx + 1}</span>
                      <Play className="w-3 h-3 text-white hidden group-hover:block" />
                      <img
                        src={item.coverUrl || (item as any).albumCover}
                        alt="Queue item"
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div className="truncate flex-1">
                        <p className="text-xs font-semibold text-zinc-300 truncate">{item.title}</p>
                        <p className="text-[9px] text-zinc-500 truncate">{item.artistName || (item as any).host}</p>
                      </div>
                    </button>
                    <span className="text-[10px] font-mono text-zinc-600 pr-1 group-hover:hidden">
                      {formatTime(item.duration)}
                    </span>
                    <button
                      onClick={() => useMusic().removeFromQueue(item.id)}
                      className="text-[10px] text-red-400/80 hover:text-red-400 hidden group-hover:block px-1.5 py-1 hover:bg-zinc-800 rounded font-mono"
                    >
                      Remove
                    </button>
                  </div>
                ))}

                {queue.length === 0 && (
                  <p className="text-[11px] text-zinc-600 italic py-6 text-center">Your wait queue is completely silent.</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Immersive Lyrics Viewer Modal Layer */}
      <AnimatePresence>
        {isLyricsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-55 flex flex-col justify-between overflow-hidden text-zinc-300 selection:bg-emerald-500 selection:text-black"
          >
            {/* Background floating abstract lights */}
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px]" />

            {/* Lyrics Header */}
            <div className="h-16 px-6 border-b border-zinc-900/40 relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-400 to-purple-600 flex items-center justify-center font-mono text-black font-semibold text-xs">
                  LYX
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Interactive Lyrics</h3>
                  <p className="text-[9px] text-zinc-500 font-mono tracking-wider uppercase">Auto-Scrolled & HIGHLIGHTED Synchronously</p>
                </div>
              </div>

              <button
                onClick={() => setIsLyricsOpen(false)}
                className="px-4 py-1.5 text-xs font-mono font-medium tracking-tight bg-zinc-900 rounded-full border border-zinc-800 hover:border-zinc-700 hover:text-white text-zinc-400 transition-all cursor-pointer"
              >
                Close View [ESC]
              </button>
            </div>

            {/* Lyrics Core Body */}
            <div className="flex-1 overflow-y-auto px-6 py-12 relative z-10 scrollbar-none flex flex-col items-center">
              {currentTrack ? (
                <div className="max-w-xl w-full space-y-7">
                  {/* Song info summary card */}
                  <div className="flex items-center gap-5 pb-8 mb-6 border-b border-zinc-900/60">
                    <img
                      src={currentTrack.coverUrl || (currentTrack as any).albumCover}
                      alt={currentTrack.title}
                      className="w-16 h-16 rounded-xl object-cover shadow-2xl border border-zinc-800"
                    />
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-tight">{currentTrack.title}</h2>
                      <p className="text-sm text-emerald-400">{currentTrack.artistName || (currentTrack as any).host}</p>
                    </div>
                  </div>

                  {currentTrack.lyrics ? (
                    currentTrack.lyrics.map((line, idx) => {
                      const isLineActive = activeLyricsLineIndex === idx;
                      return (
                        <button
                          key={line.time + '-' + idx}
                          onClick={() => seekTime(line.time)}
                          className={`w-full text-left font-sans text-xl md:text-2xl font-bold tracking-tight outline-none focus:outline-none block transition-all py-1.5 rounded-lg pr-4 duration-300 ${
                            isLineActive
                              ? 'text-emerald-400 scale-102 filter drop-shadow-[0_0_12px_rgba(16,185,129,0.3)] font-extrabold translate-x-2'
                              : 'text-zinc-600 hover:text-zinc-300 focus:text-zinc-300 cursor-pointer'
                          }`}
                        >
                          {line.text}
                        </button>
                      );
                    })
                  ) : (
                    <div className="py-20 text-center space-y-4">
                      <HelpCircle className="w-12 h-12 text-zinc-700 mx-auto" />
                      <div>
                        <h4 className="text-base font-semibold text-zinc-400">Lyrics unavailable for this item</h4>
                        <p className="text-xs text-zinc-600 max-w-sm mx-auto mt-1">
                          No synchronous lyrics file was discovered in the mock metadata. Try listening to "Glow in the Atmosphere" or "Rainy Cafe speakeasy" for full karaoke highlighters!
                        </p>
                      </div>
                      <div className="pt-4 flex flex-wrap gap-2 justify-center">
                        {useMusic().songs.filter(s => s.lyrics).slice(0, 3).map(s => (
                          <button
                            key={s.id}
                            onClick={() => playTrack(s)}
                            className="bg-zinc-900 hover:bg-zinc-800 text-xs text-emerald-400 px-3 py-1.5 rounded border border-zinc-800"
                          >
                            ⭐ Play {s.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-zinc-600 py-24 text-center italic text-sm">Please select a music track to stream.</p>
              )}
            </div>

            {/* Lyrics Player Bar bottom controller duplicates */}
            <div className="h-20 bg-zinc-950 border-t border-zinc-900/60 px-6 flex items-center justify-between relative z-10">
              {currentTrack && (
                <div className="flex items-center gap-3.5">
                  <img
                    src={currentTrack.coverUrl || (currentTrack as any).albumCover}
                    alt={currentTrack.title}
                    className="w-10 h-10 rounded-md object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-semibold text-white">{currentTrack.title}</h4>
                    <p className="text-[10px] text-zinc-500 font-mono">Synchronized Stream running</p>
                  </div>
                </div>
              )}

              {/* Duplicate micro-bar play control */}
              <div className="flex items-center gap-4">
                <button onClick={playPrev} className="text-zinc-500 hover:text-white"><SkipBack className="w-4 h-4 fill-current" /></button>
                <button
                  onClick={togglePlay}
                  className="w-8 h-8 rounded-full bg-emerald-400 hover:bg-emerald-300 flex items-center justify-center text-black font-semibold"
                >
                  {isPlaying ? <Pause className="w-4 h-4 text-black fill-current" /> : <Play className="w-4 h-4 text-black fill-current translate-x-0.5" />}
                </button>
                <button onClick={playNext} className="text-zinc-500 hover:text-white"><SkipForward className="w-4 h-4 fill-current" /></button>
              </div>

              <div className="text-[11px] font-mono text-zinc-500">
                {formatTime(currentTime)} / {formatTime(parsedDuration)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
