'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useNavigationStore, subCategories } from '../../lib/stores/navigationStore';

export default function SubHeader() {
  const { activeMainCategory, activeSubCategory, setSubCategory } = useNavigationStore();
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  
  const currentSubCategories = subCategories[activeMainCategory];

  // Auto-scroll to active pill
  React.useEffect(() => {
    if (scrollContainerRef.current && activeSubCategory) {
      const activeElement = scrollContainerRef.current.querySelector(`[data-sub-id="${activeSubCategory}"]`);
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeSubCategory]);

  if (!currentSubCategories || currentSubCategories.length === 0) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-[70px] left-0 right-0 z-40"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -60, opacity: 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 300, delay: 0.15 }}
      style={{
        backgroundColor: 'rgba(10, 15, 24, 0.94)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)'
      }}
    >
      {/* Subtle bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-eco-green-bright/30 to-transparent" />

      <div className="container mx-auto px-6 py-3">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {currentSubCategories.map((subCat, index) => {
            const isActive = activeSubCategory === subCat.id;
            
            return (
              <motion.div
                key={subCat.id}
                data-sub-id={subCat.id}
                className="snap-center"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={subCat.href || '#'}>
                  <motion.button
                    onClick={() => setSubCategory(subCat.id)}
                    className="relative px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className={`relative z-10 ${
                      isActive 
                        ? 'text-eco-green-bright' 
                        : 'text-gray-400 hover:text-white'
                    } transition-colors duration-200`}>
                      {subCat.label}
                    </span>

                    {/* Active pill background */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                          backgroundColor: 'rgba(0, 229, 186, 0.08)',
                          border: '1px solid rgba(0, 229, 186, 0.2)',
                          boxShadow: '0 0 12px rgba(0, 229, 186, 0.08)'
                        }}
                        layoutId="sub-nav-pill"
                        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                      />
                    )}

                    {/* Hover state */}
                    {!isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-200"
                        style={{
                          background: 'rgba(255, 255, 255, 0.03)',
                          boxShadow: '0 2px 8px rgba(0, 229, 186, 0.06)'
                        }}
                      />
                    )}
                  </motion.button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </motion.div>
  );
}
