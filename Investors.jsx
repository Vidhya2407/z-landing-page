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

const Investors = () => {
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  return (
    <div style={{ minHeight: '100vh' }}>
      <Hero />
      <Opportunity />
      <Metrics />
      <CompanyTimeline />
      <Investment />
      <FinalCTA />
      <AppleFooter />
    </div>
  );
};

const Hero = () => {
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const [loaded, setLoaded] = useState(false);
  const [hoveredHeroBtn, setHoveredHeroBtn] = useState(false);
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
  
  const headline = t('investors.heroTitle');
  const subheadline = t('investors.heroSubtitle');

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
        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80" 
        alt="Investment"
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
          {t('investors.heroCta')}
        </button>
      </div>
    </section>
  );
};

const Opportunity = () => {
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const [ref, isVisible] = useScrollAnimation();
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

  const opportunities = [
    { icon: '🌍', title: t('investors.opportunity1Title'), description: t('investors.opportunity1Desc') },
    { icon: '🚀', title: t('investors.opportunity2Title'), description: t('investors.opportunity2Desc') },
    { icon: '💎', title: t('investors.opportunity3Title'), description: t('investors.opportunity3Desc') },
    { icon: '👥', title: t('investors.opportunity4Title'), description: t('investors.opportunity4Desc') },
    { icon: '📈', title: t('investors.opportunity5Title'), description: t('investors.opportunity5Desc') },
    { icon: '🏆', title: t('investors.opportunity6Title'), description: t('investors.opportunity6Desc') },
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
      fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px',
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
        <h2 style={styles.title}>{t('investors.opportunityTitle')}</h2>
        <div style={styles.grid}>
          {opportunities.map((opp, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
              }}
            >
              <div style={styles.icon}>{opp.icon}</div>
              <h3 style={styles.cardTitle}>{opp.title}</h3>
              <p style={styles.cardDescription}>{opp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Metrics = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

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
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
      gap: isMobile ? '2rem' : '3rem',
    },
    metric: {
      fontSize: isMobile ? '32px' : isTablet ? '44px' : '56px',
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
        <h2 style={styles.title}>{t('investors.metricsTitle')}</h2>
        <div style={styles.grid}>
          {[
            { metric: t('investors.metricsMetric1'), label: t('investors.metricsLabel1') },
            { metric: t('investors.metricsMetric2'), label: t('investors.metricsLabel2') },
            { metric: t('investors.metricsMetric3'), label: t('investors.metricsLabel3') },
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

const CompanyTimeline = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

  const milestones = [
    {
      year: t('about.milestone1Year'),
      event: t('about.milestone1Event'),
      desc: t('about.milestone1Desc')
    },
    {
      year: t('about.milestone2Year'),
      event: t('about.milestone2Event'),
      desc: t('about.milestone2Desc')
    },
    {
      year: t('about.milestone3Year'),
      event: t('about.milestone3Event'),
      desc: t('about.milestone3Desc')
    },
    {
      year: t('about.milestone4Year'),
      event: t('about.milestone4Event'),
      desc: t('about.milestone4Desc')
    },
    {
      year: t('about.milestone5Year'),
      event: t('about.milestone5Event'),
      desc: t('about.milestone5Desc')
    },
    {
      year: t('about.milestone6Year'),
      event: t('about.milestone6Event'),
      desc: t('about.milestone6Desc')
    }
  ];

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1000px',
      margin: '0 auto',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textAlign: 'center',
      marginBottom: '1rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    subtitle: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      textAlign: 'center',
      marginBottom: isMobile ? '3rem' : '4rem',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
    },
    timeline: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5rem',
    },
    item: {
      borderLeft: `3px solid ${theme === 'light' ? '#00eaaf' : '#00846c'}`,
      paddingLeft: '2rem',
    },
    year: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#00eaaf',
      marginBottom: '0.5rem',
    },
    event: {
      fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.75rem',
    },
    desc: {
      fontSize: isMobile ? '15px' : '17px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('about.journeyTitle')}</h2>
        <p style={styles.subtitle}>{language === 'en' ? 'From vision to global pioneer in sustainable digital transformation' : 'Von der Vision zum globalen Pionier in nachhaltiger digitaler Transformation'}</p>
        <div style={styles.timeline}>
          {milestones.map((m, i) => (
            <div 
              key={i} 
              style={{
                ...styles.item,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`,
              }}
            >
              <div style={styles.year}>{m.year}</div>
              <h3 style={styles.event}>{m.event}</h3>
              <p style={styles.desc}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Investment = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [hoveredInvestBtn, setHoveredInvestBtn] = useState(false);
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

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
      marginBottom: '2rem',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.95)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
    },
    button: (isHovered) => ({
      backgroundColor: isHovered ? '#00846c' : '#00eaaf',
      color: '#FFFFFF',
      border: 'none',
      padding: '0.875rem 2rem',
      borderRadius: '980px',
      fontSize: isMobile ? '15px' : '17px',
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
      <div style={styles.container}>
        <h2 style={styles.title}>{t('investors.investmentTitle')}</h2>
        <p style={styles.description}>
          {t('investors.investmentDesc')}
        </p>
        <button 
          style={styles.button(hoveredInvestBtn)}
          onMouseEnter={() => setHoveredInvestBtn(true)}
          onMouseLeave={() => setHoveredInvestBtn(false)}
        >
          {t('investors.investmentBtn')}
        </button>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [hoveredFinalBtn, setHoveredFinalBtn] = useState(false);
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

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
      fontSize: isMobile ? '17px' : '19px',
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
      <h2 style={styles.title}>{t('investors.investorsCtaTitle')}</h2>
      <button 
        style={styles.button(hoveredFinalBtn)}
        onMouseEnter={() => setHoveredFinalBtn(true)}
        onMouseLeave={() => setHoveredFinalBtn(false)}
      >
        {t('investors.investorsCtaBtn')}
      </button>
    </section>
  );
};

export default Investors;
