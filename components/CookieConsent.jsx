import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { getTranslation } from '../translations/translations.js';

const CookieConsent = () => {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    preference: false,
    marketing: false,
  });

  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      essential: true,
      analytics: true,
      preference: true,
      marketing: true,
    };
    saveConsent(allAccepted);
  };

  const handleDeclineOptional = () => {
    const essentialOnly = {
      essential: true,
      analytics: false,
      preference: false,
      marketing: false,
    };
    saveConsent(essentialOnly);
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  const saveConsent = (settings) => {
    localStorage.setItem('cookie-consent', JSON.stringify(settings));
    setIsVisible(false);
    console.log('Saved cookie preferences:', settings);
  };

  const togglePreference = (key) => {
    if (key === 'essential') return;
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!isVisible) return null;

  const styles = {
    overlay: {
      position: 'fixed',
      bottom: '24px',
      left: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      justifyContent: 'center',
    },
    container: {
      backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(28, 28, 30, 0.95)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      color: theme === 'light' ? '#1d1d1f' : '#f5f5f7',
      borderRadius: '24px',
      padding: '32px',
      maxWidth: '640px',
      width: '100%',
      boxShadow: theme === 'light' 
        ? '0 20px 60px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)' 
        : '0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.08)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Apple Icons", "Helvetica Neue", "Helvetica", "Arial", sans-serif',
    },
    title: {
      fontSize: '22px',
      fontWeight: '600',
      marginBottom: '16px',
      letterSpacing: '-0.01em',
    },
    description: {
      fontSize: '15px',
      lineHeight: '1.5',
      marginBottom: '28px',
      color: theme === 'light' ? '#424245' : '#a1a1a6',
    },
    buttonContainer: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
    },
    button: (type) => ({
      padding: '12px 24px',
      borderRadius: '14px',
      fontSize: '15px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      border: 'none',
      backgroundColor: type === 'primary' ? '#00eaaf' : (theme === 'light' ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.08)'),
      color: type === 'primary' ? '#000' : (theme === 'light' ? '#1d1d1f' : '#f5f5f7'),
      ':hover': {
        transform: 'scale(1.02)',
        backgroundColor: type === 'primary' ? '#00d69f' : (theme === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)'),
      }
    }),
    customizeSection: {
      marginTop: '28px',
      paddingTop: '28px',
      borderTop: `1px solid ${theme === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)'}`,
    },
    preferenceItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '20px',
      padding: '12px',
      borderRadius: '16px',
      backgroundColor: theme === 'light' ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.03)',
    },
    preferenceText: {
      flex: 1,
      marginRight: '16px',
    },
    preferenceTitle: {
      fontSize: '15px',
      fontWeight: '600',
      marginBottom: '4px',
    },
    preferenceDesc: {
      fontSize: '13px',
      color: theme === 'light' ? '#6e6e73' : '#86868b',
    },
    toggle: (active) => ({
      width: '44px',
      height: '24px',
      borderRadius: '12px',
      backgroundColor: active ? '#00eaaf' : (theme === 'light' ? '#d2d2d7' : '#424245'),
      position: 'relative',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      flexShrink: 0,
    }),
    toggleCircle: (active) => ({
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      backgroundColor: '#fff',
      position: 'absolute',
      top: '2px',
      left: active ? '22px' : '2px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
    }),
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <div style={styles.title}>{t('cookies.title')}</div>
        {!showCustomize && <div style={styles.description}>{t('cookies.description')}</div>}
        
        {!showCustomize ? (
          <div style={styles.buttonContainer}>
            <button 
              style={styles.button('primary')} 
              onClick={handleAcceptAll}
            >
              {t('cookies.acceptAll')}
            </button>
            <button 
              style={styles.button('secondary')} 
              onClick={() => setShowCustomize(true)}
            >
              {t('cookies.customize')}
            </button>
            <button 
              style={styles.button('secondary')} 
              onClick={handleDeclineOptional}
            >
              {t('cookies.declineAll')}
            </button>
          </div>
        ) : (
          <div style={styles.customizeSection}>
            {[
              { id: 'essential', label: t('cookies.essential'), desc: t('cookies.essentialDesc') },
              { id: 'analytics', label: t('cookies.analytics'), desc: t('cookies.analyticsDesc') },
              { id: 'preference', label: t('cookies.preference'), desc: t('cookies.preferenceDesc') },
              { id: 'marketing', label: t('cookies.marketing'), desc: t('cookies.marketingDesc') }
            ].map(item => (
              <div key={item.id} style={styles.preferenceItem}>
                <div style={styles.preferenceText}>
                  <div style={styles.preferenceTitle}>{item.label}</div>
                  <div style={styles.preferenceDesc}>{item.desc}</div>
                </div>
                <div 
                  style={styles.toggle(preferences[item.id])}
                  onClick={() => togglePreference(item.id)}
                >
                  <div style={styles.toggleCircle(preferences[item.id])} />
                </div>
              </div>
            ))}
            <div style={{ ...styles.buttonContainer, marginTop: '24px' }}>
              <button 
                style={styles.button('primary')} 
                onClick={handleSavePreferences}
              >
                {t('cookies.save')}
              </button>
              <button 
                style={styles.button('secondary')} 
                onClick={() => setShowCustomize(false)}
              >
                {language === 'de' ? 'Zurück' : 'Back'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
