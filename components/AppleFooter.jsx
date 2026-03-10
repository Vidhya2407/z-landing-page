import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { getTranslation } from '../translations/translations.js';

const AppleFooter = () => {
  const { language, setLanguage } = useLanguage();
  const [hoveredLink, setHoveredLink] = useState(null);
  let theme = 'light';
  
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {
    console.log('Theme context not available in AppleFooter, using default light theme');
  }
  
  const t = (key) => getTranslation(language, key);

  const styles = {
    footer: {
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      padding: '3rem 2rem 2rem',
      borderTop: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '2.5rem',
      marginBottom: '2.5rem',
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
    },
    columnTitle: {
      fontSize: '13px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.5rem',
      letterSpacing: '-0.01em',
    },
    link: (isHovered, isActive) => ({
      fontSize: '13px',
      color: isActive ? '#00eaaf' : (theme === 'light' ? '#6E6E73' : '#A1A1A6'),
      textDecoration: 'none',
      cursor: 'pointer',
      opacity: (isHovered || isActive) ? 1 : 0.8,
      transform: isHovered ? 'translateX(2px)' : 'translateX(0)',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      display: 'inline-block',
      fontWeight: isActive ? '500' : '400',
    }),
    divider: {
      height: '1px',
      backgroundColor: theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)',
      marginBottom: '1.5rem',
    },
    bottom: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
    },
    copyright: {
      fontSize: '13px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
    },
    designed: {
      fontSize: '13px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
    },
  };

  const handleNavigation = (page) => {
    window.location.hash = page;
  };

  const currentHash = window.location.hash.replace('#', '');

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          <div style={styles.column}>
            <div style={styles.columnTitle}>{t('footer.productTitle')}</div>
            <a 
              style={styles.link(hoveredLink === 'platform', currentHash === 'platform')} 
              onClick={() => handleNavigation('platform')}
              onMouseEnter={() => setHoveredLink('platform')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.platform')}
            </a>
            <a 
              style={styles.link(hoveredLink === 'technology', currentHash === 'technology')} 
              onClick={() => handleNavigation('technology')}
              onMouseEnter={() => setHoveredLink('technology')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.technology')}
            </a>
            <a 
              style={styles.link(hoveredLink === 'sustainability', currentHash === 'sustainability')} 
              onClick={() => handleNavigation('sustainability')}
              onMouseEnter={() => setHoveredLink('sustainability')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.sustainability')}
            </a>
          </div>

          <div style={styles.column}>
            <div style={styles.columnTitle}>{t('footer.companyTitle')}</div>
            <a 
              style={styles.link(hoveredLink === 'about', currentHash === 'about')} 
              onClick={() => handleNavigation('about')}
              onMouseEnter={() => setHoveredLink('about')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.about')}
            </a>
            <a 
              style={styles.link(hoveredLink === 'investors', currentHash === 'investors')} 
              onClick={() => handleNavigation('investors')}
              onMouseEnter={() => setHoveredLink('investors')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.investors')}
            </a>
            <a 
              style={styles.link(hoveredLink === 'creators', currentHash === 'creators')} 
              onClick={() => handleNavigation('creators')}
              onMouseEnter={() => setHoveredLink('creators')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.creators')}
            </a>
          </div>

          <div style={styles.column}>
            <div style={styles.columnTitle}>{t('footer.resourcesTitle')}</div>
            <a 
              style={styles.link(hoveredLink === 'contact', currentHash === 'contact')} 
              onClick={() => handleNavigation('contact')}
              onMouseEnter={() => setHoveredLink('contact')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {t('nav.contact')}
            </a>
          </div>

          <div style={styles.column}>
            <div style={styles.columnTitle}>{t('footer.legalTitle')}</div>
            <a 
              style={styles.link(hoveredLink === 'imprint', currentHash === 'imprint')}
              onClick={() => handleNavigation('imprint')}
              onMouseEnter={() => setHoveredLink('imprint')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {language === 'de' ? 'Impressum' : 'Imprint'}
            </a>
            <a 
              style={styles.link(hoveredLink === 'privacy-policy', currentHash === 'privacy-policy')}
              onClick={() => handleNavigation('privacy-policy')}
              onMouseEnter={() => setHoveredLink('privacy-policy')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {language === 'de' ? 'Datenschutzerklärung' : 'Privacy Policy'}
            </a>
            <a 
              style={styles.link(hoveredLink === 'gdpr-compliance', currentHash === 'gdpr-compliance')}
              onClick={() => handleNavigation('gdpr-compliance')}
              onMouseEnter={() => setHoveredLink('gdpr-compliance')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {language === 'de' ? 'DSGVO-Konformität' : 'GDPR Compliance'}
            </a>
          </div>

          <div style={styles.column}>
            <div style={styles.columnTitle}>{t('footer.languageTitle')}</div>
            <a 
              style={styles.link(hoveredLink === 'en', language === 'en')}
              onClick={() => setLanguage('en')}
              onMouseEnter={() => setHoveredLink('en')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {language === 'en' ? 'English' : 'Englisch'}
            </a>
            <a 
              style={styles.link(hoveredLink === 'de', language === 'de')}
              onClick={() => setLanguage('de')}
              onMouseEnter={() => setHoveredLink('de')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {language === 'en' ? 'German' : 'Deutsch'}
            </a>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.bottom}>
          <div style={styles.copyright}>{t('footer.copyright')}</div>
          <div style={styles.designed}>{t('footer.designedIn')}</div>
        </div>
      </div>
    </footer>
  );
};

export default AppleFooter;
