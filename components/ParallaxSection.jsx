import React, { useRef, useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const ParallaxSection = ({ 
  children, 
  speed = 0.5, 
  direction = 'vertical',
  background = null,
  className = '',
  style = {}
}) => {
  const { theme } = useTheme();
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !isVisible) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      
      if (direction === 'vertical') {
        const newOffset = (scrollProgress - 0.5) * 100 * speed;
        setOffset(newOffset);
      } else if (direction === 'horizontal') {
        const newOffset = (scrollProgress - 0.5) * 50 * speed;
        setOffset(newOffset);
      }
    };

    // Throttled scroll handler for performance
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll(); // Initial call

    // Intersection Observer for visibility optimization
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) handleScroll();
      },
      { threshold: 0, rootMargin: '100px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [speed, direction, isVisible]);

  const styles = {
    section: {
      position: 'relative',
      overflow: 'hidden',
      ...style
    },
    parallaxContent: {
      transform: direction === 'vertical' 
        ? `translate3d(0, ${offset}px, 0)`
        : `translate3d(${offset}px, 0, 0)`,
      willChange: 'transform',
      transition: 'transform 0.1s linear',
    }
  };

  return (
    <div ref={sectionRef} style={styles.section} className={className}>
      <div style={styles.parallaxContent}>
        {children}
      </div>
    </div>
  );
};

export default ParallaxSection;
