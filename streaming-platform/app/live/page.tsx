'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

const streams = [
  { title: 'Climate Summit 2026', viewers: '125K', category: 'Events', imageIdx: 0, carbon: '0.0 kg' },
  { title: 'Pro Gaming Tournament', viewers: '89K', category: 'Gaming', imageIdx: 1, carbon: '0.0 kg' },
  { title: 'Live Music Festival', viewers: '67K', category: 'Music', imageIdx: 0, carbon: '0.0 kg' },
  { title: 'Football Championship', viewers: '234K', category: 'Sports', imageIdx: 1, carbon: '0.0 kg' }
];

export default function LivePage() {
  const [activeStream, setActiveStream] = React.useState(0);

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A0F18 0%, #1A0A0A 50%, #0A0F18 100%)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={contentImages.live[0].url}
          alt=""
          fill
          className="object-cover opacity-[0.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-base/80 via-dark-base/90 to-dark-base" />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            top: '-15%',
            left: '-8%',
            background: 'radial-gradient(circle, rgba(239, 68, 68, 0.1) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '400px',
            height: '400px',
            bottom: '-10%',
            right: '-5%',
            background: 'radial-gradient(circle, rgba(0, 229, 186, 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 3 }}
        />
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
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.4), rgba(251, 146, 60, 0.3))',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              boxShadow: '0 0 28px rgba(239, 68, 68, 0.15)'
            }}
          >
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-black text-white tracking-tight">Live Streams</h1>
              <motion.div
                className="flex items-center gap-1.5 px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)'
                }}
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-red-400 text-xs font-bold">LIVE</span>
              </motion.div>
            </div>
            <p className="text-gray-400 mt-0.5">Real-time streaming with ultra-low latency</p>
          </div>
        </motion.div>

        {/* Active Stream Hero */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-8"
          style={{ height: '340px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          key={activeStream}
        >
          <Image
            src={contentImages.live[streams[activeStream].imageIdx].url}
            alt={streams[activeStream].title}
            fill
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(10,15,24,0.97) 0%, rgba(10,15,24,0.4) 50%, rgba(10,15,24,0.2) 100%)'
            }}
          />

          {/* Live badge top-left */}
          <div className="absolute top-5 left-5 flex items-center gap-3">
            <motion.div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(239, 68, 68, 0.85)',
                backdropFilter: 'blur(8px)'
              }}
              animate={{ opacity: [1, 0.85, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-white text-xs font-bold">LIVE</span>
            </motion.div>
            <div
              className="px-3 py-1.5 rounded-full text-xs font-medium text-white"
              style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
            >
              {streams[activeStream].category}
            </div>
          </div>

          {/* Viewer count top-right */}
          <div
            className="absolute top-5 right-5 flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
          >
            <svg className="w-3.5 h-3.5 text-gray-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-white text-xs font-semibold">{streams[activeStream].viewers}</span>
          </div>

          {/* Stream info bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h2 className="text-3xl font-black text-white mb-2">{streams[activeStream].title}</h2>
            <div className="flex items-center gap-4">
              <motion.button
                className="px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2"
                style={{ background: 'rgba(239, 68, 68, 0.9)', color: 'white' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Live
              </motion.button>
              <div
                className="px-4 py-2 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(0, 229, 186, 0.1)',
                  border: '1px solid rgba(0, 229, 186, 0.2)',
                  color: 'rgb(0, 229, 186)'
                }}
              >
                Carbon Neutral Stream
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stream Grid */}
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">All Live Streams</h3>
        <div className="grid md:grid-cols-2 gap-5">
          {streams.map((stream, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: activeStream === i ? 'rgba(239, 68, 68, 0.06)' : 'rgba(15, 25, 35, 0.8)',
                border: `1px solid ${activeStream === i ? 'rgba(239, 68, 68, 0.3)' : 'rgba(255, 255, 255, 0.05)'}`,
                transition: 'all 0.25s ease'
              }}
              onClick={() => setActiveStream(i)}
              whileHover={{ y: -3 }}
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={contentImages.live[stream.imageIdx].url}
                  alt={stream.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,15,24,0.9)] via-transparent to-transparent" />
                <motion.div
                  className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                  style={{ background: 'rgba(239, 68, 68, 0.85)' }}
                  animate={{ opacity: [1, 0.75, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white text-[10px] font-bold">LIVE</span>
                </motion.div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-1">{stream.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-xs">{stream.category}</span>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span className="text-eco-green text-xs font-semibold">{stream.viewers}</span>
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
