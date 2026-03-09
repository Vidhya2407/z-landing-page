import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const DynamicScrollSection = ({ 
  children, 
  parallaxSpeed = 0.5,
  scaleEffect = false,
  fadeEffect = false,
  blurEffect = false,
  className = '',
  style = {}
}) => {
  const { theme } = useTheme();
  const sectionRef = useRef(null);
  const [scrollData, setScrollData] = useState({
    offset: 0,
    scale: 1,
    opacity: 1,
    blur: 0,
    isVisible: false
  });

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;
      
      const isVisible = rect.top < windowHeight && rect.bottom > 0;
      
      const scrollProgress = (windowHeight - rect.top) / (windowHeight + sectionHeight);
      const centerProgress = 1 - Math.abs(0.5 - scrollProgress) * 2;
      
      const offset = (scrollProgress - 0.5) * 100 * parallaxSpeed;
      
      const scale = scaleEffect 
        ? 0.95 + (centerProgress * 0.05)
        : 1;
      
      const opacity = fadeEffect
        ? Math.max(0.3, centerProgress)
        : 1;
      
      const blur = blurEffect
        ? Math.max(0, (1 - centerProgress) * 10)
        : 0;

      setScrollData({
        offset,
        scale,
        opacity,
        blur,
        isVisible
      });
    };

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

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener('scroll', onScroll, { passive: true });
          handleScroll();
        } else {
          window.removeEventListener('scroll', onScroll);
        }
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
  }, [parallaxSpeed, scaleEffect, fadeEffect, blurEffect]);

  const dynamicStyle = {
    ...style,
    transform: `translateY(${scrollData.offset}px) scale(${scrollData.scale})`,
    opacity: scrollData.opacity,
    filter: `blur(${scrollData.blur}px)`,
    transition: 'transform 0.1s linear, opacity 0.3s ease, filter 0.3s ease',
    willChange: 'transform, opacity, filter'
  };

  return (
    <div ref={sectionRef} className={className} style={dynamicStyle}>
      {children}
    </div>
  );
};

export default DynamicScrollSection;
