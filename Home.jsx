import React, { useState, useEffect, useRef } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { getTranslation } from './translations/translations.js';
import hacks42Logo from './LOGOS/42hacks logo.webp';
import bridgeForBillionsLogo from './LOGOS/bridge_for_billions.png';
import climateKicLogo from './LOGOS/climate_KIC.png';
import euTechChamberLogo from './LOGOS/European-tech-chamber-logo_0.png';
import fraunhoferLogo from './LOGOS/fraunhofer-vector-logo.png';
import greeningOfStreamingLogo from './LOGOS/Greening_of_Streaming.png';
import greentechAllianceLogo from './LOGOS/greentech-alliance-jobs_1666260313_cover.png';
import highviewPowerLogo from './LOGOS/Highview_Power_Trans.png';
import involvLogo from './LOGOS/Involv.jpg';
import leadersForClimateActionLogo from './LOGOS/leaders_for_climate_action.webp';
import lindeLogo from './LOGOS/Linde_plc_logo.png';
import timeForThePlanetLogo from './LOGOS/Logo-time-planet-b6f6724079b63c886d5fd14e3850482d54707f81f3cabe25e7eae48caf0c5cac_(1).png';
import projectTogetherLogo from './LOGOS/Logo_ProjectTogether_quadratisch-Profilbild_blau-weiss.png';
import villageCapitalLogo from './LOGOS/Village-Capital-Logo.png';
import weDontHaveTimeLogo from './LOGOS/we_dont_have_time.png';
import yaraLogo from './LOGOS/Yara_International_(emblem).png';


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

const Home = () => {
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {
    console.log('Theme context not available, using default light theme');
  }

  const styles = {
    container: {
      minHeight: '100vh',
    },
  };

  return (
    <div style={styles.container}>
      <Hero />
      <Metrics />
      <TechnologyShowcase />
      <FeatureStorytelling />
      <Simplicity />
      <ImpactVisualization />
      <Trust />
      <FinalCTA />
      <OurClients />
      <AppleFooter />
    </div>
  );
};

const Hero = () => {
  const { language } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const [hoveredPrimaryBtn, setHoveredPrimaryBtn] = useState(false);
  const [hoveredSecondaryBtn, setHoveredSecondaryBtn] = useState(false);
  const [hoveredSubscribeBtn, setHoveredSubscribeBtn] = useState(false);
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
  } catch (e) {
    console.log('Theme context not available in Hero');
  }

  const t = (key) => getTranslation(language, key);
  
  const headline = t('home.heroTitle');
  const subheadline = t('home.heroSubtitle');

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
      maxWidth: isMobile ? '100%' : isTablet ? '700px' : '800px',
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
      fontWeight: '400',
    },
    buttons: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: '1rem',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      maxWidth: isMobile ? '100%' : 'none',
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
      minWidth: isMobile ? '100%' : '220px',
      height: isMobile ? 'auto' : '52px',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
    }),
    secondaryButton: (isHovered) => ({
      background: isHovered ? 'rgba(0, 234, 175, 0.12)' : 'transparent',
      border: `2px solid ${isHovered ? 'rgba(0, 234, 175, 0.9)' : 'rgba(255, 255, 255, 0.5)'}`,
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      fontSize: isMobile ? '15px' : '17px',
      fontWeight: '500',
      cursor: 'pointer',
      textDecoration: 'none',
      padding: '0.875rem 2rem',
      borderRadius: '980px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.25rem',
      textShadow: theme === 'light' ? '0 1px 2px rgba(255, 255, 255, 0.8)' : '0 1px 2px rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      minWidth: isMobile ? '100%' : '220px',
      height: isMobile ? 'auto' : '52px',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
    }),
  };

  return (
    <section style={styles.hero}>
      <img 
        src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80" 
        alt="Green streaming technology"
        style={styles.heroImage}
      />
      <div style={styles.heroOverlay}></div>
      <div style={styles.content}>
        <h1 style={styles.headline}>{headline}</h1>
        <p style={styles.subheadline}>{subheadline}</p>
        <div style={styles.buttons}>
          <button 
            style={styles.primaryButton(hoveredPrimaryBtn)}
            onMouseEnter={() => setHoveredPrimaryBtn(true)}
            onMouseLeave={() => setHoveredPrimaryBtn(false)}
          >
            {t('home.heroPrimaryBtn')}
          </button>
          <a 
            href="#features" 
            style={styles.secondaryButton(hoveredSecondaryBtn)}
            onMouseEnter={() => setHoveredSecondaryBtn(true)}
            onMouseLeave={() => setHoveredSecondaryBtn(false)}
          >
            {t('home.heroSecondaryBtn')} →
          </a>
          <button 
            style={styles.primaryButton(hoveredSubscribeBtn)}
            onMouseEnter={() => setHoveredSubscribeBtn(true)}
            onMouseLeave={() => setHoveredSubscribeBtn(false)}
            onClick={() => window.dispatchEvent(new CustomEvent('open-subscribe-modal'))}
          >
            {t('nav.subscribe')}
          </button>
        </div>
      </div>
    </section>
  );
};

const Metrics = () => {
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

  const animationStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
  };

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
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: isMobile ? '3rem' : '4rem',
      textAlign: 'center',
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
      lineHeight: '1.4',
    },
  };

  return (
    <section ref={ref} style={{...styles.section, ...animationStyle}}>
      <div style={styles.container}>
        <div style={styles.grid}>
          <div>
            <div style={styles.metric}>30–50%</div>
            <div style={styles.label}>{t('home.metricsLabel1')}</div>
          </div>
          <div>
            <div style={styles.metric}>100%</div>
            <div style={styles.label}>{t('home.metricsLabel2')}</div>
          </div>
          <div>
            <div style={styles.metric}>Climate+</div>
            <div style={styles.label}>{t('home.metricsLabel3')}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TechnologyShowcase = () => {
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

  const features = [
    {
      icon: '⚡',
      title: t('home.techFeature1Title'),
      description: t('home.techFeature1Desc'),
    },
    {
      icon: '🔋',
      title: t('home.techFeature2Title'),
      description: t('home.techFeature2Desc'),
    },
    {
      icon: '♻️',
      title: t('home.techFeature3Title'),
      description: t('home.techFeature3Desc'),
    },
    {
      icon: '🌊',
      title: t('home.techFeature4Title'),
      description: t('home.techFeature4Desc'),
    },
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
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: '2rem',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('home.techTitle')}</h2>
        <div style={styles.grid}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                padding: '2rem',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                borderRadius: '16px',
                border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{
                fontSize: '21px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '0.75rem',
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: '15px',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
                lineHeight: '1.5',
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureStorytelling = () => {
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
    feature: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? '3rem' : isTablet ? '4rem' : '6rem',
      alignItems: 'start',
      marginBottom: isMobile ? '4rem' : isTablet ? '5rem' : '6rem',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    content: {},
    title: {
      fontSize: isMobile ? '28px' : isTablet ? '36px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      letterSpacing: '-0.015em',
    },
    description: {
      fontSize: isMobile ? '16px' : isTablet ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
    },
    visual: {
      width: '100%',
      height: isMobile ? '300px' : isTablet ? '350px' : '400px',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '72px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <div style={styles.feature}>
          <div style={styles.content}>
            <h2 style={styles.title}>{t('home.value1Title')}</h2>
            <p style={styles.description}>
              {t('home.value1Desc')}
            </p>
          </div>
          <div style={styles.visual}>
            <img 
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" 
              alt="AI Technology"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
            />
          </div>
        </div>

        <div style={styles.feature}>
          <div style={styles.visual}>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" 
              alt="Data Dashboard"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
            />
          </div>
          <div style={styles.content}>
            <h2 style={styles.title}>{t('home.value2Title')}</h2>
            <p style={styles.description}>
              {t('home.value2Desc')}
            </p>
          </div>
        </div>

        <div style={{ ...styles.feature, marginBottom: 0 }}>
          <div style={styles.content}>
            <h2 style={styles.title}>{t('home.value4Title')}</h2>
            <p style={styles.description}>
              {t('home.value4Desc')}
            </p>
          </div>
          <div style={styles.visual}>
            <img 
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80" 
              alt="Renewable Energy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Simplicity = () => {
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

  const cards = [
    {
      title: t('home.simplicity1Title'),
      description: t('home.simplicity1Desc'),
    },
    {
      title: t('home.simplicity2Title'),
      description: t('home.simplicity2Desc'),
    },
    {
      title: t('home.simplicity3Title'),
      description: t('home.simplicity3Desc'),
    },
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
        <h2 style={styles.title}>{t('home.simplicityTitle')}</h2>
        <div style={styles.grid}>
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`,
              }}
            >
              <h3 style={styles.cardTitle}>{card.title}</h3>
              <p style={styles.cardDescription}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ImpactVisualization = () => {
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
      gap: isMobile ? '2.5rem' : '3rem',
    },
    ring: {
      width: isMobile ? '140px' : '180px',
      height: isMobile ? '140px' : '180px',
      borderRadius: '50%',
      border: `${isMobile ? '10px' : '12px'} solid ${theme === 'light' ? '#E5E5EA' : '#2C2C2E'}`,
      borderTopColor: '#00eaaf',
      margin: '0 auto 1.5rem',
      transform: 'rotate(-90deg)',
    },
    metric: {
      fontSize: isMobile ? '28px' : '32px',
      fontWeight: '600',
      color: '#00eaaf',
      marginBottom: '0.5rem',
    },
    label: {
      fontSize: isMobile ? '14px' : '15px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
    },
  };

  const impacts = [
    { metric: t('home.impactViz1Metric'), label: t('home.impactViz1Label') },
    { metric: t('home.impactViz2Metric'), label: t('home.impactViz2Label') },
    { metric: t('home.impactViz3Metric'), label: t('home.impactViz3Label') },
  ];

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('home.impactVizTitle')}</h2>
        <div style={styles.grid}>
          {impacts.map((impact, index) => (
            <div
              key={index}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.2}s`,
              }}
            >
              <div style={styles.ring}></div>
              <div style={styles.metric}>{impact.metric}</div>
              <div style={styles.label}>{impact.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Trust = () => {
  const { language } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}
  
  const t = (key) => getTranslation(language, key);

  const styles = {
    section: {
      padding: '4rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      textAlign: 'center',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: isVisible ? 1 : 0,
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    text: {
      fontSize: '14px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <p style={styles.text}>
        {t('home.trustBadge')}
      </p>
    </section>
  );
};

const FinalCTA = () => {
  const { language } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();
  const [hoveredFinalBtn, setHoveredFinalBtn] = useState(false);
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

  const styles = {
    section: {
      padding: isMobile ? '5rem 1.5rem' : isTablet ? '6rem 2rem' : '8rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      textAlign: 'center',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    title: {
      fontSize: isMobile ? '36px' : isTablet ? '44px' : '56px',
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
      padding: isMobile ? '0.875rem 2rem' : '1rem 2.5rem',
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
      <h2 style={styles.title}>{t('home.ctaTitle')}</h2>
      <button 
        style={styles.button(hoveredFinalBtn)}
        onMouseEnter={() => setHoveredFinalBtn(true)}
        onMouseLeave={() => setHoveredFinalBtn(false)}
      >
        {t('home.ctaButton')}
      </button>
    </section>
  );
};

const OurClients = () => {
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

  const strategicPartners = [
    {
      nameKey: 'home.clientsLindeName',
      logo: lindeLogo,
      descriptionKey: 'home.clientsLindeDesc',
    },
    {
      nameKey: 'home.clientsHighviewPowerName',
      logo: highviewPowerLogo,
      descriptionKey: 'home.clientsHighviewPowerDesc',
    },
    {
      nameKey: 'home.clientsYaraName',
      logo: yaraLogo,
      descriptionKey: 'home.clientsYaraDesc',
    },
    {
      nameKey: 'home.clientsFraunhoferName',
      logo: fraunhoferLogo,
      descriptionKey: 'home.clientsFraunhoferDesc',
    },
    {
      nameKey: 'home.clientsGreeningOfStreamingName',
      logo: greeningOfStreamingLogo,
      descriptionKey: 'home.clientsGreeningOfStreamingDesc',
    },
  ];

  const clients = [
    {
      nameKey: 'home.clients42HacksName',
      logo: hacks42Logo,
      descriptionKey: 'home.clients42HacksDesc',
    },
    {
      nameKey: 'home.clientsLeadersForClimateActionName',
      logo: leadersForClimateActionLogo,
      needsDarkModeBadge: true,
      descriptionKey: 'home.clientsLeadersForClimateActionDesc',
    },
    {
      nameKey: 'home.clientsEuTechChamberName',
      logo: euTechChamberLogo,
      descriptionKey: 'home.clientsEuTechChamberDesc',
    },
    {
      nameKey: 'home.clientsGreentechAllianceName',
      logo: greentechAllianceLogo,
      needsDarkModeBadge: true,
      descriptionKey: 'home.clientsGreentechAllianceDesc',
    },
    {
      nameKey: 'home.clientsWeDontHaveTimeName',
      logo: weDontHaveTimeLogo,
      descriptionKey: 'home.clientsWeDontHaveTimeDesc',
    },
    {
      nameKey: 'home.clientsProjectTogetherName',
      logo: projectTogetherLogo,
      descriptionKey: 'home.clientsProjectTogetherDesc',
    },
    {
      nameKey: 'home.clientsTimeForThePlanetName',
      logo: timeForThePlanetLogo,
      descriptionKey: 'home.clientsTimeForThePlanetDesc',
    },
    {
      nameKey: 'home.clientsClimateKicEuName',
      logo: climateKicLogo,
      descriptionKey: 'home.clientsClimateKicEuDesc',
    },
    {
      nameKey: 'home.clientsBridgeForBillionsName',
      logo: bridgeForBillionsLogo,
      descriptionKey: 'home.clientsBridgeForBillionsDesc',
    },
    {
      nameKey: 'home.clientsInvolvName',
      logo: involvLogo,
      descriptionKey: 'home.clientsInvolvDesc',
    },
    {
      nameKey: 'home.clientsVillageCapitalName',
      logo: villageCapitalLogo,
      descriptionKey: 'home.clientsVillageCapitalDesc',
    },
  ];

  const styles = {
    section: {
      padding: isMobile ? '4rem 1rem' : isTablet ? '5rem 1.5rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F5F7FA' : '#0B0B0C',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
      fontWeight: '600',
      textAlign: isMobile ? 'left' : 'center',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.75rem',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    subtitle: {
      textAlign: isMobile ? 'left' : 'center',
      fontSize: isMobile ? '16px' : '18px',
      lineHeight: '1.5',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      marginBottom: isMobile ? '2rem' : '3rem',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
    },
    group: {
      marginTop: isMobile ? '2.5rem' : '3rem',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, minmax(0, 1fr))' : 'repeat(3, minmax(0, 1fr))',
      gap: '1.25rem',
    },
    card: {
      backgroundColor: theme === 'light' ? '#FFFFFF' : '#151518',
      border: `1px solid ${theme === 'light' ? '#E7E7ED' : '#2C2C30'}`,
      borderRadius: '18px',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      minHeight: '250px',
      boxShadow: theme === 'light' ? '0 10px 25px rgba(0, 0, 0, 0.06)' : 'none',
    },
    logoWrap: {
      width: '100%',
      height: '88px',
      borderRadius: '12px',
      backgroundColor: theme === 'light' ? '#F7F8FA' : '#1B1B1F',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0.75rem',
      boxSizing: 'border-box',
    },
    logoBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0.5rem 0.85rem',
      borderRadius: '10px',
      backgroundColor: '#FFFFFF',
      maxWidth: '100%',
      height: '100%',
      boxSizing: 'border-box',
    },
    logoInner: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      maxWidth: '100%',
      height: '100%',
    },
    logo: {
      height: '100%',
      maxHeight: '64px',
      maxWidth: '220px',
      width: 'auto',
      objectFit: 'contain',
    },
    name: {
      fontSize: '22px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      margin: 0,
      lineHeight: 1.25,
    },
    description: {
      margin: 0,
      color: theme === 'light' ? '#424245' : '#C9C9CD',
      fontSize: '15px',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <div style={styles.group}>
          <h2 style={styles.title}>{t('home.strategicPartnersTitle')}</h2>
          <p style={styles.subtitle}>{t('home.strategicPartnersSubtitle')}</p>
          <div style={styles.grid}>
            {strategicPartners.map((client, index) => (
              <article
                key={client.nameKey}
                style={{
                  ...styles.card,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.06}s`,
                }}
              >
                <div style={styles.logoWrap}>
                  <div style={theme === 'dark' && client.needsDarkModeBadge ? styles.logoBadge : styles.logoInner}>
                    <img src={client.logo} alt={`${t(client.nameKey)} logo`} style={styles.logo} loading="lazy" />
                  </div>
                </div>
                <h3 style={styles.name}>{t(client.nameKey)}</h3>
                <p style={styles.description}>{t(client.descriptionKey)}</p>
              </article>
            ))}
          </div>
        </div>
        <div style={styles.group}>
          <h2 style={styles.title}>{t('home.clientsTitle')}</h2>
          <p style={styles.subtitle}>{t('home.clientsSubtitle')}</p>
          <div style={styles.grid}>
            {clients.map((client, index) => (
              <article
                key={client.nameKey}
                style={{
                  ...styles.card,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${(index + strategicPartners.length) * 0.06}s`,
                }}
              >
                <div style={styles.logoWrap}>
                  <div style={theme === 'dark' && client.needsDarkModeBadge ? styles.logoBadge : styles.logoInner}>
                    <img src={client.logo} alt={`${t(client.nameKey)} logo`} style={styles.logo} loading="lazy" />
                  </div>
                </div>
                <h3 style={styles.name}>{t(client.nameKey)}</h3>
                <p style={styles.description}>{t(client.descriptionKey)}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

