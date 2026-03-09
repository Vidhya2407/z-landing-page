import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const PlatformAPI = () => {
  const { language } = useLanguage();
  const [hoveredService, setHoveredService] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [hoveredIntegration, setHoveredIntegration] = useState(null);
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
        heroTitle: 'Developer API & Integration',
        heroSubtitle: 'Build sustainable applications with our comprehensive API',
        heroDescription: 'Enterprise-grade REST API, SDKs, and integration tools for developers',
        
        apiTitle: 'RESTful API',
        apiIcon: '🔌',
        apiDesc: 'Full-featured REST API with OAuth 2.0 authentication, comprehensive rate limiting (10,000 requests/hour), and detailed error handling. Access all platform features programmatically with consistent JSON responses',
        
        sdkTitle: 'Official SDKs & Libraries',
        sdkIcon: '📦',
        sdkDesc: 'Production-ready SDKs for JavaScript/TypeScript, Python, Ruby, Go, PHP, and .NET. Complete documentation, type definitions, and code examples for rapid integration',
        
        pluginsTitle: 'CMS & Platform Plugins',
        pluginsIcon: '🔧',
        pluginsDesc: 'Ready-made plugins for WordPress, Drupal, Joomla, Shopify, and Magento. One-click installation with automatic updates and configuration wizards',
        
        docsTitle: 'Comprehensive Documentation',
        docsIcon: '📚',
        docsDesc: 'Interactive API reference, step-by-step tutorials, code samples in 10+ languages, video guides, and architectural best practices. Searchable knowledge base with community contributions',
        
        webhooksTitle: 'Real-Time Webhooks',
        webhooksIcon: '⚡',
        webhooksDesc: 'Event-driven webhooks for video uploads, transcoding completion, view milestones, payment events, and carbon credit generation. Custom retry logic and webhook signature verification',
        
        supportTitle: '24/7 Developer Support',
        supportIcon: '💬',
        supportDesc: 'Dedicated developer support team via Slack, Discord, email, and GitHub. Average response time <2 hours with SLA guarantees for Enterprise plans',
        
        features: 'API Features',
        feature1: 'GraphQL & REST endpoints',
        feature1Icon: '🌐',
        feature2: 'WebSocket real-time streams',
        feature2Icon: '📡',
        feature3: 'Batch operations support',
        feature3Icon: '📊',
        feature4: 'Sandbox environment',
        feature4Icon: '🧪',
        feature5: 'API versioning (v1, v2, v3)',
        feature5Icon: '🔢',
        feature6: 'Custom webhook endpoints',
        feature6Icon: '🪝',
        feature7: 'OAuth 2.0 & API keys',
        feature7Icon: '🔐',
        feature8: 'Rate limit headers',
        feature8Icon: '⏱️',
        feature9: 'Comprehensive logging',
        feature9Icon: '📝',
        feature10: 'Auto-generated API clients',
        feature10Icon: '🤖',
        
        quickStart: 'Quick Start Example',
        codeExample: `// Install SDK\nnpm install @zero-carbon/sdk\n\n// Initialize client\nconst ZeroCarbon = require('@zero-carbon/sdk');\nconst client = new ZeroCarbon({\n  apiKey: 'your_api_key',\n  environment: 'production'\n});\n\n// Upload video\nconst video = await client.videos.upload({\n  file: './my-video.mp4',\n  title: 'Sustainable Content',\n  carbonOptimized: true\n});\n\n// Track carbon savings\nconst impact = await client.analytics.carbonImpact({\n  videoId: video.id\n});\n\nconsole.log(\`Saved \${impact.co2Saved}kg CO₂\`);\n`,
        
        integrations: 'Popular Integrations',
        integration1: 'Stripe for payments',
        integration1Icon: '💳',
        integration2: 'AWS S3 for storage',
        integration2Icon: '☁️',
        integration3: 'Cloudflare CDN',
        integration3Icon: '🌍',
        integration4: 'Google Analytics',
        integration4Icon: '📈',
        integration5: 'Zapier automation',
        integration5Icon: '⚙️',
        integration6: 'Slack notifications',
        integration6Icon: '💬',
        
        pricing: 'API Pricing',
        pricingFree: 'Free tier: 1,000 requests/day',
        pricingPro: 'Pro: 10,000 requests/hour - Included with Professional plan',
        pricingEnterprise: 'Enterprise: Unlimited requests - Custom SLA',
        
        cta: 'Start building today',
        ctaButton: 'Get API Access',
        viewDocs: 'View Full Documentation'
      },
      de: {
        heroTitle: 'Entwickler-API & Integration',
        heroSubtitle: 'Erstellen Sie nachhaltige Anwendungen mit unserer umfassenden API',
        heroDescription: 'Enterprise-grade REST-API, SDKs und Integrations-Tools für Entwickler',
        
        apiTitle: 'RESTful API',
        apiIcon: '🔌',
        apiDesc: 'Voll ausgestattete REST-API mit OAuth 2.0-Authentifizierung, umfassendem Rate-Limiting (10.000 Anfragen/Stunde) und detaillierter Fehlerbehandlung. Greifen Sie programmatisch auf alle Plattformfunktionen mit konsistenten JSON-Antworten zu',
        
        sdkTitle: 'Offizielle SDKs & Bibliotheken',
        sdkIcon: '📦',
        sdkDesc: 'Produktionsreife SDKs für JavaScript/TypeScript, Python, Ruby, Go, PHP und .NET. Vollständige Dokumentation, Typdefinitionen und Code-Beispiele für schnelle Integration',
        
        pluginsTitle: 'CMS & Platform-Plugins',
        pluginsIcon: '🔧',
        pluginsDesc: 'Fertige Plugins für WordPress, Drupal, Joomla, Shopify und Magento. Ein-Klick-Installation mit automatischen Updates und Konfigurationsassistenten',
        
        docsTitle: 'Umfassende Dokumentation',
        docsIcon: '📚',
        docsDesc: 'Interaktive API-Referenz, Schritt-für-Schritt-Tutorials, Code-Beispiele in 10+ Sprachen, Video-Anleitungen und architektonische Best Practices. Durchsuchbare Wissensdatenbank mit Community-Beiträgen',
        
        webhooksTitle: 'Echtzeit-Webhooks',
        webhooksIcon: '⚡',
        webhooksDesc: 'Ereignisgesteuerte Webhooks für Video-Uploads, Transkodierungsabschluss, Ansichtsmeilensteine, Zahlungsereignisse und CO₂-Kredit-Generierung. Benutzerdefinierte Wiederholungslogik und Webhook-Signaturverifizierung',
        
        supportTitle: '24/7-Entwickler-Support',
        supportIcon: '💬',
        supportDesc: 'Dediziertes Entwickler-Support-Team via Slack, Discord, E-Mail und GitHub. Durchschnittliche Antwortzeit <2 Stunden mit SLA-Garantien für Enterprise-Pläne',
        
        features: 'API-Funktionen',
        feature1: 'GraphQL & REST-Endpunkte',
        feature1Icon: '🌐',
        feature2: 'WebSocket-Echtzeit-Streams',
        feature2Icon: '📡',
        feature3: 'Batch-Operationen-Unterstützung',
        feature3Icon: '📊',
        feature4: 'Sandbox-Umgebung',
        feature4Icon: '🧪',
        feature5: 'API-Versionierung (v1, v2, v3)',
        feature5Icon: '🔢',
        feature6: 'Benutzerdefinierte Webhook-Endpunkte',
        feature6Icon: '🪝',
        feature7: 'OAuth 2.0 & API-Schlüssel',
        feature7Icon: '🔐',
        feature8: 'Rate-Limit-Header',
        feature8Icon: '⏱️',
        feature9: 'Umfassendes Logging',
        feature9Icon: '📝',
        feature10: 'Auto-generierte API-Clients',
        feature10Icon: '🤖',
        
        quickStart: 'Schnellstart-Beispiel',
        codeExample: `// SDK installieren\nnpm install @zero-carbon/sdk\n\n// Client initialisieren\nconst ZeroCarbon = require('@zero-carbon/sdk');\nconst client = new ZeroCarbon({\n  apiKey: 'ihr_api_key',\n  environment: 'production'\n});\n\n// Video hochladen\nconst video = await client.videos.upload({\n  file: './mein-video.mp4',\n  title: 'Nachhaltiger Content',\n  carbonOptimized: true\n});\n\n// CO₂-Einsparungen verfolgen\nconst impact = await client.analytics.carbonImpact({\n  videoId: video.id\n});\n\nconsole.log(\`\${impact.co2Saved}kg CO₂ eingespart\`);\n`,
        
        integrations: 'Beliebte Integrationen',
        integration1: 'Stripe für Zahlungen',
        integration1Icon: '💳',
        integration2: 'AWS S3 für Speicher',
        integration2Icon: '☁️',
        integration3: 'Cloudflare CDN',
        integration3Icon: '🌍',
        integration4: 'Google Analytics',
        integration4Icon: '📈',
        integration5: 'Zapier-Automatisierung',
        integration5Icon: '⚙️',
        integration6: 'Slack-Benachrichtigungen',
        integration6Icon: '💬',
        
        pricing: 'API-Preise',
        pricingFree: 'Kostenlos: 1.000 Anfragen/Tag',
        pricingPro: 'Pro: 10.000 Anfragen/Stunde - Im Professional-Plan enthalten',
        pricingEnterprise: 'Enterprise: Unbegrenzte Anfragen - Individuelles SLA',
        
        cta: 'Beginnen Sie heute mit der Entwicklung',
        ctaButton: 'API-Zugang erhalten',
        viewDocs: 'Vollständige Dokumentation ansehen'
      }
    };
    return translations[language][key] || key;
  };

  const apiServices = [
    { id: 'api', icon: t('apiIcon'), title: t('apiTitle'), desc: t('apiDesc') },
    { id: 'sdk', icon: t('sdkIcon'), title: t('sdkTitle'), desc: t('sdkDesc') },
    { id: 'plugins', icon: t('pluginsIcon'), title: t('pluginsTitle'), desc: t('pluginsDesc') },
    { id: 'docs', icon: t('docsIcon'), title: t('docsTitle'), desc: t('docsDesc') },
    { id: 'webhooks', icon: t('webhooksIcon'), title: t('webhooksTitle'), desc: t('webhooksDesc') },
    { id: 'support', icon: t('supportIcon'), title: t('supportTitle'), desc: t('supportDesc') }
  ];

  const features = [
    { id: 'f1', icon: t('feature1Icon'), text: t('feature1') },
    { id: 'f2', icon: t('feature2Icon'), text: t('feature2') },
    { id: 'f3', icon: t('feature3Icon'), text: t('feature3') },
    { id: 'f4', icon: t('feature4Icon'), text: t('feature4') },
    { id: 'f5', icon: t('feature5Icon'), text: t('feature5') },
    { id: 'f6', icon: t('feature6Icon'), text: t('feature6') },
    { id: 'f7', icon: t('feature7Icon'), text: t('feature7') },
    { id: 'f8', icon: t('feature8Icon'), text: t('feature8') },
    { id: 'f9', icon: t('feature9Icon'), text: t('feature9') },
    { id: 'f10', icon: t('feature10Icon'), text: t('feature10') }
  ];

  const integrations = [
    { id: 'i1', icon: t('integration1Icon'), text: t('integration1') },
    { id: 'i2', icon: t('integration2Icon'), text: t('integration2') },
    { id: 'i3', icon: t('integration3Icon'), text: t('integration3') },
    { id: 'i4', icon: t('integration4Icon'), text: t('integration4') },
    { id: 'i5', icon: t('integration5Icon'), text: t('integration5') },
    { id: 'i6', icon: t('integration6Icon'), text: t('integration6') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(232, 240, 255, 0.95) 0%, rgba(200, 222, 255, 0.95) 100%), url(https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(26, 34, 48, 0.95) 0%, rgba(15, 22, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop)',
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
        margin: '0 auto',
        padding: '80px 40px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {apiServices.map((service) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              style={{
                padding: '48px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                border: hoveredService === service.id ? '2px solid #00eaaf' : `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.1)'}`,
                boxShadow: hoveredService === service.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                transform: hoveredService === service.id ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                backdropFilter: hoveredService === service.id ? 'blur(20px)' : 'none',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
                marginBottom: '20px'
              }}>{service.icon}</div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '16px',
                letterSpacing: '-0.3px'
              }}>{service.title}</h3>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{service.desc}</p>
            </div>
          ))}
        </div>

        <div style={{
          backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
          borderRadius: '24px',
          padding: '48px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          <h3 style={{
            fontSize: '32px',
            fontWeight: '600',
            color: '#00eaaf',
            marginBottom: '24px'
          }}>{t('quickStart')}</h3>
          <pre style={{
            backgroundColor: '#000',
            color: '#00eaaf',
            padding: '32px',
            borderRadius: '18px',
            fontFamily: 'monospace',
            fontSize: '14px',
            lineHeight: '1.8',
            overflowX: 'auto',
            whiteSpace: 'pre'
          }}>{t('codeExample')}</pre>
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '48px',
          textAlign: 'center'
        }}>{t('features')}</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {features.map((feature) => (
            <div
              key={feature.id}
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
              style={{
                padding: '28px',
                backgroundColor: theme === 'light' ? '#F0F4F7' : '#1D1D1F',
                borderRadius: '18px',
                border: hoveredFeature === feature.id ? '2px solid #00eaaf' : '2px solid transparent',
                boxShadow: hoveredFeature === feature.id
                  ? '0 12px 24px rgba(0, 234, 175, 0.12)'
                  : '0 2px 8px rgba(0, 0, 0, 0.04)',
                transform: hoveredFeature === feature.id ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}
            >
              <span style={{ fontSize: '32px' }}>{feature.icon}</span>
              <span style={{
                fontSize: '17px',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                fontWeight: '500'
              }}>{feature.text}</span>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '48px',
          textAlign: 'center'
        }}>{t('integrations')}</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {integrations.map((integration) => (
            <div
              key={integration.id}
              onMouseEnter={() => setHoveredIntegration(integration.id)}
              onMouseLeave={() => setHoveredIntegration(null)}
              style={{
                padding: '32px',
                backgroundColor: theme === 'light' ? '#F0F4F7' : '#1D1D1F',
                borderRadius: '18px',
                textAlign: 'center',
                border: hoveredIntegration === integration.id ? '2px solid #00eaaf' : '2px solid transparent',
                boxShadow: hoveredIntegration === integration.id
                  ? '0 12px 24px rgba(0, 234, 175, 0.12)'
                  : 'none',
                transform: hoveredIntegration === integration.id ? 'scale(1.05)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px', marginBottom: '12px' }}>{integration.icon}</div>
              <div style={{
                fontSize: '18px',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                fontWeight: '500'
              }}>{integration.text}</div>
            </div>
          ))}
        </div>

        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: '#00eaaf',
          marginBottom: '48px',
          textAlign: 'center'
        }}>{t('pricing')}</h2>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto 100px'
        }}>
          {[t('pricingFree'), t('pricingPro'), t('pricingEnterprise')].map((price, idx) => (
            <div key={idx} style={{
              backgroundColor: theme === 'light' ? '#F0F4F7' : '#1D1D1F',
              borderRadius: '18px',
              padding: '32px',
              marginBottom: '20px',
              fontSize: '18px',
              color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
            }}>✓ {price}</div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          padding: '100px 40px',
          background: theme === 'light'
            ? 'linear-gradient(135deg, #e8f0ff 0%, #c8deff 100%)'
            : 'linear-gradient(135deg, #1a2230 0%, #0f1620 100%)',
          borderRadius: '32px'
        }}>
          <h2 style={{
            fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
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
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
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
              fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
              fontWeight: '600',
              color: '#00eaaf',
              backgroundColor: 'transparent',
              border: '2px solid #00eaaf',
              borderRadius: '980px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>{t('viewDocs')}</button>
          </div>
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default PlatformAPI;
