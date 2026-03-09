'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

const movies = [
  { title: 'Climate Action Documentary', genre: 'Documentary', rating: '9.2', imageIdx: 0, duration: '1h 48m', year: 2024 },
  { title: 'Green Tech Future', genre: 'Sci-Fi', rating: '8.7', imageIdx: 1, duration: '2h 05m', year: 2024 },
  { title: 'Ocean Guardians', genre: 'Nature', rating: '9.5', imageIdx: 0, duration: '1h 32m', year: 2025 },
  { title: 'Sustainable Cities', genre: 'Documentary', rating: '8.4', imageIdx: 1, duration: '1h 55m', year: 2024 },
  { title: 'Renewable Energy Revolution', genre: 'Educational', rating: '8.9', imageIdx: 0, duration: '1h 20m', year: 2025 },
  { title: 'Zero Waste Journey', genre: 'Lifestyle', rating: '8.1', imageIdx: 1, duration: '1h 15m', year: 2024 }
];

const filters = ['All', 'Documentary', 'Sci-Fi', 'Nature', 'Educational'];

export default function MoviesPage() {
  const [activeFilter, setActiveFilter] = React.useState('All');
  const [hoveredId, setHoveredId] = React.useState<number | null>(null);

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A0F18 0%, #0D1B2A 60%, #0A0F18 100%)' }}
    >
      {/* Abstract atmospheric background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={contentImages.movies[0].url}
          alt=""
          fill
          className="object-cover opacity-[0.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-base/80 via-dark-base/90 to-dark-base" />
        {/* Blue accent orb */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '600px',
            height: '600px',
            top: '-20%',
            right: '-10%',
            background: 'radial-gradient(circle, rgba(0, 128, 255, 0.12) 0%, transparent 70%)',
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
            bottom: '-5%',
            left: '-5%',
            background: 'radial-gradient(circle, rgba(0, 229, 186, 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, delay: 4 }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-5 mb-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 128, 255, 0.4), rgba(0, 229, 186, 0.3))',
                border: '1px solid rgba(0, 128, 255, 0.3)',
                boxShadow: '0 0 28px rgba(0, 128, 255, 0.15)'
              }}
            >
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75c0-.621-.504-1.125-1.125-1.125H12m1.125 0V5.625m0 0H12m1.125 0h7.5" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tight">Movies & Series</h1>
              <p className="text-gray-400 mt-0.5">Carbon-neutral delivery, cinematic quality</p>
            </div>
          </div>

          {/* Filter chips */}
          <div className="flex items-center gap-2 mt-6 flex-wrap">
            {filters.map((f) => (
              <motion.button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-4 py-1.5 rounded-full text-sm font-medium"
                style={{
                  background: activeFilter === f ? 'rgba(0, 128, 255, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                  border: `1px solid ${activeFilter === f ? 'rgba(0, 128, 255, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
                  color: activeFilter === f ? 'rgb(96, 165, 250)' : 'rgb(156, 163, 175)'
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Featured Hero */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-10 cursor-pointer group"
          style={{ height: '320px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          <Image
            src={contentImages.movies[1].url}
            alt="Featured movie"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(10,15,24,0.97) 0%, rgba(10,15,24,0.6) 50%, rgba(10,15,24,0.2) 100%)'
            }}
          />
          <div className="absolute inset-0 p-10 flex flex-col justify-end max-w-lg">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full w-fit mb-3"
              style={{
                background: 'rgba(0, 128, 255, 0.15)',
                border: '1px solid rgba(0, 128, 255, 0.3)',
                color: 'rgb(96, 165, 250)'
              }}
            >
              Featured
            </span>
            <h2 className="text-4xl font-black text-white mb-2 leading-tight">Green Tech Future</h2>
            <p className="text-gray-300 text-sm mb-4">2024 · Sci-Fi · 2h 05m · Rated 8.7</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-2">
              A breathtaking vision of a world powered entirely by renewable energy, where cities float on solar grids and oceans breathe again.
            </p>
            <div className="flex items-center gap-3">
              <motion.button
                className="px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2"
                style={{ background: 'rgb(0, 128, 255)', color: 'white' }}
                whileHover={{ scale: 1.04, backgroundColor: 'rgb(59, 130, 246)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Now
              </motion.button>
              <motion.button
                className="px-6 py-2.5 rounded-full text-sm font-semibold"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: 'white'
                }}
                whileHover={{ scale: 1.04, backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
                whileTap={{ scale: 0.97 }}
              >
                + Watchlist
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Movie Grid */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">All Content</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {movies.map((movie, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                style={{
                  background: 'rgba(15, 25, 35, 0.8)',
                  border: hoveredId === i ? '1px solid rgba(0, 128, 255, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)',
                  boxShadow: hoveredId === i ? '0 8px 30px rgba(0, 128, 255, 0.1)' : '0 2px 12px rgba(0, 0, 0, 0.2)',
                  transition: 'all 0.25s ease'
                }}
                onHoverStart={() => setHoveredId(i)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ y: -4 }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={contentImages.movies[movie.imageIdx].url}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,25,35,0.95)] via-transparent to-transparent" />
                  
                  {/* Rating badge */}
                  <div
                    className="absolute top-3 right-3 px-2 py-0.5 rounded-lg text-xs font-bold"
                    style={{
                      background: 'rgba(0, 229, 186, 0.15)',
                      border: '1px solid rgba(0, 229, 186, 0.3)',
                      color: 'rgb(0, 229, 186)'
                    }}
                  >
                    {movie.rating}
                  </div>

                  {/* Play button overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{
                        background: 'rgba(0, 128, 255, 0.85)',
                        backdropFilter: 'blur(8px)',
                        boxShadow: '0 0 24px rgba(0, 128, 255, 0.4)'
                      }}
                    >
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold text-sm leading-tight mb-1">{movie.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs">{movie.genre} · {movie.duration}</span>
                    <span className="text-gray-600 text-xs">{movie.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
