import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const SustainabilityChart = ({ 
  data = [
    { label: '2020', value: 30 },
    { label: '2021', value: 45 },
    { label: '2022', value: 65 },
    { label: '2023', value: 78 },
    { label: '2024', value: 92 },
  ],
  title = 'Carbon Reduction',
  color = '#00eaaf'
}) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const duration = 2500;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(elapsed / duration, 1);
      setProgress(newProgress);

      if (newProgress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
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

    const draw = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      
      ctx.clearRect(0, 0, width, height);

      if (data.length === 0) return;

      const padding = { top: 40, right: 40, bottom: 50, left: 50 };
      const chartWidth = width - padding.left - padding.right;
      const chartHeight = height - padding.top - padding.bottom;

      const maxValue = Math.max(...data.map(d => d.value));
      const pointSpacing = chartWidth / (data.length - 1);

      // Draw grid lines
      ctx.strokeStyle = theme === 'light' 
        ? 'rgba(0, 234, 175, 0.08)' 
        : 'rgba(0, 234, 175, 0.12)';
      ctx.lineWidth = 1;

      for (let i = 0; i <= 4; i++) {
        const y = padding.top + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
      }

      // Calculate points
      const points = data.map((d, i) => ({
        x: padding.left + pointSpacing * i,
        y: padding.top + chartHeight - (d.value / maxValue) * chartHeight,
        value: d.value,
        label: d.label,
        shouldShow: i < data.length * progress
      }));

      // Draw line progressively
      if (points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);

        const visiblePoints = points.filter(p => p.shouldShow);
        
        for (let i = 1; i < visiblePoints.length; i++) {
          ctx.lineTo(visiblePoints[i].x, visiblePoints[i].y);
        }

        // Gradient stroke
        const gradient = ctx.createLinearGradient(padding.left, 0, width - padding.right, 0);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, theme === 'light' ? '#00c49a' : '#00846c');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Draw glow
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Draw area fill
        ctx.lineTo(visiblePoints[visiblePoints.length - 1].x, height - padding.bottom);
        ctx.lineTo(padding.left, height - padding.bottom);
        ctx.closePath();

        const areaGradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
        areaGradient.addColorStop(0, color.replace(')', ', 0.3)').replace('rgb', 'rgba'));
        areaGradient.addColorStop(1, color.replace(')', ', 0)').replace('rgb', 'rgba'));
        
        ctx.fillStyle = areaGradient;
        ctx.fill();
      }

      // Draw nodes with ripple effect
      points.forEach((point, index) => {
        if (!point.shouldShow) return;

        const nodeProgress = Math.min((progress - index / data.length) * data.length, 1);
        
        if (nodeProgress > 0) {
          // Ripple effect
          for (let r = 0; r < 3; r++) {
            const rippleRadius = 20 * (nodeProgress + r * 0.3);
            const rippleOpacity = Math.max(0, 0.3 - nodeProgress * 0.3 - r * 0.1);
            
            const rippleGradient = ctx.createRadialGradient(
              point.x, point.y, 0,
              point.x, point.y, rippleRadius
            );
            rippleGradient.addColorStop(0, color.replace(')', `, ${rippleOpacity})`).replace('rgb', 'rgba'));
            rippleGradient.addColorStop(1, color.replace(')', ', 0)').replace('rgb', 'rgba'));
            
            ctx.fillStyle = rippleGradient;
            ctx.beginPath();
            ctx.arc(point.x, point.y, rippleRadius, 0, Math.PI * 2);
            ctx.fill();
          }

          // Node circle
          ctx.fillStyle = theme === 'light' ? '#ffffff' : '#191919';
          ctx.beginPath();
          ctx.arc(point.x, point.y, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = color;
          ctx.lineWidth = 3;
          ctx.stroke();

          // Inner glow
          const glowGradient = ctx.createRadialGradient(
            point.x, point.y, 0,
            point.x, point.y, 15
          );
          glowGradient.addColorStop(0, color.replace(')', ', 0.5)').replace('rgb', 'rgba'));
          glowGradient.addColorStop(1, color.replace(')', ', 0)').replace('rgb', 'rgba'));
          
          ctx.fillStyle = glowGradient;
          ctx.beginPath();
          ctx.arc(point.x, point.y, 15, 0, Math.PI * 2);
          ctx.fill();
        }

        // Labels
        ctx.fillStyle = theme === 'light' ? '#6E6E73' : '#A1A1A6';
        ctx.font = '13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(point.label, point.x, height - padding.bottom + 25);

        // Values
        if (point.shouldShow && nodeProgress > 0.5) {
          ctx.fillStyle = theme === 'light' ? '#1D1D1F' : '#F0F4F7';
          ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          ctx.fillText(`${point.value}%`, point.x, point.y - 20);
        }
      });
    };

    const animateDraw = () => {
      draw();
      requestAnimationFrame(animateDraw);
    };

    animateDraw();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, [data, progress, theme, color]);

  const styles = {
    container: {
      position: 'relative',
      width: '100%',
      height: '100%',
      minHeight: '350px',
    },
    title: {
      fontSize: '20px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      textAlign: 'center',
    },
    canvas: {
      width: '100%',
      height: '100%',
    }
  };

  return (
    <div ref={containerRef} style={styles.container}>
      <h3 style={styles.title}>{title}</h3>
      <canvas ref={canvasRef} style={styles.canvas} />
    </div>
  );
};

export default SustainabilityChart;
