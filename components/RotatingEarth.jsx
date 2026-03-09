import React, { useRef, useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const RotatingEarth = ({ size = 400, glowIntensity = 0.8 }) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const rotationRef = useRef(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    const dpr = window.devicePixelRatio || 1;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 20;

    // Earth grid data
    const latLines = 12;
    const lonLines = 16;

    const drawLatitudeLine = (lat, rotation) => {
      const points = [];
      const r = radius * Math.cos(lat);
      const y = radius * Math.sin(lat);

      for (let i = 0; i <= 60; i++) {
        const lon = (i / 60) * Math.PI * 2 + rotation;
        const x = r * Math.cos(lon);
        const z = r * Math.sin(lon);

        // 3D to 2D projection
        const scale = 1 / (1 + z / (radius * 2));
        const projX = centerX + x * scale;
        const projY = centerY + y * scale;

        points.push({ x: projX, y: projY, z, scale });
      }

      return points;
    };

    const drawLongitudeLine = (lon, rotation) => {
      const points = [];
      const adjustedLon = lon + rotation;

      for (let i = 0; i <= 60; i++) {
        const lat = (i / 60 - 0.5) * Math.PI;
        const r = radius * Math.cos(lat);
        const y = radius * Math.sin(lat);
        const x = r * Math.cos(adjustedLon);
        const z = r * Math.sin(adjustedLon);

        // 3D to 2D projection
        const scale = 1 / (1 + z / (radius * 2));
        const projX = centerX + x * scale;
        const projY = centerY + y * scale;

        points.push({ x: projX, y: projY, z, scale });
      }

      return points;
    };

    const drawGlowingLine = (points, baseColor, glowColor) => {
      if (points.length < 2) return;

      // Draw glow layers
      for (let layer = 3; layer >= 0; layer--) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length; i++) {
          const point = points[i];
          if (point.z < 0) {
            ctx.lineTo(point.x, point.y);
          }
        }

        const opacity = (1 - layer * 0.2) * glowIntensity;
        ctx.strokeStyle = layer === 0 
          ? baseColor 
          : `rgba(0, 234, 175, ${opacity * 0.3})`;
        ctx.lineWidth = layer === 0 ? 1.5 : (4 - layer) * 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    };

    const drawEarthNodes = (rotation) => {
      const nodes = [];
      for (let i = 0; i < 30; i++) {
        const lat = (Math.random() - 0.5) * Math.PI;
        const lon = Math.random() * Math.PI * 2 + rotation;
        
        const r = radius * Math.cos(lat);
        const y = radius * Math.sin(lat);
        const x = r * Math.cos(lon);
        const z = r * Math.sin(lon);

        if (z < 0) {
          const scale = 1 / (1 + z / (radius * 2));
          const projX = centerX + x * scale;
          const projY = centerY + y * scale;

          // Draw glowing node
          const gradient = ctx.createRadialGradient(projX, projY, 0, projX, projY, 8);
          gradient.addColorStop(0, 'rgba(0, 234, 175, 0.8)');
          gradient.addColorStop(0.5, 'rgba(0, 234, 175, 0.4)');
          gradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(projX, projY, 8, 0, Math.PI * 2);
          ctx.fill();

          // Core dot
          ctx.fillStyle = '#00eaaf';
          ctx.beginPath();
          ctx.arc(projX, projY, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      // Outer glow
      const outerGlow = ctx.createRadialGradient(centerX, centerY, radius * 0.7, centerX, centerY, radius * 1.3);
      outerGlow.addColorStop(0, 'rgba(0, 234, 175, 0)');
      outerGlow.addColorStop(0.7, `rgba(0, 234, 175, ${glowIntensity * 0.15})`);
      outerGlow.addColorStop(1, 'rgba(0, 234, 175, 0)');
      
      ctx.fillStyle = outerGlow;
      ctx.fillRect(0, 0, size, size);

      // Draw Earth sphere gradient
      const sphereGradient = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        0,
        centerX,
        centerY,
        radius
      );
      sphereGradient.addColorStop(0, theme === 'light' 
        ? 'rgba(0, 234, 175, 0.1)' 
        : 'rgba(0, 132, 108, 0.15)');
      sphereGradient.addColorStop(0.5, theme === 'light' 
        ? 'rgba(0, 196, 154, 0.05)' 
        : 'rgba(0, 132, 108, 0.08)');
      sphereGradient.addColorStop(1, theme === 'light' 
        ? 'rgba(0, 132, 108, 0.02)' 
        : 'rgba(0, 132, 108, 0.03)');

      ctx.fillStyle = sphereGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw grid lines
      const baseColor = theme === 'light' 
        ? 'rgba(0, 234, 175, 0.4)' 
        : 'rgba(0, 234, 175, 0.6)';
      const glowColor = 'rgba(0, 234, 175, 0.8)';

      // Latitude lines
      for (let i = 0; i < latLines; i++) {
        const lat = ((i / latLines) - 0.5) * Math.PI;
        const points = drawLatitudeLine(lat, rotationRef.current);
        drawGlowingLine(points, baseColor, glowColor);
      }

      // Longitude lines
      for (let i = 0; i < lonLines; i++) {
        const lon = (i / lonLines) * Math.PI * 2;
        const points = drawLongitudeLine(lon, rotationRef.current);
        drawGlowingLine(points, baseColor, glowColor);
      }

      // Draw nodes
      drawEarthNodes(rotationRef.current);

      // Inner glow
      const innerGlow = ctx.createRadialGradient(centerX, centerY, radius * 0.8, centerX, centerY, radius);
      innerGlow.addColorStop(0, 'rgba(0, 234, 175, 0)');
      innerGlow.addColorStop(1, `rgba(0, 234, 175, ${glowIntensity * 0.2})`);
      
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = innerGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      // Rotate
      rotationRef.current += 0.003;

      if (isVisible) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [size, theme, glowIntensity, isVisible]);

  // Visibility observer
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
      width: `${size}px`,
      height: `${size}px`,
      filter: 'drop-shadow(0 0 40px rgba(0, 234, 175, 0.4))',
    }
  };

  return <canvas ref={canvasRef} style={styles.canvas} />;
};

export default RotatingEarth;
