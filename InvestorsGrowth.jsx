import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const InvestorsGrowth = () => {
  const { language } = useLanguage();
  const [hoveredStream, setHoveredStream] = useState(null);
  const [hoveredTarget, setHoveredTarget] = useState(null);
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
        heroTitle: 'Growth Strategy',
        heroSubtitle: 'Scaling sustainable streaming globally',
        heroDescription: 'Positioned to capture the €120B sustainable streaming market',
        
        market: 'Market Opportunity',
        marketIcon: '🌐',
        marketDesc: 'The global streaming market is valued at €120B annually with 87% of users expressing concern about digital carbon footprints. Zero-Carbon addresses this €104B sustainability-conscious segment with first-mover advantage in carbon-negative streaming technology',
        
        expansion: 'Geographic Expansion',
        expansionIcon: '🗺️',
        expansionDesc: 'Currently operating in 45 countries across Europe, North America, and Asia. Target: 100 countries by Q4 2025 with strategic focus on Nordic markets (highest sustainability awareness) and emerging Asian markets (fastest digital growth). Partnerships with local renewable energy providers in each region',
        
        revenue: 'Revenue Streams',
        stream1: 'Subscription Revenue',
        stream1Icon: '💳',
        stream1Percent: '65%',
        stream1Desc: 'Tiered pricing from €9.99-€19.99/month with 89% retention rate and projected 320% growth in 2025. Premium subscribers pay for ad-free experience and 8K streaming',
        
        stream2: 'Carbon Credit Trading',
        stream2Icon: '🪙',
        stream2Percent: '20%',
        stream2Desc: 'Blockchain marketplace generating €2.5M quarterly with 450% YoY growth as corporate demand surges for verified carbon offsets. B2B sales to Fortune 500 companies',
        
        stream3: 'Creator Revenue Share',
        stream3Icon: '🎬',
        stream3Percent: '10%',
        stream3Desc: 'Platform fees from creator earnings with 5,000+ active creators producing 50,000+ hours of content. NFT marketplace takes 3% commission',
        
        stream4: 'Eco-Brand Partnerships',
        stream4Icon: '🤝',
        stream4Percent: '5%',
        stream4Desc: 'Exclusive advertising partnerships with sustainability-certified brands at premium CPM rates (+250% vs. industry average). Certified green advertising only',
        
        targets: '2025 Growth Targets',
        target1Value: '5M',
        target1Label: 'Active Users',
        target1Detail: '+78% increase from 2024',
        target1Icon: '👥',
        
        target2Value: '€42M',
        target2Label: 'Annual Revenue',
        target2Detail: '+235% growth YoY',
        target2Icon: '💰',
        
        target3Value: '100',
        target3Label: 'Countries Served',
        target3Detail: 'Global expansion',
        target3Icon: '🌍',
        
        target4Value: '15K',
        target4Label: 'Active Creators',
        target4Detail: '3x creator growth',
        target4Icon: '✨',
        
        competitive: 'Competitive Advantages',
        advantage1: 'Only carbon-negative streaming platform globally',
        advantage1Icon: '🌱',
        advantage2: 'Proprietary AI reduces bandwidth costs by 40%',
        advantage2Icon: '🤖',
        advantage3: 'First-mover in blockchain carbon marketplace',
        advantage3Icon: '⛓️',
        advantage4: 'Strategic partnerships with renewable energy providers',
        advantage4Icon: '⚡',
        advantage5: 'B Corp certification and regulatory compliance advantage',
        advantage5Icon: '📜',
        
        cta: 'Invest in the future of sustainable entertainment',
        ctaButton: 'Schedule Investor Call',
        learnMore: 'Download Growth Strategy Deck'
      },
      de: {
        heroTitle: 'Wachstumsstrategie',
        heroSubtitle: 'Skalierung nachhaltigen Streamings weltweit',
        heroDescription: 'Positioniert zur Eroberung des €120 Mrd. Marktes für nachhaltiges Streaming',
        
        market: 'Marktchance',
        marketIcon: '🌐',
        marketDesc: 'Der globale Streaming-Markt wird auf €120 Mrd. jährlich geschätzt, wobei 87% der Nutzer Bedenken bezüglich digitaler CO₂-Fußabdrücke äußern. Zero-Carbon adressiert dieses €104 Mrd. nachhaltigkeitsbewusste Segment mit First-Mover-Vorteil in CO₂-negativer Streaming-Technologie',
        
        expansion: 'Geografische Expansion',
        expansionIcon: '🗺️',
        expansionDesc: 'Derzeit in 45 Ländern in Europa, Nordamerika und Asien aktiv. Ziel: 100 Länder bis Q4 2025 mit strategischem Fokus auf nordische Märkte (höchstes Nachhaltigkeitsbewusstsein) und aufstrebende asiatische Märkte (schnellstes digitales Wachstum). Partnerschaften mit lokalen Anbietern erneuerbarer Energie in jeder Region',
        
        revenue: 'Einnahmequellen',
        stream1: 'Abonnement-Einnahmen',
        stream1Icon: '💳',
        stream1Percent: '65%',
        stream1Desc: 'Gestaffelte Preise von €9,99-€19,99/Monat mit 89% Bindungsrate und projiziertem 320% Wachstum in 2025. Premium-Abonnenten zahlen für werbefreie Erfahrung und 8K-Streaming',
        
        stream2: 'CO₂-Kredit-Handel',
        stream2Icon: '🪙',
        stream2Percent: '20%',
        stream2Desc: 'Blockchain-Marktplatz generiert €2,5M vierteljährlich mit 450% YoY-Wachstum durch steigende Unternehmensnachfrage nach verifizierten CO₂-Ausgleichen. B2B-Verkäufe an Fortune-500-Unternehmen',
        
        stream3: 'Creator-Umsatzbeteiligung',
        stream3Icon: '🎬',
        stream3Percent: '10%',
        stream3Desc: 'Plattformgebühren aus Creator-Einnahmen mit 5.000+ aktiven Creators, die 50.000+ Stunden Content produzieren. NFT-Marktplatz nimmt 3% Provision',
        
        stream4: 'Öko-Marken-Partnerschaften',
        stream4Icon: '🤝',
        stream4Percent: '5%',
        stream4Desc: 'Exklusive Werbepartnerschaften mit nachhaltigkeitszertifizierten Marken zu Premium-CPM-Raten (+250% vs. Branchendurchschnitt). Nur zertifizierte grüne Werbung',
        
        targets: 'Wachstumsziele 2025',
        target1Value: '5M',
        target1Label: 'Aktive Nutzer',
        target1Detail: '+78% Steigerung seit 2024',
        target1Icon: '👥',
        
        target2Value: '€42M',
        target2Label: 'Jahresumsatz',
        target2Detail: '+235% Wachstum YoY',
        target2Icon: '💰',
        
        target3Value: '100',
        target3Label: 'Bediente Länder',
        target3Detail: 'Globale Expansion',
        target3Icon: '🌍',
        
        target4Value: '15K',
        target4Label: 'Aktive Creators',
        target4Detail: '3x Creator-Wachstum',
        target4Icon: '✨',
        
        competitive: 'Wettbewerbsvorteile',
        advantage1: 'Einzige CO₂-negative Streaming-Plattform weltweit',
        advantage1Icon: '🌱',
        advantage2: 'Proprietäre KI reduziert Bandbreitenkosten um 40%',
        advantage2Icon: '🤖',
        advantage3: 'First-Mover in Blockchain-CO₂-Marktplatz',
        advantage3Icon: '⛓️',
        advantage4: 'Strategische Partnerschaften mit Anbietern erneuerbarer Energie',
        advantage4Icon: '⚡',
        advantage5: 'B-Corp-Zertifizierung und regulatorischer Compliance-Vorteil',
        advantage5Icon: '📜',
        
        cta: 'Investieren Sie in die Zukunft nachhaltiger Unterhaltung',
        ctaButton: 'Investoren-Call planen',
        learnMore: 'Wachstumsstrategie-Deck herunterladen'
      }
    };
    return translations[language][key] || key;
  };

  const revenueStreams = [
    { 
      title: t('stream1'), 
      icon: t('stream1Icon'), 
      percent: t('stream1Percent'),
      desc: t('stream1Desc')
    },
    { 
      title: t('stream2'), 
      icon: t('stream2Icon'), 
      percent: t('stream2Percent'),
      desc: t('stream2Desc')
    },
    { 
      title: t('stream3'), 
      icon: t('stream3Icon'), 
      percent: t('stream3Percent'),
      desc: t('stream3Desc')
    },
    { 
      title: t('stream4'), 
      icon: t('stream4Icon'), 
      percent: t('stream4Percent'),
      desc: t('stream4Desc')
    }
  ];

  const targets = [
    { value: t('target1Value'), label: t('target1Label'), detail: t('target1Detail'), icon: t('target1Icon') },
    { value: t('target2Value'), label: t('target2Label'), detail: t('target2Detail'), icon: t('target2Icon') },
    { value: t('target3Value'), label: t('target3Label'), detail: t('target3Detail'), icon: t('target3Icon') },
    { value: t('target4Value'), label: t('target4Label'), detail: t('target4Detail'), icon: t('target4Icon') }
  ];

  const advantages = [
    { text: t('advantage1'), icon: t('advantage1Icon') },
    { text: t('advantage2'), icon: t('advantage2Icon') },
    { text: t('advantage3'), icon: t('advantage3Icon') },
    { text: t('advantage4'), icon: t('advantage4Icon') },
    { text: t('advantage5'), icon: t('advantage5Icon') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 240, 255, 0.95) 100%), url(https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=2070&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(26, 34, 48, 0.95) 100%), url(https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=2070&auto=format&fit=crop)',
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
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          marginBottom: '12px'
        }}>{t('heroSubtitle')}</p>
        <p style={{
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          color: '#86868B'
        }}>{t('heroDescription')}</p>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: isMobile ? '60px auto' : isTablet ? '80px auto' : '100px auto',
        padding: isMobile ? '0 20px' : '0 40px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          <div style={{
            backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
            borderRadius: '24px',
            padding: '60px 48px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)'
          }}>
            <div style={{ fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px', marginBottom: '24px' }}>{t('marketIcon')}</div>
            <h2 style={{
              fontSize: '42px',
              fontWeight: '700',
              color: '#00eaaf',
              marginBottom: '24px'
            }}>{t('market')}</h2>
            <p style={{
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              lineHeight: '1.7',
              color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
            }}>{t('marketDesc')}</p>
          </div>

          <div style={{
            backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
            borderRadius: '24px',
            padding: '60px 48px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)'
          }}>
            <div style={{ fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px', marginBottom: '24px' }}>{t('expansionIcon')}</div>
            <h2 style={{
              fontSize: '42px',
              fontWeight: '700',
              color: '#00eaaf',
              marginBottom: '24px'
            }}>{t('expansion')}</h2>
            <p style={{
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              lineHeight: '1.7',
              color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
            }}>{t('expansionDesc')}</p>
          </div>
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('revenue')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {revenueStreams.map((stream, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredStream(idx)}
              onMouseLeave={() => setHoveredStream(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light'
                  ? (hoveredStream === idx ? '#ffffff' : '#ffffff')
                  : (hoveredStream === idx ? '#191919' : '#191919'),
                backdropFilter: hoveredStream === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredStream === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredStream === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredStream === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px', marginBottom: '20px' }}>{stream.icon}</div>
              <div style={{
                fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
                fontWeight: '700',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{stream.percent}</div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '16px'
              }}>{stream.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{stream.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('targets')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {targets.map((target, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredTarget(idx)}
              onMouseLeave={() => setHoveredTarget(null)}
              style={{
                textAlign: 'center',
                padding: '48px 32px',
                borderRadius: '24px',
                backgroundColor: theme === 'light'
                  ? (hoveredTarget === idx ? '#F0F4F7' : '#F0F4F7')
                  : (hoveredTarget === idx ? '#2C2C2E' : '#1D1D1F'),
                backdropFilter: hoveredTarget === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredTarget === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredTarget === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredTarget === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '16px' }}>{target.icon}</div>
              <div style={{
                fontSize: '56px',
                fontWeight: '700',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{target.value}</div>
              <div style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '8px'
              }}>{target.label}</div>
              <div style={{
                fontSize: '15px',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{target.detail}</div>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('competitive')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {advantages.map((advantage, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                padding: '32px 40px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}
            >
              <div style={{ fontSize: '40px', flexShrink: 0 }}>{advantage.icon}</div>
              <p style={{
                fontSize: '18px',
                fontWeight: '500',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                lineHeight: '1.5'
              }}>{advantage.text}</p>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          padding: '100px 40px',
          background: theme === 'light'
            ? 'linear-gradient(135deg, #00eaaf 0%, #00846c 100%)'
            : 'linear-gradient(135deg, #00846c 0%, #005544 100%)',
          borderRadius: '24px'
        }}>
          <h2 style={{
            fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
            fontWeight: '700',
            color: '#FFFFFF',
            marginBottom: '48px'
          }}>{t('cta')}</h2>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '20px 50px',
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              fontWeight: '600',
              color: '#00846c',
              backgroundColor: '#FFFFFF',
              border: 'none',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
              boxShadow: '0 8px 24px rgba(255, 255, 255, 0.3)'
            }}>{t('ctaButton')}</button>
            <button style={{
              padding: '20px 50px',
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              fontWeight: '600',
              color: '#FFFFFF',
              backgroundColor: 'transparent',
              border: '2px solid #FFFFFF',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}>{t('learnMore')}</button>
          </div>
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default InvestorsGrowth;
