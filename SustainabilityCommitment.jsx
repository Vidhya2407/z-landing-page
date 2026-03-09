import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const SustainabilityCommitment = () => {
  const { language } = useLanguage();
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
        heroTitle: 'Our Sustainability Commitment',
        heroSubtitle: 'Building a carbon-negative future for digital entertainment',
        heroDescription: 'Pioneering the intersection of technology innovation and environmental restoration',
        
        vision: 'Our Vision',
        visionDesc: 'To create the world\'s first truly sustainable streaming platform that not only eliminates carbon emissions but actively removes CO₂ from the atmosphere through technology innovation and renewable energy infrastructure. We envision a digital entertainment ecosystem where every stream, every view, and every interaction contributes to planetary healing and climate restoration',
        
        carbon: 'Carbon Neutrality & Beyond',
        carbonDesc: 'Achieved 100% carbon neutrality in 2023 through verified renewable energy and offset programs. Current target: 200% carbon negative by 2026 through direct air capture investments, advanced carbon sequestration technologies, and reforestation partnerships across 5 continents. Annual removal capacity: 50,000 tonnes CO₂-eq. Third-party verified by Climate Neutral Certified and Science Based Targets initiative',
        
        renewable: '100% Renewable Energy',
        renewableDesc: 'Every byte transmitted through our network is powered by verified renewable sources including solar, wind, and hydroelectric power. Direct partnerships with 40+ solar farms across Southern Europe (250MW capacity), offshore wind installations in Northern Europe (180MW contracted capacity), and run-of-river hydroelectric plants in Alpine regions. Zero fossil fuel dependency achieved Q2 2023. Power Usage Effectiveness (PUE) of 1.15 vs. industry average of 1.6',
        
        circular: 'Circular Economy',
        circularDesc: 'Hardware lifecycle management with 98% component recycling rate, zero e-waste to landfills, and carbon-negative server manufacturing through renewable-powered facilities. Right-to-repair design principles ensure 10+ year hardware longevity. Partnerships with certified e-waste recyclers extract rare earth materials for reuse. Modular server architecture enables component-level upgrades reducing waste by 85%. 100% recycled aluminum and steel in data center construction',
        
        transparency: 'Radical Transparency',
        transparencyDesc: 'Public real-time dashboard (dashboard.zero-carbon.com) showing energy sources, carbon emissions, offset projects, and renewable energy mix updated every 15 minutes. Monthly sustainability reports audited by third-party environmental certification bodies (DNV GL, TÜV SÜD). Annual externally audited carbon accounting following ISO 14064-3 standards. Open API for researchers and climate organizations to access anonymized sustainability data',
        
        innovation: 'Continuous Innovation',
        innovationDesc: 'Investing 15% of annual revenue (€1.8M in 2024) into R&D for next-generation green technologies including AI optimization algorithms, quantum computing for climate modeling, advanced carbon capture methods, and breakthrough energy storage solutions. Active research partnerships with MIT Climate Lab, ETH Zurich Energy Institute, and Stanford Woods Institute for the Environment. 12 patents pending in green streaming technologies',
        
        biodiversity: 'Biodiversity Protection',
        biodiversityDesc: 'Beyond carbon reduction, we invest in ecosystem restoration projects including seagrass meadow restoration (3x carbon sequestration vs. forests), mangrove reforestation in coastal regions, and peatland conservation. Partnership with Rewilding Europe to restore 50,000 hectares of degraded ecosystems by 2027. Annual biodiversity impact assessments following IUCN standards',
        
        waterConservation: 'Water Conservation',
        waterConservationDesc: 'Data centers utilize advanced cooling systems requiring 95% less water than traditional facilities. Closed-loop cooling systems recycle water continuously. Rainwater harvesting systems at all facilities. Zero discharge policy prevents water pollution. Annual water savings: 2.5 million liters vs. conventional infrastructure',
        
        cta: 'Join us in building a sustainable digital future',
        ctaButton: 'View Our Impact Dashboard',
        learnMore: 'Read 2024 Sustainability Report'
      },
      de: {
        heroTitle: 'Unser Nachhaltigkeitsversprechen',
        heroSubtitle: 'Aufbau einer CO₂-negativen Zukunft für digitale Unterhaltung',
        heroDescription: 'Pionierarbeit an der Schnittstelle von Technologieinnovation und Umweltrestaurierung',
        
        vision: 'Unsere Vision',
        visionDesc: 'Die weltweit erste wirklich nachhaltige Streaming-Plattform zu schaffen, die nicht nur CO₂-Emissionen eliminiert, sondern aktiv CO₂ aus der Atmosphäre entfernt durch Technologieinnovation und erneuerbare Energieinfrastruktur. Wir stellen uns ein digitales Unterhaltungs-Ökosystem vor, in dem jeder Stream, jede Ansicht und jede Interaktion zur planetaren Heilung und Klimarestaurierung beiträgt',
        
        carbon: 'Klimaneutralität & darüber hinaus',
        carbonDesc: '100% Klimaneutralität erreicht in 2023 durch verifizierte erneuerbare Energie und Ausgleichsprogramme. Aktuelles Ziel: 200% CO₂-negativ bis 2026 durch Direct-Air-Capture-Investitionen, fortgeschrittene CO₂-Sequestrierungstechnologien und Aufforstungspartnerschaften auf 5 Kontinenten. Jährliche Entfernungskapazität: 50.000 Tonnen CO₂-äq. Drittanbieter-verifiziert durch Climate Neutral Certified und Science Based Targets Initiative',
        
        renewable: '100% erneuerbare Energie',
        renewableDesc: 'Jedes über unser Netzwerk übertragene Byte wird durch verifizierte erneuerbare Quellen betrieben einschließlich Solar-, Wind- und Wasserkraft. Direkte Partnerschaften mit 40+ Solarfarmen in Südeuropa (250MW Kapazität), Offshore-Windanlagen in Nordeuropa (180MW vertraglich gesicherte Kapazität) und Laufwasserkraftwerken in Alpenregionen. Null Abhängigkeit von fossilen Brennstoffen erreicht Q2 2023. Power Usage Effectiveness (PUE) von 1,15 vs. Branchendurchschnitt 1,6',
        
        circular: 'Kreislaufwirtschaft',
        circularDesc: 'Hardware-Lebenszyklus-Management mit 98% Komponenten-Recyclingrate, Null Elektroschrott auf Deponien und CO₂-negative Serverherstellung durch Anlagen mit erneuerbarer Energie. Right-to-Repair-Designprinzipien gewährleisten 10+ Jahre Hardware-Langlebigkeit. Partnerschaften mit zertifizierten E-Waste-Recyclern extrahieren Seltene Erden zur Wiederverwendung. Modulare Server-Architektur ermöglicht Upgrades auf Komponentenebene und reduziert Abfall um 85%. 100% recyceltes Aluminium und Stahl im Rechenzentrumsbau',
        
        transparency: 'Radikale Transparenz',
        transparencyDesc: 'Öffentliches Echtzeit-Dashboard (dashboard.zero-carbon.com) zeigt Energiequellen, CO₂-Emissionen, Ausgleichsprojekte und erneuerbaren Energiemix alle 15 Minuten aktualisiert. Monatliche Nachhaltigkeitsberichte geprüft durch Drittanbieter-Umweltzertifizierungsstellen (DNV GL, TÜV SÜD). Jährliche extern geprüfte CO₂-Buchhaltung nach ISO 14064-3 Standards. Offene API für Forscher und Klimaorganisationen zum Zugriff auf anonymisierte Nachhaltigkeitsdaten',
        
        innovation: 'Kontinuierliche Innovation',
        innovationDesc: 'Investition von 15% des Jahresumsatzes (€1,8M in 2024) in F&E für grüne Technologien der nächsten Generation einschließlich KI-Optimierungsalgorithmen, Quantencomputing für Klimamodellierung, fortgeschrittene CO₂-Abscheidungsmethoden und bahnbrechende Energiespeicherlösungen. Aktive Forschungspartnerschaften mit MIT Climate Lab, ETH Zürich Energy Institute und Stanford Woods Institute for the Environment. 12 anhängige Patente in grünen Streaming-Technologien',
        
        biodiversity: 'Biodiversitätsschutz',
        biodiversityDesc: 'Über CO₂-Reduktion hinaus investieren wir in Ökosystem-Restaurierungsprojekte einschließlich Seegraswiesen-Restaurierung (3x CO₂-Sequestrierung vs. Wälder), Mangroven-Aufforstung in Küstenregionen und Torfland-Erhaltung. Partnerschaft mit Rewilding Europe zur Restaurierung von 50.000 Hektar degradierter Ökosysteme bis 2027. Jährliche Biodiversitäts-Impact-Bewertungen nach IUCN-Standards',
        
        waterConservation: 'Wasserschutz',
        waterConservationDesc: 'Rechenzentren nutzen fortgeschrittene Kühlsysteme, die 95% weniger Wasser als traditionelle Anlagen benötigen. Geschlossene Kühlsysteme recyceln Wasser kontinuierlich. Regenwassersammlungssysteme an allen Standorten. Null-Abfluss-Politik verhindert Wasserverschmutzung. Jährliche Wassereinsparung: 2,5 Millionen Liter vs. konventionelle Infrastruktur',
        
        cta: 'Bauen Sie mit uns eine nachhaltige digitale Zukunft',
        ctaButton: 'Impact-Dashboard ansehen',
        learnMore: 'Nachhaltigkeitsbericht 2024 lesen'
      }
    };
    return translations[language][key] || key;
  };

  const commitments = [
    { id: 'vision', title: t('vision'), desc: t('visionDesc'), icon: '🎯' },
    { id: 'carbon', title: t('carbon'), desc: t('carbonDesc'), icon: '🌱' },
    { id: 'renewable', title: t('renewable'), desc: t('renewableDesc'), icon: '⚡' },
    { id: 'circular', title: t('circular'), desc: t('circularDesc'), icon: '♻️' },
    { id: 'transparency', title: t('transparency'), desc: t('transparencyDesc'), icon: '📊' },
    { id: 'innovation', title: t('innovation'), desc: t('innovationDesc'), icon: '🔬' },
    { id: 'biodiversity', title: t('biodiversity'), desc: t('biodiversityDesc'), icon: '🌿' },
    { id: 'waterConservation', title: t('waterConservation'), desc: t('waterConservationDesc'), icon: '💧' }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '100px 16px 70px' : isTablet ? '120px 20px 85px' : '140px 20px 100px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(232, 245, 242, 0.95) 0%, rgba(200, 237, 227, 0.95) 50%, rgba(212, 244, 234, 0.95) 100%), url(https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(14, 40, 32, 0.95) 0%, rgba(8, 61, 47, 0.95) 50%, rgba(10, 48, 40, 0.95) 100%), url(https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013&auto=format&fit=crop)',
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
        padding: isMobile ? '60px 20px' : isTablet ? '70px 30px' : '80px 40px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: isMobile ? '24px' : '32px'
        }}>
          {commitments.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: '48px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.1)'}`,
                boxShadow: hoveredCard === item.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 8px 16px rgba(0, 0, 0, 0.08)',
                transform: hoveredCard === item.id ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: '48px',
                marginBottom: '24px',
                display: 'block'
              }}>
                {item.icon}
              </div>
              <h3 style={{
                fontSize: '32px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '20px',
                letterSpacing: '-0.3px'
              }}>
                {item.title}
              </h3>
              <p style={{
                fontSize: '18px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                opacity: 0.9
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        padding: '80px 20px 120px',
        backgroundColor: theme === 'light' ? '#ffffff' : '#121212'
      }}>
        <h2 style={{
          fontSize: '48px',
          fontWeight: '600',
          color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
          marginBottom: '32px'
        }}>
          {t('cta')}
        </h2>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            padding: '16px 48px',
            fontSize: '18px',
            fontWeight: '500',
            color: '#FFFFFF',
            backgroundColor: '#00eaaf',
            border: 'none',
            borderRadius: '980px',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 4px 12px rgba(0, 234, 175, 0.3)'
          }}>
            {t('ctaButton')}
          </button>
          <button style={{
            padding: '16px 48px',
            fontSize: '18px',
            fontWeight: '500',
            color: theme === 'light' ? '#00eaaf' : '#00eaaf',
            backgroundColor: 'transparent',
            border: `2px solid #00eaaf`,
            borderRadius: '980px',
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

export default SustainabilityCommitment;
