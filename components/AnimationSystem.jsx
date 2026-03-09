import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import CarbonParticles from './CarbonParticles.jsx';
import FloatingElements from './FloatingElements.jsx';

const AnimationSystem = ({ 
  children,
  enableParticles = true,
  enableFloatingElements = true,
  particleConfig = {},
  floatingConfig = {},
  variant = 'full' // 'full', 'minimal', 'particles-only', 'ambient-only'
}) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Enable hardware acceleration
    document.body.style.transform = 'translate3d(0, 0, 0)';
    document.body.style.backfaceVisibility = 'hidden';
    document.body.style.perspective = '1000px';

    return () => {
      document.body.style.transform = '';
      document.body.style.backfaceVisibility = '';
      document.body.style.perspective = '';
    };
  }, []);

  const defaultParticleConfig = {
    count: 40,
    speed: 0.8,
    size: 'medium',
    color: theme === 'light' ? '#00eaaf' : '#00846c',
    opacity: theme === 'light' ? 0.5 : 0.7,
    interactive: true,
    ...particleConfig
  };

  const defaultFloatingConfig = {
    elements: 3,
    variant: 'orbs',
    ...floatingConfig
  };

  const styles = {
    wrapper: {
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      isolation: 'isolate',
    },
    backgroundLayer: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      background: theme === 'light' 
        ? 'linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 50%, #FFFFFF 100%)'
        : 'linear-gradient(180deg, #121212 0%, #121212 50%, #121212 100%)',
      transition: 'background 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: mounted ? 1 : 0,
    },
    particleLayer: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 1s ease 0.3s',
    },
    floatingLayer: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 1.5s ease 0.5s',
    },
    contentLayer: {
      position: 'relative',
      zIndex: 1,
    },
    ambientGlow: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      width: '1200px',
      height: '1200px',
      transform: 'translate(-50%, -50%)',
      background: theme === 'light'
        ? 'radial-gradient(circle, rgba(0, 234, 175, 0.08) 0%, transparent 70%)'
        : 'radial-gradient(circle, rgba(0, 132, 108, 0.12) 0%, transparent 70%)',
      filter: 'blur(80px)',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 2s ease 0.7s',
      animation: 'ambient-pulse 10s ease-in-out infinite',
      zIndex: 0,
      pointerEvents: 'none',
      willChange: 'opacity, transform',
    },
    gridOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundImage: theme === 'light'
        ? `linear-gradient(rgba(0, 234, 175, 0.02) 1px, transparent 1px),
           linear-gradient(90deg, rgba(0, 234, 175, 0.02) 1px, transparent 1px)`
        : `linear-gradient(rgba(0, 234, 175, 0.03) 1px, transparent 1px),
           linear-gradient(90deg, rgba(0, 234, 175, 0.03) 1px, transparent 1px)`,
      backgroundSize: '60px 60px',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 1.5s ease 1s',
      zIndex: 0,
      pointerEvents: 'none',
      maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
      WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
    },
  };

  const renderLayers = () => {
    switch (variant) {
      case 'particles-only':
        return (
          <>
            <div style={styles.backgroundLayer} />
            {enableParticles && (
              <div style={styles.particleLayer}>
                <CarbonParticles {...defaultParticleConfig} />
              </div>
            )}
          </>
        );
      
      case 'ambient-only':
        return (
          <>
            <div style={styles.backgroundLayer} />
            <div style={styles.ambientGlow} />
            {enableFloatingElements && (
              <div style={styles.floatingLayer}>
                <FloatingElements {...defaultFloatingConfig} />
              </div>
            )}
          </>
        );
      
      case 'minimal':
        return (
          <>
            <div style={styles.backgroundLayer} />
            <div style={styles.ambientGlow} />
          </>
        );
      
      case 'full':
      default:
        return (
          <>
            <div style={styles.backgroundLayer} />
            <div style={styles.gridOverlay} />
            <div style={styles.ambientGlow} />
            {enableParticles && (
              <div style={styles.particleLayer}>
                <CarbonParticles {...defaultParticleConfig} />
              </div>
            )}
            {enableFloatingElements && (
              <div style={styles.floatingLayer}>
                <FloatingElements {...defaultFloatingConfig} />
                <FloatingElements elements={2} variant="glow" />
              </div>
            )}
          </>
        );
    }
  };

  return (
    <>
      <div style={styles.wrapper}>
        {renderLayers()}
        <div style={styles.contentLayer}>
          {children}
        </div>
      </div>
      
      <style>
        {`
          @keyframes ambient-pulse {
            0%, 100% {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1);
            }
            50% {
              opacity: 0.8;
              transform: translate(-50%, -50%) scale(1.15);
            }
          }

          /* Smooth scroll for all elements */
          html {
            scroll-behavior: smooth;
          }

          /* GPU acceleration hints */
          .gpu-accelerated {
            transform: translate3d(0, 0, 0);
            backface-visibility: hidden;
            perspective: 1000px;
            will-change: transform, opacity;
          }

          /* Performance optimizations */
          * {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          /* Reduce motion for accessibility */
          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}
      </style>
    </>
  );
};

export default AnimationSystem;
