'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

const events = [
  { title: 'Eco Championship Finals', sport: 'Athletics', viewers: '342K', imageIdx: 0, status: 'LIVE' },
  { title: 'Green Circuit Grand Prix', sport: 'Racing', viewers: '189K', imageIdx: 1, status: 'LIVE' },
  { title: 'Climate Cup Basketball', sport: 'Basketball', viewers: '94K', imageIdx: 0, status: 'Soon' },
  { title: 'Solar Football League', sport: 'Football', viewers: '421K', imageIdx: 1, status: 'LIVE' }
];

export default function SportsPage() {
  const [activeEvent, setActiveEvent] = React.useState(0);

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A0F18 0%, #0F1A0A 55%, #0A0F18 100%)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={contentImages.sports[0].url}
          alt=""
          fill
          className="object-cover opacity-[0.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-base/80 via-dark-base/90 to-dark-base" />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '600px',
            height: '600px',
            top: '-20%',
            right: '-10%',
            background: 'radial-gradient(circle, rgba(251, 191, 36, 0.08) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '400px',
            height: '400px',
            bottom: '-10%',
            left: '-5%',
            background: 'radial-gradient(circle, rgba(0, 229, 186, 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, delay: 3 }}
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
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.4), rgba(0, 229, 186, 0.3))',
              border: '1px solid rgba(251, 191, 36, 0.3)',
              boxShadow: '0 0 28px rgba(251, 191, 36, 0.15)'
            }}
          >
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Live Sports</h1>
            <p className="text-gray-400 mt-0.5">Real-time scoreboard, multi-angle views, zero emissions</p>
          </div>
        </motion.div>

        {/* Active Event Hero */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-8"
          style={{ height: '320px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          key={activeEvent}
        >
          <Image
            src={contentImages.sports[events[activeEvent].imageIdx].url}
            alt={events[activeEvent].title}
            fill
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(10,15,24,0.97) 0%, rgba(10,15,24,0.4) 50%, rgba(10,15,24,0.15) 100%)'
            }}
          />

          {/* Top badges */}
          <div className="absolute top-5 left-5 flex items-center gap-3">
            {events[activeEvent].status === 'LIVE' ? (
              <motion.div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(239, 68, 68, 0.85)', backdropFilter: 'blur(8px)' }}
                animate={{ opacity: [1, 0.85, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-white text-xs font-bold">LIVE</span>
              </motion.div>
            ) : (
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(251, 191, 36, 0.85)' }}
              >
                <span className="text-[#0A0F18] text-xs font-bold">STARTING SOON</span>
              </div>
            )}
            <div
              className="px-3 py-1.5 rounded-full text-xs font-medium text-white"
              style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
            >
              {events[activeEvent].sport}
            </div>
          </div>

          {/* Viewer count */}
          <div
            className="absolute top-5 right-5 flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
          >
            <svg className="w-3.5 h-3.5 text-gray-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-white text-xs font-semibold">{events[activeEvent].viewers}</span>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h2 className="text-3xl font-black text-white mb-3">{events[activeEvent].title}</h2>
            <div className="flex items-center gap-3">
              <motion.button
                className="px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2"
                style={{ background: 'rgba(251, 191, 36, 0.9)', color: '#0A0F18' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Now
              </motion.button>
              <div
                className="px-4 py-2 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(0, 229, 186, 0.1)',
                  border: '1px solid rgba(0, 229, 186, 0.2)',
                  color: 'rgb(0, 229, 186)'
                }}
              >
                Zero Carbon Broadcast
              </div>
            </div>
          </div>
        </motion.div>

        {/* Events Grid */}
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">All Sports Events</h3>
        <div className="grid md:grid-cols-2 gap-5">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: activeEvent === i ? 'rgba(251, 191, 36, 0.04)' : 'rgba(15, 25, 35, 0.8)',
                border: `1px solid ${activeEvent === i ? 'rgba(251, 191, 36, 0.3)' : 'rgba(255, 255, 255, 0.05)'}`,
                transition: 'all 0.25s ease'
              }}
              onClick={() => setActiveEvent(i)}
              whileHover={{ y: -3 }}
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={contentImages.sports[event.imageIdx].url}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,15,24,0.9)] via-transparent to-transparent" />
                {event.status === 'LIVE' && (
                  <motion.div
                    className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(239, 68, 68, 0.85)' }}
                    animate={{ opacity: [1, 0.75, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span className="text-white text-[10px] font-bold">LIVE</span>
                  </motion.div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-1">{event.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-xs">{event.sport}</span>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span className="text-eco-green text-xs font-semibold">{event.viewers}</span>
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
