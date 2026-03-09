import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const CarbonTransformation = ({ 
  startColor = '#2C2C2E',
  endColor = '#00eaaf',
  particleCount = 80 
}) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollPosition / documentHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      
      initParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const initParticles = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      particlesRef.current = Array.from({ length: particleCount }, (_, i) => {
        const transformThreshold = i / particleCount;
        
        return {
          baseX: Math.random() * width,
          baseY: Math.random() * height,
          x: 0,
          y: 0,
          size: 2 + Math.random() * 4,
          speedX: (Math.random() - 0.5) * 0.8,
          speedY: (Math.random() - 0.5) * 0.8,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03,
          transformThreshold,
          orbitalRadius: 10 + Math.random() * 30,
          orbitalSpeed: 0.01 + Math.random() * 0.02,
          orbitalPhase: Math.random() * Math.PI * 2,
          glowIntensity: 0.5 + Math.random() * 0.5,
          transformProgress: 0
        };
      });
    };

    initParticles();

    const interpolateColor = (color1, color2, factor) => {
      const hex1 = color1.replace('#', '');
      const hex2 = color2.replace('#', '');
      
      const r1 = parseInt(hex1.substr(0, 2), 16);
      const g1 = parseInt(hex1.substr(2, 2), 16);
      const b1 = parseInt(hex1.substr(4, 2), 16);
      
      const r2 = parseInt(hex2.substr(0, 2), 16);
      const g2 = parseInt(hex2.substr(2, 2), 16);
      const b2 = parseInt(hex2.substr(4, 2), 16);
      
      const r = Math.round(r1 + (r2 - r1) * factor);
      const g = Math.round(g1 + (g2 - g1) * factor);
      const b = Math.round(b1 + (b2 - b1) * factor);
      
      return { r, g, b };
    };

    const animate = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      particlesRef.current.forEach((particle, index) => {
        // Calculate transformation progress for this particle
        const transformStart = particle.transformThreshold - 0.1;
        const transformEnd = particle.transformThreshold + 0.1;
        
        if (scrollProgress > transformStart) {
          const localProgress = Math.min(
            (scrollProgress - transformStart) / (transformEnd - transformStart), 
            1
          );
          particle.transformProgress = localProgress;
        } else {
          particle.transformProgress = 0;
        }

        // Update position
        particle.baseX += particle.speedX * (1 - particle.transformProgress * 0.5);
        particle.baseY += particle.speedY * (1 - particle.transformProgress * 0.5);

        // Boundary wrapping
        if (particle.baseX < 0) particle.baseX = width;
        if (particle.baseX > width) particle.baseX = 0;
        if (particle.baseY < 0) particle.baseY = height;
        if (particle.baseY > height) particle.baseY = 0;

        // Orbital motion (increases with transformation)
        particle.orbitalPhase += particle.orbitalSpeed * (1 + particle.transformProgress * 2);
        const orbitalX = Math.cos(particle.orbitalPhase) * particle.orbitalRadius * particle.transformProgress;
        const orbitalY = Math.sin(particle.orbitalPhase) * particle.orbitalRadius * particle.transformProgress;

        particle.x = particle.baseX + orbitalX;
        particle.y = particle.baseY + orbitalY;

        // Pulse
        particle.pulsePhase += particle.pulseSpeed;
        const pulse = Math.sin(particle.pulsePhase) * 0.3 + 0.7;

        // Color interpolation
        const color = interpolateColor(startColor, endColor, particle.transformProgress);
        const colorString = `rgb(${color.r}, ${color.g}, ${color.b})`;

        // Size increases slightly during transformation
        const currentSize = particle.size * (1 + particle.transformProgress * 0.5) * pulse;

        // Opacity and glow based on transformation
        const baseOpacity = 0.4 + particle.transformProgress * 0.4;
        const glowSize = currentSize * (2 + particle.transformProgress * 3);

        // Draw particle glow (increases during transformation)
        if (particle.transformProgress > 0.1) {
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, glowSize
          );
          gradient.addColorStop(
            0, 
            `rgba(${color.r}, ${color.g}, ${color.b}, ${baseOpacity * particle.glowIntensity * particle.transformProgress})`
          );
          gradient.addColorStop(
            0.4, 
            `rgba(${color.r}, ${color.g}, ${color.b}, ${baseOpacity * particle.glowIntensity * particle.transformProgress * 0.5})`
          );
          gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, glowSize, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw particle core
        const coreGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, currentSize
        );
        
        if (particle.transformProgress > 0.5) {
          coreGradient.addColorStop(0, `rgba(255, 255, 255, ${baseOpacity})`);
          coreGradient.addColorStop(0.3, colorString);
          coreGradient.addColorStop(1, colorString);
        } else {
          coreGradient.addColorStop(0, colorString);
          coreGradient.addColorStop(1, colorString);
        }

        ctx.fillStyle = coreGradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections between nearby transformed particles
        if (particle.transformProgress > 0.7) {
          particlesRef.current.slice(index + 1).forEach(otherParticle => {
            if (otherParticle.transformProgress > 0.7) {
              const dx = particle.x - otherParticle.x;
              const dy = particle.y - otherParticle.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 100) {
                const lineOpacity = (1 - distance / 100) * 0.2 * particle.transformProgress * otherParticle.transformProgress;
                ctx.strokeStyle = `rgba(0, 234, 175, ${lineOpacity})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(otherParticle.x, otherParticle.y);
                ctx.stroke();
              }
            }
          });
        }

        // Transformation burst effect at 50% transformation
        if (particle.transformProgress > 0.45 && particle.transformProgress < 0.55) {
          const burstProgress = (particle.transformProgress - 0.45) / 0.1;
          const burstRadius = currentSize * 5 * burstProgress;
          const burstOpacity = (1 - burstProgress) * 0.3;

          const burstGradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, burstRadius
          );
          burstGradient.addColorStop(0, `rgba(0, 234, 175, ${burstOpacity})`);
          burstGradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

          ctx.fillStyle = burstGradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, burstRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (isVisible) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [scrollProgress, particleCount, startColor, endColor, theme, isVisible]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );

    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const styles = {
    canvas: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 1,
    }
  };

  return <canvas ref={canvasRef} style={styles.canvas} />;
};

export default CarbonTransformation;
