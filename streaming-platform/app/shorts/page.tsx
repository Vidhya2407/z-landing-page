'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import VideoOverlayActions from '../../components/shorts/VideoOverlayActions';
import CreatorInfoOverlay from '../../components/shorts/CreatorInfoOverlay';
import EcoSavingsMicroCard from '../../components/shorts/EcoSavingsMicroCard';
import CreatorImpactPanel from '../../components/shorts/CreatorImpactPanel';
import { contentImages } from '../../lib/images/unsplash';

const shorts = [
  { 
    id: 1, 
    title: '60 Second Climate Hack', 
    description: 'Transform your daily routine with this simple eco trick that can reduce your carbon footprint by 40%. Join millions making a difference!',
    creator: 'EcoTips',
    verified: true,
    views: '2.4M',
    appreciations: 125000,
    shares: 45000,
    recycles: 8200,
    co2SavedTotal: 82.4,
    waterSavedTotal: 214,
    energySavedTotal: 12.6,
    hashtags: ['#ClimateAction', '#EcoHacks', '#Sustainability'],
    music: 'Green Energy Vibes - Eco Beats'
  },
  { 
    id: 2, 
    title: 'Zero Waste Challenge', 
    description: 'Join the movement and reduce waste to zero with these 5 simple steps',
    creator: 'GreenLife',
    verified: true,
    views: '1.8M',
    appreciations: 89000,
    shares: 32000,
    recycles: 5400,
    co2SavedTotal: 61.2,
    waterSavedTotal: 156,
    energySavedTotal: 9.1,
    hashtags: ['#ZeroWaste', '#GreenLiving', '#EcoWarrior'],
    music: 'Sustainable Rhythms - Clean Orchestra'
  },
  { 
    id: 3, 
    title: 'Solar Power DIY', 
    description: 'Build your own solar panel in 5 minutes - no technical skills required!',
    creator: 'TechGreen',
    verified: true,
    views: '3.2M',
    appreciations: 156000,
    shares: 78000,
    recycles: 12500,
    co2SavedTotal: 124.8,
    waterSavedTotal: 342,
    energySavedTotal: 18.4,
    hashtags: ['#Solar', '#DIY', '#RenewableEnergy'],
    music: 'Planet Harmony - Earth Guardians'
  }
];

export default function ShortsPage() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [watchTime, setWatchTime] = React.useState(0);
  const [watchProgress, setWatchProgress] = React.useState(0);
  const [interactions, setInteractions] = React.useState({
    appreciated: false,
    saved: false,
    shared: false,
    recycled: false
  });

  const currentShort = shorts[currentIndex];
  const videoDuration = 60;

  React.useEffect(() => {
    const timer = setInterval(() => {
      setWatchTime(prev => {
        const newTime = prev + 0.1;
        setWatchProgress((newTime / videoDuration) * 100);
        return newTime;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleSwipe = (direction: 'up' | 'down') => {
    if (direction === 'up' && currentIndex < shorts.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setWatchTime(0);
      setWatchProgress(0);
      setInteractions({ appreciated: false, saved: false, shared: false, recycled: false });
    } else if (direction === 'down' && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setWatchTime(0);
      setWatchProgress(0);
      setInteractions({ appreciated: false, saved: false, shared: false, recycled: false });
    }
  };

  return (
    <main className="relative overflow-hidden" style={{
      height: 'calc(100vh - 70px)',
      background: 'radial-gradient(ellipse at top, rgba(10, 30, 40, 1) 0%, rgba(10, 15, 24, 1) 50%, rgba(5, 10, 15, 1) 100%)'
    }}>
      {/* Enhanced ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 30%, rgba(0, 229, 186, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 70%, rgba(0, 128, 255, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 50%, rgba(0, 217, 255, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, rgba(0, 229, 186, 0.08) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 2 === 0 ? '2px' : '1px',
              height: i % 2 === 0 ? '2px' : '1px',
              left: `${15 + i * 12}%`,
              top: `${20 + (i * 10) % 60}%`,
              background: i % 3 === 0 ? 'rgba(0, 229, 186, 0.3)' : 'rgba(0, 217, 255, 0.2)'
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 5 + i * 0.8,
              repeat: Infinity,
              delay: i * 0.6,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Main Flex Container */}
      <div className="relative h-full flex">
        
        {/* Video Section - Left (Flex grows) */}
        <div className="flex-1 flex items-center justify-center min-h-0 px-4 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentShort.id}
              className="relative w-full h-full flex items-center justify-center"
              initial={{ y: '100%', scale: 0.9, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: '-100%', scale: 0.9, opacity: 0 }}
              transition={{ 
                type: 'spring', 
                damping: 30, 
                stiffness: 300 
              }}
            >
              {/* Video Container - 9:16 aspect ratio */}
              <motion.div
                className="relative rounded-[28px] overflow-hidden"
                style={{
                  aspectRatio: '9/16',
                  height: '100%',
                  maxHeight: 'calc(100vh - 140px)',
                  maxWidth: 'calc((100vh - 140px) * 9 / 16)',
                  boxShadow: `
                    0 0 0 1px rgba(0, 229, 186, 0.1),
                    0 8px 16px rgba(0, 0, 0, 0.4),
                    0 16px 48px rgba(0, 0, 0, 0.3),
                    0 24px 80px rgba(0, 229, 186, 0.15)
                  `
                }}
                drag="y"
                dragConstraints={{ top: -100, bottom: 100 }}
                onDragEnd={(e, { offset, velocity }) => {
                  if (offset.y > 100 && velocity.y > 0) {
                    handleSwipe('down');
                  } else if (offset.y < -100 && velocity.y < 0) {
                    handleSwipe('up');
                  }
                }}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Glass background */}
                <div className="absolute inset-0 z-0" style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)'
                }} />
                
                {/* Subtle border glow */}
                <div className="absolute inset-0 rounded-[28px] z-0" style={{
                  background: 'linear-gradient(135deg, rgba(0, 229, 186, 0.08), transparent 50%, rgba(0, 217, 255, 0.08))',
                  opacity: 0.5
                }} />
                
                {/* Video background image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={contentImages.videoBackgrounds[currentIndex % contentImages.videoBackgrounds.length].url}
                    alt="Video background"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Enhanced gradient overlays for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/30" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
                </div>

                {/* Centered placeholder content */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <motion.div
                    className="text-center"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <div className="mb-4 flex justify-center">
                      <svg className="w-24 h-24 text-eco-green-bright drop-shadow-2xl" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20v-8m0 0c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2-2 4-4 6-4a3 3 0 010 6c-2 0-4-1-6-2z" />
                        <circle cx="12" cy="20" r="1.5" />
                      </svg>
                    </div>
                    <div className="text-white font-bold text-xl drop-shadow-2xl px-4">
                      {currentShort.title}
                    </div>
                  </motion.div>
                </div>

                {/* Overlay: Video Actions - Right Side Vertical */}
                <div 
                  className="absolute z-20 hidden md:block"
                  style={{
                    right: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)'
                  }}
                >
                  <VideoOverlayActions
                    appreciations={currentShort.appreciations}
                    shares={currentShort.shares}
                    recycles={currentShort.recycles}
                    interactions={interactions}
                    onInteraction={(type) => setInteractions(prev => ({ ...prev, [type]: !prev[type] }))}
                  />
                </div>

                {/* Eco Savings Micro Card - Centered */}
                <EcoSavingsMicroCard 
                  watchProgress={watchProgress}
                  co2Saved={(watchTime / 60) * 0.0043}
                  waterSaved={(watchTime / 60) * 0.11}
                />

                {/* Creator Info Overlay - Bottom */}
                <CreatorInfoOverlay
                  creator={currentShort.creator}
                  verified={currentShort.verified}
                  avatarUrl={contentImages.creators[currentIndex % contentImages.creators.length].url}
                  title={currentShort.title}
                  description={currentShort.description}
                  hashtags={currentShort.hashtags}
                  music={currentShort.music}
                />
              </motion.div>

              {/* Scroll Indicators - Outside video, bottom right */}
              <motion.div 
                className="absolute bottom-8 right-4 space-y-2.5 pointer-events-none z-30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                {shorts.map((_, i) => (
                  <motion.div
                    key={i}
                    className="relative"
                    animate={{ 
                      height: i === currentIndex ? 40 : 12
                    }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  >
                    <motion.div
                      className="w-1 h-full rounded-full overflow-hidden"
                      style={{
                        background: i === currentIndex 
                          ? 'linear-gradient(180deg, rgba(0, 229, 186, 1), rgba(0, 201, 167, 0.8))' 
                          : 'rgba(255, 255, 255, 0.2)'
                      }}
                      animate={{ 
                        boxShadow: i === currentIndex 
                          ? '0 0 16px rgba(0, 229, 186, 0.6), 0 0 4px rgba(0, 229, 186, 0.8)' 
                          : 'none'
                      }}
                    />
                    {i === currentIndex && (
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: 'rgba(0, 229, 186, 0.3)',
                          filter: 'blur(8px)'
                        }}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Environmental Dashboard - Right Panel (Fixed Width) */}
        <div 
          className="hidden xl:block flex-shrink-0 h-full"
          style={{
            width: '360px',
            borderLeft: '1px solid rgba(0, 229, 186, 0.1)',
            boxShadow: 'inset 8px 0 16px rgba(0, 0, 0, 0.3)'
          }}
        >
          <div 
            className="h-full overflow-y-auto py-6 px-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            
            <CreatorImpactPanel
              creator={currentShort.creator}
              verified={currentShort.verified}
              views={currentShort.views}
              appreciations={currentShort.appreciations}
              shares={currentShort.shares}
              recycles={currentShort.recycles}
              co2SavedTotal={currentShort.co2SavedTotal}
              waterSavedTotal={currentShort.waterSavedTotal}
              energySavedTotal={currentShort.energySavedTotal}
            />
          </div>
        </div>

        {/* Medium Screen Dashboard (Reduced Width) */}
        <div 
          className="hidden lg:block xl:hidden flex-shrink-0 h-full"
          style={{
            width: '300px',
            borderLeft: '1px solid rgba(0, 229, 186, 0.1)',
            boxShadow: 'inset 8px 0 16px rgba(0, 0, 0, 0.3)'
          }}
        >
          <div 
            className="h-full overflow-y-auto py-6 px-3"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            <CreatorImpactPanel
              creator={currentShort.creator}
              verified={currentShort.verified}
              views={currentShort.views}
              appreciations={currentShort.appreciations}
              shares={currentShort.shares}
              recycles={currentShort.recycles}
              co2SavedTotal={currentShort.co2SavedTotal}
              waterSavedTotal={currentShort.waterSavedTotal}
              energySavedTotal={currentShort.energySavedTotal}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
