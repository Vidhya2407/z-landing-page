import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const GlobalSearch = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  const text = {
    placeholder: language === 'de' ? 'Suchen...' : 'Search...',
    noResults: language === 'de' ? 'Keine Ergebnisse gefunden' : 'No results found',
    pages: language === 'de' ? 'Seiten' : 'Pages',
    features: language === 'de' ? 'Funktionen' : 'Features',
  };

  const searchableContent = [
    { 
      title: language === 'de' ? 'Home' : 'Home', 
      href: '#home', 
      category: text.pages,
      keywords: ['zero-carbon', 'streaming', 'platform', 'sustainable', 'green']
    },
    { 
      title: language === 'de' ? 'Plattform' : 'Platform', 
      href: '#platform', 
      category: text.pages,
      keywords: ['features', 'pricing', 'api', 'sdk']
    },
    { 
      title: language === 'de' ? 'Funktionen' : 'Features', 
      href: '#platform-features', 
      category: text.features,
      keywords: ['video', 'streaming', 'analytics', 'dashboard']
    },
    { 
      title: language === 'de' ? 'Preise' : 'Pricing', 
      href: '#platform-pricing', 
      category: text.features,
      keywords: ['plans', 'pricing', 'enterprise', 'starter']
    },
    { 
      title: 'API', 
      href: '#platform-api', 
      category: text.features,
      keywords: ['api', 'sdk', 'integration', 'developer']
    },
    { 
      title: language === 'de' ? 'Technologie' : 'Technology', 
      href: '#technology', 
      category: text.pages,
      keywords: ['ai', 'blockchain', 'infrastructure', 'green tech']
    },
    { 
      title: 'AI', 
      href: '#technology-ai', 
      category: text.features,
      keywords: ['artificial intelligence', 'machine learning', 'optimization']
    },
    { 
      title: 'Blockchain', 
      href: '#technology-blockchain', 
      category: text.features,
      keywords: ['blockchain', 'decentralized', 'transparent']
    },
    { 
      title: language === 'de' ? 'Infrastruktur' : 'Infrastructure', 
      href: '#technology-infrastructure', 
      category: text.features,
      keywords: ['cdn', 'servers', 'data centers', 'edge']
    },
    { 
      title: language === 'de' ? 'Nachhaltigkeit' : 'Sustainability', 
      href: '#sustainability', 
      category: text.pages,
      keywords: ['carbon', 'green', 'environment', 'renewable']
    },
    { 
      title: language === 'de' ? 'Engagement' : 'Commitment', 
      href: '#sustainability-commitment', 
      category: text.features,
      keywords: ['commitment', 'goals', 'carbon neutral']
    },
    { 
      title: 'Impact', 
      href: '#sustainability-impact', 
      category: text.features,
      keywords: ['impact', 'metrics', 'carbon footprint', 'savings']
    },
    { 
      title: language === 'de' ? 'Partner' : 'Partners', 
      href: '#sustainability-partners', 
      category: text.features,
      keywords: ['partners', 'organizations', 'collaboration']
    },
    { 
      title: 'Creators', 
      href: '#creators', 
      category: text.pages,
      keywords: ['creators', 'content', 'monetization']
    },
    { 
      title: language === 'de' ? 'Programm' : 'Program', 
      href: '#creators-program', 
      category: text.features,
      keywords: ['program', 'grants', 'partnership']
    },
    { 
      title: language === 'de' ? 'Ressourcen' : 'Resources', 
      href: '#creators-resources', 
      category: text.features,
      keywords: ['resources', 'tutorials', 'documentation']
    },
    { 
      title: 'Investors', 
      href: '#investors', 
      category: text.pages,
      keywords: ['investors', 'financial', 'growth']
    },
    { 
      title: language === 'de' ? 'Beziehungen' : 'Relations', 
      href: '#investors-relations', 
      category: text.features,
      keywords: ['relations', 'reports', 'presentations']
    },
    { 
      title: language === 'de' ? 'Wachstum' : 'Growth', 
      href: '#investors-growth', 
      category: text.features,
      keywords: ['growth', 'market', 'expansion']
    },
    { 
      title: 'Governance', 
      href: '#investors-governance', 
      category: text.features,
      keywords: ['governance', 'leadership', 'board', 'esg']
    },
    { 
      title: language === 'de' ? 'Über uns' : 'About', 
      href: '#about', 
      category: text.pages,
      keywords: ['about', 'company', 'team', 'mission']
    },
    { 
      title: language === 'de' ? 'Kontakt' : 'Contact', 
      href: '#contact', 
      category: text.pages,
      keywords: ['contact', 'support', 'email', 'help']
    },
  ];

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = searchableContent.filter(item => 
      item.title.toLowerCase().includes(query) ||
      item.keywords.some(keyword => keyword.toLowerCase().includes(query))
    ).slice(0, 6);

    setResults(filtered);
  }, [searchQuery, language]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (!isOpen) {
          // Would open search
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: theme === 'light' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.7)',
      zIndex: 10000,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      padding: '10vh 1rem 1rem 1rem',
      animation: 'fadeIn 0.2s ease-out',
    },
    container: {
      width: '100%',
      maxWidth: '640px',
      background: theme === 'light' ? '#fff' : '#191919',
      borderRadius: '16px',
      boxShadow: theme === 'light' 
        ? '0 12px 48px rgba(0, 0, 0, 0.2)'
        : '0 12px 48px rgba(0, 0, 0, 0.6)',
      overflow: 'hidden',
      animation: 'scaleIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    searchBox: {
      display: 'flex',
      alignItems: 'center',
      padding: '1.25rem 1.5rem',
      borderBottom: `1px solid ${theme === 'light' ? '#E5E5EA' : '#39393D'}`,
    },
    icon: {
      fontSize: '20px',
      marginRight: '0.75rem',
      opacity: 0.5,
    },
    input: {
      flex: 1,
      border: 'none',
      outline: 'none',
      fontSize: '18px',
      fontWeight: '400',
      background: 'transparent',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
    },
    results: {
      maxHeight: '400px',
      overflowY: 'auto',
    },
    resultItem: {
      padding: '1rem 1.5rem',
      borderBottom: `0.5px solid ${theme === 'light' ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'}`,
      cursor: 'pointer',
      transition: 'background 0.2s ease',
      textDecoration: 'none',
      display: 'block',
    },
    resultTitle: {
      fontSize: '16px',
      fontWeight: '500',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.25rem',
    },
    resultCategory: {
      fontSize: '13px',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
    },
    noResults: {
      padding: '3rem 1.5rem',
      textAlign: 'center',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      fontSize: '15px',
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.container} onClick={(e) => e.stopPropagation()}>
        <div style={styles.searchBox}>
          <span style={styles.icon}>🔍</span>
          <input
            ref={inputRef}
            type="text"
            placeholder={text.placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.input}
          />
          <span style={{ opacity: 0.3, fontSize: '12px' }}>ESC</span>
        </div>
        
        {searchQuery && (
          <div style={styles.results}>
            {results.length > 0 ? (
              results.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  style={styles.resultItem}
                  onClick={onClose}
                  onMouseEnter={(e) => {
                    e.target.style.background = theme === 'light' 
                      ? 'rgba(0, 234, 175, 0.05)' 
                      : 'rgba(0, 234, 175, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                  }}
                >
                  <div style={styles.resultTitle}>{item.title}</div>
                  <div style={styles.resultCategory}>{item.category}</div>
                </a>
              ))
            ) : (
              <div style={styles.noResults}>{text.noResults}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalSearch;
