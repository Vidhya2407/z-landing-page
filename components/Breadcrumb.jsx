import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const Breadcrumb = ({ currentPage }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  const breadcrumbMap = {
    'home': { label: language === 'de' ? 'Home' : 'Home', path: [] },
    'platform': { 
      label: language === 'de' ? 'Plattform' : 'Platform', 
      path: [{ label: 'Home', href: '#home' }] 
    },
    'platform-features': { 
      label: language === 'de' ? 'Funktionen' : 'Features', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Plattform' : 'Platform', href: '#platform' }
      ] 
    },
    'platform-pricing': { 
      label: language === 'de' ? 'Preise' : 'Pricing', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Plattform' : 'Platform', href: '#platform' }
      ] 
    },
    'platform-api': { 
      label: 'API', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Plattform' : 'Platform', href: '#platform' }
      ] 
    },
    'technology': { 
      label: language === 'de' ? 'Technologie' : 'Technology', 
      path: [{ label: 'Home', href: '#home' }] 
    },
    'technology-ai': { 
      label: 'AI', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Technologie' : 'Technology', href: '#technology' }
      ] 
    },
    'technology-blockchain': { 
      label: 'Blockchain', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Technologie' : 'Technology', href: '#technology' }
      ] 
    },
    'technology-infrastructure': { 
      label: language === 'de' ? 'Infrastruktur' : 'Infrastructure', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Technologie' : 'Technology', href: '#technology' }
      ] 
    },
    'sustainability': { 
      label: language === 'de' ? 'Nachhaltigkeit' : 'Sustainability', 
      path: [{ label: 'Home', href: '#home' }] 
    },
    'sustainability-commitment': { 
      label: language === 'de' ? 'Engagement' : 'Commitment', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Nachhaltigkeit' : 'Sustainability', href: '#sustainability' }
      ] 
    },
    'sustainability-impact': { 
      label: 'Impact', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Nachhaltigkeit' : 'Sustainability', href: '#sustainability' }
      ] 
    },
    'sustainability-partners': { 
      label: language === 'de' ? 'Partner' : 'Partners', 
      path: [
        { label: 'Home', href: '#home' },
        { label: language === 'de' ? 'Nachhaltigkeit' : 'Sustainability', href: '#sustainability' }
      ] 
    },
    'creators': { 
      label: 'Creators', 
      path: [{ label: 'Home', href: '#home' }] 
    },
    'creators-program': { 
      label: language === 'de' ? 'Programm' : 'Program', 
      path: [
        { label: 'Home', href: '#home' },
        { label: 'Creators', href: '#creators' }
      ] 
    },
    'creators-resources': { 
      label: language === 'de' ? 'Ressourcen' : 'Resources', 
      path: [
        { label: 'Home', href: '#home' },
        { label: 'Creators', href: '#creators' }
      ] 
    },
    'investors': { 
      label: 'Investors', 
      path: [{ label: 'Home', href: '#home' }] 
    },
    'investors-relations': { 
      label: language === 'de' ? 'Beziehungen' : 'Relations', 
      path: [
        { label: 'Home', href: '#home' },
        { label: 'Investors', href: '#investors' }
      ] 
    },
    'investors-growth': { 
      label: language === 'de' ? 'Wachstum' : 'Growth', 
      path: [
        { label: 'Home', href: '#home' },
        { label: 'Investors', href: '#investors' }
      ] 
    },
    'investors-governance': { 
      label: 'Governance', 
      path: [
        { label: 'Home', href: '#home' },
        { label: 'Investors', href: '#investors' }
      ] 
    },
  };

  const breadcrumb = breadcrumbMap[currentPage] || breadcrumbMap['home'];
  
  if (breadcrumb.path.length === 0) {
    return null;
  }

  const styles = {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.875rem 1.5rem',
      maxWidth: '1280px',
      margin: '0 auto',
      fontSize: '13px',
      color: theme === 'light' ? '#6E6E73' : '#86868B',
      backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(18, 18, 18, 0.8)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      borderBottom: `0.5px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
    },
    link: {
      color: theme === 'light' ? '#6E6E73' : '#86868B',
      textDecoration: 'none',
      transition: 'color 0.2s ease',
      cursor: 'pointer',
    },
    separator: {
      margin: '0 0.25rem',
      opacity: 0.5,
    },
    current: {
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      fontWeight: '500',
    },
  };

  return (
    <nav style={styles.container} aria-label="Breadcrumb">
      {breadcrumb.path.map((item, index) => (
        <React.Fragment key={index}>
          <a 
            href={item.href} 
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#00eaaf'}
            onMouseLeave={(e) => e.target.style.color = theme === 'light' ? '#6E6E73' : '#86868B'}
          >
            {item.label}
          </a>
          <span style={styles.separator}>›</span>
        </React.Fragment>
      ))}
      <span style={styles.current}>{breadcrumb.label}</span>
    </nav>
  );
};

export default Breadcrumb;
