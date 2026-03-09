import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useIntersectionAnimation } from '../hooks/useIntersectionAnimation.js';

const CinematicFooter = ({ children }) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const { ref: footerRef, isVisible } = useIntersectionAnimation({ 
    threshold: 0.2,
    triggerOnce: true 
  });
  const [staggerVisible, setStaggerVisible] = useState([]);

  useEffect(() => {
    if (isVisible) {
      // Stagger children visibility
      const childCount = 6; // Adjust based on actual footer children
      for (let i = 0; i < childCount; i++) {
        setTimeout(() => {
          setStaggerVisible(prev => [...prev, i]);
        }, i * 150);
      }
    }
  }, [isVisible]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    resize();
    window.addEventListener('resize', resize);

    const createParticle = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      return {
        x: Math.random() * width,
        y: height + Math.random() * 100,
        size: 2 + Math.random() * 4,
        speedY: -0.3 - Math.random() * 0.8,
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: 0.3 + Math.random() * 0.5,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.03 + Math.random() * 0.05,
        lifetime: 0,
        maxLifetime: 200 + Math.random() * 200
      };
    };

    const initParticles = () => {
      particlesRef.current = Array.from({ length: 30 }, createParticle);
    };

    initParticles();

    const animate = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      // Add new particles periodically
      if (isVisible && Math.random() > 0.93 && particlesRef.current.length < 50) {
        particlesRef.current.push(createParticle());
      }

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.pulsePhase += particle.pulseSpeed;
        particle.lifetime++;

        // Remove if out of bounds or lifetime expired
        if (particle.y < -50 || particle.lifetime > particle.maxLifetime) {
          return false;
        }

        const pulse = Math.sin(particle.pulsePhase) * 0.3 + 0.7;
        const lifetimeOpacity = particle.lifetime < 50 
          ? particle.lifetime / 50 
          : particle.lifetime > particle.maxLifetime - 50 
            ? (particle.maxLifetime - particle.lifetime) / 50 
            : 1;

        // Draw particle glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 4
        );
        gradient.addColorStop(0, `rgba(0, 234, 175, ${particle.opacity * pulse * lifetimeOpacity})`);
        gradient.addColorStop(0.4, `rgba(0, 234, 175, ${particle.opacity * pulse * lifetimeOpacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Draw particle core
        ctx.fillStyle = `rgba(0, 234, 175, ${particle.opacity * lifetimeOpacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Add sparkle highlight
        ctx.fillStyle = `rgba(255, 255, 255, ${0.8 * pulse * lifetimeOpacity})`;
        ctx.beginPath();
        ctx.arc(
          particle.x - particle.size * 0.3, 
          particle.y - particle.size * 0.3, 
          particle.size * 0.5, 
          0, 
          Math.PI * 2
        );
        ctx.fill();

        return true;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVisible]);

  const styles = {
    container: {
      position: 'relative',
      width: '100%',
      minHeight: '400px',
      overflow: 'hidden',
      background: theme === 'light' 
        ? 'linear-gradient(to bottom, #F5F5F7, #E8E8ED)' 
        : 'linear-gradient(to bottom, #0B0B0C, #000000)',
    },
    darkOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: theme === 'light'
        ? 'radial-gradient(circle at 50% 100%, rgba(0, 0, 0, 0.05), transparent 70%)'
        : 'radial-gradient(circle at 50% 100%, rgba(0, 0, 0, 0.4), transparent 70%)',
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 1.5s ease',
      pointerEvents: 'none',
      zIndex: 0,
    },
    particleCanvas: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 1,
    },
    content: {
      position: 'relative',
      zIndex: 2,
      padding: '4rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    footerElement: (index) => ({
      opacity: staggerVisible.includes(index) ? 1 : 0,
      transform: staggerVisible.includes(index) 
        ? 'translate3d(0, 0, 0)' 
        : 'translate3d(0, 30px, 0)',
      transition: 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
      transitionDelay: `${index * 0.15}s`,
    }),
  };

  return (
    <footer ref={footerRef} style={styles.container}>
      <div style={styles.darkOverlay} />
      <canvas ref={canvasRef} style={styles.particleCanvas} />
      
      <div style={styles.content}>
        {Array.isArray(children) ? (
          children.map((child, index) => (
            <div key={index} style={styles.footerElement(index)}>
              {child}
            </div>
          ))
        ) : (
          <div style={styles.footerElement(0)}>{children}</div>
        )}
      </div>
    </footer>
  );
};

export default CinematicFooter;
