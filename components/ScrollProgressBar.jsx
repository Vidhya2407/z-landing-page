import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const ScrollProgressBar = ({ position = 'top' }) => {
  const { theme } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  const styles = {
    container: {
      position: 'fixed',
      [position]: 0,
      left: 0,
      width: '100%',
      height: '3px',
      backgroundColor: theme === 'light' 
        ? 'rgba(0, 0, 0, 0.05)' 
        : 'rgba(255, 255, 255, 0.05)',
      zIndex: 9999,
      pointerEvents: 'none',
    },
    bar: {
      height: '100%',
      background: 'linear-gradient(90deg, #00eaaf, #00846c, #00eaaf)',
      backgroundSize: '200% 100%',
      width: `${scrollProgress}%`,
      transition: 'width 0.1s ease-out',
      animation: 'shimmer 3s ease-in-out infinite',
      boxShadow: '0 0 10px rgba(0, 234, 175, 0.5)',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.bar} />
    </div>
  );
};

export default ScrollProgressBar;
