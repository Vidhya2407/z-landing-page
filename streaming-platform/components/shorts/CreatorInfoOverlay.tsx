'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface CreatorInfoOverlayProps {
  creator: string;
  verified: boolean;
  avatarUrl: string;
  title: string;
  description: string;
  hashtags: string[];
  music: string;
}

export default function CreatorInfoOverlay({
  creator,
  verified,
  avatarUrl,
  title,
  description,
  hashtags,
  music
}: CreatorInfoOverlayProps) {
  
  return (
    <div 
      className="absolute bottom-0 left-0 right-0 z-20"
      style={{
        padding: '24px',
        paddingRight: '88px',
        background: 'linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.45) 50%, transparent 100%)'
      }}
    >
      <div className="space-y-2.5 max-w-xl">
        {/* Creator Header */}
        <motion.div
          className="flex items-center gap-2.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div 
            className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden ring-1 ring-white/20"
          >
            <Image
              src={avatarUrl}
              alt={creator}
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0 flex items-center gap-2">
            <span className="text-white font-semibold text-sm drop-shadow-lg truncate">
              {creator}
            </span>
            {verified && (
              <div
                className="w-3.5 h-3.5 rounded-full bg-eco-green flex items-center justify-center flex-shrink-0"
                style={{
                  boxShadow: '0 0 8px rgba(0, 229, 186, 0.4)'
                }}
              >
                <span className="text-[9px] text-dark-base font-bold">✓</span>
              </div>
            )}
          </div>
          
          <motion.button
            className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex-shrink-0"
            style={{
              background: 'rgba(0, 229, 186, 0.9)',
              color: 'rgba(10, 15, 24, 1)',
              border: '1px solid rgba(0, 229, 186, 1)'
            }}
            whileHover={{ 
              scale: 1.03,
              backgroundColor: 'rgba(0, 229, 186, 1)',
              boxShadow: '0 0 16px rgba(0, 229, 186, 0.35)'
            }}
            whileTap={{ scale: 0.97 }}
          >
            Follow
          </motion.button>
        </motion.div>

        {/* Title (if different from description) */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <p 
            className="text-white text-sm font-medium leading-snug line-clamp-2"
            style={{
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)'
            }}
          >
            {description}
          </p>
        </motion.div>

        {/* Hashtags - Minimal */}
        <motion.div
          className="flex flex-wrap gap-1.5"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {hashtags.slice(0, 3).map((tag, index) => (
            <span 
              key={tag}
              className="text-[11px] font-medium"
              style={{
                color: 'rgba(0, 229, 186, 0.9)',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)'
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Music Badge - Minimal */}
        <motion.div
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full max-w-[280px]"
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.12)'
          }}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <svg className="w-3 h-3 text-eco-green flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
          <span className="text-[11px] text-white/80 truncate font-medium">{music}</span>
        </motion.div>
      </div>
    </div>
  );
}
