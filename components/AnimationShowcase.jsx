import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import AnimationSystem from './AnimationSystem.jsx';
import ParallaxSection from './ParallaxSection.jsx';
import { useRevealAnimation, useStaggeredAnimation } from '../hooks/useIntersectionAnimation.js';
import { useParallax, useMouseParallax } from '../hooks/useParallax.js';

const AnimationShowcase = () => {
  const { theme } = useTheme();

  return (
    <AnimationSystem 
      variant="full" 
      enableParticles={true} 
      enableFloatingElements={true}
      particleConfig={{ count: 50, speed: 1, interactive: true }}
    >
      <GlassmorphismSection />
      <ParallaxDemo />
      <StaggeredReveal />
      <InteractiveCards />
      <EnergyGlowSection />
    </AnimationSystem>
  );
};

const GlassmorphismSection = () => {
  const { theme } = useTheme();
  const { ref, isVisible, style } = useRevealAnimation({
    direction: 'up',
    distance: 60,
    duration: 1
  });

  const styles = {
    section: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    title: {
      fontSize: '48px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '3rem',
      textAlign: 'center',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
    },
  };

  return (
    <section style={styles.section}>
      <div ref={ref} style={{ ...styles.container, ...style }}>
        <h2 style={styles.title}>Glassmorphism Cards</h2>
        <div style={styles.grid}>
          <div className="glass-card premium-lift" style={{ padding: '2rem' }}>
            <div className="eco-glow" style={{ fontSize: '48px', marginBottom: '1rem' }}>🌱</div>
            <h3 style={{ color: theme === 'light' ? '#1D1D1F' : '#F5F5F7', marginBottom: '0.5rem' }}>
              Carbon Neutral
            </h3>
            <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6' }}>
              100% renewable energy powered infrastructure
            </p>
          </div>

          <div className="glass-card premium-lift energy-glow" style={{ padding: '2rem' }}>
            <div style={{ fontSize: '48px', marginBottom: '1rem' }}>⚡</div>
            <h3 style={{ color: theme === 'light' ? '#1D1D1F' : '#F5F5F7', marginBottom: '0.5rem' }}>
              Energy Efficient
            </h3>
            <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6' }}>
              AI-optimized streaming reduces energy by 40%
            </p>
          </div>

          <div className="glass-card premium-lift quantum-glow" style={{ padding: '2rem' }}>
            <div style={{ fontSize: '48px', marginBottom: '1rem' }}>🔬</div>
            <h3 style={{ color: theme === 'light' ? '#1D1D1F' : '#F5F5F7', marginBottom: '0.5rem' }}>
              Quantum Tech
            </h3>
            <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6' }}>
              Next-gen blockchain for carbon tracking
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ParallaxDemo = () => {
  const { theme } = useTheme();
  const layer1 = useParallax(0.3, 'y') || { ref: null, offset: { x: 0, y: 0 } };
  const layer2 = useParallax(0.6, 'y') || { ref: null, offset: { x: 0, y: 0 } };
  const layer3 = useParallax(0.9, 'y') || { ref: null, offset: { x: 0, y: 0 } };

  const styles = {
    section: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    },
    layer: (offset, blur = 0) => {
      const safeOffset = offset || { x: 0, y: 0 };
      return {
        position: 'absolute',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translate3d(0, ${safeOffset.y}px, 0)`,
        filter: blur ? `blur(${blur}px)` : 'none',
        willChange: 'transform',
      };
    },
    content: {
      textAlign: 'center',
      zIndex: 10,
    },
    title: {
      fontSize: '64px',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #00eaaf, #00846c)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '1rem',
    },
  };

  return (
    <ParallaxSection speed={0.5} direction="vertical" style={styles.section}>
      <div ref={layer3.ref} style={styles.layer(layer3.offset, 4)}>
        <div style={{ fontSize: '200px', opacity: 0.1 }}>🌍</div>
      </div>
      <div ref={layer2.ref} style={styles.layer(layer2.offset, 2)}>
        <div style={{ fontSize: '150px', opacity: 0.2 }}>♻️</div>
      </div>
      <div ref={layer1.ref} style={styles.layer(layer1.offset, 0)}>
        <div style={styles.content}>
          <h2 style={styles.title} className="holographic">Parallax Depth</h2>
          <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6', fontSize: '20px' }}>
            Scroll to see the layered depth effect
          </p>
        </div>
      </div>
    </ParallaxSection>
  );
};

const StaggeredReveal = () => {
  const { theme } = useTheme();
  const { ref, visibleItems } = useStaggeredAnimation(6, {
    staggerDelay: 150,
    threshold: 0.3
  });

  const items = [
    { icon: '🌊', title: 'Ocean Protection', color: '#0088cc' },
    { icon: '🌲', title: 'Forest Conservation', color: '#00aa44' },
    { icon: '☀️', title: 'Solar Energy', color: '#ffaa00' },
    { icon: '💨', title: 'Wind Power', color: '#66ccff' },
    { icon: '🔋', title: 'Energy Storage', color: '#9966ff' },
    { icon: '♻️', title: 'Circular Economy', color: '#00cc66' },
  ];

  const styles = {
    section: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 2rem',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      width: '100%',
    },
    title: {
      fontSize: '48px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '3rem',
      textAlign: 'center',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
    },
    card: (index, color) => ({
      padding: '2.5rem 2rem',
      borderRadius: '20px',
      background: theme === 'light' 
        ? 'rgba(255, 255, 255, 0.8)' 
        : 'rgba(11, 11, 12, 0.8)',
      backdropFilter: 'blur(20px)',
      border: `2px solid ${color}40`,
      textAlign: 'center',
      opacity: visibleItems.has(index) ? 1 : 0,
      transform: visibleItems.has(index) 
        ? 'translate3d(0, 0, 0) scale(1)' 
        : 'translate3d(0, 40px, 0) scale(0.9)',
      transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      cursor: 'pointer',
    }),
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title} className="shimmer-gradient">Climate Solutions</h2>
        <div style={styles.grid}>
          {items.map((item, index) => (
            <div 
              key={index} 
              style={styles.card(index, item.color)}
              className="float-element"
            >
              <div style={{ fontSize: '64px', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{ 
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InteractiveCards = () => {
  const { theme } = useTheme();
  const card1 = useMouseParallax(15) || { ref: null, offset: { x: 0, y: 0 } };
  const card2 = useMouseParallax(20) || { ref: null, offset: { x: 0, y: 0 } };
  const card3 = useMouseParallax(25) || { ref: null, offset: { x: 0, y: 0 } };

  const styles = {
    section: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 2rem',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    title: {
      fontSize: '48px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '3rem',
      textAlign: 'center',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
    },
    card: (offset) => {
      const safeOffset = offset || { x: 0, y: 0 };
      return {
        padding: '3rem 2rem',
        borderRadius: '24px',
        background: theme === 'light' 
          ? 'rgba(255, 255, 255, 0.1)' 
          : 'rgba(11, 11, 12, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(0, 234, 175, 0.2)',
        transform: `translate3d(${safeOffset.x}px, ${safeOffset.y}px, 0) rotateX(${safeOffset.y * 0.1}deg) rotateY(${safeOffset.x * 0.1}deg)`,
        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        cursor: 'pointer',
      };
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title} className="energy-wave">Interactive 3D Cards</h2>
        <div style={styles.grid}>
          <div ref={card1?.ref} style={styles.card(card1?.offset || { x: 0, y: 0 })} className="morph-card">
            <div style={{ fontSize: '72px', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{ 
              color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
              marginBottom: '0.5rem' 
            }}>
              Precision Tracking
            </h3>
            <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6' }}>
              Real-time carbon footprint monitoring
            </p>
          </div>

          <div ref={card2?.ref} style={styles.card(card2?.offset || { x: 0, y: 0 })} className="morph-card">
            <div style={{ fontSize: '72px', marginBottom: '1rem' }}>🚀</div>
            <h3 style={{ 
              color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
              marginBottom: '0.5rem' 
            }}>
              Rapid Deployment
            </h3>
            <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6' }}>
              Launch green infrastructure in minutes
            </p>
          </div>

          <div ref={card3?.ref} style={styles.card(card3?.offset || { x: 0, y: 0 })} className="morph-card">
            <div style={{ fontSize: '72px', marginBottom: '1rem' }}>🌟</div>
            <h3 style={{ 
              color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
              marginBottom: '0.5rem' 
            }}>
              Maximum Impact
            </h3>
            <p style={{ color: theme === 'light' ? '#6E6E73' : '#A1A1A6' }}>
              Amplify your environmental contribution
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const EnergyGlowSection = () => {
  const { theme } = useTheme();
  const { ref, isVisible, style } = useRevealAnimation({
    direction: 'up',
    distance: 80,
    duration: 1.2
  });

  const styles = {
    section: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
    },
    content: {
      textAlign: 'center',
      maxWidth: '800px',
    },
    title: {
      fontSize: '72px',
      fontWeight: '700',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, #00eaaf 0%, #00c49a 50%, #00846c 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    description: {
      fontSize: '24px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: 1.6,
      marginBottom: '3rem',
    },
    button: {
      padding: '1.25rem 3rem',
      fontSize: '18px',
      fontWeight: '600',
      color: '#FFFFFF',
      background: 'linear-gradient(135deg, #00eaaf, #00846c)',
      border: 'none',
      borderRadius: '980px',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
      boxShadow: '0 10px 30px rgba(0, 234, 175, 0.3)',
    },
  };

  return (
    <section style={styles.section}>
      <div ref={ref} style={{ ...styles.content, ...style }}>
        <h2 style={styles.title} className="quantum-glow breeze-effect">
          The Future is Green
        </h2>
        <p style={styles.description} className="fade-in-premium">
          Join the climate-tech revolution. Build a sustainable future with cutting-edge 
          technology that doesn't compromise on performance or planet.
        </p>
        <button 
          style={styles.button} 
          className="energy-glow premium-lift"
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-8px) scale(1.05)';
            e.target.style.boxShadow = '0 20px 50px rgba(0, 234, 175, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 10px 30px rgba(0, 234, 175, 0.3)';
          }}
        >
          Start Your Journey
        </button>
      </div>
    </section>
  );
};

export default AnimationShowcase;
