import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const TechnologyInfrastructure = () => {
  const { language } = useLanguage();
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [hoveredStat, setHoveredStat] = useState(null);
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
        heroTitle: 'Green Infrastructure',
        heroSubtitle: '100% renewable energy powering global edge network',
        heroDescription: 'LEED Platinum certified data centers with industry-leading energy efficiency',
        
        featuresTitle: 'Infrastructure Features',
        featuresDesc: 'Sustainable technology powering the future of streaming',
        
        datacenters: 'Renewable Data Centers',
        datacentersIcon: '🏢',
        datacentersDesc: '150+ edge locations worldwide powered exclusively by solar, wind, and hydroelectric energy with zero fossil fuel dependency. LEED Platinum certification across all facilities. Power Usage Effectiveness (PUE) of 1.15 vs industry average 1.6. Waste heat recovery systems provide district heating to local communities. 100% carbon-neutral operations certified by Gold Standard',
        
        edge: 'Edge Computing Network',
        edgeIcon: '🌐',
        edgeDesc: 'Distributed processing nodes reduce latency to <50ms globally while minimizing energy transmission losses through strategic placement near renewable sources. Content cached at edge locations reduces origin server load by 95%. Dynamic content routing based on real-time renewable energy availability. Reduces network bandwidth consumption by 65% through intelligent caching',
        
        cooling: 'Advanced Cooling Systems',
        coolingIcon: '❄️',
        coolingDesc: 'Water-free liquid cooling and AI-optimized thermal management reduce cooling energy consumption by 85% compared to traditional data centers. Direct liquid cooling maintains optimal component temperatures. Ambient air cooling during cooler seasons. Geothermal heat exchange systems. Zero water consumption in cooling processes. AI-predicted thermal load balancing across racks',
        
        hardware: 'Sustainable Hardware',
        hardwareIcon: '♻️',
        hardwareDesc: 'Carbon-negative server lifecycle with 98% component recycling rate, modular upgrades to extend hardware lifespan, and renewable-powered manufacturing. Server components manufactured using 100% renewable energy. Conflict-free mineral sourcing. Modular design allows CPU/GPU upgrades without full server replacement. End-of-life hardware refurbishment program. Zero e-waste to landfills through certified recycling partners',
        
        monitoring: 'Real-Time Carbon Monitoring',
        monitoringIcon: '📊',
        monitoringDesc: 'Live tracking of energy sources, carbon emissions, and renewable energy percentage across all infrastructure with public transparency dashboard. Real-time dashboard shows: Current renewable energy percentage (99.8% average), Carbon emissions per stream hour (2.8g CO₂-eq), Energy source breakdown (60% solar, 30% wind, 8% hydro), Monthly sustainability reports audited by third-party certifiers',
        
        additionalTitle: 'Infrastructure Statistics',
        
        stats1: '150+',
        stats1Label: 'Edge Locations',
        stats1Icon: '🗺️',
        stats1Desc: 'Global coverage with sub-50ms latency in 95% of populated regions',
        
        stats2: '100%',
        stats2Label: 'Renewable Energy',
        stats2Icon: '⚡',
        stats2Desc: 'Direct power purchase agreements with solar/wind farms ensuring zero fossil fuel usage',
        
        stats3: '95%',
        stats3Label: 'CO₂ Reduction',
        stats3Icon: '🌱',
        stats3Desc: 'Compared to traditional streaming infrastructure with fossil fuel dependency',
        
        stats4: '1.15',
        stats4Label: 'PUE Rating',
        stats4Icon: '⚙️',
        stats4Desc: 'Industry-leading Power Usage Effectiveness vs. industry average of 1.6',
        
        cta: 'Learn more about our sustainable infrastructure',
        ctaButton: 'View Sustainability Report',
        learnMore: 'Technical Documentation'
      },
      de: {
        heroTitle: 'Grüne Infrastruktur',
        heroSubtitle: '100% erneuerbare Energie für globales Edge-Netzwerk',
        heroDescription: 'LEED-Platinum-zertifizierte Rechenzentren mit branchenführender Energieeffizienz',
        
        featuresTitle: 'Infrastruktur-Funktionen',
        featuresDesc: 'Nachhaltige Technologie für die Zukunft des Streamings',
        
        datacenters: 'Erneuerbare Rechenzentren',
        datacentersIcon: '🏢',
        datacentersDesc: '150+ Edge-Standorte weltweit, ausschließlich mit Solar-, Wind- und Wasserkraft betrieben, ohne Abhängigkeit von fossilen Brennstoffen. LEED-Platinum-Zertifizierung für alle Anlagen. Power-Usage-Effectiveness (PUE) von 1,15 vs. Branchendurchschnitt 1,6. Abwärmerückgewinnungssysteme versorgen lokale Gemeinschaften mit Fernwärme. 100% klimaneutrale Operationen zertifiziert durch Gold Standard',
        
        edge: 'Edge-Computing-Netzwerk',
        edgeIcon: '🌐',
        edgeDesc: 'Verteilte Verarbeitungsknoten reduzieren Latenz auf <50ms weltweit, während Energieübertragungsverluste durch strategische Platzierung nahe erneuerbarer Quellen minimiert werden. Content an Edge-Standorten gecached reduziert Origin-Server-Last um 95%. Dynamisches Content-Routing basierend auf Echtzeit-Verfügbarkeit erneuerbarer Energie. Reduziert Netzwerkbandbreitenverbrauch um 65% durch intelligentes Caching',
        
        cooling: 'Fortgeschrittene Kühlsysteme',
        coolingIcon: '❄️',
        coolingDesc: 'Wasserfreie Flüssigkühlung und KI-optimiertes Wärmemanagement reduzieren Kühlenergieverbrauch um 85% im Vergleich zu traditionellen Rechenzentren. Direkte Flüssigkühlung erhält optimale Komponententemperaturen. Umgebungsluft-Kühlung während kühlerer Jahreszeiten. Geothermische Wärmetauschsysteme. Null Wasserverbrauch in Kühlprozessen. KI-prognostiziertes thermisches Load-Balancing über Racks',
        
        hardware: 'Nachhaltige Hardware',
        hardwareIcon: '♻️',
        hardwareDesc: 'CO₂-negativer Server-Lebenszyklus mit 98% Komponentenrecyclingrate, modularen Upgrades zur Verlängerung der Hardware-Lebensdauer und mit erneuerbarer Energie betriebener Fertigung. Serverkomponenten hergestellt mit 100% erneuerbarer Energie. Konfliktfreie Mineralienbeschaffung. Modulares Design ermöglicht CPU/GPU-Upgrades ohne vollständigen Serveraustausch. End-of-Life-Hardware-Aufbereitungsprogramm. Null Elektroschrott auf Deponien durch zertifizierte Recycling-Partner',
        
        monitoring: 'Echtzeit-CO₂-Überwachung',
        monitoringIcon: '📊',
        monitoringDesc: 'Live-Tracking von Energiequellen, CO₂-Emissionen und erneuerbarer Energieprozentsatz über die gesamte Infrastruktur mit öffentlichem Transparenz-Dashboard. Echtzeit-Dashboard zeigt: Aktuelle erneuerbare Energieprozentsatz (99,8% Durchschnitt), CO₂-Emissionen pro Stream-Stunde (2,8g CO₂-eq), Energiequellen-Aufschlüsselung (60% Solar, 30% Wind, 8% Wasser), Monatliche Nachhaltigkeitsberichte geprüft durch Drittanbieter-Zertifizierer',
        
        additionalTitle: 'Infrastruktur-Statistiken',
        
        stats1: '150+',
        stats1Label: 'Edge-Standorte',
        stats1Icon: '🗺️',
        stats1Desc: 'Globale Abdeckung mit Sub-50ms-Latenz in 95% der bevölkerten Regionen',
        
        stats2: '100%',
        stats2Label: 'Erneuerbare Energie',
        stats2Icon: '⚡',
        stats2Desc: 'Direkte Stromabnahmeverträge mit Solar-/Windfarmen gewährleisten null fossile Brennstoffnutzung',
        
        stats3: '95%',
        stats3Label: 'CO₂-Reduktion',
        stats3Icon: '🌱',
        stats3Desc: 'Im Vergleich zu traditioneller Streaming-Infrastruktur mit fossiler Brennstoffabhängigkeit',
        
        stats4: '1,15',
        stats4Label: 'PUE-Bewertung',
        stats4Icon: '⚙️',
        stats4Desc: 'Branchenführende Power-Usage-Effectiveness vs. Branchendurchschnitt von 1,6',
        
        cta: 'Erfahren Sie mehr über unsere nachhaltige Infrastruktur',
        ctaButton: 'Nachhaltigkeitsbericht ansehen',
        learnMore: 'Technische Dokumentation'
      }
    };
    return translations[language][key] || key;
  };

  const features = [
    { id: 'datacenters', title: t('datacenters'), icon: t('datacentersIcon'), desc: t('datacentersDesc') },
    { id: 'edge', title: t('edge'), icon: t('edgeIcon'), desc: t('edgeDesc') },
    { id: 'cooling', title: t('cooling'), icon: t('coolingIcon'), desc: t('coolingDesc') },
    { id: 'hardware', title: t('hardware'), icon: t('hardwareIcon'), desc: t('hardwareDesc') },
    { id: 'monitoring', title: t('monitoring'), icon: t('monitoringIcon'), desc: t('monitoringDesc') }
  ];

  const stats = [
    { id: 'stats1', value: t('stats1'), label: t('stats1Label'), icon: t('stats1Icon'), desc: t('stats1Desc') },
    { id: 'stats2', value: t('stats2'), label: t('stats2Label'), icon: t('stats2Icon'), desc: t('stats2Desc') },
    { id: 'stats3', value: t('stats3'), label: t('stats3Label'), icon: t('stats3Icon'), desc: t('stats3Desc') },
    { id: 'stats4', value: t('stats4'), label: t('stats4Label'), icon: t('stats4Icon'), desc: t('stats4Desc') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(18, 18, 18, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop)',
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
          color: '#00eaaf',
          marginBottom: '24px',
          textAlign: 'center'
        }}>{t('featuresTitle')}</h2>
        <p style={{
          fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
          color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
          textAlign: 'center',
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>{t('featuresDesc')}</p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {features.map((feature) => (
            <div 
              key={feature.id}
              style={{
                padding: '48px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                border: hoveredFeature === feature.id 
                  ? '2px solid #00eaaf' 
                  : `2px solid ${theme === 'light' ? '#E5E5E7' : '#2D2D2F'}`,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                transform: hoveredFeature === feature.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredFeature === feature.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                backdropFilter: hoveredFeature === feature.id ? 'blur(20px)' : 'none'
              }}
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: '20px'
              }}>{feature.icon}</div>
              <h3 style={{
                fontSize: '28px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '16px'
              }}>{feature.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{feature.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('additionalTitle')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {stats.map((stat) => (
            <div 
              key={stat.id}
              style={{
                padding: '48px 32px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                textAlign: 'center',
                border: hoveredStat === stat.id 
                  ? '2px solid #00eaaf' 
                  : '2px solid transparent',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                transform: hoveredStat === stat.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredStat === stat.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}
              onMouseEnter={() => setHoveredStat(stat.id)}
              onMouseLeave={() => setHoveredStat(null)}
            >
              <div style={{
                fontSize: '48px',
                marginBottom: '16px'
              }}>{stat.icon}</div>
              <div style={{
                fontSize: '56px',
                fontWeight: '700',
                color: '#00eaaf',
                marginBottom: '8px'
              }}>{stat.value}</div>
              <div style={{
                fontSize: '20px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '12px'
              }}>{stat.label}</div>
              <p style={{
                fontSize: '15px',
                lineHeight: '1.5',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{stat.desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          padding: '100px 60px',
          background: theme === 'light'
            ? 'linear-gradient(135deg, #e8f5f2 0%, #c8ede3 100%)'
            : 'linear-gradient(135deg, #0e2820 0%, #083d2f 100%)',
          borderRadius: '32px',
          marginBottom: '100px'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '40px',
            lineHeight: '1.2'
          }}>{t('cta')}</h2>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '20px 50px',
              fontSize: '20px',
              fontWeight: '600',
              color: '#FFFFFF',
              backgroundColor: '#00eaaf',
              border: 'none',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'transform 0.2s ease'
            }}>{t('ctaButton')}</button>
            <button style={{
              padding: '20px 50px',
              fontSize: '20px',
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

export default TechnologyInfrastructure;
