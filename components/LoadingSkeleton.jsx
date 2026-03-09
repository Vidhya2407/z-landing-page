import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const LoadingSkeleton = ({ 
  width = '100%', 
  height = '20px', 
  borderRadius = '4px',
  variant = 'text',
  count = 1,
  style = {}
}) => {
  const { theme } = useTheme();

  const baseStyles = {
    width,
    height: variant === 'text' ? '1em' : height,
    borderRadius: variant === 'circular' ? '50%' : borderRadius,
    background: theme === 'light' 
      ? 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)'
      : 'linear-gradient(90deg, #2a2a2a 25%, #1a1a1a 50%, #2a2a2a 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s ease-in-out infinite',
    marginBottom: variant === 'text' ? '0.5em' : '0',
    ...style
  };

  if (variant === 'card') {
    return (
      <div style={{
        width,
        padding: '1.5rem',
        borderRadius: '12px',
        background: theme === 'light' ? '#fff' : '#191919',
        boxShadow: theme === 'light' 
          ? '0 4px 12px rgba(0,0,0,0.08)' 
          : '0 4px 12px rgba(0,0,0,0.3)',
        ...style
      }}>
        <div style={{ ...baseStyles, height: '200px', marginBottom: '1rem' }} />
        <div style={{ ...baseStyles, height: '24px', width: '70%', marginBottom: '0.75rem' }} />
        <div style={{ ...baseStyles, height: '16px', width: '100%', marginBottom: '0.5rem' }} />
        <div style={{ ...baseStyles, height: '16px', width: '90%' }} />
      </div>
    );
  }

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} style={baseStyles} />
      ))}
    </>
  );
};

export default LoadingSkeleton;
