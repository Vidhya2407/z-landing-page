import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const CreatorsResources = () => {
  const { language } = useLanguage();
  const [hoveredTool, setHoveredTool] = useState(null);
  const [hoveredGuide, setHoveredGuide] = useState(null);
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
        heroTitle: 'Creator Resources',
        heroSubtitle: 'Everything you need to succeed on our platform',
        tools: 'Creator Tools',
        tool1: 'Video Upload Studio',
        tool1Icon: '🎬',
        tool1Desc: 'Professional upload interface with automatic AI transcoding, thumbnail generation, and metadata optimization',
        tool2: 'Content Manager',
        tool2Icon: '📊',
        tool2Desc: 'Organize your library, schedule releases, manage playlists, and track performance across all content',
        tool3: 'Analytics Dashboard',
        tool3Icon: '📈',
        tool3Desc: 'Deep insights into audience demographics, watch time, engagement rates, carbon impact, and revenue streams',
        tool4: 'NFT Minting Platform',
        tool4Icon: '🎨',
        tool4Desc: 'One-click NFT creation for exclusive content with automatic smart contract deployment and marketplace listing',
        guides: 'Educational Guides',
        guide1: 'Sustainable Content Creation Best Practices',
        guide1Icon: '🌱',
        guide2: 'Maximizing Revenue with Green Tokens',
        guide2Icon: '🪙',
        guide3: 'Building Climate-Conscious Audience',
        guide3Icon: '👥',
        guide4: 'NFT Strategy for Creators',
        guide4Icon: '💎',
        guide5: 'SEO Optimization for Discoverability',
        guide5Icon: '🔍',
        guide6: 'Live Streaming with Zero Carbon Footprint',
        guide6Icon: '📹',
        community: 'Creator Community',
        communityIcon: '💬',
        communityDesc: 'Join 5,000+ creators in our Discord community. Share tips, collaborate on projects, get feedback, and network with sustainability-focused creators worldwide',
        support: 'Access comprehensive documentation, video tutorials, and 24/7 technical support'
      },
      de: {
        heroTitle: 'Creator-Ressourcen',
        heroSubtitle: 'Alles, was Sie zum Erfolg auf unserer Plattform benötigen',
        tools: 'Creator-Tools',
        tool1: 'Video-Upload-Studio',
        tool1Icon: '🎬',
        tool1Desc: 'Professionelle Upload-Schnittstelle mit automatischer KI-Transkodierung, Thumbnail-Generierung und Metadaten-Optimierung',
        tool2: 'Content-Manager',
        tool2Icon: '📊',
        tool2Desc: 'Organisieren Sie Ihre Bibliothek, planen Sie Veröffentlichungen, verwalten Sie Playlists und verfolgen Sie die Leistung aller Inhalte',
        tool3: 'Analytics-Dashboard',
        tool3Icon: '📈',
        tool3Desc: 'Tiefe Einblicke in Zielgruppendemografie, Wiedergabezeit, Engagement-Raten, CO₂-Wirkung und Einnahmequellen',
        tool4: 'NFT-Minting-Plattform',
        tool4Icon: '🎨',
        tool4Desc: 'NFT-Erstellung mit einem Klick für exklusive Inhalte mit automatischer Smart-Contract-Bereitstellung und Marktplatz-Listung',
        guides: 'Bildungsleitfäden',
        guide1: 'Best Practices für nachhaltige Content-Erstellung',
        guide1Icon: '🌱',
        guide2: 'Umsatzmaximierung mit Green-Tokens',
        guide2Icon: '🪙',
        guide3: 'Aufbau eines klimabewussten Publikums',
        guide3Icon: '👥',
        guide4: 'NFT-Strategie für Creator',
        guide4Icon: '💎',
        guide5: 'SEO-Optimierung für Auffindbarkeit',
        guide5Icon: '🔍',
        guide6: 'Live-Streaming mit null CO₂-Fußabdruck',
        guide6Icon: '📹',
        community: 'Creator-Community',
        communityIcon: '💬',
        communityDesc: 'Treten Sie 5.000+ Creators in unserer Discord-Community bei. Teilen Sie Tipps, arbeiten Sie an Projekten zusammen, erhalten Sie Feedback und vernetzen Sie sich mit nachhaltigkeitsorientierten Creators weltweit',
        support: 'Zugriff auf umfassende Dokumentation, Video-Tutorials und 24/7-technischen Support'
      }
    };
    return translations[language][key] || key;
  };

  const tools = [
    { title: t('tool1'), icon: t('tool1Icon'), desc: t('tool1Desc') },
    { title: t('tool2'), icon: t('tool2Icon'), desc: t('tool2Desc') },
    { title: t('tool3'), icon: t('tool3Icon'), desc: t('tool3Desc') },
    { title: t('tool4'), icon: t('tool4Icon'), desc: t('tool4Desc') }
  ];

  const guides = [
    { text: t('guide1'), icon: t('guide1Icon') },
    { text: t('guide2'), icon: t('guide2Icon') },
    { text: t('guide3'), icon: t('guide3Icon') },
    { text: t('guide4'), icon: t('guide4Icon') },
    { text: t('guide5'), icon: t('guide5Icon') },
    { text: t('guide6'), icon: t('guide6Icon') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(255, 232, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(42, 21, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop)',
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
        }}>{t('tools')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {tools.map((tool, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredTool(idx)}
              onMouseLeave={() => setHoveredTool(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: hoveredTool === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredTool === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredTool === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredTool === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '24px' }}>{tool.icon}</div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '16px'
              }}>{tool.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{tool.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('guides')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {guides.map((guide, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredGuide(idx)}
              onMouseLeave={() => setHoveredGuide(null)}
              style={{
                padding: '32px 40px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                boxShadow: hoveredGuide === idx
                  ? '0 12px 24px rgba(0, 234, 175, 0.12)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredGuide === idx ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
              }}
            >
              <div style={{ fontSize: '40px', flexShrink: 0 }}>{guide.icon}</div>
              <p style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                fontWeight: '500',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{guide.text}</p>
            </div>
          ))}
        </div>

        <div style={{
          backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
          borderRadius: '24px',
          padding: '60px 48px',
          textAlign: 'center',
          marginBottom: '80px'
        }}>
          <div style={{ fontSize: isMobile ? '36px' : isTablet ? '48px' : '64px', marginBottom: '24px' }}>{t('communityIcon')}</div>
          <h3 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#00eaaf',
            marginBottom: '24px'
          }}>{t('community')}</h3>
          <p style={{
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            lineHeight: '1.7',
            color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
            maxWidth: '800px',
            margin: '0 auto'
          }}>{t('communityDesc')}</p>
        </div>

        <div style={{
          textAlign: 'center',
          padding: '60px 40px',
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          fontStyle: 'italic'
        }}>{t('support')}</div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default CreatorsResources;
