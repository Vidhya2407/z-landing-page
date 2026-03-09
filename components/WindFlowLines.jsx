import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const WindFlowLines = ({ lineCount = 20, speed = 1 }) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const linesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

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

    // Initialize flow lines
    const initLines = () => {
      linesRef.current = Array.from({ length: lineCount }, () => ({
        x: Math.random() * canvas.width / dpr - 100,
        y: Math.random() * canvas.height / dpr,
        length: 50 + Math.random() * 100,
        speed: (0.5 + Math.random() * 1.5) * speed,
        opacity: 0.2 + Math.random() * 0.4,
        thickness: 1 + Math.random() * 2,
        angle: -10 + Math.random() * 20,
        wave: {
          amplitude: 5 + Math.random() * 10,
          frequency: 0.01 + Math.random() * 0.02,
          phase: Math.random() * Math.PI * 2
        }
      }));
    };

    initLines();

    // Animation loop
    const animate = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      linesRef.current.forEach((line, index) => {
        // Update position
        line.x += line.speed;
        line.wave.phase += 0.02;

        // Wave motion
        const waveOffset = Math.sin(line.wave.phase) * line.wave.amplitude;

        // Reset if off screen
        if (line.x > width + 100) {
          line.x = -line.length - 100;
          line.y = Math.random() * height;
        }

        // Draw flowing line with gradient
        const gradient = ctx.createLinearGradient(
          line.x,
          line.y + waveOffset,
          line.x + line.length,
          line.y + waveOffset + Math.tan(line.angle * Math.PI / 180) * line.length
        );

        const baseColor = theme === 'light' 
          ? 'rgba(0, 234, 175, ' 
          : 'rgba(0, 234, 175, ';

        gradient.addColorStop(0, baseColor + '0)');
        gradient.addColorStop(0.2, baseColor + (line.opacity * 0.3) + ')');
        gradient.addColorStop(0.5, baseColor + line.opacity + ')');
        gradient.addColorStop(0.8, baseColor + (line.opacity * 0.3) + ')');
        gradient.addColorStop(1, baseColor + '0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = line.thickness;
        ctx.lineCap = 'round';

        // Draw curved line
        ctx.beginPath();
        const segments = 20;
        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const x = line.x + t * line.length;
          const localPhase = line.wave.phase + t * line.wave.frequency * line.length;
          const y = line.y + Math.sin(localPhase) * line.wave.amplitude + 
                    Math.tan(line.angle * Math.PI / 180) * t * line.length;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Draw glow particles along the line
        if (Math.random() > 0.97) {
          const t = Math.random();
          const particleX = line.x + t * line.length;
          const localPhase = line.wave.phase + t * line.wave.frequency * line.length;
          const particleY = line.y + Math.sin(localPhase) * line.wave.amplitude;

          const particleGradient = ctx.createRadialGradient(
            particleX, particleY, 0,
            particleX, particleY, 6
          );
          particleGradient.addColorStop(0, 'rgba(0, 234, 175, 0.8)');
          particleGradient.addColorStop(0.5, 'rgba(0, 234, 175, 0.4)');
          particleGradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

          ctx.fillStyle = particleGradient;
          ctx.beginPath();
          ctx.arc(particleX, particleY, 6, 0, Math.PI * 2);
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
  }, [lineCount, speed, theme, isVisible]);

  // Visibility optimization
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
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 0.5s ease',
    }
  };

  return <canvas ref={canvasRef} style={styles.canvas} />;
};

export default WindFlowLines;
