import { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useRevealAnimation } from '../hooks/useIntersectionAnimation.js';

const FeatureCard = ({ icon, title, description, delay = 0 }) => {
  const { theme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { ref, isVisible, style: revealStyle } = useRevealAnimation({ 
    direction: 'up', 
    distance: 60,
    delay: delay * 100,
    threshold: 0.1 
  });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setMousePosition({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  const styles = {
    container: {
      position: 'relative',
      perspective: '1000px',
      transformStyle: 'preserve-3d',
      ...revealStyle,
    },
    card: {
      padding: '2.5rem 2rem',
      borderRadius: '24px',
      background: theme === 'light' 
        ? 'rgba(255, 255, 255, 0.7)' 
        : 'rgba(11, 11, 12, 0.7)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      border: `1px solid ${
        isHovered 
          ? theme === 'light' ? 'rgba(0, 234, 175, 0.5)' : 'rgba(0, 234, 175, 0.6)'
          : theme === 'light' ? 'rgba(0, 234, 175, 0.15)' : 'rgba(0, 234, 175, 0.25)'
      }`,
      transform: isHovered 
        ? `translate3d(0, -8px, 0) rotateX(${mousePosition.x}deg) rotateY(${mousePosition.y}deg) scale(1.03)`
        : 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)',
      boxShadow: isHovered
        ? theme === 'light'
          ? `0 25px 50px rgba(0, 0, 0, 0.12), 
             0 0 0 1px rgba(0, 234, 175, 0.3),
             0 0 30px rgba(0, 234, 175, 0.4),
             inset 0 0 20px rgba(0, 234, 175, 0.05)`
          : `0 30px 60px rgba(0, 0, 0, 0.4), 
             0 0 0 1px rgba(0, 234, 175, 0.4),
             0 0 40px rgba(0, 234, 175, 0.5),
             inset 0 0 30px rgba(0, 234, 175, 0.08)`
        : theme === 'light'
          ? '0 8px 24px rgba(0, 0, 0, 0.08)'
          : '0 8px 24px rgba(0, 0, 0, 0.3)',
      transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
      cursor: 'pointer',
      transformStyle: 'preserve-3d',
      willChange: 'transform, box-shadow',
      animation: 'float-gentle 6s ease-in-out infinite',
      animationDelay: `${delay * 0.3}s`,
      overflow: 'hidden',
      position: 'relative',
    },
    glowOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: '24px',
      opacity: isHovered ? 1 : 0,
      background: 'radial-gradient(circle at center, rgba(0, 234, 175, 0.1), transparent 70%)',
      transition: 'opacity 0.5s ease',
      pointerEvents: 'none',
    },
    iconContainer: {
      fontSize: '56px',
      marginBottom: '1.5rem',
      filter: isHovered 
        ? 'drop-shadow(0 0 20px rgba(0, 234, 175, 0.6))' 
        : 'drop-shadow(0 4px 8px rgba(0, 234, 175, 0.2))',
      transition: 'filter 0.5s ease',
      transform: 'translateZ(20px)',
      display: 'inline-block',
    },
    title: {
      fontSize: '24px',
      fontWeight: '700',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      lineHeight: 1.3,
      transform: 'translateZ(10px)',
    },
    description: {
      fontSize: '16px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: 1.6,
      transform: 'translateZ(5px)',
    },
  };

  return (
    <div ref={ref} style={styles.container}>
      <div 
        style={styles.card}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        <div style={styles.glowOverlay} />
        <div style={styles.iconContainer}>{icon}</div>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.description}>{description}</p>
      </div>
      
      <style>{`
        @keyframes float-gentle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
      `}</style>
    </div>
  );
};

export default FeatureCard;
