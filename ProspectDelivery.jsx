import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const ProspectDelivery = () => {
  const { language } = useLanguage();
  const [activeStep, setActiveStep] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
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
        heroTitle: 'Sustainable Prospect Delivery',
        heroSubtitle: 'Carbon-neutral brochure and pamphlet distribution services',
        heroDescription: 'Reach your audience with environmentally responsible marketing materials distribution',
        
        processTitle: 'Our Process Workflow',
        processDesc: 'End-to-end sustainable distribution managed with precision and environmental responsibility',
        
        step1: 'Consultation & Planning',
        step1Desc: 'Detailed analysis of your target audience, distribution zones, and campaign objectives. We calculate carbon footprint and recommend eco-friendly material options including recycled paper, soy-based inks, and biodegradable packaging',
        
        step2: 'Material Preparation',
        step2Desc: 'Partner coordination for sustainable printing, quality control verification, and carbon-neutral storage in our green warehouses powered by 100% renewable energy',
        
        step3: 'Route Optimization',
        step3Desc: 'AI-powered route planning to minimize emissions. Electric vehicle deployment prioritization, bicycle courier integration for urban areas, and consolidated delivery schedules to reduce trips',
        
        step4: 'Distribution Execution',
        step4Desc: 'Trained eco-conscious distributors ensure precise delivery to residential, commercial, or event locations. Real-time GPS tracking, proof of delivery with digital signatures, and zero-waste protocols',
        
        step5: 'Reporting & Analytics',
        step5Desc: 'Comprehensive campaign reports including distribution coverage maps, carbon emissions saved vs. traditional methods, engagement metrics, and ROI analysis with sustainability impact data',
        
        complianceTitle: 'Legal & Regulatory Compliance',
        complianceDesc: 'Full adherence to all distribution and environmental regulations',
        
        compliance1: 'GDPR Data Protection',
        compliance1Desc: 'Strict compliance with data protection regulations. No personal data collection without consent. Secure handling of distribution lists with encrypted storage',
        
        compliance2: 'Local Distribution Laws',
        compliance2Desc: 'Complete adherence to municipal advertising regulations, no-solicitation zone respect, and proper permits for all distribution activities',
        
        compliance3: 'Environmental Regulations',
        compliance3Desc: 'ISO 14001 certified operations. Compliance with EU Waste Directive, Extended Producer Responsibility (EPR), and carbon reporting standards',
        
        compliance4: 'Labor Standards',
        compliance4Desc: 'Fair wages for all distributors, comprehensive insurance coverage, and adherence to working time regulations and occupational health standards',
        
        coverageTitle: 'Logistics Coverage & Regions',
        coverageDesc: 'Comprehensive distribution network across Europe and expanding globally',
        
        region1: 'Central Europe',
        region1Coverage: 'Germany, Austria, Switzerland - 450+ cities, 95% urban coverage, 48-hour delivery',
        
        region2: 'Western Europe',
        region2Coverage: 'France, Netherlands, Belgium, Luxembourg - 300+ cities, 90% coverage, 72-hour delivery',
        
        region3: 'Northern Europe',
        region3Coverage: 'Denmark, Sweden, Norway, Finland - 200+ cities, 85% coverage, electric fleet priority',
        
        region4: 'Southern Europe',
        region4Coverage: 'Spain, Italy, Portugal - 350+ cities, expanding network, bicycle courier focus',
        
        sustainabilityTitle: 'Sustainability-First Distribution Model',
        sustainabilityDesc: 'Every delivery contributes to environmental restoration',
        
        sustainability1: 'Zero-Emission Fleet',
        sustainability1Desc: '75% electric vehicles, 15% bicycle couriers in urban areas, 10% hybrid vehicles for long-distance. Goal: 100% zero-emission by 2026',
        
        sustainability2: 'Carbon-Negative Operations',
        sustainability2Desc: '150% carbon offset for all deliveries through verified reforestation projects. Every 1,000 pamphlets distributed = 1 tree planted',
        
        sustainability3: 'Circular Economy',
        sustainability3Desc: 'Post-campaign material collection and recycling service. Partnership with recycling facilities ensuring 98% material recovery rate',
        
        sustainability4: 'Green Partnerships',
        sustainability4Desc: 'Collaboration with eco-certified printers using 100% renewable energy, vegetable-based inks, and FSC-certified paper',
        
        valueTitle: 'Value Proposition for Businesses',
        
        value1: 'Enhanced Brand Image',
        value1Desc: 'Demonstrate environmental commitment to customers. 73% of consumers prefer brands with sustainable practices. Certified carbon-neutral distribution badge for your campaigns',
        
        value2: 'Cost-Effective Marketing',
        value2Desc: '25% lower costs vs. traditional distribution through route optimization. No minimum order quantities. Flexible pricing for startups and enterprises',
        
        value3: 'Measurable Impact',
        value3Desc: 'Detailed ROI reporting with engagement metrics, carbon savings certificates, and sustainability impact reports for ESG compliance',
        
        value4: 'Regulatory Compliance',
        value4Desc: 'Full legal compliance handled by our team. Permits, registrations, and documentation managed end-to-end',
        
        value5: 'Targeted Reach',
        value5Desc: 'Precision targeting by demographics, postal codes, or business types. Higher conversion rates through strategic distribution',
        
        value6: 'Rapid Deployment',
        value6Desc: 'Campaign activation within 48-72 hours. Real-time tracking dashboard. Flexible scheduling to align with product launches and events',
        
        cta: 'Transform your marketing with sustainable distribution',
        ctaButton: 'Request Quote',
        learnMore: 'Download Service Brochure'
      },
      de: {
        heroTitle: 'Nachhaltige Prospektverteilung',
        heroSubtitle: 'CO₂-neutrale Broschüren- und Pamphletverteilungsdienste',
        heroDescription: 'Erreichen Sie Ihre Zielgruppe mit umweltverantwortlicher Marketingmaterial-Verteilung',
        
        processTitle: 'Unser Prozess-Workflow',
        processDesc: 'End-to-End nachhaltige Verteilung mit Präzision und Umweltverantwortung verwaltet',
        
        step1: 'Beratung & Planung',
        step1Desc: 'Detaillierte Analyse Ihrer Zielgruppe, Verteilungsgebiete und Kampagnenziele. Wir berechnen den CO₂-Fußabdruck und empfehlen umweltfreundliche Materialoptionen einschließlich recyceltem Papier, Soja-basierten Tinten und biologisch abbaubarer Verpackung',
        
        step2: 'Materialvorbereitung',
        step2Desc: 'Partner-Koordination für nachhaltigen Druck, Qualitätskontrolle und CO₂-neutrale Lagerung in unseren grünen Lagerhäusern, betrieben mit 100% erneuerbarer Energie',
        
        step3: 'Routenoptimierung',
        step3Desc: 'KI-gestützte Routenplanung zur Minimierung von Emissionen. Priorisierung von Elektrofahrzeug-Einsatz, Fahrradkurier-Integration für städtische Gebiete und konsolidierte Lieferpläne zur Reduzierung von Fahrten',
        
        step4: 'Verteilungs-Durchführung',
        step4Desc: 'Geschulte umweltbewusste Verteiler sorgen für präzise Lieferung an Wohn-, Gewerbe- oder Veranstaltungsorte. Echtzeit-GPS-Tracking, Zustellnachweis mit digitalen Signaturen und Zero-Waste-Protokolle',
        
        step5: 'Berichterstattung & Analyse',
        step5Desc: 'Umfassende Kampagnenberichte einschließlich Verteilungsabdeckungskarten, eingesparte CO₂-Emissionen vs. traditionelle Methoden, Engagement-Metriken und ROI-Analyse mit Nachhaltigkeits-Impact-Daten',
        
        complianceTitle: 'Rechtliche & regulatorische Compliance',
        complianceDesc: 'Vollständige Einhaltung aller Verteilungs- und Umweltvorschriften',
        
        compliance1: 'DSGVO-Datenschutz',
        compliance1Desc: 'Strenge Einhaltung der Datenschutzvorschriften. Keine Erhebung personenbezogener Daten ohne Einwilligung. Sichere Handhabung von Verteilerlisten mit verschlüsselter Speicherung',
        
        compliance2: 'Lokale Verteilungsgesetze',
        compliance2Desc: 'Vollständige Einhaltung kommunaler Werbevorschriften, Respektierung von No-Solicitation-Zonen und ordnungsgemäße Genehmigungen für alle Verteilungsaktivitäten',
        
        compliance3: 'Umweltvorschriften',
        compliance3Desc: 'ISO 14001-zertifizierte Operationen. Einhaltung der EU-Abfallrichtlinie, erweiterte Herstellerverantwortung (EPR) und CO₂-Berichtsstandards',
        
        compliance4: 'Arbeitsstandards',
        compliance4Desc: 'Faire Löhne für alle Verteiler, umfassender Versicherungsschutz und Einhaltung von Arbeitszeitvorschriften und Arbeitsschutzstandards',
        
        coverageTitle: 'Logistik-Abdeckung & Regionen',
        coverageDesc: 'Umfassendes Verteilungsnetzwerk in ganz Europa und globale Expansion',
        
        region1: 'Mitteleuropa',
        region1Coverage: 'Deutschland, Österreich, Schweiz - 450+ Städte, 95% städtische Abdeckung, 48-Stunden-Lieferung',
        
        region2: 'Westeuropa',
        region2Coverage: 'Frankreich, Niederlande, Belgien, Luxemburg - 300+ Städte, 90% Abdeckung, 72-Stunden-Lieferung',
        
        region3: 'Nordeuropa',
        region3Coverage: 'Dänemark, Schweden, Norwegen, Finnland - 200+ Städte, 85% Abdeckung, Elektroflotten-Priorität',
        
        region4: 'Südeuropa',
        region4Coverage: 'Spanien, Italien, Portugal - 350+ Städte, expandierendes Netzwerk, Fahrradkurier-Fokus',
        
        sustainabilityTitle: 'Nachhaltigkeits-First-Verteilungsmodell',
        sustainabilityDesc: 'Jede Lieferung trägt zur Umweltrestaurierung bei',
        
        sustainability1: 'Zero-Emission-Flotte',
        sustainability1Desc: '75% Elektrofahrzeuge, 15% Fahrradkuriere in städtischen Gebieten, 10% Hybridfahrzeuge für Langstrecken. Ziel: 100% emissionsfrei bis 2026',
        
        sustainability2: 'CO₂-negative Operationen',
        sustainability2Desc: '150% CO₂-Ausgleich für alle Lieferungen durch verifizierte Aufforstungsprojekte. Jede 1.000 verteilte Prospekte = 1 gepflanzter Baum',
        
        sustainability3: 'Kreislaufwirtschaft',
        sustainability3Desc: 'Post-Kampagnen-Material-Sammel- und Recyclingservice. Partnerschaft mit Recyclinganlagen mit 98% Material-Rückgewinnungsrate',
        
        sustainability4: 'Grüne Partnerschaften',
        sustainability4Desc: 'Zusammenarbeit mit öko-zertifizierten Druckereien mit 100% erneuerbarer Energie, pflanzenbasierten Tinten und FSC-zertifiziertem Papier',
        
        valueTitle: 'Wertversprechen für Unternehmen',
        
        value1: 'Verbessertes Markenimage',
        value1Desc: 'Demonstrieren Sie Umweltengagement gegenüber Kunden. 73% der Verbraucher bevorzugen Marken mit nachhaltigen Praktiken. Zertifiziertes CO₂-neutrales Verteilungs-Badge für Ihre Kampagnen',
        
        value2: 'Kosteneffektives Marketing',
        value2Desc: '25% niedrigere Kosten vs. traditionelle Verteilung durch Routenoptimierung. Keine Mindestbestellmengen. Flexible Preisgestaltung für Startups und Unternehmen',
        
        value3: 'Messbarer Impact',
        value3Desc: 'Detaillierte ROI-Berichterstattung mit Engagement-Metriken, CO₂-Einsparungs-Zertifikaten und Nachhaltigkeits-Impact-Berichten für ESG-Compliance',
        
        value4: 'Regulatorische Compliance',
        value4Desc: 'Vollständige rechtliche Compliance von unserem Team verwaltet. Genehmigungen, Registrierungen und Dokumentation End-to-End verwaltet',
        
        value5: 'Gezielte Reichweite',
        value5Desc: 'Präzises Targeting nach Demografie, Postleitzahlen oder Geschäftstypen. Höhere Konversionsraten durch strategische Verteilung',
        
        value6: 'Schnelle Bereitstellung',
        value6Desc: 'Kampagnenaktivierung innerhalb von 48-72 Stunden. Echtzeit-Tracking-Dashboard. Flexible Terminplanung zur Abstimmung mit Produkteinführungen und Events',
        
        cta: 'Transformieren Sie Ihr Marketing mit nachhaltiger Verteilung',
        ctaButton: 'Angebot anfordern',
        learnMore: 'Service-Broschüre herunterladen'
      }
    };
    return translations[language][key] || key;
  };

  const processSteps = [
    { id: 0, title: t('step1'), desc: t('step1Desc'), icon: '📋' },
    { id: 1, title: t('step2'), desc: t('step2Desc'), icon: '📦' },
    { id: 2, title: t('step3'), desc: t('step3Desc'), icon: '🗺️' },
    { id: 3, title: t('step4'), desc: t('step4Desc'), icon: '🚚' },
    { id: 4, title: t('step5'), desc: t('step5Desc'), icon: '📊' }
  ];

  const compliance = [
    { title: t('compliance1'), desc: t('compliance1Desc'), icon: '🔒' },
    { title: t('compliance2'), desc: t('compliance2Desc'), icon: '⚖️' },
    { title: t('compliance3'), desc: t('compliance3Desc'), icon: '🌱' },
    { title: t('compliance4'), desc: t('compliance4Desc'), icon: '👷' }
  ];

  const regions = [
    { title: t('region1'), desc: t('region1Coverage'), icon: '🇩🇪' },
    { title: t('region2'), desc: t('region2Coverage'), icon: '🇫🇷' },
    { title: t('region3'), desc: t('region3Coverage'), icon: '🇸🇪' },
    { title: t('region4'), desc: t('region4Coverage'), icon: '🇪🇸' }
  ];

  const sustainability = [
    { title: t('sustainability1'), desc: t('sustainability1Desc'), icon: '⚡' },
    { title: t('sustainability2'), desc: t('sustainability2Desc'), icon: '🌲' },
    { title: t('sustainability3'), desc: t('sustainability3Desc'), icon: '♻️' },
    { title: t('sustainability4'), desc: t('sustainability4Desc'), icon: '🤝' }
  ];

  const values = [
    { title: t('value1'), desc: t('value1Desc'), icon: '✨' },
    { title: t('value2'), desc: t('value2Desc'), icon: '💰' },
    { title: t('value3'), desc: t('value3Desc'), icon: '📈' },
    { title: t('value4'), desc: t('value4Desc'), icon: '✅' },
    { title: t('value5'), desc: t('value5Desc'), icon: '🎯' },
    { title: t('value6'), desc: t('value6Desc'), icon: '⚡' }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(224, 245, 237, 0.95) 100%), url(https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=2065&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(13, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=2065&auto=format&fit=crop)',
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

      <div style={{ maxWidth: '1280px', margin: isMobile ? '60px auto' : isTablet ? '80px auto' : '100px auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '24px',
          textAlign: 'center'
        }}>{t('processTitle')}</h2>
        <p style={{
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          textAlign: 'center',
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>{t('processDesc')}</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {processSteps.map((step) => (
            <div
              key={step.id}
              onMouseEnter={() => setActiveStep(step.id)}
              onMouseLeave={() => setActiveStep(null)}
              style={{
                padding: '48px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: `1px solid ${activeStep === step.id ? '#00eaaf' : 'transparent'}`,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: activeStep === step.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: activeStep === step.id 
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
                  : '0 0 0 rgba(0, 0, 0, 0)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>{step.icon}</div>
              <h3 style={{
                fontSize: '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '16px'
              }}>{step.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{step.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '24px',
          textAlign: 'center'
        }}>{t('complianceTitle')}</h2>
        <p style={{
          fontSize: '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          textAlign: 'center',
          marginBottom: '60px'
        }}>{t('complianceDesc')}</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {compliance.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(`comp-${idx}`)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: '40px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: hoveredCard === `comp-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === `comp-${idx}` 
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
                  : '0 0 0 rgba(0, 0, 0, 0)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>{item.icon}</div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{item.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '24px',
          textAlign: 'center'
        }}>{t('coverageTitle')}</h2>
        <p style={{
          fontSize: '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          textAlign: 'center',
          marginBottom: '60px'
        }}>{t('coverageDesc')}</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {regions.map((region, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(`region-${idx}`)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: '40px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: hoveredCard === `region-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === `region-${idx}` 
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
                  : '0 0 0 rgba(0, 0, 0, 0)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>{region.icon}</div>
              <h3 style={{
                fontSize: '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{region.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{region.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '24px',
          textAlign: 'center'
        }}>{t('sustainabilityTitle')}</h2>
        <p style={{
          fontSize: '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          textAlign: 'center',
          marginBottom: '60px'
        }}>{t('sustainabilityDesc')}</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {sustainability.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(`sust-${idx}`)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: '40px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: hoveredCard === `sust-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === `sust-${idx}` 
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
                  : '0 0 0 rgba(0, 0, 0, 0)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>{item.icon}</div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{item.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('valueTitle')}</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {values.map((value, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(`value-${idx}`)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: '40px',
                borderRadius: '18px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: hoveredCard === `value-${idx}` ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === `value-${idx}` 
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
                  : '0 0 0 rgba(0, 0, 0, 0)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>{value.icon}</div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{value.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{value.desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          padding: '100px 40px',
          background: theme === 'light'
            ? 'linear-gradient(135deg, #e0f5ed 0%, #c0ede0 100%)'
            : 'linear-gradient(135deg, #0d2820 0%, #084535 100%)',
          borderRadius: '24px',
          marginBottom: '100px'
        }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '40px'
          }}>{t('cta')}</h2>
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              padding: '18px 48px',
              fontSize: '20px',
              fontWeight: '600',
              color: '#FFFFFF',
              backgroundColor: '#00eaaf',
              border: 'none',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>{t('ctaButton')}</button>
            <button style={{
              padding: '18px 48px',
              fontSize: '20px',
              fontWeight: '600',
              color: '#00eaaf',
              backgroundColor: 'transparent',
              border: '2px solid #00eaaf',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>{t('learnMore')}</button>
          </div>
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default ProspectDelivery;
