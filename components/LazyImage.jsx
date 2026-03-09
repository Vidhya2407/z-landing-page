import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const LazyImage = ({ 
  src, 
  alt, 
  width = '100%', 
  height = 'auto',
  borderRadius = '0',
  objectFit = 'cover',
  placeholder = null,
  className = '',
  style = {},
  threshold = 0.1
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin: '50px',
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, [threshold]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const containerStyle = {
    position: 'relative',
    width,
    height,
    borderRadius,
    overflow: 'hidden',
    background: theme === 'light' ? '#F5F5F7' : '#191919',
    ...style,
  };

  const imgStyle = {
    width: '100%',
    height: '100%',
    objectFit,
    opacity: isLoaded ? 1 : 0,
    transition: 'opacity 0.4s ease-in-out',
  };

  const placeholderStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: isLoaded ? 'none' : 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: theme === 'light' 
      ? 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)'
      : 'linear-gradient(90deg, #2a2a2a 25%, #1a1a1a 50%, #2a2a2a 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s ease-in-out infinite',
  };

  return (
    <div ref={imgRef} style={containerStyle} className={className}>
      {!isLoaded && (
        <div style={placeholderStyle}>
          {placeholder || (
            <span style={{ fontSize: '24px', opacity: 0.3 }}>📷</span>
          )}
        </div>
      )}
      {isInView && (
        <img
          src={src}
          alt={alt}
          style={imgStyle}
          onLoad={handleLoad}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default LazyImage;
