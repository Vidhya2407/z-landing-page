import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const FloatingElements = ({ elements = 3, variant = 'orbs' }) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const orbElements = Array.from({ length: elements }, (_, i) => ({
    id: i,
    size: 200 + Math.random() * 300,
    duration: 20 + Math.random() * 15,
    delay: Math.random() * -15,
    x: Math.random() * 100,
    y: Math.random() * 100,
    opacity: 0.03 + Math.random() * 0.05,
    color: ['#00eaaf', '#00c49a', '#00846c'][i % 3]
  }));

  const gridElements = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    width: Math.random() > 0.5 ? 1 : 2,
    duration: 3 + Math.random() * 2,
    delay: Math.random() * -3,
    row: Math.floor(i / 5),
    col: i % 5
  }));

  const styles = {
    container: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 0,
    },
    orb: (element) => ({
      position: 'absolute',
      width: `${element.size}px`,
      height: `${element.size}px`,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${element.color}40 0%, ${element.color}20 50%, transparent 70%)`,
      filter: 'blur(40px)',
      opacity: mounted ? element.opacity : 0,
      left: `${element.x}%`,
      top: `${element.y}%`,
      transform: 'translate(-50%, -50%)',
      animation: `float-${element.id} ${element.duration}s ease-in-out infinite`,
      animationDelay: `${element.delay}s`,
      willChange: 'transform, opacity',
    }),
    gridLine: (element) => ({
      position: 'absolute',
      width: `${element.width}px`,
      height: '100%',
      background: `linear-gradient(to bottom, 
        transparent 0%, 
        ${theme === 'light' ? 'rgba(0, 234, 175, 0.1)' : 'rgba(0, 234, 175, 0.05)'} 50%, 
        transparent 100%)`,
      left: `${element.col * 20 + 10}%`,
      opacity: mounted ? 1 : 0,
      animation: `scanline ${element.duration}s linear infinite`,
      animationDelay: `${element.delay}s`,
      willChange: 'transform',
    }),
    wave: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '200px',
      opacity: 0.03,
      background: `linear-gradient(to top, ${theme === 'light' ? '#00eaaf' : '#00846c'}, transparent)`,
      animation: 'wave 20s ease-in-out infinite',
      willChange: 'transform',
    },
    glow: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      width: '80%',
      height: '80%',
      transform: 'translate(-50%, -50%)',
      background: `radial-gradient(circle, ${theme === 'light' ? 'rgba(0, 234, 175, 0.05)' : 'rgba(0, 234, 175, 0.03)'}, transparent 70%)`,
      filter: 'blur(60px)',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 2s ease',
      animation: 'pulse-glow 8s ease-in-out infinite',
      willChange: 'opacity, transform',
    }
  };

  const renderOrbs = () => (
    <>
      {orbElements.map(element => (
        <div key={element.id} style={styles.orb(element)} />
      ))}
      <style>
        {orbElements.map(element => `
          @keyframes float-${element.id} {
            0%, 100% { 
              transform: translate(-50%, -50%) translateY(0) translateX(0) scale(1);
            }
            25% { 
              transform: translate(-50%, -50%) translateY(-30px) translateX(20px) scale(1.1);
            }
            50% { 
              transform: translate(-50%, -50%) translateY(-15px) translateX(-20px) scale(0.95);
            }
            75% { 
              transform: translate(-50%, -50%) translateY(20px) translateX(15px) scale(1.05);
            }
          }
        `).join('')}
      </style>
    </>
  );

  const renderGrid = () => (
    <>
      {gridElements.map(element => (
        <div key={element.id} style={styles.gridLine(element)} />
      ))}
      <style>
        {`
          @keyframes scanline {
            0% { transform: translateY(-100%); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(100%); opacity: 0; }
          }
        `}
      </style>
    </>
  );

  const renderWaves = () => (
    <>
      <div style={styles.wave} />
      <style>
        {`
          @keyframes wave {
            0%, 100% { 
              transform: translateX(0) scaleY(1);
            }
            50% { 
              transform: translateX(-5%) scaleY(1.1);
            }
          }
          
          @keyframes pulse-glow {
            0%, 100% { 
              opacity: 1; 
              transform: translate(-50%, -50%) scale(1);
            }
            50% { 
              opacity: 0.7; 
              transform: translate(-50%, -50%) scale(1.1);
            }
          }
        `}
      </style>
    </>
  );

  return (
    <div style={styles.container}>
      {variant === 'orbs' && renderOrbs()}
      {variant === 'grid' && renderGrid()}
      {variant === 'waves' && renderWaves()}
      {variant === 'glow' && <div style={styles.glow} />}
    </div>
  );
};

export default FloatingElements;
