import React, { useState, useEffect, useRef } from 'react';
import Logo from './Logo.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { getTranslation } from '../translations/translations.js';
import { useScrollPosition } from '../hooks/useScrollPosition.js';
import GlobalSearch from './GlobalSearch.jsx';

const MegaMenuHeader = () => {
  const { language, toggleLanguage } = useLanguage();
  let theme = 'light';
  let toggleTheme = () => {};
  
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
    toggleTheme = themeContext.toggleTheme;
  } catch (e) {
    console.log('Theme context not available in MegaMenuHeader');
  }
  
  const t = (key) => getTranslation(language, key);
  const { isScrolled } = useScrollPosition(80);

  const [activeMenu, setActiveMenu] = useState(null);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [hoveredMobileItem, setHoveredMobileItem] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [subscribeModalOpen, setSubscribeModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleOpenSubscribeModal = () => setSubscribeModalOpen(true);
    window.addEventListener('open-subscribe-modal', handleOpenSubscribeModal);
    return () => window.removeEventListener('open-subscribe-modal', handleOpenSubscribeModal);
  }, []);

  const megaMenuContent = {
    platform: {
      title: t('nav.platform'),
      sections: [
        {
          title: language === 'de' ? 'Funktionen' : 'Features',
          links: [
            { label: language === 'de' ? 'Video-Streaming' : 'Video Streaming', href: '#platform-features' },
            { label: language === 'de' ? 'Cloud-Speicher' : 'Cloud Storage', href: '#platform-features' },
            { label: language === 'de' ? 'Analytics Dashboard' : 'Analytics Dashboard', href: '#platform-features' },
            { label: language === 'de' ? 'Content Management' : 'Content Management', href: '#platform-features' }
          ]
        },
        {
          title: language === 'de' ? 'Preise' : 'Pricing',
          links: [
            { label: language === 'de' ? 'Starter Plan' : 'Starter Plan', href: '#platform-pricing' },
            { label: language === 'de' ? 'Professional' : 'Professional', href: '#platform-pricing' },
            { label: language === 'de' ? 'Enterprise' : 'Enterprise', href: '#platform-pricing' },
            { label: language === 'de' ? 'Individuelle Lösung' : 'Custom Solutions', href: '#platform-pricing' }
          ]
        },
        {
          title: language === 'de' ? 'Integration' : 'Integration',
          links: [
            { label: 'API', href: '#platform-api' },
            { label: 'SDK', href: '#platform-api' },
            { label: language === 'de' ? 'Plugins' : 'Plugins', href: '#platform-api' },
            { label: language === 'de' ? 'Dokumentation' : 'Documentation', href: '#platform-api' }
          ]
        }
      ]
    },
    technology: {
      title: t('nav.technology'),
      sections: [
        {
          title: language === 'de' ? 'Grüne Technologie' : 'Green Technology',
          links: [
            { label: language === 'de' ? 'KI-Optimierung' : 'AI Optimization', href: '#technology-ai' },
            { label: language === 'de' ? 'Effiziente Kodierung' : 'Efficient Encoding', href: '#technology-ai' },
            { label: language === 'de' ? 'Energie & Streaming' : 'Energy & Streaming', href: '#energy-streaming' },
            { label: language === 'de' ? 'Edge Computing' : 'Edge Computing', href: '#technology-infrastructure' },
            { label: language === 'de' ? 'Rechenzentren' : 'Data Centers', href: '#technology-infrastructure' }
          ]
        },
        {
          title: language === 'de' ? 'Innovation' : 'Innovation',
          links: [
            { label: language === 'de' ? 'Forschung' : 'Research', href: '#technology-blockchain' },
            { label: language === 'de' ? 'Entwicklung' : 'Development', href: '#technology-ai' },
            { label: language === 'de' ? 'Patente' : 'Patents', href: '#technology-blockchain' },
            { label: language === 'de' ? 'Partnerschaften' : 'Partnerships', href: '#technology-blockchain' }
          ]
        },
        {
          title: language === 'de' ? 'Infrastruktur' : 'Infrastructure',
          links: [
            { label: language === 'de' ? 'Globales CDN' : 'Global CDN', href: '#technology-infrastructure' },
            { label: language === 'de' ? 'Sicherheit' : 'Security', href: '#technology-infrastructure' },
            { label: language === 'de' ? 'Skalierbarkeit' : 'Scalability', href: '#technology-infrastructure' },
            { label: language === 'de' ? 'Zuverlässigkeit' : 'Reliability', href: '#technology-infrastructure' }
          ]
        }
      ]
    },
    sustainability: {
      title: t('nav.sustainability'),
      sections: [
        {
          title: language === 'de' ? 'Unser Engagement' : 'Our Commitment',
          links: [
            { label: language === 'de' ? 'CO2-Neutralität' : 'Carbon Neutral', href: '#sustainability-commitment' },
            { label: language === 'de' ? 'Erneuerbare Energie' : 'Renewable Energy', href: '#sustainability-commitment' },
            { label: language === 'de' ? 'Grüne Infrastruktur' : 'Green Infrastructure', href: '#sustainability-commitment' },
            { label: language === 'de' ? 'Klimaziele' : 'Climate Goals', href: '#sustainability-commitment' }
          ]
        },
        {
          title: language === 'de' ? 'Impact' : 'Impact',
          links: [
            { label: language === 'de' ? 'CO2-Bilanz' : 'Carbon Footprint', href: '#sustainability-impact' },
            { label: language === 'de' ? 'Energieeinsparung' : 'Energy Savings', href: '#sustainability-impact' },
            { label: language === 'de' ? 'Umweltbericht' : 'Environmental Report', href: '#sustainability-impact' },
            { label: language === 'de' ? 'Zertifizierungen' : 'Certifications', href: '#sustainability-impact' }
          ]
        },
        {
          title: language === 'de' ? 'Partner' : 'Partners',
          links: [
            { label: language === 'de' ? 'Umweltorganisationen' : 'Environmental Orgs', href: '#sustainability-partners' },
            { label: language === 'de' ? 'Forschungsinstitute' : 'Research Institutes', href: '#sustainability-partners' },
            { label: language === 'de' ? 'Grüne Initiativen' : 'Green Initiatives', href: '#sustainability-partners' },
            { label: language === 'de' ? 'Prospektverteilung' : 'Prospect Delivery', href: '#prospect-delivery' },
            { label: language === 'de' ? 'Community' : 'Community', href: '#sustainability-partners' }
          ]
        }
      ]
    },
    creators: {
      title: t('nav.creators'),
      sections: [
        {
          title: language === 'de' ? 'Für Creator' : 'For Creators',
          links: [
            { label: language === 'de' ? 'Creator Studio' : 'Creator Studio', href: '#creators-program' },
            { label: language === 'de' ? 'Monetarisierung' : 'Monetization', href: '#creators-program' },
            { label: language === 'de' ? 'Analyse-Tools' : 'Analytics Tools', href: '#creators-resources' },
            { label: language === 'de' ? 'Wachstum' : 'Growth', href: '#creators-program' }
          ]
        },
        {
          title: language === 'de' ? 'Ressourcen' : 'Resources',
          links: [
            { label: language === 'de' ? 'Tutorials' : 'Tutorials', href: '#creators-resources' },
            { label: language === 'de' ? 'Best Practices' : 'Best Practices', href: '#creators-resources' },
            { label: language === 'de' ? 'Creator Community' : 'Creator Community', href: '#creators-resources' },
            { label: language === 'de' ? 'Support' : 'Support', href: '#creators-resources' }
          ]
        },
        {
          title: language === 'de' ? 'Programme' : 'Programs',
          links: [
            { label: language === 'de' ? 'Partner-Programm' : 'Partner Program', href: '#creators-program' },
            { label: language === 'de' ? 'Grants' : 'Grants', href: '#creators-program' },
            { label: language === 'de' ? 'Chancenkarte Deutschland' : 'Opportunity Card', href: '#opportunity-card' },
            { label: language === 'de' ? 'Ausbildung' : 'Education', href: '#creators-resources' },
            { label: language === 'de' ? 'Events' : 'Events', href: '#creators-program' }
          ]
        }
      ]
    },
    investors: {
      title: t('nav.investors'),
      sections: [
        {
          title: language === 'de' ? 'Investor Relations' : 'Investor Relations',
          links: [
            { label: language === 'de' ? 'Übersicht' : 'Overview', href: '#investors-relations' },
            { label: language === 'de' ? 'Finanzdaten' : 'Financial Data', href: '#investors-relations' },
            { label: language === 'de' ? 'Berichte' : 'Reports', href: '#investors-relations' },
            { label: language === 'de' ? 'Präsentationen' : 'Presentations', href: '#investors-relations' }
          ]
        },
        {
          title: language === 'de' ? 'Wachstum' : 'Growth',
          links: [
            { label: language === 'de' ? 'Marktchancen' : 'Market Opportunity', href: '#investors-growth' },
            { label: language === 'de' ? 'Expansion' : 'Expansion', href: '#investors-growth' },
            { label: language === 'de' ? 'Meilensteine' : 'Milestones', href: '#investors-growth' },
            { label: language === 'de' ? 'Zukunftspläne' : 'Future Plans', href: '#investors-growth' }
          ]
        },
        {
          title: language === 'de' ? 'Governance' : 'Governance',
          links: [
            { label: language === 'de' ? 'Führung' : 'Leadership', href: '#investors-governance' },
            { label: language === 'de' ? 'Vorstand' : 'Board', href: '#investors-governance' },
            { label: language === 'de' ? 'ESG' : 'ESG', href: '#investors-governance' },
            { label: language === 'de' ? 'Compliance' : 'Compliance', href: '#investors-governance' }
          ]
        }
      ]
    }
  };

  const mainMenuItems = [
    { id: 'platform', label: t('nav.platform'), hasDropdown: true },
    { id: 'technology', label: t('nav.technology'), hasDropdown: true },
    { id: 'sustainability', label: t('nav.sustainability'), hasDropdown: true },
    { id: 'creators', label: t('nav.creators'), hasDropdown: true },
    { id: 'investors', label: t('nav.investors'), hasDropdown: true },
    { id: 'about', label: t('nav.about'), href: '#about', hasDropdown: false },
    { id: 'contact', label: t('nav.contact'), href: '#contact', hasDropdown: false }
  ];

  const handleMenuClick = (menuId) => {
    if (isMobile) {
      setActiveMenu(activeMenu === menuId ? null : menuId);
    }
  };

  const handleMenuHover = (menuId) => {
    if (!isMobile && menuId) {
      setActiveMenu(menuId);
    }
  };

  const handleMenuLeave = () => {
    if (!isMobile) {
      setActiveMenu(null);
    }
  };

  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribing email:', email, 'Consent:', consent);
    setSubscribeModalOpen(false);
    setEmail('');
    setConsent(false);
  };

  const styles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: isScrolled
        ? (theme === 'light' ? 'rgba(240, 244, 247, 0.95)' : 'rgba(18, 18, 18, 0.95)')
        : (theme === 'light' ? 'rgba(240, 244, 247, 0.8)' : 'rgba(18, 18, 18, 0.8)'),
      backdropFilter: isScrolled ? 'saturate(180%) blur(24px)' : 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: isScrolled ? 'saturate(180%) blur(24px)' : 'saturate(180%) blur(20px)',
      borderBottom: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.1)'}`,
      boxShadow: isScrolled 
        ? (theme === 'light' ? '0 2px 8px rgba(0,0,0,0.04)' : '0 2px 8px rgba(0,0,0,0.2)')
        : 'none',
      transition: 'all 0.3s cubic-bezier(0.28, 0.11, 0.32, 1)',
      boxSizing: 'border-box',
      overflow: 'visible',
    },
    nav: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile 
        ? (isScrolled ? '0.5rem 1rem' : '0.75rem 1rem')
        : (isScrolled ? '0 1.5rem' : '0 1.5rem'),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: isScrolled ? (isMobile ? '52px' : '44px') : '48px',
      width: '100%',
      boxSizing: 'border-box',
      transition: 'height 0.3s cubic-bezier(0.28, 0.11, 0.32, 1), padding 0.3s cubic-bezier(0.28, 0.11, 0.32, 1)',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none',
      zIndex: 1001,
    },
    menuContainer: {
      display: isMobile ? 'none' : 'flex',
      gap: '2rem',
      alignItems: 'center',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    menuItem: {
      position: 'relative',
    },
    menuLink: (isHovered, isActive, hasDropdown) => ({
      fontSize: '12px',
      fontWeight: '400',
      color: isActive ? '#00eaaf' : (theme === 'light' ? '#1D1D1F' : '#F5F5F7'),
      textDecoration: 'none',
      opacity: (isHovered || isActive) ? 1 : 0.85,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      transition: 'opacity 0.3s cubic-bezier(0.28, 0.11, 0.32, 1)',
      padding: '12px 0',
      whiteSpace: 'nowrap',
    }),
    utilities: {
      display: 'flex',
      gap: '0.75rem',
      alignItems: 'center',
      zIndex: 1001,
    },
    toggleButton: (isHovered) => ({
      background: 'none',
      border: 'none',
      fontSize: '16px',
      cursor: 'pointer',
      padding: '0.5rem',
      minWidth: isMobile ? '44px' : 'auto',
      minHeight: isMobile ? '44px' : 'auto',
      opacity: isHovered ? 1 : 0.7,
      transform: isHovered ? 'scale(1.08)' : 'scale(1)',
      transition: 'all 0.3s cubic-bezier(0.28, 0.11, 0.32, 1)',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      WebkitTapHighlightColor: 'transparent',
    }),
    mobileMenuButton: {
      display: isMobile ? 'flex' : 'none',
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      padding: '0.5rem',
      minWidth: '44px',
      minHeight: '44px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: 0.85,
      WebkitTapHighlightColor: 'transparent',
      lineHeight: '1',
    },
    subscribeButton: (isHovered) => ({
      backgroundColor: isHovered ? '#00846c' : '#00eaaf',
      color: '#FFFFFF',
      border: 'none',
      padding: '0.4rem 1.2rem',
      borderRadius: '980px',
      fontSize: '12px',
      fontWeight: '500',
      cursor: 'pointer',
      transform: isHovered ? 'translateY(-1px)' : 'translateY(0)',
      boxShadow: isHovered ? '0 4px 12px rgba(0, 234, 175, 0.3)' : '0 2px 8px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }),
    megaMenu: (isOpen) => ({
      position: 'absolute',
      top: '48px',
      left: 0,
      right: 0,
      backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.98)' : 'rgba(25, 25, 25, 0.98)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderTop: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.1)'}`,
      boxShadow: theme === 'light' 
        ? '0 4px 24px rgba(0, 0, 0, 0.06), 0 0 0 0.5px rgba(0, 0, 0, 0.03)'
        : '0 4px 24px rgba(0, 0, 0, 0.4)',
      opacity: isOpen ? 1 : 0,
      transform: isOpen ? 'translateY(0)' : 'translateY(-8px)',
      pointerEvents: isOpen ? 'auto' : 'none',
      transition: 'all 0.35s cubic-bezier(0.28, 0.11, 0.32, 1)',
    }),
    megaMenuContent: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '3rem 1.5rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '3rem',
    },
    megaMenuSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: '600',
      color: theme === 'light' ? '#6E6E73' : '#86868B',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '0.5rem',
    },
    sectionLinks: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
    },
    sectionLink: (isHovered) => ({
      fontSize: '14px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textDecoration: 'none',
      opacity: isHovered ? 1 : 0.85,
      transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
      transition: 'all 0.25s cubic-bezier(0.28, 0.11, 0.32, 1)',
      cursor: 'pointer',
      display: 'inline-block',
    }),
    mobileMenuOverlay: {
      display: isMobile ? 'block' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: theme === 'light' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.5)',
      opacity: mobileMenuOpen ? 1 : 0,
      visibility: mobileMenuOpen ? 'visible' : 'hidden',
      transition: 'opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.35s',
      zIndex: 9998,
      pointerEvents: mobileMenuOpen ? 'auto' : 'none',
    },
    mobileMenu: {
      display: isMobile ? 'flex' : 'none',
      flexDirection: 'column',
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      maxHeight: '100vh',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
      opacity: mobileMenuOpen ? 1 : 0,
      transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      zIndex: 9999,
      overflowX: 'hidden',
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      margin: 0,
      padding: 0,
      visibility: mobileMenuOpen ? 'visible' : 'hidden',
    },
    mobileMenuHeader_Top: {
      position: 'sticky',
      top: 0,
      left: 0,
      right: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 1rem',
      minHeight: '64px',
      backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.98)' : 'rgba(18, 18, 18, 0.98)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'}`,
      zIndex: 10,
      boxSizing: 'border-box',
      width: '100%',
      gap: '1rem',
    },
    mobileMenuLogo: {
      display: 'flex',
      alignItems: 'center',
      flex: '0 1 auto',
      minWidth: 0,
      overflow: 'hidden',
    },
    mobileMenuTopActions: {
      display: 'flex',
      gap: '0.5rem',
      alignItems: 'center',
      flex: '0 0 auto',
      flexShrink: 0,
    },
    mobileCloseButton: {
      background: 'none',
      border: 'none',
      fontSize: '26px',
      cursor: 'pointer',
      padding: '0.5rem',
      minWidth: '44px',
      minHeight: '44px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      lineHeight: '1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      transition: 'background-color 0.2s',
      WebkitTapHighlightColor: 'transparent',
    },
    mobileSearchButton: {
      background: 'none',
      border: 'none',
      fontSize: '18px',
      cursor: 'pointer',
      padding: '0.5rem',
      minWidth: '44px',
      minHeight: '44px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      opacity: 0.7,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      transition: 'opacity 0.2s, background-color 0.2s',
      WebkitTapHighlightColor: 'transparent',
    },
    mobileMenuContent: {
      flex: 1,
      padding: '0',
      width: '100%',
      boxSizing: 'border-box',
    },
    mobileMenuItem: {
      borderBottom: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'}`,
      width: '100%',
      boxSizing: 'border-box',
    },
    mobileMenuHeader: (isActive) => ({
      padding: '1.125rem 1.25rem',
      fontSize: '20px',
      fontWeight: '600',
      color: isActive ? '#00eaaf' : (theme === 'light' ? '#1D1D1F' : '#F5F5F7'),
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      backgroundColor: 'transparent',
      transition: 'color 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.25s',
      textDecoration: 'none',
      minHeight: '60px',
      width: '100%',
      boxSizing: 'border-box',
      WebkitTapHighlightColor: 'transparent',
      userSelect: 'none',
      WebkitUserSelect: 'none',
    }),
    mobileMenuRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      boxSizing: 'border-box',
      minHeight: '60px',
      gap: '0.5rem',
    },
    mobileMenuTitleLink: (isHovered) => ({
      flex: 1,
      padding: '1.125rem 0 1.125rem 1.25rem',
      fontSize: '20px',
      fontWeight: '600',
      color: isHovered ? '#00eaaf' : (theme === 'light' ? '#1D1D1F' : '#F5F5F7'),
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'color 0.25s cubic-bezier(0.4, 0, 0.2, 1), transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
      display: 'flex',
      alignItems: 'center',
      minHeight: '60px',
      boxSizing: 'border-box',
      WebkitTapHighlightColor: 'transparent',
      userSelect: 'none',
      WebkitUserSelect: 'none',
    }),
    mobileMenuIconButton: (isActive) => ({
      flex: '0 0 auto',
      padding: '1.125rem 1.25rem',
      fontSize: '24px',
      color: isActive ? '#00eaaf' : (theme === 'light' ? '#86868B' : '#6E6E73'),
      fontWeight: '300',
      cursor: 'pointer',
      backgroundColor: 'transparent',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '60px',
      minHeight: '60px',
      transition: 'color 0.25s cubic-bezier(0.4, 0, 0.2, 1), transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      transform: isActive ? 'rotate(0deg)' : 'rotate(0deg)',
      lineHeight: '1',
      WebkitTapHighlightColor: 'transparent',
      boxSizing: 'border-box',
    }),
    mobileMenuIcon: (isActive) => ({
      fontSize: '22px',
      color: 'inherit',
      fontWeight: '300',
      transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
      lineHeight: '1',
      display: 'block',
    }),
    mobileSubMenu: (isOpen) => ({
      maxHeight: isOpen ? '1000px' : '0',
      overflow: 'hidden',
      transition: 'max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      width: '100%',
      boxSizing: 'border-box',
    }),
    mobileSubSection: {
      padding: '1rem 1.25rem',
      borderTop: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
      width: '100%',
      boxSizing: 'border-box',
    },
    mobileSubSectionTitle: {
      fontSize: '11px',
      fontWeight: '700',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      marginBottom: '0.875rem',
      textTransform: 'uppercase',
      letterSpacing: '0.8px',
    },
    mobileSubLink: {
      display: 'block',
      padding: '0.625rem 0',
      fontSize: '16px',
      fontWeight: '400',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textDecoration: 'none',
      transition: 'color 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      minHeight: '44px',
      display: 'flex',
      alignItems: 'center',
      WebkitTapHighlightColor: 'transparent',
    },
    mobileMenuFooter: {
      padding: '1.5rem 1.25rem',
      borderTop: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'}`,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      width: '100%',
      boxSizing: 'border-box',
      marginTop: 'auto',
    },
    mobileFooterText: {
      fontSize: '12px',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      textAlign: 'center',
      lineHeight: '1.4',
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      opacity: subscribeModalOpen ? 1 : 0,
      visibility: subscribeModalOpen ? 'visible' : 'hidden',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    },
    modalContent: {
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      padding: '2.5rem',
      borderRadius: '24px',
      width: '90%',
      maxWidth: '500px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'}`,
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
      transform: subscribeModalOpen ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      position: 'relative',
    },
    modalTitle: {
      fontSize: '24px',
      fontWeight: '600',
      marginBottom: '1.5rem',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textAlign: 'center',
    },
    subscribeForm: {
      display: 'flex',
      gap: '1rem',
      flexDirection: isMobile ? 'column' : 'row',
      marginBottom: '1rem',
    },
    consentContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      marginTop: '1rem',
      cursor: 'pointer',
    },
    checkbox: {
      width: '18px',
      height: '18px',
      borderRadius: '4px',
      accentColor: '#00eaaf',
      cursor: 'pointer',
    },
    consentText: {
      fontSize: '12px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      lineHeight: '1.4',
    },
    emailInput: {
      flex: 1,
      padding: '0.8rem 1.2rem',
      borderRadius: '12px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'}`,
      backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(255, 255, 255, 0.05)',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      fontSize: '14px',
      outline: 'none',
      transition: 'border-color 0.2s',
    },
    modalClose: {
      position: 'absolute',
      top: '1.2rem',
      right: '1.2rem',
      background: 'none',
      border: 'none',
      fontSize: '20px',
      color: theme === 'light' ? '#6E6E73' : '#86868B',
      cursor: 'pointer',
      opacity: 0.7,
      transition: 'opacity 0.2s',
    },
  };

  return (
    <>
      <header style={styles.header} ref={menuRef}>
        <nav style={styles.nav}>
          <a href="#home" style={styles.logo}>
            <Logo size="medium" variant="default" />
          </a>

          <ul style={styles.menuContainer}>
            {mainMenuItems.map((item, index) => (
              <li 
                key={item.id} 
                style={styles.menuItem}
                onMouseEnter={() => item.hasDropdown && handleMenuHover(item.id)}
                onMouseLeave={handleMenuLeave}
              >
                <a
                  href={item.href || `#${item.id}`}
                  style={styles.menuLink(
                    hoveredLink === index || activeMenu === item.id, 
                    window.location.hash === `#${item.id}`,
                    item.hasDropdown
                  )}
                  onMouseEnter={() => setHoveredLink(index)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={styles.utilities}>
            {!isMobile && (
              <button
                style={styles.subscribeButton(hoveredButton === 'subscribe')}
                onMouseEnter={() => setHoveredButton('subscribe')}
                onMouseLeave={() => setHoveredButton(null)}
                onClick={() => setSubscribeModalOpen(true)}
              >
                {t('nav.subscribe')}
              </button>
            )}
            {!isMobile && (
              <button
                onClick={() => setSearchOpen(true)}
                style={styles.toggleButton(hoveredButton === 'search')}
                title="Search (⌘K)"
                onMouseEnter={() => setHoveredButton('search')}
                onMouseLeave={() => setHoveredButton(null)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            )}
            <button
              onClick={toggleLanguage}
              style={styles.toggleButton(hoveredButton === 'lang')}
              title="Toggle Language"
              onMouseEnter={() => setHoveredButton('lang')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              {language === 'en' ? 'DE' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              style={styles.toggleButton(hoveredButton === 'theme')}
              title="Toggle Theme"
              onMouseEnter={() => setHoveredButton('theme')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button
              style={styles.mobileMenuButton}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </nav>
        
        <GlobalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

        {!isMobile && activeMenu && megaMenuContent[activeMenu] && (
          <div 
            style={styles.megaMenu(true)}
            onMouseEnter={() => handleMenuHover(activeMenu)}
            onMouseLeave={handleMenuLeave}
          >
            <div style={styles.megaMenuContent}>
              {megaMenuContent[activeMenu].sections.map((section, idx) => (
                <div key={idx} style={styles.megaMenuSection}>
                  <div style={styles.sectionTitle}>{section.title}</div>
                  <div style={styles.sectionLinks}>
                    {section.links.map((link, linkIdx) => (
                      <a
                        key={linkIdx}
                        href={link.href}
                        style={styles.sectionLink(hoveredLink === `${activeMenu}-${idx}-${linkIdx}`)}
                        onMouseEnter={() => setHoveredLink(`${activeMenu}-${idx}-${linkIdx}`)}
                        onMouseLeave={() => setHoveredLink(null)}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={styles.mobileMenuOverlay} onClick={() => setMobileMenuOpen(false)} />
        
        <div style={styles.mobileMenu}>
          <div style={styles.mobileMenuHeader_Top}>
            <div style={styles.mobileMenuLogo}>
              <Logo size="medium" variant="default" />
            </div>
            <div style={styles.mobileMenuTopActions}>
              <button
                style={styles.mobileSearchButton}
                onClick={(e) => {
                  e.stopPropagation();
                  setSearchOpen(true);
                }}
                title="Search"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
              <button
                onClick={toggleLanguage}
                style={styles.toggleButton(hoveredButton === 'lang-mobile')}
                title="Toggle Language"
                onMouseEnter={() => setHoveredButton('lang-mobile')}
                onMouseLeave={() => setHoveredButton(null)}
              >
                {language === 'en' ? 'DE' : 'EN'}
              </button>
              <button
                onClick={toggleTheme}
                style={styles.toggleButton(hoveredButton === 'theme-mobile')}
                title="Toggle Theme"
                onMouseEnter={() => setHoveredButton('theme-mobile')}
                onMouseLeave={() => setHoveredButton(null)}
              >
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
              <button
                style={styles.mobileCloseButton}
                onClick={() => setMobileMenuOpen(false)}
                title="Close Menu"
              >
                ✕
              </button>
            </div>
          </div>

          <div style={styles.mobileMenuContent}>
            {mainMenuItems.map((item) => (
              <div key={item.id} style={styles.mobileMenuItem}>
                {item.hasDropdown ? (
                  <>
                    <div style={styles.mobileMenuRow}>
                      <a
                        href={`#${item.id}`}
                        style={styles.mobileMenuTitleLink(hoveredMobileItem === item.id)}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setActiveMenu(null);
                          setHoveredMobileItem(null);
                        }}
                        onTouchStart={() => setHoveredMobileItem(item.id)}
                        onTouchEnd={() => setHoveredMobileItem(null)}
                        onMouseEnter={() => setHoveredMobileItem(item.id)}
                        onMouseLeave={() => setHoveredMobileItem(null)}
                      >
                        {item.label}
                      </a>
                      <button
                        style={styles.mobileMenuIconButton(activeMenu === item.id)}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuClick(item.id);
                        }}
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={activeMenu === item.id}
                      >
                        <span style={styles.mobileMenuIcon(activeMenu === item.id)}>
                          {activeMenu === item.id ? '−' : '+'}
                        </span>
                      </button>
                    </div>
                    <div style={styles.mobileSubMenu(activeMenu === item.id)}>
                      {megaMenuContent[item.id]?.sections.map((section, idx) => (
                        <div key={idx} style={styles.mobileSubSection}>
                          <div style={styles.mobileSubSectionTitle}>{section.title}</div>
                          {section.links.map((link, linkIdx) => (
                            <a
                              key={linkIdx}
                              href={link.href}
                              style={styles.mobileSubLink}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setActiveMenu(null);
                              }}
                              onMouseEnter={(e) => e.target.style.color = '#00eaaf'}
                              onMouseLeave={(e) => e.target.style.color = theme === 'light' ? '#1D1D1F' : '#F5F5F7'}
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <a
                    href={item.href || `#${item.id}`}
                    style={styles.mobileMenuHeader(false)}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setActiveMenu(null);
                    }}
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
            <div style={{ padding: '1.25rem' }}>
              <button
                style={{
                  ...styles.subscribeButton(hoveredButton === 'subscribe-mobile'),
                  width: '100%',
                  padding: '0.8rem 1.25rem',
                  fontSize: '16px',
                }}
                onMouseEnter={() => setHoveredButton('subscribe-mobile')}
                onMouseLeave={() => setHoveredButton(null)}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSubscribeModalOpen(true);
                }}
              >
                {t('nav.subscribe')}
              </button>
            </div>
          </div>

          <div style={styles.mobileMenuFooter}>
            <div style={styles.mobileFooterText}>
              © 2024 Zero-Carbon Platform
            </div>
            <div style={styles.mobileFooterText}>
              {language === 'de' ? 'Nachhaltige Video-Streaming-Plattform' : 'Sustainable Video Streaming Platform'}
            </div>
          </div>
        </div>
      </header>

      <div style={styles.modalOverlay} onClick={() => setSubscribeModalOpen(false)}>
        <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
          <button style={styles.modalClose} onClick={() => setSubscribeModalOpen(false)}>✕</button>
          <h3 style={styles.modalTitle}>{t('nav.subscribe')}</h3>
          <form style={styles.subscribeForm} onSubmit={handleSubscribeSubmit}>
            <input 
              type="email" 
              placeholder={t('nav.emailPlaceholder')} 
              style={styles.emailInput} 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
            <button 
              type="submit" 
              style={styles.subscribeButton(hoveredButton === 'modal-submit')}
              onMouseEnter={() => setHoveredButton('modal-submit')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              {t('nav.submit')}
            </button>
          </form>
          <label style={styles.consentContainer}>
            <input 
              type="checkbox" 
              style={styles.checkbox} 
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span style={styles.consentText}>
              {t('nav.newsletterConsent')}
            </span>
          </label>
        </div>
      </div>
    </>
  );
};

export default MegaMenuHeader;
