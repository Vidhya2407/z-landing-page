import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const SustainabilityImpact = () => {
  const { language } = useLanguage();
  const [hoveredMetric, setHoveredMetric] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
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
        heroTitle: 'Environmental Impact',
        heroSubtitle: 'Measuring our contribution to a sustainable future',
        heroDescription: 'Real-time tracking of our global environmental restoration efforts',
        
        globalImpact: 'Global Impact Metrics',
        metric1Value: '2.5M kg',
        metric1Label: 'CO₂ Saved Globally',
        metric1Icon: '🌍',
        metric1Detail: 'Equivalent to 15,000 flights avoided',
        
        metric2Value: '150+',
        metric2Label: 'Renewable Edge Locations',
        metric2Icon: '⚡',
        metric2Detail: '100% solar and wind powered',
        
        metric3Value: '85%',
        metric3Label: 'Energy Optimization',
        metric3Icon: '💡',
        metric3Detail: 'vs. traditional streaming platforms',
        
        metric4Value: '50K+',
        metric4Label: 'Carbon Credits Generated',
        metric4Icon: '🪙',
        metric4Detail: 'Blockchain-verified and tradeable',
        
        metric5Value: '500K',
        metric5Label: 'Trees Planted Annually',
        metric5Icon: '🌳',
        metric5Detail: 'Across 5 continents',
        
        metric6Value: '99.8%',
        metric6Label: 'Renewable Energy Mix',
        metric6Icon: '♻️',
        metric6Detail: 'Direct power purchase agreements',
        
        projects: 'Active Sustainability Projects',
        
        project1Title: 'Amazon Rainforest Reforestation',
        project1Icon: '🌴',
        project1Desc: 'Planting 100,000 trees annually in partnership with indigenous communities to restore critical rainforest ecosystems. Working with local tribes to protect biodiversity hotspots. Current progress: 250,000 trees planted since 2022. Target: 1M trees by 2027. Verified by Rainforest Alliance',
        
        project2Title: 'Ocean Cleanup Initiative',
        project2Icon: '🌊',
        project2Desc: 'Funding removal of 500 tons of ocean plastic through advanced cleanup technology and coastal community partnerships. Support for marine ecosystem restoration including coral reef regeneration and seagrass meadow protection. Partnership with Ocean Cleanup Foundation. Impact: 1,200 tons removed to date',
        
        project3Title: 'Solar Farm Expansion',
        project3Icon: '☀️',
        project3Desc: 'Building 250MW solar capacity across 3 continents to power our edge network and local communities. Direct partnership with 40+ solar farms in Southern Europe, North Africa, and Asia. Power Usage Effectiveness of 1.15. Surplus energy sold to local grids. Community solar programs provide free electricity to 5,000+ families',
        
        project4Title: 'Carbon Capture Technology',
        project4Icon: '💨',
        project4Desc: 'Investing in direct air capture facilities capable of removing 10,000 tons of CO₂ annually from the atmosphere. Partnership with Carbon Engineering and Climeworks. Permanent geological storage in Iceland and Norway. Blockchain-verified carbon removal certificates. Target: 50,000 tons annual capacity by 2026',
        
        project5Title: 'Mangrove Reforestation',
        project5Icon: '🌿',
        project5Desc: 'Restoring 15,000 hectares of coastal mangrove forests that sequester 3x more carbon than traditional forests. Protection of critical breeding grounds for marine species. Support for coastal communities through sustainable fishing programs. Current progress: 5,000 hectares across Indonesia, Philippines, and Vietnam',
        
        project6Title: 'Renewable Energy R&D',
        project6Icon: '🔬',
        project6Desc: 'Investing €1.8M annually in next-generation green technologies: advanced energy storage, quantum computing for climate modeling, AI-optimized renewable grid management. Partnership with MIT Climate Lab, ETH Zurich, Stanford Woods Institute. 12 patents pending in green streaming technologies',
        
        transparency: 'Radical Transparency in Sustainability',
        transparencyDesc: 'Full transparency in all sustainability metrics and third-party verified impact reports. Public real-time dashboard updated every 15 minutes. Monthly sustainability reports audited by DNV GL and TÜV SÜD. Annual carbon accounting following ISO 14064-3 standards. Open API for researchers and climate organizations',
        
        cta: 'Track our environmental impact in real-time',
        ctaButton: 'View Impact Dashboard',
        learnMore: 'Download 2024 Impact Report'
      },
      de: {
        heroTitle: 'Umweltwirkung',
        heroSubtitle: 'Messung unseres Beitrags zu einer nachhaltigen Zukunft',
        heroDescription: 'Echtzeit-Verfolgung unserer globalen Umweltrestaurierungs-Bemühungen',
        
        globalImpact: 'Globale Wirkungsmetriken',
        metric1Value: '2,5M kg',
        metric1Label: 'Weltweit eingespartes CO₂',
        metric1Icon: '🌍',
        metric1Detail: 'Entspricht 15.000 vermiedenen Flügen',
        
        metric2Value: '150+',
        metric2Label: 'Erneuerbare Edge-Standorte',
        metric2Icon: '⚡',
        metric2Detail: '100% Solar- und Windenergie',
        
        metric3Value: '85%',
        metric3Label: 'Energieoptimierung',
        metric3Icon: '💡',
        metric3Detail: 'vs. traditionelle Streaming-Plattformen',
        
        metric4Value: '50K+',
        metric4Label: 'Generierte CO₂-Zertifikate',
        metric4Icon: '🪙',
        metric4Detail: 'Blockchain-verifiziert und handelbar',
        
        metric5Value: '500K',
        metric5Label: 'Jährlich gepflanzte Bäume',
        metric5Icon: '🌳',
        metric5Detail: 'Auf 5 Kontinenten',
        
        metric6Value: '99,8%',
        metric6Label: 'Erneuerbare Energiemix',
        metric6Icon: '♻️',
        metric6Detail: 'Direkte Stromabnahmeverträge',
        
        projects: 'Aktive Nachhaltigkeitsprojekte',
        
        project1Title: 'Amazonas-Regenwald-Aufforstung',
        project1Icon: '🌴',
        project1Desc: 'Pflanzung von 100.000 Bäumen jährlich in Partnerschaft mit indigenen Gemeinschaften zur Wiederherstellung kritischer Regenwald-Ökosysteme. Zusammenarbeit mit lokalen Stämmen zum Schutz von Biodiversitäts-Hotspots. Aktueller Fortschritt: 250.000 Bäume gepflanzt seit 2022. Ziel: 1M Bäume bis 2027. Verifiziert durch Rainforest Alliance',
        
        project2Title: 'Ozeanreinigungs-Initiative',
        project2Icon: '🌊',
        project2Desc: 'Finanzierung der Entfernung von 500 Tonnen Ozeanplastik durch fortschrittliche Reinigungstechnologie und Küstengemeinde-Partnerschaften. Unterstützung für Meeres-Ökosystem-Restaurierung einschließlich Korallenriff-Regenerierung und Seegraswiesen-Schutz. Partnerschaft mit Ocean Cleanup Foundation. Impact: 1.200 Tonnen entfernt bis heute',
        
        project3Title: 'Solarfarm-Erweiterung',
        project3Icon: '☀️',
        project3Desc: 'Aufbau von 250MW Solarkapazität auf 3 Kontinenten für unser Edge-Netzwerk und lokale Gemeinschaften. Direkte Partnerschaft mit 40+ Solarfarmen in Südeuropa, Nordafrika und Asien. Power-Usage-Effectiveness von 1,15. Überschussenergie an lokale Netze verkauft. Community-Solarprogramme versorgen 5.000+ Familien mit kostenloser Elektrizität',
        
        project4Title: 'CO₂-Abscheidungstechnologie',
        project4Icon: '💨',
        project4Desc: 'Investition in Direct-Air-Capture-Anlagen, die jährlich 10.000 Tonnen CO₂ aus der Atmosphäre entfernen können. Partnerschaft mit Carbon Engineering und Climeworks. Permanente geologische Speicherung in Island und Norwegen. Blockchain-verifizierte CO₂-Entfernungs-Zertifikate. Ziel: 50.000 Tonnen Jahreskapazität bis 2026',
        
        project5Title: 'Mangroven-Aufforstung',
        project5Icon: '🌿',
        project5Desc: 'Wiederherstellung von 15.000 Hektar küstennaher Mangrovenwälder, die 3x mehr CO₂ als traditionelle Wälder sequestrieren. Schutz kritischer Brutgebiete für Meeresarten. Unterstützung für Küstengemeinden durch nachhaltige Fischerei-Programme. Aktueller Fortschritt: 5.000 Hektar in Indonesien, Philippinen und Vietnam',
        
        project6Title: 'Erneuerbare Energie F&E',
        project6Icon: '🔬',
        project6Desc: 'Investition von €1,8M jährlich in grüne Technologien der nächsten Generation: fortgeschrittene Energiespeicherung, Quantencomputing für Klimamodellierung, KI-optimiertes erneuerbares Netzmanagement. Partnerschaft mit MIT Climate Lab, ETH Zürich, Stanford Woods Institute. 12 anhängige Patente in grünen Streaming-Technologien',
        
        transparency: 'Radikale Transparenz in Nachhaltigkeit',
        transparencyDesc: 'Volle Transparenz bei allen Nachhaltigkeitsmetriken und durch Dritte verifizierten Wirkungsberichten. Öffentliches Echtzeit-Dashboard alle 15 Minuten aktualisiert. Monatliche Nachhaltigkeitsberichte geprüft durch DNV GL und TÜV SÜD. Jährliche CO₂-Bilanzierung nach ISO 14064-3 Standards. Offene API für Forscher und Klimaorganisationen',
        
        cta: 'Verfolgen Sie unsere Umweltwirkung in Echtzeit',
        ctaButton: 'Impact-Dashboard ansehen',
        learnMore: 'Impact-Bericht 2024 herunterladen'
      }
    };
    return translations[language][key] || key;
  };

  const metrics = [
    { value: t('metric1Value'), label: t('metric1Label'), icon: t('metric1Icon'), detail: t('metric1Detail') },
    { value: t('metric2Value'), label: t('metric2Label'), icon: t('metric2Icon'), detail: t('metric2Detail') },
    { value: t('metric3Value'), label: t('metric3Label'), icon: t('metric3Icon'), detail: t('metric3Detail') },
    { value: t('metric4Value'), label: t('metric4Label'), icon: t('metric4Icon'), detail: t('metric4Detail') },
    { value: t('metric5Value'), label: t('metric5Label'), icon: t('metric5Icon'), detail: t('metric5Detail') },
    { value: t('metric6Value'), label: t('metric6Label'), icon: t('metric6Icon'), detail: t('metric6Detail') }
  ];

  const projects = [
    { title: t('project1Title'), icon: t('project1Icon'), desc: t('project1Desc') },
    { title: t('project2Title'), icon: t('project2Icon'), desc: t('project2Desc') },
    { title: t('project3Title'), icon: t('project3Icon'), desc: t('project3Desc') },
    { title: t('project4Title'), icon: t('project4Icon'), desc: t('project4Desc') },
    { title: t('project5Title'), icon: t('project5Icon'), desc: t('project5Desc') },
    { title: t('project6Title'), icon: t('project6Icon'), desc: t('project6Desc') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(232, 245, 242, 0.95) 0%, rgba(200, 237, 227, 0.95) 100%), url(https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=2032&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(14, 40, 32, 0.95) 0%, rgba(8, 61, 47, 0.95) 100%), url(https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=2032&auto=format&fit=crop)',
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
        }}>{t('globalImpact')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
        }}>
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredMetric(idx)}
              onMouseLeave={() => setHoveredMetric(null)}
              style={{
                textAlign: 'center',
                padding: '48px 32px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
                backdropFilter: hoveredMetric === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredMetric === idx 
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredMetric === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredMetric === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: '56px', marginBottom: '16px' }}>{metric.icon}</div>
              <div style={{
                fontSize: '56px',
                fontWeight: '700',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{metric.value}</div>
              <div style={{
                fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '8px'
              }}>{metric.label}</div>
              <div style={{
                fontSize: '15px',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{metric.detail}</div>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          textAlign: 'center',
          color: '#00eaaf',
          marginBottom: '60px'
        }}>{t('projects')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {projects.map((project, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                padding: '48px 40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
                backdropFilter: hoveredProject === idx ? 'blur(20px)' : 'none',
                boxShadow: hoveredProject === idx
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredProject === idx ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: `2px solid ${hoveredProject === idx ? '#00eaaf' : 'transparent'}`
              }}
            >
              <div style={{ fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px', marginBottom: '20px' }}>{project.icon}</div>
              <h3 style={{
                fontSize: '32px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '20px'
              }}>{project.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
              }}>{project.desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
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
          backgroundColor: theme === 'light' ? '#ffffff' : '#15181D',
          borderRadius: '24px'
        }}>
          <h2 style={{
            fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '48px'
          }}>{t('cta')}</h2>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '20px 50px',
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              fontWeight: '600',
              color: '#FFFFFF',
              backgroundColor: '#00eaaf',
              border: 'none',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
              boxShadow: '0 8px 24px rgba(0, 234, 175, 0.3)'
            }}>{t('ctaButton')}</button>
            <button style={{
              padding: '20px 50px',
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              fontWeight: '600',
              color: '#00eaaf',
              backgroundColor: 'transparent',
              border: '2px solid #00eaaf',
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

export default SustainabilityImpact;
