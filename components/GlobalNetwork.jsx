import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const GlobalNetwork = ({ nodeCount = 40, connectionDistance = 150 }) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const nodesRef = useRef([]);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    const dpr = window.devicePixelRatio || 1;

    const initNodes = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      nodesRef.current = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: 3 + Math.random() * 4,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
        connections: []
      }));

      particlesRef.current = [];
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      
      initNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    const createParticle = (startNode, endNode) => {
      return {
        x: startNode.x,
        y: startNode.y,
        targetX: endNode.x,
        targetY: endNode.y,
        progress: 0,
        speed: 0.005 + Math.random() * 0.01,
        size: 2 + Math.random() * 2,
        opacity: 0.6 + Math.random() * 0.4
      };
    };

    const animate = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      // Update and draw nodes
      nodesRef.current.forEach((node, i) => {
        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Boundary wrapping
        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        // Update pulse
        node.pulsePhase += node.pulseSpeed;

        // Find connections
        node.connections = [];
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const other = nodesRef.current[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            node.connections.push({
              node: other,
              distance
            });
          }
        }
      });

      // Draw connections
      nodesRef.current.forEach(node => {
        node.connections.forEach(({ node: other, distance }) => {
          const opacity = (1 - distance / connectionDistance) * 0.15;
          
          const gradient = ctx.createLinearGradient(node.x, node.y, other.x, other.y);
          const baseColor = theme === 'light' 
            ? `rgba(0, 234, 175, ${opacity})` 
            : `rgba(0, 234, 175, ${opacity * 1.2})`;
          
          gradient.addColorStop(0, baseColor);
          gradient.addColorStop(0.5, baseColor.replace(opacity, opacity * 1.5));
          gradient.addColorStop(1, baseColor);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        });
      });

      // Create new particles randomly
      if (Math.random() > 0.97 && nodesRef.current.length > 0) {
        const startNode = nodesRef.current[Math.floor(Math.random() * nodesRef.current.length)];
        if (startNode.connections.length > 0) {
          const connection = startNode.connections[Math.floor(Math.random() * startNode.connections.length)];
          particlesRef.current.push(createParticle(startNode, connection.node));
        }
      }

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.progress += particle.speed;

        if (particle.progress >= 1) {
          return false;
        }

        particle.x = particle.x + (particle.targetX - particle.x) * particle.speed * 20;
        particle.y = particle.y + (particle.targetY - particle.y) * particle.speed * 20;

        // Draw particle
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, `rgba(0, 234, 175, ${particle.opacity})`);
        gradient.addColorStop(0.5, `rgba(0, 234, 175, ${particle.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.fillStyle = '#00eaaf';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      // Draw nodes with pulse
      nodesRef.current.forEach(node => {
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 0.7;
        const glowSize = node.size * 4 * pulse;

        // Outer glow
        const outerGradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, glowSize
        );
        outerGradient.addColorStop(0, 'rgba(0, 234, 175, 0.4)');
        outerGradient.addColorStop(0.5, 'rgba(0, 234, 175, 0.2)');
        outerGradient.addColorStop(1, 'rgba(0, 234, 175, 0)');

        ctx.fillStyle = outerGradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Node body
        const nodeGradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.size
        );
        nodeGradient.addColorStop(0, '#00eaaf');
        nodeGradient.addColorStop(0.7, '#00c49a');
        nodeGradient.addColorStop(1, '#00846c');

        ctx.fillStyle = nodeGradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(node.x - node.size * 0.3, node.y - node.size * 0.3, node.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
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
  }, [nodeCount, connectionDistance, theme, isVisible]);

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
    }
  };

  return <canvas ref={canvasRef} style={styles.canvas} />;
};

export default GlobalNetwork;
