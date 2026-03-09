'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

const musicLibrary = [
  { id: 1, title: 'Carbon Neutral Vibes', artist: 'Eco Beats Collective', duration: '3:45', genre: 'Ambient', imageIdx: 0 },
  { id: 2, title: 'Sustainable Rhythms', artist: 'Clean Energy Orchestra', duration: '4:20', genre: 'Electronic', imageIdx: 1 },
  { id: 3, title: 'Planet Harmony', artist: 'Earth Guardians', duration: '3:15', genre: 'Lo-Fi', imageIdx: 0 }
];

const genres = ['All', 'Ambient', 'Electronic', 'Lo-Fi', 'Jazz', 'Classical'];

export default function MusicPage() {
  const [playingTrack, setPlayingTrack] = React.useState<number | null>(null);
  const [activeGenre, setActiveGenre] = React.useState('All');

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A0F18 0%, #0D1B2A 50%, #0A1522 100%)'
      }}
    >
      {/* Abstract background layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={contentImages.music[0].url}
          alt=""
          fill
          className="object-cover opacity-[0.07]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-base/70 via-dark-base/85 to-dark-base" />

        {/* Purple orb top-left */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '520px',
            height: '520px',
            top: '-15%',
            left: '-8%',
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.18) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Teal orb bottom-right */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '420px',
            height: '420px',
            bottom: '-10%',
            right: '-5%',
            background: 'radial-gradient(circle, rgba(0, 229, 186, 0.12) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
          animate={{ scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 2 === 0 ? '3px' : '2px',
              height: i % 2 === 0 ? '3px' : '2px',
              left: `${12 + i * 14}%`,
              top: `${25 + (i * 12) % 55}%`,
              background: i % 2 === 0 ? 'rgba(147, 51, 234, 0.5)' : 'rgba(0, 229, 186, 0.4)'
            }}
            animate={{ y: [0, -35, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.8, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">

        {/* Page Header */}
        <motion.div
          className="flex items-center gap-5 mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.5), rgba(0, 229, 186, 0.4))',
              border: '1px solid rgba(147, 51, 234, 0.3)',
              boxShadow: '0 0 32px rgba(147, 51, 234, 0.2)'
            }}
          >
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Music Library</h1>
            <p className="text-gray-400 mt-0.5">Carbon-free streaming, infinite vibes</p>
          </div>
        </motion.div>

        {/* Featured Banner */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-8 cursor-pointer group"
          style={{ height: '240px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          whileHover={{ scale: 1.01 }}
        >
          <Image
            src={contentImages.music[1].url}
            alt="Featured music"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(10, 15, 24, 0.95) 0%, rgba(10, 15, 24, 0.55) 55%, rgba(10, 15, 24, 0.15) 100%)'
            }}
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(0, 229, 186, 0.15)',
                  border: '1px solid rgba(0, 229, 186, 0.3)',
                  color: 'rgb(0, 229, 186)'
                }}
              >
                Featured Station
              </span>
              <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)'
                }}
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-red-500"
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-[10px] font-bold text-red-400">LIVE</span>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-black text-white mb-1">Eco Beats Radio</h2>
              <p className="text-gray-300 text-sm">24/7 Carbon-Free Music • 8.4K listening</p>
              <motion.button
                className="mt-4 px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2"
                style={{
                  background: 'rgba(0, 229, 186, 0.9)',
                  color: '#0A0F18'
                }}
                whileHover={{ scale: 1.04, backgroundColor: 'rgb(0, 229, 186)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Listen Now
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Genre Filter */}
        <motion.div
          className="flex items-center gap-2 mb-8 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {genres.map((g) => (
            <motion.button
              key={g}
              onClick={() => setActiveGenre(g)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
              style={{
                background: activeGenre === g ? 'rgba(147, 51, 234, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${activeGenre === g ? 'rgba(147, 51, 234, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
                color: activeGenre === g ? 'rgb(196, 132, 252)' : 'rgb(156, 163, 175)'
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {g}
            </motion.button>
          ))}
        </motion.div>

        {/* Track List */}
        <div className="space-y-3">
          <h3 className="text-white font-semibold text-base mb-4 opacity-70 uppercase tracking-widest text-xs">
            Tracks
          </h3>
          {musicLibrary.map((track, i) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: playingTrack === track.id
                  ? 'rgba(147, 51, 234, 0.08)'
                  : 'rgba(15, 25, 35, 0.7)',
                backdropFilter: 'blur(16px)',
                border: `1px solid ${playingTrack === track.id
                  ? 'rgba(147, 51, 234, 0.3)'
                  : 'rgba(255, 255, 255, 0.05)'}`,
                boxShadow: playingTrack === track.id
                  ? '0 4px 20px rgba(147, 51, 234, 0.12)'
                  : '0 2px 12px rgba(0, 0, 0, 0.2)'
              }}
              onClick={() => setPlayingTrack(playingTrack === track.id ? null : track.id)}
              whileHover={{ scale: 1.005 }}
            >
              <div className="flex items-center gap-4 p-4">
                {/* Track number / play indicator */}
                <div className="w-8 text-center flex-shrink-0">
                  {playingTrack === track.id ? (
                    <motion.div
                      className="flex items-end justify-center gap-0.5 h-5"
                      animate={{ opacity: [1, 0.7, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {[1, 2, 3].map((b) => (
                        <motion.div
                          key={b}
                          className="w-0.5 rounded-full"
                          style={{ background: 'rgb(196, 132, 252)' }}
                          animate={{ height: [8, 16, 8, 12, 8] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: b * 0.15 }}
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <span className="text-gray-500 text-sm group-hover:hidden">{i + 1}</span>
                  )}
                  {playingTrack !== track.id && (
                    <svg className="w-4 h-4 text-white hidden group-hover:block mx-auto" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>

                {/* Artwork */}
                <div className="w-12 h-12 rounded-xl overflow-hidden relative flex-shrink-0">
                  <Image
                    src={contentImages.music[track.imageIdx].url}
                    alt={track.title}
                    fill
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: playingTrack === track.id
                        ? 'rgba(147, 51, 234, 0.25)'
                        : 'rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">{track.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{track.artist}</p>
                </div>

                {/* Genre tag */}
                <span
                  className="text-[10px] font-medium px-2.5 py-1 rounded-full hidden sm:block flex-shrink-0"
                  style={{
                    background: 'rgba(0, 229, 186, 0.06)',
                    color: 'rgba(0, 229, 186, 0.7)'
                  }}
                >
                  {track.genre}
                </span>

                {/* Duration */}
                <span className="text-gray-500 text-xs flex-shrink-0 w-10 text-right">{track.duration}</span>

                {/* More icon */}
                <button
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'rgba(255, 255, 255, 0.06)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <circle cx="12" cy="5" r="1" fill="currentColor" />
                    <circle cx="12" cy="12" r="1" fill="currentColor" />
                    <circle cx="12" cy="19" r="1" fill="currentColor" />
                  </svg>
                </button>
              </div>

              {/* Progress bar for playing track */}
              {playingTrack === track.id && (
                <motion.div
                  className="h-0.5 mx-4 mb-1 rounded-full overflow-hidden"
                  style={{ background: 'rgba(147, 51, 234, 0.15)' }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, rgb(147, 51, 234), rgb(0, 229, 186))' }}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 225, ease: 'linear' }}
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Carbon Impact Strip */}
        <motion.div
          className="mt-10 rounded-2xl p-5 flex items-center gap-5"
          style={{
            background: 'rgba(0, 229, 186, 0.05)',
            border: '1px solid rgba(0, 229, 186, 0.15)',
            backdropFilter: 'blur(12px)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(0, 229, 186, 0.12)' }}
          >
            <svg className="w-5 h-5 text-eco-green-bright" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20v-8m0 0c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z" />
            </svg>
          </div>
          <div>
            <p className="text-eco-green-bright text-sm font-semibold">Carbon-Free Audio</p>
            <p className="text-gray-400 text-xs mt-0.5">Audio streaming uses 94% less energy than video. Every minute you listen saves 0.002g CO₂.</p>
          </div>
          <div className="ml-auto text-right flex-shrink-0">
            <p className="text-eco-green-bright font-bold text-lg">0.002g</p>
            <p className="text-gray-500 text-xs">CO₂/min saved</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
