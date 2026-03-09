import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const AccessibilityControls = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);

  const text = {
    title: language === 'de' ? 'Barrierefreiheit' : 'Accessibility',
    fontSize: language === 'de' ? 'Schriftgröße' : 'Font Size',
    small: language === 'de' ? 'Klein' : 'Small',
    normal: language === 'de' ? 'Normal' : 'Normal',
    large: language === 'de' ? 'Groß' : 'Large',
    contrast: language === 'de' ? 'Hoher Kontrast' : 'High Contrast',
  };

  useEffect(() => {
    const savedFontSize = localStorage.getItem('fontSize') || 'normal';
    const savedContrast = localStorage.getItem('highContrast') === 'true';
    
    setFontSize(savedFontSize);
    setHighContrast(savedContrast);
    
    applyFontSize(savedFontSize);
    applyContrast(savedContrast);
  }, []);

  const applyFontSize = (size) => {
    const root = document.documentElement;
    switch(size) {
      case 'small':
        root.style.fontSize = '14px';
        break;
      case 'large':
        root.style.fontSize = '18px';
        break;
      default:
        root.style.fontSize = '16px';
    }
    localStorage.setItem('fontSize', size);
  };

  const applyContrast = (enabled) => {
    document.documentElement.setAttribute('data-high-contrast', enabled ? 'true' : 'false');
    localStorage.setItem('highContrast', enabled);
  };

  const handleFontSizeChange = (size) => {
    setFontSize(size);
    applyFontSize(size);
  };

  const handleContrastToggle = () => {
    const newValue = !highContrast;
    setHighContrast(newValue);
    applyContrast(newValue);
  };

  const styles = {
    container: {
      position: 'fixed',
      bottom: '2rem',
      left: '2rem',
      zIndex: 9997,
    },
    button: {
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      background: theme === 'light' 
        ? 'rgba(255, 255, 255, 0.98)' 
        : 'rgba(25, 25, 25, 0.98)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      border: `1px solid ${theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      cursor: 'pointer',
      boxShadow: theme === 'light'
        ? '0 4px 16px rgba(0, 0, 0, 0.1)'
        : '0 4px 16px rgba(0, 0, 0, 0.4)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      WebkitTapHighlightColor: 'transparent',
    },
    panel: {
      position: 'absolute',
      bottom: '70px',
      left: 0,
      minWidth: '280px',
      padding: '1.5rem',
      borderRadius: '16px',
      background: theme === 'light' 
        ? 'rgba(255, 255, 255, 0.98)' 
        : 'rgba(25, 25, 25, 0.98)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      boxShadow: theme === 'light'
        ? '0 8px 32px rgba(0, 0, 0, 0.12)'
        : '0 8px 32px rgba(0, 0, 0, 0.5)',
      display: isOpen ? 'flex' : 'none',
      flexDirection: 'column',
      gap: '1.25rem',
      opacity: isOpen ? 1 : 0,
      transform: isOpen ? 'translateY(0)' : 'translateY(10px)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    title: {
      fontSize: '16px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.5rem',
    },
    section: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
    },
    label: {
      fontSize: '13px',
      fontWeight: '500',
      color: theme === 'light' ? '#6E6E73' : '#86868B',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    buttonGroup: {
      display: 'flex',
      gap: '0.5rem',
    },
    sizeButton: (active) => ({
      flex: 1,
      padding: '0.625rem',
      borderRadius: '8px',
      border: active 
        ? '2px solid #00eaaf' 
        : `1px solid ${theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
      background: active 
        ? 'rgba(0, 234, 175, 0.08)' 
        : 'transparent',
      color: active ? '#00eaaf' : (theme === 'light' ? '#1D1D1F' : '#F5F5F7'),
      fontSize: '13px',
      fontWeight: active ? '600' : '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    }),
    toggle: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.875rem 1rem',
      borderRadius: '8px',
      background: theme === 'light' ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.05)',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    toggleText: {
      fontSize: '14px',
      fontWeight: '500',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
    },
    switch: {
      position: 'relative',
      width: '44px',
      height: '24px',
      borderRadius: '12px',
      background: highContrast ? '#00eaaf' : (theme === 'light' ? '#E5E5EA' : '#39393D'),
      transition: 'background 0.3s ease',
    },
    switchKnob: {
      position: 'absolute',
      top: '2px',
      left: highContrast ? '22px' : '2px',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      background: '#FFFFFF',
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
  };

  return (
    <div style={styles.container}>
      {isOpen && <div style={styles.panel}>
        <div style={styles.title}>{text.title}</div>
        
        <div style={styles.section}>
          <div style={styles.label}>{text.fontSize}</div>
          <div style={styles.buttonGroup}>
            <button 
              style={styles.sizeButton(fontSize === 'small')}
              onClick={() => handleFontSizeChange('small')}
            >
              {text.small}
            </button>
            <button 
              style={styles.sizeButton(fontSize === 'normal')}
              onClick={() => handleFontSizeChange('normal')}
            >
              {text.normal}
            </button>
            <button 
              style={styles.sizeButton(fontSize === 'large')}
              onClick={() => handleFontSizeChange('large')}
            >
              {text.large}
            </button>
          </div>
        </div>

        <div 
          style={styles.toggle}
          onClick={handleContrastToggle}
        >
          <span style={styles.toggleText}>{text.contrast}</span>
          <div style={styles.switch}>
            <div style={styles.switchKnob} />
          </div>
        </div>
      </div>}
      
      <button
        style={styles.button}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
        }}
        aria-label={text.title}
        title={text.title}
      >
        ♿
      </button>
    </div>
  );
};

export default AccessibilityControls;
