'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { contentImages } from '../../lib/images/unsplash';

interface ContentCardProps {
  title: string;
  subtitle: string;
  image?: string;
  href: string;
  type: 'music' | 'video' | 'shorts' | 'live' | 'gaming';
  index: number;
}

const typeConfig = {
  music: {
    accent: 'rgba(147, 51, 234, 0.85)',
    accentBorder: 'rgba(147, 51, 234, 0.4)',
    label: 'Music',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
      </svg>
    )
  },
  video: {
    accent: 'rgba(0, 128, 255, 0.85)',
    accentBorder: 'rgba(0, 128, 255, 0.4)',
    label: 'Video',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    )
  },
  shorts: {
    accent: 'rgba(251, 146, 60, 0.85)',
    accentBorder: 'rgba(251, 146, 60, 0.4)',
    label: 'Shorts',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    )
  },
  live: {
    accent: 'rgba(239, 68, 68, 0.85)',
    accentBorder: 'rgba(239, 68, 68, 0.4)',
    label: 'Live',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
      </svg>
    )
  },
  gaming: {
    accent: 'rgba(0, 200, 80, 0.85)',
    accentBorder: 'rgba(0, 200, 80, 0.4)',
    label: 'Gaming',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
      </svg>
    )
  }
};

export default function PremiumContentCard({ title, subtitle, image, href, type, index }: ContentCardProps) {
  const config = typeConfig[type];
  const imagesForType = contentImages[type as keyof typeof contentImages];
  const defaultImage = (Array.isArray(imagesForType) ? imagesForType[0] : contentImages.video[0]) as { url: string };
  const imageUrl = image || defaultImage.url;
  const isLive = type === 'live';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Link href={href}>
        <motion.div
          className="group relative rounded-2xl overflow-hidden cursor-pointer"
          style={{
            background: 'rgba(15, 22, 35, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(12px)'
          }}
          whileHover={{ y: -5, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.25 }}
        >
          {/* Hover border glow */}
          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
            style={{
              boxShadow: `inset 0 0 0 1px ${config.accentBorder}`,
              background: `radial-gradient(circle at 20% 20%, ${config.accent.replace('0.85', '0.05')}, transparent 50%)`
            }}
          />

          {/* Thumbnail */}
          <div className="aspect-video relative overflow-hidden">
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,22,35,0.98)] via-[rgba(15,22,35,0.3)] to-transparent" />

            {/* Type badge */}
            <div
              className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
              style={{
                background: config.accent.replace('0.85', '0.15'),
                border: `1px solid ${config.accentBorder}`,
                color: 'white'
              }}
            >
              {config.icon}
              <span className="text-[10px] font-bold uppercase tracking-wider">{config.label}</span>
            </div>

            {/* Live badge */}
            {isLive && (
              <motion.div
                className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(239, 68, 68, 0.85)' }}
                animate={{ opacity: [1, 0.75, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-white text-[10px] font-bold">LIVE</span>
              </motion.div>
            )}

            {/* Play button on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <motion.div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{
                  background: config.accent,
                  backdropFilter: 'blur(8px)',
                  boxShadow: `0 0 28px ${config.accentBorder}`
                }}
                whileHover={{ scale: 1.1 }}
              >
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3
              className="text-white font-semibold text-sm leading-tight mb-1 group-hover:transition-colors duration-300"
              style={{ transition: 'color 0.3s ease' }}
            >
              {title}
            </h3>
            <p className="text-gray-500 text-xs">{subtitle}</p>

            {/* Bottom eco badge */}
            <div className="mt-3 flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-eco-green" />
              <span className="text-[10px] text-eco-green/60 font-medium">Carbon Neutral</span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
