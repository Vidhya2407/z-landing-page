import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const EnergyRibbon = ({ direction = 'diagonal-right', active = false, duration = 2 }) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const progressRef = useRef(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (active) {
      setIsActive(true);
      progressRef.current = 0;
    }
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isActive) return;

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

    const startTime = Date.now();
    const animationDuration = duration * 1000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      progressRef.current = Math.min(elapsed / animationDuration, 1);

      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      if (progressRef.current >= 1) {
        setIsActive(false);
        return;
      }

      // Calculate ribbon path based on direction
      const ribbonWidth = 150;
      const waveAmplitude = 30;
      const waveFrequency = 0.01;

      let startX, startY, endX, endY;

      if (direction === 'diagonal-right') {
        startX = -ribbonWidth + (width + ribbonWidth * 2) * progressRef.current;
        startY = 0;
        endX = startX + width * 0.3;
        endY = height;
      } else if (direction === 'diagonal-left') {
        startX = width + ribbonWidth - (width + ribbonWidth * 2) * progressRef.current;
        startY = 0;
        endX = startX - width * 0.3;
        endY = height;
      } else {
        startX = 0;
        startY = -ribbonWidth + (height + ribbonWidth * 2) * progressRef.current;
        endX = width;
        endY = startY + height * 0.3;
      }

      // Draw flowing ribbon with gradient
      const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
      
      const baseColor = theme === 'light' 
        ? 'rgba(0, 234, 175, ' 
        : 'rgba(0, 234, 175, ';

      gradient.addColorStop(0, baseColor + '0)');
      gradient.addColorStop(0.2, baseColor + '0.1)');
      gradient.addColorStop(0.4, baseColor + '0.4)');
      gradient.addColorStop(0.5, baseColor + '0.7)');
      gradient.addColorStop(0.6, baseColor + '0.4)');
      gradient.addColorStop(0.8, baseColor + '0.1)');
      gradient.addColorStop(1, baseColor + '0)');

      // Draw wavy ribbon path
      ctx.save();
      ctx.beginPath();

      const segments = 60;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const x = startX + (endX - startX) * t;
        const y = startY + (endY - startY) * t;
        
        // Add wave motion
        const phase = Date.now() * 0.002 + t * Math.PI * 2;
        const waveX = Math.cos(phase) * waveAmplitude;
        const waveY = Math.sin(phase) * waveAmplitude;

        if (i === 0) {
          ctx.moveTo(x + waveX, y + waveY);
        } else {
          ctx.lineTo(x + waveX, y + waveY);
        }
      }

      ctx.strokeStyle = gradient;
      ctx.lineWidth = ribbonWidth;
      ctx.lineCap = 'round';
      ctx.filter = 'blur(20px)';
      ctx.stroke();

      // Draw core bright line
      ctx.filter = 'blur(5px)';
      ctx.lineWidth = ribbonWidth * 0.3;
      ctx.stroke();

      // Draw center sharp line
      ctx.filter = 'none';
      ctx.lineWidth = 2;
      ctx.strokeStyle = baseColor + '0.9)';
      ctx.stroke();

      ctx.restore();

      // Draw flowing particles along ribbon
      const particleCount = 8;
      for (let i = 0; i < particleCount; i++) {
        const particleProgress = (progressRef.current + i * 0.12) % 1;
        const px = startX + (endX - startX) * particleProgress;
        const py = startY + (endY - startY) * particleProgress;

        const phase = Date.now() * 0.002 + particleProgress * Math.PI * 2;
        const waveX = Math.cos(phase) * waveAmplitude;
        const waveY = Math.sin(phase) * waveAmplitude;

        const particleGradient = ctx.createRadialGradient(
          px + waveX, py + waveY, 0,
          px + waveX, py + waveY, 15
        );
        particleGradient.addColorStop(0, 'rgba(0, 234, 175, 0.9)');
        particleGradient.addColorStop(0.5, 'rgba(0, 234, 175, 0.4)');
        particleGradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

        ctx.fillStyle = particleGradient;
        ctx.beginPath();
        ctx.arc(px + waveX, py + waveY, 15, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, direction, duration, theme]);

  const styles = {
    canvas: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 10,
    }
  };

  return <canvas ref={canvasRef} style={styles.canvas} />;
};

export default EnergyRibbon;
