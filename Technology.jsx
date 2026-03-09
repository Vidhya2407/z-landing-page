import React, { useState, useEffect, useRef } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { getTranslation } from './translations/translations.js';

const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};

const Technology = () => {
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  return (
    <div style={{ minHeight: '100vh' }}>
      <Hero />
      <TechStack />
      <AIOptimization />
      <GreenInfrastructure />
      <Performance />
      <FinalCTA />
      <AppleFooter />
    </div>
  );
};

const Hero = () => {
  const { language } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const [hoveredHeroBtn, setHoveredHeroBtn] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';
  
  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);
  
  const headline = t('technology.heroTitle');
  const subheadline = t('technology.heroSubtitle');

  const styles = {
    hero: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: isMobile ? '6rem 1rem 3rem' : isTablet ? '7rem 1.5rem 3.5rem' : '8rem 2rem 4rem',
      position: 'relative',
      overflow: 'hidden',
    },
    heroImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      zIndex: 0,
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'scale(1)' : 'scale(1.05)',
      transition: 'opacity 1.2s ease, transform 1.2s ease',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(11, 11, 12, 0.4)',
      backdropFilter: 'blur(2px)',
      zIndex: 1,
      transition: 'background-color 0.3s ease',
    },
    content: {
      maxWidth: isMobile ? '100%' : isTablet ? '700px' : '900px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
    },
    headline: {
      fontSize: isMobile ? '36px' : isTablet ? '48px' : '64px',
      fontWeight: '600',
      lineHeight: '1.08',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      letterSpacing: '-0.015em',
    },
    subheadline: {
      fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '2.5rem',
      lineHeight: '1.4',
    },
    primaryButton: (isHovered) => ({
      backgroundColor: isHovered ? '#00846c' : '#00eaaf',
      color: '#FFFFFF',
      border: 'none',
      padding: '0.875rem 2rem',
      borderRadius: '980px',
      fontSize: isMobile ? '15px' : '17px',
      fontWeight: '500',
      cursor: 'pointer',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
      boxShadow: isHovered ? '0 4px 12px rgba(0, 234, 175, 0.3)' : '0 2px 8px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      minWidth: isMobile ? '200px' : '180px',
      textAlign: 'center',
      whiteSpace: 'nowrap',
    }),
  };

  return (
    <section style={styles.hero}>
      <img 
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80" 
        alt="Technology"
        style={styles.heroImage}
      />
      <div style={styles.heroOverlay}></div>
      <div style={styles.content}>
        <h1 style={styles.headline}>{headline}</h1>
        <p style={styles.subheadline}>{subheadline}</p>
        <button 
          style={styles.primaryButton(hoveredHeroBtn)}
          onMouseEnter={() => setHoveredHeroBtn(true)}
          onMouseLeave={() => setHoveredHeroBtn(false)}
        >
          {t('technology.heroCta')}
        </button>
      </div>
    </section>
  );
};

const TechStack = () => {
  const { language } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

  const technologies = [
    { icon: '🤖', title: t('technology.tech1Title'), description: t('technology.tech1Desc') },
    { icon: '🔗', title: t('technology.tech2Title'), description: t('technology.tech2Desc') },
    { icon: '⚡', title: t('technology.tech3Title'), description: t('technology.tech3Desc') },
    { icon: '🔐', title: t('technology.tech4Title'), description: t('technology.tech4Desc') },
    { icon: '🌐', title: t('technology.tech5Title'), description: t('technology.tech5Desc') },
    { icon: '💾', title: t('technology.tech6Title'), description: t('technology.tech6Desc') },
  ];

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textAlign: 'center',
      marginBottom: isMobile ? '3rem' : '4rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
      gap: '2rem',
    },
    card: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      padding: '2.5rem 2rem',
      borderRadius: '16px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
      textAlign: 'center',
    },
    icon: {
      fontSize: '48px',
      marginBottom: '1rem',
    },
    cardTitle: {
      fontSize: '21px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.75rem',
    },
    cardDescription: {
      fontSize: '15px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('technology.sectionTitle')}</h2>
        <div style={styles.grid}>
          {technologies.map((tech, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
              }}
            >
              <div style={styles.icon}>{tech.icon}</div>
              <h3 style={styles.cardTitle}>{tech.title}</h3>
              <p style={styles.cardDescription}>{tech.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AIOptimization = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const t = (key) => getTranslation(language, key);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? '2rem' : '4rem',
      alignItems: 'center',
    },
    text: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    description: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
    },
    feature: {
      fontSize: '17px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      marginBottom: '0.75rem',
      paddingLeft: '1.5rem',
      position: 'relative',
    },
  };

  const features = [
    t('technology.aiFeature1'),
    t('technology.aiFeature2'),
    t('technology.aiFeature3'),
    t('technology.aiFeature4'),
    t('technology.aiFeature5'),
  ];

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <div>
          <h2 style={styles.text}>{t('technology.aiTitle')}</h2>
          <p style={styles.description}>
            {t('technology.aiDescription')}
          </p>
        </div>
        <div>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                ...styles.feature,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1 + 0.2}s`,
              }}
            >
              {feature}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GreenInfrastructure = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const t = (key) => getTranslation(language, key);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      textAlign: 'center',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: isMobile ? '3rem' : '4rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: isMobile ? '2rem' : '3rem',
    },
    metric: {
      fontSize: isMobile ? '40px' : isTablet ? '48px' : '56px',
      fontWeight: '600',
      color: '#00eaaf',
      marginBottom: '0.5rem',
      letterSpacing: '-0.02em',
    },
    label: {
      fontSize: isMobile ? '15px' : '17px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('technology.greenInfraTitle')}</h2>
        <div style={styles.grid}>
          {[
            { metric: '100%', label: t('technology.renewableEnergy') },
            { metric: '95%', label: t('technology.emissionReduction') },
            { metric: '24/7', label: t('technology.carbonMonitoring') },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`,
              }}
            >
              <div style={styles.metric}>{item.metric}</div>
              <div style={styles.label}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Performance = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const t = (key) => getTranslation(language, key);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1000px',
      margin: '0 auto',
      textAlign: 'center',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.95)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    description: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
      maxWidth: isMobile ? '100%' : '700px',
      margin: '0 auto',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.95)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('technology.performanceMeetsTitle')}</h2>
        <p style={styles.description}>
          {t('technology.performanceDesc')}
        </p>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [hoveredFinalBtn, setHoveredFinalBtn] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '6rem 2rem' : '8rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      textAlign: 'center',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '44px' : '56px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '2rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    button: (isHovered) => ({
      backgroundColor: isHovered ? '#00846c' : '#00eaaf',
      color: '#FFFFFF',
      border: 'none',
      padding: '1rem 2.5rem',
      borderRadius: '980px',
      fontSize: '19px',
      fontWeight: '500',
      cursor: 'pointer',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? (isHovered ? 'scale(1) translateY(-2px)' : 'scale(1) translateY(0)') : 'scale(0.95) translateY(0)',
      boxShadow: isHovered ? '0 4px 12px rgba(0, 234, 175, 0.3)' : 'none',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    }),
  };

  return (
    <section ref={ref} style={styles.section}>
      <h2 style={styles.title}>{t('technology.technologyCtaTitle')}</h2>
      <button 
        style={styles.button(hoveredFinalBtn)}
        onMouseEnter={() => setHoveredFinalBtn(true)}
        onMouseLeave={() => setHoveredFinalBtn(false)}
      >
        {t('technology.explorePlatform')}
      </button>
    </section>
  );
};

export default Technology;
