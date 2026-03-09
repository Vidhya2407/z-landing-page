import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const InvestorsRelations = () => {
  const { language } = useLanguage();
  const [hoveredDoc, setHoveredDoc] = useState(null);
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
        heroTitle: 'Investor Relations',
        heroSubtitle: 'Building sustainable value for stakeholders',
        heroDescription: 'Positioned to capture the €120B sustainable streaming market opportunity',
        
        overview: 'Investment Overview',
        overviewDesc: 'Zero-Carbon is pioneering the intersection of climate technology and digital entertainment, creating the world\'s first truly carbon-negative streaming platform. With €45M Series A funding led by Sequoia Climate Tech and Andreessen Horowitz, alongside strategic investments from Breakthrough Energy Ventures (Bill Gates), Lowercarbon Capital, and Google Ventures, we are positioned to capture significant market share in the €120B sustainable streaming market. Our technology-driven approach to carbon reduction, combined with premium user experience, positions us uniquely for explosive growth as consumer demand for sustainable technology accelerates',
        
        financials: 'Financial Highlights Q4 2024',
        revenue: '€12.5M ARR',
        revenueLabel: 'Annual Recurring Revenue',
        revenueDetail: '+340% YoY growth',
        
        growth: '340% YoY',
        growthLabel: 'Revenue Growth Rate',
        growthDetail: 'Accelerating quarterly',
        
        users: '2.8M',
        usersLabel: 'Active Subscribers',
        usersDetail: '+65% from Q3 2024',
        
        retention: '89%',
        retentionLabel: 'Annual Retention Rate',
        retentionDetail: 'Industry avg: 72%',
        
        margin: '42%',
        marginLabel: 'Gross Margin',
        marginDetail: 'Improving with scale',
        
        ltv: '€385',
        ltvLabel: 'Customer LTV',
        ltvDetail: 'CAC: €42 (9.2x ratio)',
        
        documents: 'Investor Documents & Reports',
        documentsDesc: 'Access comprehensive financial reports, sustainability impact assessments, and strategic presentations',
        
        doc1: 'Q4 2024 Financial Report',
        doc1Desc: 'Detailed revenue analysis, unit economics, and financial projections for 2025-2027',
        
        doc2: 'Sustainability Impact Report 2024',
        doc2Desc: 'Third-party verified carbon accounting, renewable energy metrics, and environmental ROI',
        
        doc3: 'Series A Pitch Deck',
        doc3Desc: 'Market opportunity, competitive landscape, and technology differentiation analysis',
        
        doc4: 'Carbon Credit Valuation',
        doc4Desc: 'Blockchain-based carbon credit asset valuation and tokenomics model',
        
        doc5: 'Market Opportunity Assessment',
        doc5Desc: 'Total addressable market sizing, penetration strategy, and expansion roadmap',
        
        doc6: 'Technology Infrastructure',
        doc6Desc: 'AI algorithms, renewable energy integration, and proprietary compression technology',
        
        contact: 'Investor Contact Information',
        contactName: 'Investor Relations Team',
        contactEmail: 'ir@zero-carbon.com',
        contactPhone: '+49 30 555 0123',
        contactDesc: 'For investor inquiries, partnership opportunities, or to schedule a management call, please contact our investor relations team. We host quarterly earnings calls and annual shareholder meetings with full transparency on business performance and strategic initiatives',
        
        events: 'Upcoming Investor Events',
        event1: 'Q1 2025 Earnings Call',
        event1Date: 'March 15, 2025 | 15:00 CET',
        event1Desc: 'Quarterly financial results and strategic updates with Q&A session',
        
        event2: 'Climate Tech Investment Summit',
        event2Date: 'April 8-10, 2025 | London',
        event2Desc: 'Panel presentation on sustainable streaming technology and market opportunity',
        
        event3: 'Annual Shareholder Meeting',
        event3Date: 'June 22, 2025 | Berlin',
        event3Desc: 'Full-year results, board elections, and strategic vision for 2026-2028',
        
        cta: 'Partner with the future of sustainable streaming',
        ctaButton: 'Schedule Investor Call',
        learnMore: 'Download Investor Deck'
      },
      de: {
        heroTitle: 'Investor Relations',
        heroSubtitle: 'Aufbau nachhaltigen Werts für Stakeholder',
        heroDescription: 'Positioniert zur Eroberung der €120 Mrd. Marktchance für nachhaltiges Streaming',
        
        overview: 'Investitionsübersicht',
        overviewDesc: 'Zero-Carbon ist Pionier an der Schnittstelle von Klimatechnologie und digitaler Unterhaltung und schafft die weltweit erste wirklich CO₂-negative Streaming-Plattform. Mit €45M Series-A-Finanzierung unter Führung von Sequoia Climate Tech und Andreessen Horowitz, zusammen mit strategischen Investitionen von Breakthrough Energy Ventures (Bill Gates), Lowercarbon Capital und Google Ventures, sind wir positioniert, signifikante Marktanteile im €120 Mrd. Markt für nachhaltiges Streaming zu erobern. Unser technologiegetriebener Ansatz zur CO₂-Reduktion kombiniert mit Premium-Nutzererfahrung positioniert uns einzigartig für explosives Wachstum, während die Verbrauchernachfrage nach nachhaltiger Technologie beschleunigt',
        
        financials: 'Finanzielle Highlights Q4 2024',
        revenue: '€12,5M ARR',
        revenueLabel: 'Jährlich wiederkehrende Einnahmen',
        revenueDetail: '+340% YoY Wachstum',
        
        growth: '340% YoY',
        growthLabel: 'Umsatzwachstumsrate',
        growthDetail: 'Quartal für Quartal beschleunigend',
        
        users: '2,8M',
        usersLabel: 'Aktive Abonnenten',
        usersDetail: '+65% von Q3 2024',
        
        retention: '89%',
        retentionLabel: 'Jährliche Bindungsrate',
        retentionDetail: 'Branchendurchschnitt: 72%',
        
        margin: '42%',
        marginLabel: 'Bruttomarge',
        marginDetail: 'Verbesserung mit Skalierung',
        
        ltv: '€385',
        ltvLabel: 'Kunden-LTV',
        ltvDetail: 'CAC: €42 (9,2x Verhältnis)',
        
        documents: 'Investor-Dokumente & Berichte',
        documentsDesc: 'Zugriff auf umfassende Finanzberichte, Nachhaltigkeits-Impact-Bewertungen und strategische Präsentationen',
        
        doc1: 'Q4 2024 Finanzbericht',
        doc1Desc: 'Detaillierte Umsatzanalyse, Unit-Economics und Finanzprognosen für 2025-2027',
        
        doc2: 'Nachhaltigkeits-Impact-Bericht 2024',
        doc2Desc: 'Drittanbieter-verifizierte CO₂-Buchhaltung, erneuerbare Energiemetriken und Umwelt-ROI',
        
        doc3: 'Series-A-Pitch-Deck',
        doc3Desc: 'Marktchance, Wettbewerbslandschaft und Technologie-Differenzierungsanalyse',
        
        doc4: 'CO₂-Kredit-Bewertung',
        doc4Desc: 'Blockchain-basierte CO₂-Kredit-Asset-Bewertung und Tokenomics-Modell',
        
        doc5: 'Marktchancen-Bewertung',
        doc5Desc: 'Gesamtadressierbarer Markt-Sizing, Penetrationsstrategie und Expansions-Roadmap',
        
        doc6: 'Technologie-Infrastruktur',
        doc6Desc: 'KI-Algorithmen, erneuerbare Energieintegration und proprietäre Komprimierungstechnologie',
        
        contact: 'Investor-Kontaktinformationen',
        contactName: 'Investor-Relations-Team',
        contactEmail: 'ir@zero-carbon.com',
        contactPhone: '+49 30 555 0123',
        contactDesc: 'Für Investorenanfragen, Partnerschaftsmöglichkeiten oder zur Vereinbarung eines Management-Calls kontaktieren Sie bitte unser Investor-Relations-Team. Wir veranstalten vierteljährliche Earnings Calls und jährliche Aktionärsversammlungen mit voller Transparenz zu Geschäftsergebnissen und strategischen Initiativen',
        
        events: 'Kommende Investor-Events',
        event1: 'Q1 2025 Earnings Call',
        event1Date: '15. März 2025 | 15:00 MEZ',
        event1Desc: 'Vierteljährliche Finanzergebnisse und strategische Updates mit Q&A-Session',
        
        event2: 'Climate Tech Investment Summit',
        event2Date: '8.-10. April 2025 | London',
        event2Desc: 'Panel-Präsentation zu nachhaltiger Streaming-Technologie und Marktchance',
        
        event3: 'Jährliche Aktionärsversammlung',
        event3Date: '22. Juni 2025 | Berlin',
        event3Desc: 'Jahresergebnisse, Vorstandswahlen und strategische Vision für 2026-2028',
        
        cta: 'Werden Sie Partner der Zukunft des nachhaltigen Streamings',
        ctaButton: 'Investor-Call vereinbaren',
        learnMore: 'Investor-Deck herunterladen'
      }
    };
    return translations[language][key] || key;
  };

  const metrics = [
    { value: t('revenue'), label: t('revenueLabel'), detail: t('revenueDetail') },
    { value: t('growth'), label: t('growthLabel'), detail: t('growthDetail') },
    { value: t('users'), label: t('usersLabel'), detail: t('usersDetail') },
    { value: t('retention'), label: t('retentionLabel'), detail: t('retentionDetail') },
    { value: t('margin'), label: t('marginLabel'), detail: t('marginDetail') },
    { value: t('ltv'), label: t('ltvLabel'), detail: t('ltvDetail') }
  ];

  const documents = [
    { id: 'doc1', title: t('doc1'), desc: t('doc1Desc'), icon: '📊' },
    { id: 'doc2', title: t('doc2'), desc: t('doc2Desc'), icon: '🌱' },
    { id: 'doc3', title: t('doc3'), desc: t('doc3Desc'), icon: '📈' },
    { id: 'doc4', title: t('doc4'), desc: t('doc4Desc'), icon: '🪙' },
    { id: 'doc5', title: t('doc5'), desc: t('doc5Desc'), icon: '🎯' },
    { id: 'doc6', title: t('doc6'), desc: t('doc6Desc'), icon: '⚡' }
  ];

  const events = [
    { title: t('event1'), date: t('event1Date'), desc: t('event1Desc'), icon: '📞' },
    { title: t('event2'), date: t('event2Date'), desc: t('event2Desc'), icon: '🎤' },
    { title: t('event3'), date: t('event3Date'), desc: t('event3Desc'), icon: '🏛️' }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(232, 240, 245, 0.95) 0%, rgba(208, 232, 242, 0.95) 50%, rgba(220, 238, 247, 0.95) 100%), url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(14, 24, 32, 0.95) 0%, rgba(10, 40, 48, 0.95) 50%, rgba(12, 31, 40, 0.95) 100%), url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop)',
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
        }}>
          {t('heroTitle')}
        </h1>
        <p style={{
          fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          marginBottom: '16px'
        }}>
          {t('heroSubtitle')}
        </p>
        <p style={{
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          color: theme === 'light' ? '#86868B' : '#86868B',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {t('heroDescription')}
        </p>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 40px 60px'
      }}>
        <div style={{
          padding: '48px',
          borderRadius: '24px',
          backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
          marginBottom: '80px'
        }}>
          <h2 style={{
            fontSize: '36px',
            fontWeight: '600',
            color: '#00eaaf',
            marginBottom: '24px'
          }}>
            {t('overview')}
          </h2>
          <p style={{
            fontSize: '18px',
            lineHeight: '1.7',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
          }}>
            {t('overviewDesc')}
          </p>
        </div>
      </div>

      <div style={{
        backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
        padding: '80px 40px',
        marginBottom: '80px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '60px',
            textAlign: 'center'
          }}>
            {t('financials')}
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {metrics.map((metric, idx) => (
              <div key={idx} style={{
                padding: '40px',
                borderRadius: '20px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                textAlign: 'center',
                border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.1)'}`
              }}>
                <div style={{
                  fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
                  fontWeight: '700',
                  color: '#00eaaf',
                  marginBottom: '12px'
                }}>
                  {metric.value}
                </div>
                <div style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                  marginBottom: '8px'
                }}>
                  {metric.label}
                </div>
                <div style={{
                  fontSize: '15px',
                  color: theme === 'light' ? '#86868B' : '#86868B'
                }}>
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 40px 80px'
      }}>
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
          marginBottom: '24px',
          textAlign: 'center'
        }}>
          {t('documents')}
        </h2>
        <p style={{
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          textAlign: 'center',
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>
          {t('documentsDesc')}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px'
        }}>
          {documents.map((doc) => (
            <div
              key={doc.id}
              onMouseEnter={() => setHoveredDoc(doc.id)}
              onMouseLeave={() => setHoveredDoc(null)}
              style={{
                padding: '40px',
                borderRadius: '20px',
                backgroundColor: theme === 'light'
                  ? '#ffffff'
                  : '#191919',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.1)'}`,
                boxShadow: hoveredDoc === doc.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 8px 16px rgba(0, 0, 0, 0.08)',
                transform: hoveredDoc === doc.id ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: '40px',
                marginBottom: '20px'
              }}>
                {doc.icon}
              </div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '16px'
              }}>
                {doc.title}
              </h3>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>
                {doc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
        padding: '80px 40px',
        marginBottom: '80px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '60px',
            textAlign: 'center'
          }}>
            {t('events')}
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: isMobile ? '24px' : '32px'
          }}>
            {events.map((event, idx) => (
              <div key={idx} style={{
                padding: '40px',
                borderRadius: '20px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.1)'}`
              }}>
                <div style={{
                  fontSize: '40px',
                  marginBottom: '20px'
                }}>
                  {event.icon}
                </div>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '600',
                  color: '#00eaaf',
                  marginBottom: '12px'
                }}>
                  {event.title}
                </h3>
                <div style={{
                  fontSize: '16px',
                  fontWeight: '500',
                  color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
                  marginBottom: '16px'
                }}>
                  {event.date}
                </div>
                <p style={{
                  fontSize: '16px',
                  lineHeight: '1.6',
                  color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
                }}>
                  {event.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '800px',
        margin: '0 auto 80px',
        padding: isMobile ? '0 20px' : '0 40px'
      }}>
        <div style={{
          padding: '48px',
          borderRadius: '24px',
          backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '600',
            color: '#00eaaf',
            marginBottom: '24px'
          }}>
            {t('contact')}
          </h2>
          <div style={{
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            fontWeight: '600',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '12px'
          }}>
            {t('contactName')}
          </div>
          <div style={{
            fontSize: '18px',
            color: '#00eaaf',
            marginBottom: '8px'
          }}>
            {t('contactEmail')}
          </div>
          <div style={{
            fontSize: '18px',
            color: '#00eaaf',
            marginBottom: '24px'
          }}>
            {t('contactPhone')}
          </div>
          <p style={{
            fontSize: '16px',
            lineHeight: '1.7',
            color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
          }}>
            {t('contactDesc')}
          </p>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        background: 'linear-gradient(135deg, #1a5f7a 0%, #159c87 50%, #00c896 100%)'
      }}>
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#FFFFFF',
          marginBottom: '48px',
          maxWidth: '900px',
          margin: '0 auto 48px'
        }}>
          {t('cta')}
        </h2>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            backgroundColor: '#FFFFFF',
            color: '#00846c',
            border: 'none',
            padding: '18px 56px',
            borderRadius: '980px',
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)'
          }}>
            {t('ctaButton')}
          </button>
          <button style={{
            backgroundColor: 'transparent',
            color: '#FFFFFF',
            border: '2px solid #FFFFFF',
            padding: '18px 56px',
            borderRadius: '980px',
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}>
            {t('learnMore')}
          </button>
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default InvestorsRelations;
