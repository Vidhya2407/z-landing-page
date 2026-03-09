import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const TechnologyAI = () => {
  const { language } = useLanguage();
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [hoveredCapability, setHoveredCapability] = useState(null);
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
        heroTitle: 'AI & Machine Learning',
        heroSubtitle: 'Intelligent optimization for zero-carbon streaming',
        heroDescription: 'Advanced AI algorithms reduce energy consumption while enhancing streaming quality',
        
        featuresTitle: 'AI-Powered Features',
        featuresDesc: 'Machine learning models trained on millions of streaming sessions',
        
        compression: 'Neural Compression',
        compressionIcon: '🧠',
        compressionDesc: 'Deep learning models reduce video file sizes by 40% while maintaining 4K/8K quality through advanced neural networks trained on millions of streaming sessions. Perceptual quality optimization ensures viewers experience pristine video quality at significantly reduced bitrates. Adaptive encoding adjusts compression based on content complexity and motion patterns',
        
        prediction: 'Predictive Caching',
        predictionIcon: '🔮',
        predictionDesc: 'ML algorithms predict viewing patterns to pre-load content during off-peak renewable energy hours, reducing server load by 65% and optimizing green energy usage. Intelligent content distribution places popular content closer to viewers during high renewable energy availability. Reduces network congestion and transmission energy costs',
        
        routing: 'Smart Routing',
        routingIcon: '🗺️',
        routingDesc: 'AI-powered content delivery selects the greenest server path based on real-time renewable energy availability across our global network. Dynamic load balancing prioritizes servers powered by solar/wind during peak generation. Reduces carbon footprint by 30% compared to traditional routing. Maintains sub-50ms latency globally',
        
        quality: 'Quality Optimization',
        qualityIcon: '📊',
        qualityDesc: 'Dynamic resolution adjustment using computer vision to match device capabilities, network conditions, and available green energy in real-time. Seamless quality transitions imperceptible to viewers. Reduces bandwidth consumption by 35% without sacrificing user experience. Automatic HDR/SDR switching based on device support',
        
        additionalTitle: 'Advanced AI Capabilities',
        
        personalization: 'Content Personalization',
        personalizationIcon: '🎯',
        personalizationDesc: 'Privacy-first recommendation engine using federated learning. Recommendations generated locally on-device without sending personal data to servers',
        
        moderation: 'AI Content Moderation',
        moderationIcon: '🛡️',
        moderationDesc: 'Automated content safety screening using computer vision and NLP. Detects policy violations while respecting creator freedom',
        
        transcription: 'Auto Transcription & Translation',
        transcriptionIcon: '🌐',
        transcriptionDesc: 'Real-time speech-to-text in 40+ languages. Neural machine translation for global accessibility with 95% accuracy',
        
        metrics: 'AI Performance Metrics',
        metric1: '40%',
        metric1Label: 'Bandwidth Reduction',
        metric1Icon: '📉',
        metric2: '65%',
        metric2Label: 'Server Load Decrease',
        metric2Icon: '⚡',
        metric3: '30%',
        metric3Label: 'Carbon Savings Per Stream',
        metric3Icon: '🌱',
        metric4: '95%',
        metric4Label: 'Quality Preservation',
        metric4Icon: '✨',
        
        cta: 'Experience AI-powered sustainable streaming',
        ctaButton: 'Start Free Trial',
        learnMore: 'View Technical Details'
      },
      de: {
        heroTitle: 'KI & maschinelles Lernen',
        heroSubtitle: 'Intelligente Optimierung für klimaneutrales Streaming',
        heroDescription: 'Fortgeschrittene KI-Algorithmen reduzieren Energieverbrauch bei verbesserter Streaming-Qualität',
        
        featuresTitle: 'KI-gestützte Funktionen',
        featuresDesc: 'Machine-Learning-Modelle trainiert an Millionen von Streaming-Sitzungen',
        
        compression: 'Neuronale Komprimierung',
        compressionIcon: '🧠',
        compressionDesc: 'Deep-Learning-Modelle reduzieren Videodateigrößen um 40% bei gleichbleibender 4K/8K-Qualität durch fortgeschrittene neuronale Netze, trainiert an Millionen von Streaming-Sitzungen. Perzeptuelle Qualitätsoptimierung gewährleistet makelloses Videoerlebnis bei deutlich reduzierter Bitrate. Adaptive Kodierung passt Kompression an Inhalts-Komplexität und Bewegungsmuster an',
        
        prediction: 'Prädiktives Caching',
        predictionIcon: '🔮',
        predictionDesc: 'ML-Algorithmen prognostizieren Sehgewohnheiten, um Inhalte während Zeiten erneuerbarer Energiespitzen vorab zu laden, reduzieren Serverlast um 65% und optimieren grüne Energienutzung. Intelligente Content-Verteilung platziert beliebte Inhalte näher an Zuschauern während hoher erneuerbarer Energieverfügbarkeit. Reduziert Netzwerküberlastung und Übertragungsenergiekosten',
        
        routing: 'Intelligentes Routing',
        routingIcon: '🗺️',
        routingDesc: 'KI-gestützte Content-Delivery wählt den grünsten Serverpfad basierend auf Echtzeit-Verfügbarkeit erneuerbarer Energie in unserem globalen Netzwerk. Dynamischer Load-Balancing priorisiert Server mit Solar-/Windenergie während Spitzenerzeugung. Reduziert CO₂-Fußabdruck um 30% vs. traditionellem Routing. Erhält Sub-50ms-Latenz weltweit',
        
        quality: 'Qualitätsoptimierung',
        qualityIcon: '📊',
        qualityDesc: 'Dynamische Auflösungsanpassung mittels Computer Vision, abgestimmt auf Gerätefähigkeiten, Netzwerkbedingungen und verfügbare grüne Energie in Echtzeit. Nahtlose Qualitätsübergänge für Zuschauer nicht wahrnehmbar. Reduziert Bandbreitenverbrauch um 35% ohne Beeinträchtigung der Nutzererfahrung. Automatische HDR/SDR-Umschaltung basierend auf Geräte-Support',
        
        additionalTitle: 'Erweiterte KI-Funktionen',
        
        personalization: 'Content-Personalisierung',
        personalizationIcon: '🎯',
        personalizationDesc: 'Privacy-First-Empfehlungsalgorithmus mit föderiertem Lernen. Empfehlungen lokal auf dem Gerät generiert ohne Übermittlung persönlicher Daten an Server',
        
        moderation: 'KI-Content-Moderation',
        moderationIcon: '🛡️',
        moderationDesc: 'Automatisiertes Content-Safety-Screening mit Computer Vision und NLP. Erkennt Richtlinienverstöße unter Respektierung der Creator-Freiheit',
        
        transcription: 'Auto-Transkription & Übersetzung',
        transcriptionIcon: '🌐',
        transcriptionDesc: 'Echtzeit-Sprache-zu-Text in 40+ Sprachen. Neuronale maschinelle Übersetzung für globale Zugänglichkeit mit 95% Genauigkeit',
        
        metrics: 'KI-Leistungsmetriken',
        metric1: '40%',
        metric1Label: 'Bandbreitenreduktion',
        metric1Icon: '📉',
        metric2: '65%',
        metric2Label: 'Verringerung der Serverlast',
        metric2Icon: '⚡',
        metric3: '30%',
        metric3Label: 'CO₂-Einsparung pro Stream',
        metric3Icon: '🌱',
        metric4: '95%',
        metric4Label: 'Qualitätserhaltung',
        metric4Icon: '✨',
        
        cta: 'Erleben Sie KI-gesteuertes nachhaltiges Streaming',
        ctaButton: 'Kostenlose Testversion starten',
        learnMore: 'Technische Details ansehen'
      }
    };
    return translations[language][key] || key;
  };

  const coreFeatures = [
    { id: 'compression', title: t('compression'), icon: t('compressionIcon'), desc: t('compressionDesc') },
    { id: 'prediction', title: t('prediction'), icon: t('predictionIcon'), desc: t('predictionDesc') },
    { id: 'routing', title: t('routing'), icon: t('routingIcon'), desc: t('routingDesc') },
    { id: 'quality', title: t('quality'), icon: t('qualityIcon'), desc: t('qualityDesc') }
  ];

  const additionalFeatures = [
    { id: 'personalization', title: t('personalization'), icon: t('personalizationIcon'), desc: t('personalizationDesc') },
    { id: 'moderation', title: t('moderation'), icon: t('moderationIcon'), desc: t('moderationDesc') },
    { id: 'transcription', title: t('transcription'), icon: t('transcriptionIcon'), desc: t('transcriptionDesc') }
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
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(18, 18, 18, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop)',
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
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {coreFeatures.map((feature) => (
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {additionalFeatures.map((feature) => (
            <div 
              key={feature.id}
              style={{
                padding: '40px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                border: hoveredCapability === feature.id 
                  ? '2px solid #00eaaf' 
                  : `2px solid ${theme === 'light' ? '#E5E5E7' : '#2D2D2F'}`,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                transform: hoveredCapability === feature.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCapability === feature.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                backdropFilter: hoveredCapability === feature.id ? 'blur(20px)' : 'none'
              }}
              onMouseEnter={() => setHoveredCapability(feature.id)}
              onMouseLeave={() => setHoveredCapability(null)}
            >
              <div style={{
                fontSize: '48px',
                marginBottom: '16px'
              }}>{feature.icon}</div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '12px'
              }}>{feature.title}</h3>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.6',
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
        }}>{t('metrics')}</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '32px',
          marginBottom: '100px'
        }}>
          {metrics.map((metric) => (
            <div 
              key={metric.id}
              style={{
                padding: '48px 32px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#e8f5f2' : '#0e2820',
                textAlign: 'center',
                border: hoveredMetric === metric.id 
                  ? '2px solid #00eaaf' 
                  : '2px solid transparent',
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
                fontSize: '48px',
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
                fontWeight: '500',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{metric.label}</div>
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

export default TechnologyAI;
