import React, { useState, useEffect, useRef } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { getTranslation } from './translations/translations.js';
import domRobinsonImage from './About_page_pics/Dom_Robinson.jpeg';
import ingmarRentzhogImage from './About_page_pics/Ingmar_Rentzhog.jpeg';
import javierCavadaCaminoImage from './About_page_pics/Javier_Cavada_Camino.jpeg';
import jensOpitzImage from './About_page_pics/Jens_Optitz.jpeg';
import lubomilaJordanovaImage from './About_page_pics/Lubomila_Jordnava.jpeg';
import marcBuckleyImage from './About_page_pics/Marc_Buckely.jpeg';
import marcStoffelImage from './About_page_pics/Marc_Stoffel.jpeg';
import robertSeeligerImage from './About_page_pics/Robert_Seeliger.jpeg';
import vojtechVoseckyImage from './About_page_pics/Vojitech_Vosecky.jpeg';
import rajeshwarBachuImage from './Leadership_team/Rajeshwar_Bachu.jpeg';
import hermannArnoldImage from './Leadership_team/Hermann_Arnold.jpeg';
import guidoWestImage from './Leadership_team/Guido_west.jpeg';
import rohithVelishodImage from './Leadership_team/ROHITH_VELISHOD.jpeg';
import sandeepKandappareddygariImage from './Leadership_team/Sandeep_Kandappareddygari.jpeg';
import gopalJajalaImage from './Leadership_team/Gopal_Jajala.jpeg';
import vidhyaBushanImage from './Leadership_team/Vidhya_Bushan.png';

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

const About = () => {
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  return (
    <div style={{ minHeight: '100vh' }}>
      <Hero />
      <Mission />
      <Vision />
      <Timeline />
      <Values />
      <Team />
      <Advisors />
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
  
  const headline = t('about.heroTitle');
  const subheadline = t('about.heroSubtitle');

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
      lineHeight: '1.4',
    },
  };

  return (
    <section style={styles.hero}>
      <img 
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80" 
        alt="Team collaboration"
        style={styles.heroImage}
      />
      <div style={styles.heroOverlay}></div>
      <div style={styles.content}>
        <h1 style={styles.headline}>{headline}</h1>
        <p style={styles.subheadline}>{subheadline}</p>
      </div>
    </section>
  );
};

const Mission = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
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
      maxWidth: '1000px',
      margin: '0 auto',
      textAlign: 'center',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '2rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    text: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('about.missionTitle')}</h2>
        <p style={styles.text}>{t('about.missionText')}</p>
      </div>
    </section>
  );
};

const Vision = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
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
      maxWidth: '1000px',
      margin: '0 auto',
      textAlign: 'center',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '2rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    text: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('about.visionTitle')}</h2>
        <p style={styles.text}>{t('about.visionText')}</p>
      </div>
    </section>
  );
};

const Timeline = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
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
      marginBottom: isMobile ? '3rem' : '4rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    timeline: {
      display: 'flex',
      flexDirection: 'column',
      gap: isMobile ? '2rem' : '3rem',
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
      fontSize: '24px',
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

const Values = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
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

  const values = [
    {
      icon: '🌍',
      title: t('about.value1Title'),
      desc: t('about.value1Desc')
    },
    {
      icon: '💡',
      title: t('about.value2Title'),
      desc: t('about.value2Desc')
    },
    {
      icon: '🤝',
      title: t('about.value3Title'),
      desc: t('about.value3Desc')
    },
    {
      icon: '⚡',
      title: t('about.value4Title'),
      desc: t('about.value4Desc')
    },
    {
      icon: '🌱',
      title: t('about.value5Title'),
      desc: t('about.value5Desc')
    },
    {
      icon: '🔒',
      title: t('about.value6Title'),
      desc: t('about.value6Desc')
    }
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
    cardDesc: {
      fontSize: '15px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{t('about.valuesTitle')}</h2>
        <div style={styles.grid}>
          {values.map((v, i) => (
            <div 
              key={i} 
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`,
              }}
            >
              <div style={styles.icon}>{v.icon}</div>
              <h3 style={styles.cardTitle}>{v.title}</h3>
              <p style={styles.cardDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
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

  const team = language === 'de'
    ? [
        {
          name: 'Rajeshwar Bachu',
          role: 'Gründer & CEO',
          bio: 'Visionärer Unternehmer, der Zero-Carbon UG 2019 mit der Überzeugung gründete, dass Technologie und Unterhaltung nicht auf Kosten des Planeten gehen sollten. Führt den Vorstoß in nachhaltiger digitaler Transformation mit über 15 Jahren Erfahrung in Tech-Unternehmertum und Klimainnovation.',
          image: rajeshwarBachuImage
        },
        {
          name: 'Hermann Arnold',
          role: 'Investor',
          bio: 'Hermann Arnold ist ein österreichischer Unternehmer, Startup-Investor und Beiratsmitglied, bekannt für die Gründung und Unterstützung mehrerer Technologie- und Innovationsunternehmen. Er ist Mitgründer und ehemaliger CEO des Talent-Management-Softwareunternehmens umantis und hat außerdem Initiativen wie START Global und btov mitgegründet, wodurch er das europäische Startup-Ökosystem maßgeblich mitgeprägt hat.',
          image: hermannArnoldImage
        },
        {
          name: 'Guido West',
          role: 'CSO',
          bio: 'Guido West ist ein in Düsseldorf ansässiger Unternehmer und Berater mit Fokus auf die Unterstützung von Greentech-Startups bei globalen Vertriebs- und Fundraising-Strategien. Er ist CEO von Zeroland und arbeitet mit klimafokussierten Gründern daran, ihre Unternehmen international zu skalieren. Zudem studierte er an der Johns Hopkins University School of Advanced International Studies und vertiefte damit seinen Hintergrund in internationalem Geschäft und Politik.',
          image: guidoWestImage
        },
        {
          name: 'ROHITH VELISHOD',
          role: 'Technical Project Manager',
          bio: 'Engagierter Fachmann mit der Überzeugung, dass diszipliniertes Projektmanagement der wichtigste Motor für nachhaltige technische Innovation ist. Mit Schwerpunkt auf der Steuerung des gesamten Projektlebenszyklus von der Idee bis zum Launch bringt er eine nachweisliche Erfolgsbilanz bei der Umsetzung skalierbarer digitaler Lösungen und beim Aufbau vertrauensvoller, leistungsstarker Engineering-Umgebungen mit.',
          image: rohithVelishodImage
        },
        {
          name: 'Sandeep Kandappareddygari',
          role: 'Head of Human Resources and Operations',
          bio: 'Globaler HR- und Recruiting-Spezialist mit mehr als 15 Jahren Erfahrung in Europa, den USA und Indien. Experte für End-to-End-Rekrutierung, Talentmanagement und Führungskräfteentwicklung. Nachgewiesene Erfolge bei der Einstellung technischer und spezialisierter Talente sowie bei der Durchführung wirkungsvoller Trainingsprogramme. Engagiert darin, HR-Strategie mit Unternehmenswachstum zu verbinden und leistungsstarke Organisationen aufzubauen.',
          image: sandeepKandappareddygariImage
        },
        {
          name: 'Gopal Jajala',
          role: 'Simulation Engineer',
          bio: 'Strategischer Ingenieur mit der Philosophie, dass Präzision in der virtuellen Umgebung der Schlüssel zu Exzellenz in der realen Welt ist. Mit Schwerpunkt auf ANSYS-gestützter Optimierung bringt er eine nachweisliche Erfolgsbilanz bei der Lösung komplexer technischer Herausforderungen durch fortgeschrittene Simulation mit und hilft dem Team, intelligentere, effizientere und robustere technische Lösungen zu entwickeln.',
          image: gopalJajalaImage
        },
        {
          name: 'Vidhya Bushan',
          role: 'Full-Stack Developer',
          bio: 'Full-Stack-Entwicklerin mit 5 Jahren Erfahrung im Aufbau moderner Webanwendungen. Erfahren in Frontend- und Backend-Entwicklung mit starkem Fokus auf skalierbare, effiziente und benutzerfreundliche Lösungen.',
          image: vidhyaBushanImage
        },
      ]
    : [
        {
          name: 'Rajeshwar Bachu',
          role: 'Founder & CEO',
          bio: 'Visionary entrepreneur who founded Zero-Carbon UG in 2019 with the belief that technology and entertainment should not come at the expense of the planet. Leading the charge in sustainable digital transformation with over 15 years of experience in tech entrepreneurship and climate innovation.',
          image: rajeshwarBachuImage
        },
        {
          name: 'Hermann Arnold',
          role: 'Investor',
          bio: 'Hermann Arnold is an Austrian entrepreneur, startup investor, and board member known for founding and supporting multiple technology and innovation ventures. He is the co-founder and former CEO of the talent-management software company umantis and has also co-founded initiatives such as START Global and btov, contributing significantly to the European startup ecosystem.',
          image: hermannArnoldImage
        },
        {
          name: 'Guido West',
          role: 'CSO',
          bio: 'Guido West is a Dusseldorf-based entrepreneur and advisor focused on supporting greentech startups with global sales and fundraising strategies. He is the CEO of Zeroland and works with climate-focused founders to scale their businesses internationally. He also studied at Johns Hopkins University School of Advanced International Studies, strengthening his background in international business and policy.',
          image: guidoWestImage
        },
        {
          name: 'ROHITH VELISHOD',
          role: 'Technical Project Manager',
          bio: 'Dedicated professional driven by the conviction that disciplined project governance is the primary engine for sustainable technical innovation. Specializing in navigating the full project lifecycle from ideation to launch, they bring a proven track record of delivering scalable digital solutions and building high-trust, high-performing engineering environments.',
          image: rohithVelishodImage
        },
        {
          name: 'Sandeep Kandappareddygari',
          role: 'Head of Human Resources and Operations',
          bio: 'Global HR and Recruitment Specialist with 15+ years of experience across Europe, USA, and India. Expert in end-to-end recruitment, talent management, and leadership development. Proven success in hiring technical and specialist talent and delivering impactful training programs. Committed to aligning HR strategy with business growth and building high-performing organizations.',
          image: sandeepKandappareddygariImage
        },
        {
          name: 'Gopal Jajala',
          role: 'Simulation Engineer',
          bio: 'Strategic engineer who operates with the philosophy that precision in the virtual environment is the key to excellence in the physical world. Specializing in ANSYS-driven optimization, they bring a proven track record of solving intricate engineering challenges through advanced simulation, helping the team build smarter, more efficient, and more resilient technical solutions.',
          image: gopalJajalaImage
        },
        {
          name: 'Vidhya Bushan',
          role: 'Full-Stack Developer',
          bio: 'Full Stack Developer with 5 years of experience in building modern web applications. Experienced in both front-end and back-end development, with a strong focus on creating scalable, efficient, and user-friendly solutions.',
          image: vidhyaBushanImage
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
    header: {
      textAlign: 'center',
      marginBottom: isMobile ? '3rem' : '4rem',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.75rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    subtitle: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: isMobile ? '2rem' : '3rem',
    },
    card: {
      display: 'flex',
      gap: '2rem',
      padding: '2rem',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '16px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
    },
    imageContainer: {
      flexShrink: 0,
      width: '150px',
      height: '150px',
      borderRadius: '100%',
      overflow: 'hidden',
      backgroundColor: 'transparent',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '100%',
    },
    info: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    name: {
      fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.25rem',
    },
    role: {
      fontSize: '15px',
      color: '#00eaaf',
      marginBottom: '1rem',
      fontWeight: '500',
    },
    bio: {
      fontSize: '15px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>{t('about.teamTitle')}</h2>
          <p style={styles.subtitle}>{t('about.teamSubtitle')}</p>
        </div>
        <div style={styles.grid}>
          {team.map((member, i) => (
            <div 
              key={i} 
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`,
              }}
            >
              <div style={styles.imageContainer}>
                <img src={member.image} alt={member.name} style={styles.image} />
              </div>
              <div style={styles.info}>
                <div style={styles.name}>{member.name}</div>
                <div style={styles.role}>{member.role}</div>
                <div style={styles.bio}>{member.bio}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Advisors = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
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

  const advisors = [
    {
      name: t('about.advisor1Name'),
      role: t('about.advisor1Role'),
      bio: t('about.advisor1Bio'),
      image: domRobinsonImage,
    },
    {
      name: t('about.advisor2Name'),
      role: t('about.advisor2Role'),
      bio: t('about.advisor2Bio'),
      image: ingmarRentzhogImage,
    },
    {
      name: t('about.advisor3Name'),
      role: t('about.advisor3Role'),
      bio: t('about.advisor3Bio'),
      image: javierCavadaCaminoImage,
    },
    {
      name: t('about.advisor4Name'),
      role: t('about.advisor4Role'),
      bio: t('about.advisor4Bio'),
      image: jensOpitzImage,
    },
    {
      name: t('about.advisor5Name'),
      role: t('about.advisor5Role'),
      bio: t('about.advisor5Bio'),
      image: lubomilaJordanovaImage,
    },
    {
      name: t('about.advisor6Name'),
      role: t('about.advisor6Role'),
      bio: t('about.advisor6Bio'),
      image: marcBuckleyImage,
    },
    {
      name: t('about.advisor7Name'),
      role: t('about.advisor7Role'),
      bio: t('about.advisor7Bio'),
      image: marcStoffelImage,
    },
    {
      name: t('about.advisor8Name'),
      role: t('about.advisor8Role'),
      bio: t('about.advisor8Bio'),
      image: robertSeeligerImage,
    },
    {
      name: t('about.advisor9Name'),
      role: t('about.advisor9Role'),
      bio: t('about.advisor9Bio'),
      image: vojtechVoseckyImage,
    },
  ];

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#FFFFFF' : '#0B0B0C',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      marginBottom: isMobile ? '3rem' : '4rem',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.75rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    subtitle: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      maxWidth: '760px',
      margin: '0 auto',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: isMobile ? '2rem' : '3rem',
    },
    card: {
      display: 'flex',
      gap: '2rem',
      padding: '2rem',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '16px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
    },
    imageContainer: {
      flexShrink: 0,
      width: '150px',
      height: '150px',
      borderRadius: '100%',
      overflow: 'hidden',
      backgroundColor: 'transparent',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '100%',
    },
    info: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    name: {
      fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.25rem',
    },
    role: {
      fontSize: '15px',
      color: '#00eaaf',
      marginBottom: '1rem',
      fontWeight: '500',
    },
    bio: {
      fontSize: '15px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>{t('about.advisorsTitle')}</h2>
          <p style={styles.subtitle}>{t('about.advisorsSubtitle')}</p>
        </div>
        <div style={styles.grid}>
          {advisors.map((advisor, i) => (
            <div
              key={advisor.name}
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.08}s`,
              }}
            >
              <div style={styles.imageContainer}>
                <img src={advisor.image} alt={advisor.name} style={styles.image} />
              </div>
              <div style={styles.info}>
                <div style={styles.name}>{advisor.name}</div>
                <div style={styles.role}>{advisor.role}</div>
                <div style={styles.bio}>{advisor.bio}</div>
              </div>
            </div>
          ))}
        </div>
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
      <h2 style={styles.title}>{t('about.ctaTitle')}</h2>
      <button 
        style={styles.button(hoveredFinalBtn)}
        onMouseEnter={() => setHoveredFinalBtn(true)}
        onMouseLeave={() => setHoveredFinalBtn(false)}
      >
        {t('nav.getInTouch')}
      </button>
    </section>
  );
};

export default About;
