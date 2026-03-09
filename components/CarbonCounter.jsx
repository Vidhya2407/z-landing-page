import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const CarbonCounter = ({ 
  targetValue = 2547893, 
  duration = 2000,
  size = 200,
  label = 'kg CO₂ Saved',
  suffix = ''
}) => {
  const { theme } = useTheme();
  const [count, setCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [glowPulse, setGlowPulse] = useState(false);
  const elementRef = useRef(null);
  const startTimeRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Easing function - easeOutExpo
  const easeOutExpo = (t) => {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  };

  // Counter animation
  useEffect(() => {
    if (!isVisible) return;

    const animate = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progressRatio = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progressRatio);

      setCount(Math.floor(targetValue * easedProgress));
      setProgress(easedProgress * 100);

      if (progressRatio < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVisible, targetValue, duration]);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Glow pulse effect
  useEffect(() => {
    if (!isVisible) return;

    const pulseInterval = setInterval(() => {
      setGlowPulse(true);
      setTimeout(() => setGlowPulse(false), 1000);
    }, 4000);

    return () => clearInterval(pulseInterval);
  }, [isVisible]);

  // Format number with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const styles = {
    container: {
      position: 'relative',
      width: `${size}px`,
      height: `${size}px`,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    svgContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      transform: 'rotate(-90deg)',
    },
    circle: {
      fill: 'none',
      strokeWidth: 8,
      transition: 'stroke-dashoffset 0.3s ease',
    },
    backgroundCircle: {
      stroke: theme === 'light' 
        ? 'rgba(0, 234, 175, 0.1)' 
        : 'rgba(0, 234, 175, 0.15)',
    },
    progressCircle: {
      stroke: 'url(#progressGradient)',
      filter: glowPulse 
        ? 'drop-shadow(0 0 20px rgba(0, 234, 175, 0.8))' 
        : 'drop-shadow(0 0 8px rgba(0, 234, 175, 0.4))',
      transition: 'filter 1s ease',
    },
    content: {
      position: 'relative',
      textAlign: 'center',
      zIndex: 1,
    },
    count: {
      fontSize: `${size * 0.18}px`,
      fontWeight: '700',
      color: '#00eaaf',
      lineHeight: 1,
      marginBottom: `${size * 0.05}px`,
      textShadow: glowPulse 
        ? '0 0 20px rgba(0, 234, 175, 0.8)' 
        : '0 0 10px rgba(0, 234, 175, 0.3)',
      transition: 'text-shadow 1s ease',
      fontVariantNumeric: 'tabular-nums',
    },
    label: {
      fontSize: `${size * 0.08}px`,
      fontWeight: '500',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: 1.2,
    },
  };

  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div ref={elementRef} style={styles.container}>
      <svg style={styles.svgContainer} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00eaaf" />
            <stop offset="50%" stopColor="#00c49a" />
            <stop offset="100%" stopColor="#00846c" />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          style={{ ...styles.circle, ...styles.backgroundCircle }}
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          style={{ ...styles.circle, ...styles.progressCircle }}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      
      <div style={styles.content}>
        <div style={styles.count}>
          {formatNumber(count)}{suffix}
        </div>
        <div style={styles.label}>{label}</div>
      </div>
    </div>
  );
};

export default CarbonCounter;
