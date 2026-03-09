import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const SustainabilityPartners = () => {
  const { language } = useLanguage();
  const [hoveredPartner, setHoveredPartner] = useState(null);
  const [hoveredCert, setHoveredCert] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const t = (key) => {
    const translations = {
      en: {
        heroTitle: 'Sustainability Partners',
        heroSubtitle: 'Collaborating with global leaders in climate action',
        renewable: 'Renewable Energy Partners',
        renewablePartner1: 'SolarGen Global - 75MW solar capacity across Europe and Asia',
        renewablePartner1Icon: '☀️',
        renewablePartner2: 'WindFlow Energy - 120MW wind power installations',
        renewablePartner2Icon: '💨',
        renewablePartner3: 'HydroTech Solutions - 45MW hydroelectric partnerships in 6 countries',
        renewablePartner3Icon: '💧',
        carbon: 'Carbon Offset & Climate Partners',
        carbonPartner1: 'Rainforest Alliance - Amazon reforestation and biodiversity protection',
        carbonPartner1Icon: '🌳',
        carbonPartner2: 'Ocean Cleanup Foundation - Marine plastic removal technology',
        carbonPartner2Icon: '🌊',
        carbonPartner3: 'Carbon Engineering - Direct air capture and carbon storage',
        carbonPartner3Icon: '🏭',
        carbonPartner4: 'Gold Standard Foundation - Verified carbon credit certification',
        carbonPartner4Icon: '🏆',
        tech: 'Technology & Innovation Partners',
        techPartner1: 'MIT Climate Lab - Research collaboration on AI climate optimization',
        techPartner1Icon: '🔬',
        techPartner2: 'Green Data Center Alliance - Sustainable infrastructure standards',
        techPartner2Icon: '🖥️',
        techPartner3: 'Polygon Network - Blockchain carbon marketplace infrastructure',
        techPartner3Icon: '⛓️',
        certification: 'Certifications & Verification',
        cert1: 'B Corporation Certified',
        cert1Icon: '✅',
        cert2: 'Carbon Neutral Certified (2023-Present)',
        cert2Icon: '🌿',
        cert3: 'ISO 14001 Environmental Management',
        cert3Icon: '📋',
        cert4: 'Gold Standard Carbon Credits',
        cert4Icon: '⭐',
        cert5: 'Science Based Targets Initiative (SBTi)',
        cert5Icon: '🎯',
        join: 'Interested in partnering with us?',
        joinButton: 'Contact Partnership Team'
      },
      de: {
        heroTitle: 'Nachhaltigkeitspartner',
        heroSubtitle: 'Zusammenarbeit mit globalen Führern im Klimaschutz',
        renewable: 'Partner für erneuerbare Energie',
        renewablePartner1: 'SolarGen Global - 75MW Solarkapazität in Europa und Asien',
        renewablePartner1Icon: '☀️',
        renewablePartner2: 'WindFlow Energy - 120MW Windkraft-Installationen',
        renewablePartner2Icon: '💨',
        renewablePartner3: 'HydroTech Solutions - 45MW Wasserkraft-Partnerschaften in 6 Ländern',
        renewablePartner3Icon: '💧',
        carbon: 'CO₂-Ausgleichs- und Klimapartner',
        carbonPartner1: 'Rainforest Alliance - Amazonas-Aufforstung und Biodiversitätsschutz',
        carbonPartner1Icon: '🌳',
        carbonPartner2: 'Ocean Cleanup Foundation - Technologie zur Entfernung von Meeresplastik',
        carbonPartner2Icon: '🌊',
        carbonPartner3: 'Carbon Engineering - Direct Air Capture und CO₂-Speicherung',
        carbonPartner3Icon: '🏭',
        carbonPartner4: 'Gold Standard Foundation - Verifizierte CO₂-Zertifikatszertifizierung',
        carbonPartner4Icon: '🏆',
        tech: 'Technologie- und Innovationspartner',
        techPartner1: 'MIT Climate Lab - Forschungskooperation zur KI-Klimaoptimierung',
        techPartner1Icon: '🔬',
        techPartner2: 'Green Data Center Alliance - Standards für nachhaltige Infrastruktur',
        techPartner2Icon: '🖥️',
        techPartner3: 'Polygon Network - Blockchain-CO₂-Marktplatz-Infrastruktur',
        techPartner3Icon: '⛓️',
        certification: 'Zertifizierungen & Verifizierung',
        cert1: 'B Corporation zertifiziert',
        cert1Icon: '✅',
        cert2: 'Klimaneutral zertifiziert (2023-Gegenwart)',
        cert2Icon: '🌿',
        cert3: 'ISO 14001 Umweltmanagement',
        cert3Icon: '📋',
        cert4: 'Gold Standard CO₂-Zertifikate',
        cert4Icon: '⭐',
        cert5: 'Science Based Targets Initiative (SBTi)',
        cert5Icon: '🎯',
        join: 'Interessiert an einer Partnerschaft mit uns?',
        joinButton: 'Partnerschaftsteam kontaktieren'
      }
    };
    return translations[language][key] || key;
  };

  const renewablePartners = [
    { text: t('renewablePartner1'), icon: t('renewablePartner1Icon') },
    { text: t('renewablePartner2'), icon: t('renewablePartner2Icon') },
    { text: t('renewablePartner3'), icon: t('renewablePartner3Icon') }
  ];

  const carbonPartners = [
    { text: t('carbonPartner1'), icon: t('carbonPartner1Icon') },
    { text: t('carbonPartner2'), icon: t('carbonPartner2Icon') },
    { text: t('carbonPartner3'), icon: t('carbonPartner3Icon') },
    { text: t('carbonPartner4'), icon: t('carbonPartner4Icon') }
  ];

  const techPartners = [
    { text: t('techPartner1'), icon: t('techPartner1Icon') },
    { text: t('techPartner2'), icon: t('techPartner2Icon') },
    { text: t('techPartner3'), icon: t('techPartner3Icon') }
  ];

  const certifications = [
    { text: t('cert1'), icon: t('cert1Icon') },
    { text: t('cert2'), icon: t('cert2Icon') },
    { text: t('cert3'), icon: t('cert3Icon') },
    { text: t('cert4'), icon: t('cert4Icon') },
    { text: t('cert5'), icon: t('cert5Icon') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(232, 245, 242, 0.95) 0%, rgba(200, 237, 227, 0.95) 100%), url(https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1887&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(14, 40, 32, 0.95) 0%, rgba(8, 61, 47, 0.95) 100%), url(https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1887&auto=format&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <h1 style={{
          fontSize: isMobile ? '36px' : isTablet ? '48px' : '64px',
          fontWeight: '700',
          color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
          marginBottom: '20px',
          letterSpacing: '-0.5px'
        }}>{t('heroTitle')}</h1>
        <p style={{
          fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
        }}>{t('heroSubtitle')}</p>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: isMobile ? '60px auto' : isTablet ? '80px auto' : '100px auto',
        padding: isMobile ? '0 20px' : '0 40px'
      }}>
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('renewable')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {renewablePartners.map((partner, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredPartner(`renewable-${idx}`)}
              onMouseLeave={() => setHoveredPartner(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
                backdropFilter: hoveredPartner === `renewable-${idx}` ? 'blur(20px)' : 'none',
                boxShadow: hoveredPartner === `renewable-${idx}`
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredPartner === `renewable-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredPartner === `renewable-${idx}` ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '24px' }}>{partner.icon}</div>
              <p style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{partner.text}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('carbon')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {carbonPartners.map((partner, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredPartner(`carbon-${idx}`)}
              onMouseLeave={() => setHoveredPartner(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
                backdropFilter: hoveredPartner === `carbon-${idx}` ? 'blur(20px)' : 'none',
                boxShadow: hoveredPartner === `carbon-${idx}`
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredPartner === `carbon-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredPartner === `carbon-${idx}` ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '24px' }}>{partner.icon}</div>
              <p style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{partner.text}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('tech')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {techPartners.map((partner, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredPartner(`tech-${idx}`)}
              onMouseLeave={() => setHoveredPartner(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
                backdropFilter: hoveredPartner === `tech-${idx}` ? 'blur(20px)' : 'none',
                boxShadow: hoveredPartner === `tech-${idx}`
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredPartner === `tech-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredPartner === `tech-${idx}` ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '24px' }}>{partner.icon}</div>
              <p style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{partner.text}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('certification')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCert(idx)}
              onMouseLeave={() => setHoveredCert(null)}
              style={{
                textAlign: 'center',
                padding: '40px 32px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
                boxShadow: hoveredCert === idx
                  ? '0 12px 24px rgba(0, 234, 175, 0.12)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredCert === idx ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '16px' }}>{cert.icon}</div>
              <p style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#00eaaf'
              }}>{cert.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        padding: '100px 40px',
        backgroundColor: theme === 'light' ? '#ffffff' : '#15181D'
      }}>
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
          marginBottom: '40px'
        }}>{t('join')}</h2>
        <button style={{
          backgroundColor: '#00eaaf',
          color: '#FFFFFF',
          border: 'none',
          padding: '20px 50px',
          borderRadius: '980px',
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(255, 255, 255, 0.3)',
          transition: 'transform 0.2s ease'
        }}>{t('joinButton')}</button>
      </div>

      <AppleFooter />
    </div>
  );
};

export default SustainabilityPartners;
