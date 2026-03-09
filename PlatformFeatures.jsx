import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const PlatformFeatures = () => {
  const { language } = useLanguage();
  const [hoveredCore, setHoveredCore] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [hoveredMetric, setHoveredMetric] = useState(null);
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
        heroTitle: 'Platform Features',
        heroSubtitle: 'Everything you need for sustainable streaming',
        heroDescription: 'Advanced features powered by renewable energy and cutting-edge technology',
        
        coreFeatures: 'Core Features',
        feature1: 'Ultra HD Streaming',
        feature1Icon: '🎬',
        feature1Desc: '4K/8K HDR streaming with 85% less energy consumption. Advanced codecs (AV1, H.266) deliver cinema-quality video while minimizing bandwidth and server load through AI-powered optimization',
        
        feature2: 'Unlimited Cloud Storage',
        feature2Icon: '☁️',
        feature2Desc: '100% renewable-powered cloud storage with automatic backup, version control, and intelligent archiving. Store unlimited content across solar and wind-powered data centers with zero emissions',
        
        feature3: 'Real-Time Analytics',
        feature3Icon: '📊',
        feature3Desc: 'Live dashboard tracking views, engagement, revenue, and carbon impact. AI-generated insights help optimize content strategy while measuring your environmental contribution',
        
        feature4: 'Smart Content Management',
        feature4Icon: '🎯',
        feature4Desc: 'Intuitive CMS with drag-drop organization, automated tagging, AI metadata generation, and bulk operations. Manage thousands of videos effortlessly with intelligent search and filtering',
        
        feature5: 'Universal Device Sync',
        feature5Icon: '📱',
        feature5Desc: 'Seamless synchronization across iOS, Android, Web, Smart TV, and gaming consoles. Pick up exactly where you left off with real-time progress tracking and cross-device playlists',
        
        feature6: 'Intelligent Downloads',
        feature6Icon: '⬇️',
        feature6Desc: 'Schedule downloads during peak renewable energy hours. AI predicts optimal download times based on solar/wind availability and automatically manages offline content library',
        
        advancedFeatures: 'Advanced Technology',
        tech1: 'Neural Compression',
        tech1Icon: '🧠',
        tech1Desc: 'Deep learning models reduce file sizes by 40% while maintaining pristine quality. Trained on millions of videos to achieve maximum compression efficiency without visual degradation',
        
        tech2: 'Adaptive Streaming',
        tech2Icon: '🔄',
        tech2Desc: 'Automatically adjusts quality based on network conditions, device capabilities, and available green energy. Ensures smooth playback while prioritizing renewable energy usage',
        
        tech3: 'Edge Delivery',
        tech3Icon: '🌐',
        tech3Desc: 'Content served from 150+ edge locations powered by local renewable sources. Sub-50ms latency globally with intelligent routing to minimize energy transmission losses',
        
        tech4: 'Live Streaming',
        tech4Icon: '🎥',
        tech4Desc: 'Real-time broadcasting with ultra-low latency (<3 seconds) and automatic transcoding to multiple resolutions. Interactive features like live chat, polls, and viewer participation',
        
        tech5: 'Collaborative Tools',
        tech5Icon: '👥',
        tech5Desc: 'Team workspaces with role-based permissions, approval workflows, and version control. Perfect for content teams managing large-scale sustainable media production',
        
        tech6: 'API Integration',
        tech6Icon: '🔌',
        tech6Desc: 'RESTful API and official SDKs for seamless integration with existing workflows. Webhooks, automation, and custom plugins for WordPress, Drupal, and major CMS platforms',
        
        security: 'Security & Privacy',
        securityIcon: '🔒',
        securityDesc: 'End-to-end encryption, GDPR compliance, SOC 2 Type II certified infrastructure, DRM protection, and granular access controls. Your content and data secured with enterprise-grade protection',
        
        performance: 'Performance Metrics',
        metric1: '85%',
        metric1Label: 'Energy Reduction',
        metric1Icon: '⚡',
        metric2: '99.99%',
        metric2Label: 'Uptime SLA',
        metric2Icon: '✅',
        metric3: '<50ms',
        metric3Label: 'Global Latency',
        metric3Icon: '🚀',
        metric4: '40%',
        metric4Label: 'Bandwidth Savings',
        metric4Icon: '📉',
        
        cta: 'Experience the most advanced sustainable streaming platform',
        ctaButton: 'Start Free 30-Day Trial',
        learnMore: 'View All Features'
      },
      de: {
        heroTitle: 'Plattform-Funktionen',
        heroSubtitle: 'Alles, was Sie für nachhaltiges Streaming benötigen',
        heroDescription: 'Fortschrittliche Funktionen betrieben durch erneuerbare Energie und neueste Technologie',
        
        coreFeatures: 'Kernfunktionen',
        feature1: 'Ultra HD Streaming',
        feature1Icon: '🎬',
        feature1Desc: '4K/8K HDR-Streaming mit 85% weniger Energieverbrauch. Fortschrittliche Codecs (AV1, H.266) liefern Kino-Qualität bei minimaler Bandbreite und Serverlast durch KI-Optimierung',
        
        feature2: 'Unbegrenzter Cloud-Speicher',
        feature2Icon: '☁️',
        feature2Desc: '100% erneuerbar betriebener Cloud-Speicher mit automatischem Backup, Versionskontrolle und intelligenter Archivierung. Speichern Sie unbegrenzt Content in Solar- und Windkraft-Rechenzentren ohne Emissionen',
        
        feature3: 'Echtzeit-Analysen',
        feature3Icon: '📊',
        feature3Desc: 'Live-Dashboard zur Verfolgung von Aufrufen, Engagement, Umsatz und CO₂-Wirkung. KI-generierte Einblicke helfen Content-Strategie zu optimieren und Umweltbeitrag zu messen',
        
        feature4: 'Intelligentes Content-Management',
        feature4Icon: '🎯',
        feature4Desc: 'Intuitives CMS mit Drag-Drop-Organisation, automatischer Verschlagwortung, KI-Metadaten-Generierung und Massenoperationen. Verwalten Sie tausende Videos mühelos mit intelligenter Suche und Filterung',
        
        feature5: 'Universelle Geräte-Synchronisation',
        feature5Icon: '📱',
        feature5Desc: 'Nahtlose Synchronisation über iOS, Android, Web, Smart TV und Spielkonsolen. Setzen Sie genau da fort wo Sie aufgehört haben mit Echtzeit-Fortschrittsverfolgung und geräteübergreifenden Playlists',
        
        feature6: 'Intelligente Downloads',
        feature6Icon: '⬇️',
        feature6Desc: 'Planen Sie Downloads während Spitzenzeiten erneuerbarer Energie. KI prognostiziert optimale Download-Zeiten basierend auf Solar-/Windverfügbarkeit und verwaltet automatisch Offline-Inhaltsbibliothek',
        
        advancedFeatures: 'Fortschrittliche Technologie',
        tech1: 'Neuronale Komprimierung',
        tech1Icon: '🧠',
        tech1Desc: 'Deep-Learning-Modelle reduzieren Dateigrößen um 40% bei makelloser Qualität. Trainiert an Millionen Videos für maximale Kompressionseffizienz ohne visuelle Beeinträchtigung',
        
        tech2: 'Adaptives Streaming',
        tech2Icon: '🔄',
        tech2Desc: 'Passt Qualität automatisch an Netzwerkbedingungen, Gerätefähigkeiten und verfügbare grüne Energie an. Gewährleistet flüssige Wiedergabe bei Priorisierung erneuerbarer Energienutzung',
        
        tech3: 'Edge-Auslieferung',
        tech3Icon: '🌐',
        tech3Desc: 'Content von 150+ Edge-Standorten mit lokalen erneuerbaren Quellen. Unter 50ms Latenz weltweit mit intelligentem Routing zur Minimierung von Energieübertragungsverlusten',
        
        tech4: 'Live-Streaming',
        tech4Icon: '🎥',
        tech4Desc: 'Echtzeit-Broadcasting mit ultra-niedriger Latenz (<3 Sekunden) und automatischer Transkodierung in mehrere Auflösungen. Interaktive Funktionen wie Live-Chat, Umfragen und Zuschauerteilnahme',
        
        tech5: 'Kollaborative Tools',
        tech5Icon: '👥',
        tech5Desc: 'Team-Arbeitsbereiche mit rollenbasierten Berechtigungen, Genehmigungsworkflows und Versionskontrolle. Perfekt für Content-Teams bei groß angelegter nachhaltiger Medienproduktion',
        
        tech6: 'API-Integration',
        tech6Icon: '🔌',
        tech6Desc: 'RESTful API und offizielle SDKs für nahtlose Integration in bestehende Workflows. Webhooks, Automatisierung und benutzerdefinierte Plugins für WordPress, Drupal und große CMS-Plattformen',
        
        security: 'Sicherheit & Datenschutz',
        securityIcon: '🔒',
        securityDesc: 'Ende-zu-Ende-Verschlüsselung, DSGVO-Konformität, SOC 2 Type II zertifizierte Infrastruktur, DRM-Schutz und granulare Zugriffskontrollen. Ihre Inhalte und Daten gesichert mit Unternehmens-Schutz',
        
        performance: 'Leistungsmetriken',
        metric1: '85%',
        metric1Label: 'Energiereduktion',
        metric1Icon: '⚡',
        metric2: '99,99%',
        metric2Label: 'Uptime-SLA',
        metric2Icon: '✅',
        metric3: '<50ms',
        metric3Label: 'Globale Latenz',
        metric3Icon: '🚀',
        metric4: '40%',
        metric4Label: 'Bandbreiteneinsparung',
        metric4Icon: '📉',
        
        cta: 'Erleben Sie die fortschrittlichste nachhaltige Streaming-Plattform',
        ctaButton: 'Kostenlose 30-Tage-Testversion starten',
        learnMore: 'Alle Funktionen ansehen'
      }
    };
    return translations[language][key] || key;
  };

  const coreFeatures = [
    { id: 'feature1', title: t('feature1'), icon: t('feature1Icon'), desc: t('feature1Desc') },
    { id: 'feature2', title: t('feature2'), icon: t('feature2Icon'), desc: t('feature2Desc') },
    { id: 'feature3', title: t('feature3'), icon: t('feature3Icon'), desc: t('feature3Desc') },
    { id: 'feature4', title: t('feature4'), icon: t('feature4Icon'), desc: t('feature4Desc') },
    { id: 'feature5', title: t('feature5'), icon: t('feature5Icon'), desc: t('feature5Desc') },
    { id: 'feature6', title: t('feature6'), icon: t('feature6Icon'), desc: t('feature6Desc') }
  ];

  const advancedFeatures = [
    { id: 'tech1', title: t('tech1'), icon: t('tech1Icon'), desc: t('tech1Desc') },
    { id: 'tech2', title: t('tech2'), icon: t('tech2Icon'), desc: t('tech2Desc') },
    { id: 'tech3', title: t('tech3'), icon: t('tech3Icon'), desc: t('tech3Desc') },
    { id: 'tech4', title: t('tech4'), icon: t('tech4Icon'), desc: t('tech4Desc') },
    { id: 'tech5', title: t('tech5'), icon: t('tech5Icon'), desc: t('tech5Desc') },
    { id: 'tech6', title: t('tech6'), icon: t('tech6Icon'), desc: t('tech6Desc') }
  ];

  const metrics = [
    { id: 'metric1', value: t('metric1'), label: t('metric1Label'), icon: t('metric1Icon') },
    { id: 'metric2', value: t('metric2'), label: t('metric2Label'), icon: t('metric2Icon') },
    { id: 'metric3', value: t('metric3'), label: t('metric3Label'), icon: t('metric3Icon') },
    { id: 'metric4', value: t('metric4'), label: t('metric4Label'), icon: t('metric4Icon') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light' 
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop)',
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
          color: '#86868B',
          maxWidth: '800px',
          margin: '0 auto'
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
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('coreFeatures')}</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {coreFeatures.map((feature) => (
            <div 
              key={feature.id}
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                borderRadius: '24px',
                padding: '48px',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: hoveredCore === feature.id ? '2px solid #00eaaf' : `2px solid ${theme === 'light' ? '#E5E5E7' : '#2D2D2F'}`,
                transform: hoveredCore === feature.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCore === feature.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                backdropFilter: hoveredCore === feature.id ? 'blur(20px)' : 'none'
              }}
              onMouseEnter={() => setHoveredCore(feature.id)}
              onMouseLeave={() => setHoveredCore(null)}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: '20px'
              }}>{feature.icon}</div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '20px'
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
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('advancedFeatures')}</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {advancedFeatures.map((feature) => (
            <div 
              key={feature.id}
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                borderRadius: '24px',
                padding: '48px',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: hoveredTech === feature.id ? '2px solid #00eaaf' : `2px solid ${theme === 'light' ? '#E5E5E7' : '#2D2D2F'}`,
                transform: hoveredTech === feature.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredTech === feature.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                backdropFilter: hoveredTech === feature.id ? 'blur(20px)' : 'none'
              }}
              onMouseEnter={() => setHoveredTech(feature.id)}
              onMouseLeave={() => setHoveredTech(null)}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: '20px'
              }}>{feature.icon}</div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '20px'
              }}>{feature.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{feature.desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          backgroundColor: theme === 'light' ? '#e8f5f2' : '#0e2820',
          borderRadius: '32px',
          padding: '80px 60px',
          textAlign: 'center',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          <div style={{
            fontSize: '56px',
            marginBottom: '24px'
          }}>{t('securityIcon')}</div>
          <h2 style={{
            fontSize: '42px',
            fontWeight: '700',
            color: '#00eaaf',
            marginBottom: '28px'
          }}>{t('security')}</h2>
          <p style={{
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            lineHeight: '1.7',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            maxWidth: '900px',
            margin: '0 auto'
          }}>{t('securityDesc')}</p>
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '60px',
          textAlign: 'center'
        }}>{t('performance')}</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {metrics.map((metric) => (
            <div 
              key={metric.id}
              style={{
                textAlign: 'center',
                padding: '48px 32px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                border: hoveredMetric === metric.id ? '2px solid #00eaaf' : `2px solid ${theme === 'light' ? '#E5E5E7' : '#2D2D2F'}`,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                transform: hoveredMetric === metric.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredMetric === metric.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}
              onMouseEnter={() => setHoveredMetric(metric.id)}
              onMouseLeave={() => setHoveredMetric(null)}
            >
              <div style={{
                fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
                marginBottom: '16px'
              }}>{metric.icon}</div>
              <div style={{
                fontSize: '56px',
                fontWeight: '700',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{metric.value}</div>
              <div style={{
                fontSize: '18px',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                fontWeight: '600'
              }}>{metric.label}</div>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          padding: '100px 40px',
          background: theme === 'light'
            ? 'linear-gradient(135deg, #e8f5f2 0%, #c8ede3 100%)'
            : 'linear-gradient(135deg, #0e2820 0%, #083d2f 100%)',
          borderRadius: '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '40px',
            lineHeight: '1.2'
          }}>{t('cta')}</h2>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '20px 50px',
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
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

export default PlatformFeatures;
