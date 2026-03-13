import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import LiveChat from './LiveChat.jsx';

const FloatingHelpButton = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const text = {
    help: language === 'de' ? 'Hilfe' : 'Help',
    contact: language === 'de' ? 'Kontakt' : 'Contact',
    chat: language === 'de' ? 'Live Chat' : 'Live Chat',
    docs: language === 'de' ? 'Dokumentation' : 'Documentation',
    ecoAssistant: language === 'de' ? 'Eco Assistant' : 'Eco assistant',
    close: 'Close',
  };

  const styles = {
    container: {
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: 9997,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '0.75rem',
    },
    menu: {
      display: isExpanded ? 'flex' : 'none',
      flexDirection: 'column',
      gap: '0.5rem',
      marginBottom: '0.5rem',
      animation: isExpanded ? 'fadeInUp 0.3s ease-out forwards' : 'none',
    },
    menuItem: (index) => ({
      padding: '0.875rem 1.25rem',
      background: theme === 'light' 
        ? 'rgba(255, 255, 255, 0.98)' 
        : 'rgba(29, 29, 31, 0.98)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderRadius: '12px',
      boxShadow: theme === 'light'
        ? '0 4px 16px rgba(0, 0, 0, 0.1)'
        : '0 4px 16px rgba(0, 0, 0, 0.4)',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: 0,
      transform: 'translateY(10px)',
      animation: isExpanded ? `fadeInUp 0.3s ease-out ${index * 0.05}s forwards` : 'none',
      whiteSpace: 'nowrap',
    }),
    button: {
      minWidth: '56px',
      height: '56px',
      padding: '0 1.1rem',
      borderRadius: '999px',
      background: isHovered 
        ? 'linear-gradient(135deg, #00eaaf 0%, #00c49a 100%)'
        : 'linear-gradient(135deg, #00c49a 0%, #00846c 100%)',
      color: '#FFFFFF',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.35rem',
      fontSize: '15px',
      fontWeight: '600',
      whiteSpace: 'nowrap',
      cursor: 'pointer',
      boxShadow: isHovered
        ? '0 8px 24px rgba(0, 234, 175, 0.4), 0 0 0 4px rgba(0, 234, 175, 0.1)'
        : '0 4px 16px rgba(0, 132, 108, 0.3)',
      transform: isHovered || isExpanded ? 'scale(1.05)' : 'scale(1)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      WebkitTapHighlightColor: 'transparent',
    },
    badge: {
      position: 'absolute',
      top: '-4px',
      right: '-4px',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      background: '#FF3B30',
      color: '#fff',
      fontSize: '11px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(255, 59, 48, 0.4)',
      animation: 'pulse 2s ease-in-out infinite',
    },
  };

  const menuItems = [
    { icon: '💬', label: text.chat, action: 'chat' },
    { icon: '📧', label: text.contact, href: '#contact' },
    //{ icon: '📚', label: text.docs, href: '#platform-api' },
  ];

  const handleMenuItemClick = (item) => {
    if (item.action === 'chat') {
      setIsChatOpen(true);
      setIsExpanded(false);
    } else {
      setIsExpanded(false);
    }
  };

  return (
    <>
      <div style={styles.container}>
        {isExpanded && (
          <div style={styles.menu}>
            {menuItems.map((item, index) => (
              item.action ? (
                <div
                  key={index}
                  style={{...styles.menuItem(index), textDecoration: 'none'}}
                  onClick={() => handleMenuItemClick(item)}
                  onMouseEnter={(e) => {
                    e.target.style.background = theme === 'light' 
                      ? 'rgba(0, 234, 175, 0.08)' 
                      : 'rgba(0, 234, 175, 0.12)';
                    e.target.style.transform = 'translateX(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = theme === 'light' 
                      ? 'rgba(255, 255, 255, 0.98)' 
                      : 'rgba(29, 29, 31, 0.98)';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ) : (
                <a
                  key={index}
                  href={item.href}
                  style={styles.menuItem(index)}
                  onClick={() => handleMenuItemClick(item)}
                  onMouseEnter={(e) => {
                    e.target.style.background = theme === 'light' 
                      ? 'rgba(0, 234, 175, 0.08)' 
                      : 'rgba(0, 234, 175, 0.12)';
                    e.target.style.transform = 'translateX(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = theme === 'light' 
                      ? 'rgba(255, 255, 255, 0.98)' 
                      : 'rgba(29, 29, 31, 0.98)';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              )
            ))}
          </div>
        )}
        
        <button
          style={styles.button}
          onClick={() => setIsExpanded(!isExpanded)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label={text.help}
          title={text.help}
        >
          {isExpanded ? text.close : text.ecoAssistant}
          {!isExpanded && <span style={styles.badge}>2</span>}
        </button>
      </div>

      <LiveChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
};

export default FloatingHelpButton;
