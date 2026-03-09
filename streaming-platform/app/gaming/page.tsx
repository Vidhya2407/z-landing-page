'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

const games = [
  { title: 'Eco Warriors Online', genre: 'Strategy', players: '12.4K', imageIdx: 0, rating: '9.1' },
  { title: 'Solar Clash Tournament', genre: 'Battle Royale', players: '89K', imageIdx: 1, rating: '8.8' },
  { title: 'Green City Builder', genre: 'Simulation', players: '34K', imageIdx: 0, rating: '9.4' },
  { title: 'Carbon Quest RPG', genre: 'RPG', players: '21K', imageIdx: 1, rating: '8.6' },
  { title: 'Zero Emission Racing', genre: 'Racing', players: '15K', imageIdx: 0, rating: '8.3' },
  { title: 'Planet Guardian FPS', genre: 'FPS', players: '67K', imageIdx: 1, rating: '8.9' }
];

export default function GamingPage() {
  const [hoveredId, setHoveredId] = React.useState<number | null>(null);

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A0F18 0%, #0A0A1F 55%, #0A0F18 100%)' }}
    >
      {/* Abstract background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={contentImages.gaming[0].url}
          alt=""
          fill
          className="object-cover opacity-[0.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-base/80 via-dark-base/88 to-dark-base" />
        {/* Green orb top-right */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '550px',
            height: '550px',
            top: '-18%',
            right: '-8%',
            background: 'radial-gradient(circle, rgba(0, 200, 80, 0.1) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 11, repeat: Infinity }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '400px',
            height: '400px',
            bottom: '-8%',
            left: '-5%',
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, delay: 4 }}
        />
        {/* Floating grid lines (cyber aesthetic) */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px"
            style={{
              top: `${25 + i * 20}%`,
              background: 'linear-gradient(to right, transparent, rgba(0, 229, 186, 0.04), transparent)',
              opacity: 0.6
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          className="flex items-center gap-5 mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 200, 80, 0.4), rgba(0, 229, 186, 0.3))',
              border: '1px solid rgba(0, 200, 80, 0.3)',
              boxShadow: '0 0 28px rgba(0, 200, 80, 0.15)'
            }}
          >
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Game Streaming</h1>
            <p className="text-gray-400 mt-0.5">Watch your favorite gamers live — zero carbon footprint</p>
          </div>
        </motion.div>

        {/* Featured Hero */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-10 cursor-pointer group"
          style={{ height: '300px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          <Image
            src={contentImages.gaming[1].url}
            alt="Featured game"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(10,15,24,0.97) 0%, rgba(10,15,24,0.5) 55%, rgba(10,15,24,0.1) 100%)'
            }}
          />
          <div className="absolute inset-0 p-10 flex flex-col justify-center max-w-lg">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full w-fit mb-3"
              style={{
                background: 'rgba(0, 200, 80, 0.15)',
                border: '1px solid rgba(0, 200, 80, 0.35)',
                color: 'rgb(74, 222, 128)'
              }}
            >
              Tournament Finals
            </span>
            <h2 className="text-3xl font-black text-white mb-2">Solar Clash World Cup</h2>
            <p className="text-gray-400 text-sm mb-5">Battle Royale · 89K watching · Prize pool: $1M Carbon Credits</p>
            <div className="flex items-center gap-3">
              <motion.button
                className="px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2"
                style={{ background: 'rgba(0, 200, 80, 0.85)', color: '#0A0F18' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Tournament
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Games Grid */}
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">All Games</h3>
        <div className="grid md:grid-cols-3 gap-5">
          {games.map((game, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: hoveredId === i ? 'rgba(0, 200, 80, 0.04)' : 'rgba(15, 25, 35, 0.8)',
                border: `1px solid ${hoveredId === i ? 'rgba(0, 200, 80, 0.3)' : 'rgba(255, 255, 255, 0.05)'}`,
                boxShadow: hoveredId === i ? '0 8px 30px rgba(0, 200, 80, 0.08)' : '0 2px 12px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.25s ease'
              }}
              onHoverStart={() => setHoveredId(i)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={contentImages.gaming[game.imageIdx].url}
                  alt={game.title}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,15,24,0.95)] via-transparent to-transparent" />
                <div
                  className="absolute top-3 right-3 px-2 py-0.5 rounded-lg text-xs font-bold"
                  style={{
                    background: 'rgba(0, 200, 80, 0.15)',
                    border: '1px solid rgba(0, 200, 80, 0.3)',
                    color: 'rgb(74, 222, 128)'
                  }}
                >
                  {game.rating}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(0, 200, 80, 0.85)',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 0 24px rgba(0, 200, 80, 0.4)'
                    }}
                  >
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm leading-tight mb-1">{game.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-xs">{game.genre}</span>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span className="text-xs text-eco-green">{game.players}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
