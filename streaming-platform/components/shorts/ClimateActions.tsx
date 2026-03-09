'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ClimateActionsProps {
  appreciations: number;
  shares: number;
  recycles: number;
  interactions: {
    appreciated: boolean;
    saved: boolean;
    shared: boolean;
    recycled: boolean;
  };
  onInteraction: (type: 'appreciated' | 'saved' | 'shared' | 'recycled') => void;
}

export default function ClimateActions({ appreciations, shares, recycles, interactions, onInteraction }: ClimateActionsProps) {
  
  const formatCount = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const actions = [
    {
      id: 'appreciated',
      icon: LeafIcon,
      label: formatCount(appreciations + (interactions.appreciated ? 1 : 0)),
      active: interactions.appreciated,
      animation: LeafBurstAnimation
    },
    {
      id: 'saved',
      icon: PlanetIcon,
      label: 'Save',
      active: interactions.saved,
      animation: PlanetRippleAnimation
    },
    {
      id: 'shared',
      icon: SproutIcon,
      label: formatCount(shares + (interactions.shared ? 1 : 0)),
      active: interactions.shared,
      animation: SproutGrowAnimation
    },
    {
      id: 'recycled',
      icon: RecycleIcon,
      label: formatCount(recycles + (interactions.recycled ? 1 : 0)),
      active: interactions.recycled,
      animation: RecycleSpinAnimation
    },
    {
      id: 'comment',
      icon: CO2CommentIcon,
      label: '124',
      active: false,
      animation: null
    }
  ];

  return (
    <motion.div
      className="flex flex-col gap-[18px] relative"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
    >
      {actions.map((action, index) => (
        <motion.div
          key={action.id}
          className="flex flex-col items-center gap-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + index * 0.05 }}
        >
          <motion.button
            className="relative group"
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background: action.active 
                ? 'rgba(0, 229, 186, 0.15)' 
                : 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: action.active
                ? '1px solid rgba(0, 229, 186, 0.4)'
                : '1px solid rgba(0, 229, 186, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => onInteraction(action.id as any)}
            whileHover={{ 
              scale: 1.1,
              backgroundColor: action.active 
                ? 'rgba(0, 229, 186, 0.25)'
                : 'rgba(0, 0, 0, 0.6)',
              boxShadow: action.active 
                ? '0 0 24px rgba(0, 229, 186, 0.4)'
                : '0 0 16px rgba(0, 229, 186, 0.2)'
            }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.18 }}
          >
            <action.icon active={action.active} />
            
            {/* Active state animations */}
            {action.active && action.animation && (
              <action.animation />
            )}
          </motion.button>
          
          <span 
            className="text-[10px] font-bold"
            style={{
              color: action.active ? 'rgb(0, 229, 186)' : 'rgba(255, 255, 255, 0.8)',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)'
            }}
          >
            {action.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Climate-Native Icons (Outline, 2px stroke)

function LeafIcon({ active }: { active: boolean }) {
  return (
    <svg 
      className={`w-5 h-5 ${active ? 'text-eco-green-bright' : 'text-white'} transition-colors`}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={2}
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M5 21c0-8 4-12 8-12s8 4 8 12M12 9c-3-6-6-6-8-4M12 9c3-6 6-6 8-4M12 9v12"
      />
    </svg>
  );
}

function PlanetIcon({ active }: { active: boolean }) {
  return (
    <svg 
      className={`w-5 h-5 ${active ? 'text-cyan-neon' : 'text-white'} transition-colors`}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={2}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12c0-2 2-4 5-4s5 2 7 2 3-1 5-1" />
      <path d="M12 3c2 0 4 2 4 5s-2 5-2 7-1 3-1 5" />
    </svg>
  );
}

function SproutIcon({ active }: { active: boolean }) {
  return (
    <svg 
      className={`w-5 h-5 ${active ? 'text-eco-green-bright' : 'text-white'} transition-colors`}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={2}
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M12 20v-8m0 0c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z"
      />
      <path d="M12 12c2-2 4-4 6-4a3 3 0 010 6c-2 0-4-1-6-2z" />
      <circle cx="12" cy="20" r="1.5" />
    </svg>
  );
}

function RecycleIcon({ active }: { active: boolean }) {
  return (
    <svg 
      className={`w-5 h-5 ${active ? 'text-eco-green-bright' : 'text-white'} transition-colors`}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={2}
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M7 6l-3 3m0 0l3 3M4 9h6m10 6l3-3m0 0l-3-3m3 3h-6M9 4l3 3m0 0l3-3m-3 3v6m0 8l-3-3m0 0l-3 3m3-3v-6"
      />
    </svg>
  );
}

function CO2CommentIcon({ active }: { active: boolean }) {
  return (
    <svg 
      className={`w-5 h-5 ${active ? 'text-eco-green-bright' : 'text-white'} transition-colors`}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth={2}
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
      <text x="12" y="8" fontSize="5" fill="currentColor" textAnchor="middle" fontWeight="bold">↓</text>
    </svg>
  );
}

// Animations

function LeafBurstAnimation() {
  return (
    <AnimatePresence>
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-eco-green-bright"
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0],
            x: Math.cos((i * Math.PI * 2) / 8) * 30,
            y: Math.sin((i * Math.PI * 2) / 8) * 30,
          }}
          transition={{ duration: 0.6 }}
        />
      ))}
    </AnimatePresence>
  );
}

function PlanetRippleAnimation() {
  return (
    <>
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 border-2 border-cyan-neon rounded-full"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.75
          }}
        />
      ))}
    </>
  );
}

function SproutGrowAnimation() {
  return (
    <motion.div
      className="absolute bottom-0 left-1/2 -translate-x-1/2"
      initial={{ scaleY: 0, originY: 1 }}
      animate={{ scaleY: [0, 1.5, 1] }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-2xl">🌱</span>
    </motion.div>
  );
}

function RecycleSpinAnimation() {
  return (
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg, rgba(0, 229, 186, 0.3), transparent)'
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, ease: 'linear', repeat: 2 }}
    />
  );
}
