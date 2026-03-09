import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const InvestorsGovernance = () => {
  const { language } = useLanguage();
  const [hoveredLeader, setHoveredLeader] = useState(null);
  const [hoveredBoard, setHoveredBoard] = useState(null);
  const [hoveredESG, setHoveredESG] = useState(null);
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
        heroTitle: 'Corporate Governance',
        heroSubtitle: 'Transparency, ethics, and sustainable leadership',
        heroDescription: 'Building a responsible, accountable organization for long-term stakeholder value',
        
        leadership: 'Executive Leadership',
        ceo: 'Dr. Elena Hartmann',
        ceoIcon: '👩‍💼',
        ceoTitle: 'CEO & Co-Founder',
        ceoDesc: 'Former Director of Sustainable Technology at Netflix. PhD in Environmental Engineering from ETH Zurich. 15 years in climate tech and digital media. Led Netflix\'s zero-carbon data center initiative',
        
        cto: 'Marcus Chen',
        ctoIcon: '👨‍💻',
        ctoTitle: 'CTO & Co-Founder',
        ctoDesc: 'Ex-Lead Architect at Google Cloud. MS Computer Science from Stanford. Pioneer in energy-efficient distributed systems and AI optimization. Holds 8 patents in green computing',
        
        cfo: 'Sarah O\'Connor',
        cfoIcon: '💼',
        cfoTitle: 'CFO',
        cfoDesc: 'Former VP Finance at Spotify. MBA from INSEAD. Expertise in SaaS metrics and sustainable business models. Managed Spotify\'s Series D and IPO process',
        
        cso: 'Dr. Amara Singh',
        csoIcon: '🌱',
        csoTitle: 'Chief Sustainability Officer',
        csoDesc: 'Climate scientist with 20 years at IPCC and World Bank. Leading carbon accounting methodology development. Published 45+ peer-reviewed papers on climate tech',
        
        board: 'Board of Directors',
        board1: 'Prof. Johan Andersson',
        board1Icon: '🎓',
        board1Title: 'Independent Director & Chair',
        board1Desc: 'Chair of Nordic Climate Fund. Former Swedish Ministry of Environment advisor. 25 years in climate policy and sustainable finance',
        
        board2: 'Lisa Kaufmann',
        board2Icon: '💰',
        board2Title: 'Sequoia Climate Tech Partner',
        board2Desc: 'Board representative from lead investor Sequoia Capital Climate Tech Fund. 15 years in venture capital focused on climate innovation',
        
        board3: 'Michael Torres',
        board3Icon: '🚀',
        board3Title: 'Independent Director',
        board3Desc: 'Serial entrepreneur with 3 successful climate tech exits totaling €450M. Advisor to UN Climate Innovation. Forbes Climate Tech 50',
        
        esg: 'ESG Commitments',
        esgE: 'Environmental',
        esgEIcon: '🌍',
        esgEDesc: 'Carbon negative operations achieving 200% offset by 2026. 100% renewable energy from verified sources. Circular hardware economy with 98% component recycling. Zero waste to landfills',
        
        esgS: 'Social',
        esgSIcon: '🤝',
        esgSDesc: 'Fair creator compensation with 70% revenue share. Inclusive hiring practices: 48% women, 35% underrepresented minorities. Community climate education programs reaching 50,000+ students annually',
        
        esgG: 'Governance',
        esgGIcon: '⚖️',
        esgGDesc: 'Independent board majority (3 of 5 directors). Transparent quarterly financial reporting. Stakeholder voting rights on major sustainability initiatives. Annual third-party governance audits',
        
        compliance: 'Compliance & Certifications',
        comp1: 'B Corporation Certified',
        comp1Icon: '✅',
        comp1Detail: 'Score: 128.5/200 (2023)',
        
        comp2: 'ISO 14001 Environmental Management',
        comp2Icon: '📋',
        comp2Detail: 'Certified 2022, recertified annually',
        
        comp3: 'GDPR & Data Privacy Compliant',
        comp3Icon: '🔒',
        comp3Detail: 'Full EU compliance + CCPA',
        
        comp4: 'SOC 2 Type II Security',
        comp4Icon: '🛡️',
        comp4Detail: 'Annual third-party audits',
        
        comp5: 'Carbon Neutral Certified',
        comp5Icon: '🌿',
        comp5Detail: 'Gold Standard verified',
        
        transparency: 'Radical Transparency Commitment',
        transparencyDesc: 'Monthly sustainability reports with verified carbon accounting. Quarterly financial disclosures available to all stakeholders. Annual third-party ESG audits published publicly. Real-time carbon dashboard accessible at dashboard.zero-carbon.com. All board and stakeholder meetings recorded and made accessible to investors within 48 hours',
        
        cta: 'Learn more about our governance practices',
        ctaButton: 'Download Governance Report',
        learnMore: 'View ESG Scorecard'
      },
      de: {
        heroTitle: 'Unternehmensführung',
        heroSubtitle: 'Transparenz, Ethik und nachhaltige Führung',
        heroDescription: 'Aufbau einer verantwortungsvollen, rechenschaftspflichtigen Organisation für langfristigen Stakeholder-Wert',
        
        leadership: 'Geschäftsführung',
        ceo: 'Dr. Elena Hartmann',
        ceoIcon: '👩‍💼',
        ceoTitle: 'CEO & Mitgründerin',
        ceoDesc: 'Ehemalige Direktorin für nachhaltige Technologie bei Netflix. Doktorat in Umweltingenieurwesen von der ETH Zürich. 15 Jahre in Klimatech und digitalen Medien. Leitete Netflixs Null-CO₂-Rechenzentrum-Initiative',
        
        cto: 'Marcus Chen',
        ctoIcon: '👨‍💻',
        ctoTitle: 'CTO & Mitgründer',
        ctoDesc: 'Ex-Lead Architect bei Google Cloud. MS Informatik von Stanford. Pionier in energieeffizienten verteilten Systemen und KI-Optimierung. Hält 8 Patente in Green Computing',
        
        cfo: 'Sarah O\'Connor',
        cfoIcon: '💼',
        cfoTitle: 'CFO',
        cfoDesc: 'Ehemalige VP Finance bei Spotify. MBA von INSEAD. Expertise in SaaS-Metriken und nachhaltigen Geschäftsmodellen. Verwaltete Spotifys Series-D und IPO-Prozess',
        
        cso: 'Dr. Amara Singh',
        csoIcon: '🌱',
        csoTitle: 'Chief Sustainability Officer',
        csoDesc: 'Klimawissenschaftlerin mit 20 Jahren beim IPCC und der Weltbank. Führend in Entwicklung von CO₂-Bilanzierungsmethoden. Veröffentlichte 45+ peer-reviewed Papers zu Klimatech',
        
        board: 'Vorstand',
        board1: 'Prof. Johan Andersson',
        board1Icon: '🎓',
        board1Title: 'Unabhängiger Direktor & Vorsitzender',
        board1Desc: 'Vorsitzender des Nordic Climate Fund. Ehemaliger Berater des schwedischen Umweltministeriums. 25 Jahre in Klimapolitik und nachhaltiger Finanzierung',
        
        board2: 'Lisa Kaufmann',
        board2Icon: '💰',
        board2Title: 'Sequoia Climate Tech Partner',
        board2Desc: 'Vorstandsvertreterin des Hauptinvestors Sequoia Capital Climate Tech Fund. 15 Jahre in Venture Capital mit Fokus auf Klimainnovation',
        
        board3: 'Michael Torres',
        board3Icon: '🚀',
        board3Title: 'Unabhängiger Direktor',
        board3Desc: 'Serieller Unternehmer mit 3 erfolgreichen Klimatech-Exits im Wert von €450M. Berater für UN Climate Innovation. Forbes Climate Tech 50',
        
        esg: 'ESG-Verpflichtungen',
        esgE: 'Environmental',
        esgEIcon: '🌍',
        esgEDesc: 'CO₂-negative Operationen mit 200% Ausgleich bis 2026. 100% erneuerbare Energie aus verifizierten Quellen. Zirkuläre Hardware-Wirtschaft mit 98% Komponenten-Recycling. Null Abfall auf Deponien',
        
        esgS: 'Social',
        esgSIcon: '🤝',
        esgSDesc: 'Faire Creator-Vergütung mit 70% Umsatzbeteiligung. Inklusive Einstellungspraktiken: 48% Frauen, 35% unterrepräsentierte Minderheiten. Community-Klimabildungsprogramme erreichen 50.000+ Schüler jährlich',
        
        esgG: 'Governance',
        esgGIcon: '⚖️',
        esgGDesc: 'Unabhängige Vorstandsmehrheit (3 von 5 Direktoren). Transparente vierteljährliche Finanzberichterstattung. Stakeholder-Stimmrechte bei wichtigen Nachhaltigkeitsinitiativen. Jährliche Drittanbieter-Governance-Audits',
        
        compliance: 'Compliance & Zertifizierungen',
        comp1: 'B Corporation zertifiziert',
        comp1Icon: '✅',
        comp1Detail: 'Score: 128,5/200 (2023)',
        
        comp2: 'ISO 14001 Umweltmanagement',
        comp2Icon: '📋',
        comp2Detail: 'Zertifiziert 2022, jährlich rezertifiziert',
        
        comp3: 'DSGVO & Datenschutz-konform',
        comp3Icon: '🔒',
        comp3Detail: 'Volle EU-Compliance + CCPA',
        
        comp4: 'SOC 2 Type II Sicherheit',
        comp4Icon: '🛡️',
        comp4Detail: 'Jährliche Drittanbieter-Audits',
        
        comp5: 'Klimaneutral zertifiziert',
        comp5Icon: '🌿',
        comp5Detail: 'Gold Standard verifiziert',
        
        transparency: 'Radikale Transparenzverpflichtung',
        transparencyDesc: 'Monatliche Nachhaltigkeitsberichte mit verifizierter CO₂-Bilanzierung. Vierteljährliche Finanzoffenlegungen für alle Stakeholder verfügbar. Jährliche Drittanbieter-ESG-Audits öffentlich publiziert. Echtzeit-CO₂-Dashboard zugänglich unter dashboard.zero-carbon.com. Alle Vorstands- und Stakeholder-Meetings aufgezeichnet und innerhalb von 48 Stunden für Investoren zugänglich',
        
        cta: 'Erfahren Sie mehr über unsere Governance-Praktiken',
        ctaButton: 'Governance-Bericht herunterladen',
        learnMore: 'ESG-Scorecard ansehen'
      }
    };
    return translations[language][key] || key;
  };

  const leadership = [
    { name: t('ceo'), icon: t('ceoIcon'), title: t('ceoTitle'), desc: t('ceoDesc') },
    { name: t('cto'), icon: t('ctoIcon'), title: t('ctoTitle'), desc: t('ctoDesc') },
    { name: t('cfo'), icon: t('cfoIcon'), title: t('cfoTitle'), desc: t('cfoDesc') },
    { name: t('cso'), icon: t('csoIcon'), title: t('csoTitle'), desc: t('csoDesc') }
  ];

  const board = [
    { name: t('board1'), icon: t('board1Icon'), title: t('board1Title'), desc: t('board1Desc') },
    { name: t('board2'), icon: t('board2Icon'), title: t('board2Title'), desc: t('board2Desc') },
    { name: t('board3'), icon: t('board3Icon'), title: t('board3Title'), desc: t('board3Desc') }
  ];

  const esgCommitments = [
    { title: t('esgE'), icon: t('esgEIcon'), desc: t('esgEDesc') },
    { title: t('esgS'), icon: t('esgSIcon'), desc: t('esgSDesc') },
    { title: t('esgG'), icon: t('esgGIcon'), desc: t('esgGDesc') }
  ];

  const compliance = [
    { title: t('comp1'), icon: t('comp1Icon'), detail: t('comp1Detail') },
    { title: t('comp2'), icon: t('comp2Icon'), detail: t('comp2Detail') },
    { title: t('comp3'), icon: t('comp3Icon'), detail: t('comp3Detail') },
    { title: t('comp4'), icon: t('comp4Icon'), detail: t('comp4Detail') },
    { title: t('comp5'), icon: t('comp5Icon'), detail: t('comp5Detail') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 240, 255, 0.95) 100%), url(https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(26, 34, 48, 0.95) 100%), url(https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop)',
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
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('leadership')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {leadership.map((leader, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredLeader(idx)}
              onMouseLeave={() => setHoveredLeader(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light'
                  ? (hoveredLeader === idx ? '#ffffff' : '#ffffff')
                  : (hoveredLeader === idx ? '#191919' : '#191919'),
                backdropFilter: hoveredLeader === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredLeader === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredLeader === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredLeader === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '20px' }}>{leader.icon}</div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '8px'
              }}>{leader.name}</h3>
              <p style={{
                fontSize: '18px',
                fontWeight: '500',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
                marginBottom: '16px'
              }}>{leader.title}</p>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{leader.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('board')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {board.map((member, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredBoard(idx)}
              onMouseLeave={() => setHoveredBoard(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light'
                  ? (hoveredBoard === idx ? '#ffffff' : '#ffffff')
                  : (hoveredBoard === idx ? '#191919' : '#191919'),
                backdropFilter: hoveredBoard === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredBoard === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredBoard === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredBoard === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '20px' }}>{member.icon}</div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '8px'
              }}>{member.name}</h3>
              <p style={{
                fontSize: '18px',
                fontWeight: '500',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
                marginBottom: '16px'
              }}>{member.title}</p>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{member.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('esg')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {esgCommitments.map((esg, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredESG(idx)}
              onMouseLeave={() => setHoveredESG(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light'
                  ? (hoveredESG === idx ? '#ffffff' : '#ffffff')
                  : (hoveredESG === idx ? '#191919' : '#191919'),
                backdropFilter: hoveredESG === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredESG === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredESG === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredESG === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '20px' }}>{esg.icon}</div>
              <h3 style={{
                fontSize: '32px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '20px'
              }}>{esg.title}</h3>
              <p style={{
                fontSize: '18px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{esg.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('compliance')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {compliance.map((cert, idx) => (
            <div
              key={idx}
              style={{
                textAlign: 'center',
                padding: '40px 32px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}
            >
              <div style={{ fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px', marginBottom: '16px' }}>{cert.icon}</div>
              <h4 style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '8px'
              }}>{cert.title}</h4>
              <p style={{
                fontSize: '15px',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{cert.detail}</p>
            </div>
          ))}
        </div>

        <div style={{
          backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
          borderRadius: '24px',
          padding: '60px 48px',
          textAlign: 'center',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          <h3 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#00eaaf',
            marginBottom: '24px'
          }}>{t('transparency')}</h3>
          <p style={{
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            lineHeight: '1.7',
            color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
            maxWidth: '900px',
            margin: '0 auto'
          }}>{t('transparencyDesc')}</p>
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

export default InvestorsGovernance;
