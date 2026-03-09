import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const PlatformPricing = () => {
  const { language } = useLanguage();
  const [hoveredPlan, setHoveredPlan] = useState(null);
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
        heroTitle: 'Simple, Transparent Pricing',
        heroSubtitle: 'Choose your sustainable streaming plan',
        heroDescription: 'All plans are 100% carbon-neutral with 10% revenue funding global reforestation',
        
        starter: 'Green Starter',
        starterIcon: '🌱',
        starterPrice: '€9.99',
        starterDesc: 'Perfect for individuals starting their sustainable streaming journey',
        starterFeature1: 'HD streaming (1080p)',
        starterFeature2: '100GB cloud storage',
        starterFeature3: '2 simultaneous devices',
        starterFeature4: 'Basic analytics dashboard',
        starterFeature5: 'Green token rewards',
        starterFeature6: 'Carbon offset tracking',
        starterFeature7: '100% renewable energy',
        starterFeature8: 'Email support',
        
        professional: 'Professional',
        professionalIcon: '⚡',
        professionalPrice: '€14.99',
        professionalDesc: 'Ideal for families and content creators committed to sustainability',
        professionalFeature1: '4K Ultra HD streaming',
        professionalFeature2: '500GB cloud storage',
        professionalFeature3: '5 simultaneous devices',
        professionalFeature4: 'Advanced analytics & AI insights',
        professionalFeature5: 'NFT marketplace access',
        professionalFeature6: 'Priority green token rewards',
        professionalFeature7: 'Carbon credit generation',
        professionalFeature8: 'Priority email & chat support',
        professionalFeature9: 'Offline downloads',
        professionalFeature10: 'Ad-free experience',
        
        enterprise: 'Enterprise',
        enterpriseIcon: '🏢',
        enterprisePrice: '€19.99',
        enterpriseDesc: 'For organizations making significant environmental impact',
        enterpriseFeature1: '8K streaming + HDR',
        enterpriseFeature2: 'Unlimited cloud storage',
        enterpriseFeature3: 'Unlimited devices',
        enterpriseFeature4: 'Full API access & SDKs',
        enterpriseFeature5: 'White-label options',
        enterpriseFeature6: 'Custom carbon credit programs',
        enterpriseFeature7: 'Dedicated account manager',
        enterpriseFeature8: '24/7 priority support',
        enterpriseFeature9: 'Advanced team collaboration',
        enterpriseFeature10: 'Custom integrations',
        enterpriseFeature11: 'SLA guarantees (99.99%)',
        enterpriseFeature12: 'Quarterly sustainability reports',
        
        custom: 'Custom Solutions',
        customIcon: '🚀',
        customPrice: 'Contact Us',
        customDesc: 'Tailored enterprise solutions for large-scale operations',
        customFeature1: 'Custom infrastructure deployment',
        customFeature2: 'Dedicated renewable energy contracts',
        customFeature3: 'Custom blockchain integrations',
        customFeature4: 'White-glove onboarding',
        customFeature5: 'Regulatory compliance assistance',
        customFeature6: 'Custom carbon accounting',
        
        perMonth: '/month',
        selectPlan: 'Select Plan',
        contactSales: 'Contact Sales',
        
        guarantee: '30-Day Money-Back Guarantee',
        guaranteeIcon: '✅',
        guaranteeDesc: 'Try risk-free for 30 days. Not satisfied? Get a full refund, no questions asked.',
        
        compare: 'Compare All Plans',
        allFeatures: 'All plans include',
        allFeature1: '100% carbon-neutral streaming',
        allFeature2: 'Green token rewards program',
        allFeature3: 'Real-time carbon impact tracking',
        allFeature4: 'Cross-platform device support',
        allFeature5: 'Secure encrypted connections',
        allFeature6: '10% revenue to reforestation',
        
        faq: 'Frequently Asked Questions',
        faqQ1: 'Can I switch plans anytime?',
        faqA1: 'Yes, upgrade or downgrade your plan at any time with prorated billing.',
        faqQ2: 'What payment methods do you accept?',
        faqA2: 'We accept all major credit cards, PayPal, and cryptocurrency payments.',
        faqQ3: 'Is there a long-term commitment?',
        faqA3: 'No, all plans are month-to-month with no long-term contracts.',
        faqQ4: 'How do carbon credits work?',
        faqA4: 'Enterprise and Custom plans generate tokenized carbon credits that can be traded or redeemed.'
      },
      de: {
        heroTitle: 'Einfache, transparente Preise',
        heroSubtitle: 'Wählen Sie Ihren nachhaltigen Streaming-Plan',
        heroDescription: 'Alle Pläne sind 100% klimaneutral mit 10% Umsatz für globale Aufforstung',
        
        starter: 'Green Starter',
        starterIcon: '🌱',
        starterPrice: '€9,99',
        starterDesc: 'Perfekt für Einzelpersonen, die ihre nachhaltige Streaming-Reise beginnen',
        starterFeature1: 'HD-Streaming (1080p)',
        starterFeature2: '100GB Cloud-Speicher',
        starterFeature3: '2 gleichzeitige Geräte',
        starterFeature4: 'Basis-Analytics-Dashboard',
        starterFeature5: 'Green-Token-Belohnungen',
        starterFeature6: 'CO₂-Ausgleichsverfolgung',
        starterFeature7: '100% erneuerbare Energie',
        starterFeature8: 'E-Mail-Support',
        
        professional: 'Professional',
        professionalIcon: '⚡',
        professionalPrice: '€14,99',
        professionalDesc: 'Ideal für Familien und Content-Creators mit Nachhaltigkeitsverpflichtung',
        professionalFeature1: '4K Ultra HD Streaming',
        professionalFeature2: '500GB Cloud-Speicher',
        professionalFeature3: '5 gleichzeitige Geräte',
        professionalFeature4: 'Erweiterte Analytics & KI-Insights',
        professionalFeature5: 'NFT-Marktplatz-Zugang',
        professionalFeature6: 'Priorität Green-Token-Belohnungen',
        professionalFeature7: 'CO₂-Kredit-Generierung',
        professionalFeature8: 'Priorität E-Mail & Chat-Support',
        professionalFeature9: 'Offline-Downloads',
        professionalFeature10: 'Werbefreies Erlebnis',
        
        enterprise: 'Enterprise',
        enterpriseIcon: '🏢',
        enterprisePrice: '€19,99',
        enterpriseDesc: 'Für Organisationen mit bedeutender Umweltwirkung',
        enterpriseFeature1: '8K-Streaming + HDR',
        enterpriseFeature2: 'Unbegrenzter Cloud-Speicher',
        enterpriseFeature3: 'Unbegrenzte Geräte',
        enterpriseFeature4: 'Voller API-Zugriff & SDKs',
        enterpriseFeature5: 'White-Label-Optionen',
        enterpriseFeature6: 'Individuelle CO₂-Kredit-Programme',
        enterpriseFeature7: 'Dedizierter Account-Manager',
        enterpriseFeature8: '24/7-Prioritätssupport',
        enterpriseFeature9: 'Erweiterte Team-Zusammenarbeit',
        enterpriseFeature10: 'Individuelle Integrationen',
        enterpriseFeature11: 'SLA-Garantien (99,99%)',
        enterpriseFeature12: 'Vierteljährliche Nachhaltigkeitsberichte',
        
        custom: 'Individuelle Lösungen',
        customIcon: '🚀',
        customPrice: 'Kontaktieren Sie uns',
        customDesc: 'Maßgeschneiderte Enterprise-Lösungen für groß angelegte Operationen',
        customFeature1: 'Individuelle Infrastruktur-Bereitstellung',
        customFeature2: 'Dedizierte Verträge für erneuerbare Energie',
        customFeature3: 'Individuelle Blockchain-Integrationen',
        customFeature4: 'White-Glove-Onboarding',
        customFeature5: 'Unterstützung bei regulatorischer Compliance',
        customFeature6: 'Individuelle CO₂-Bilanzierung',
        
        perMonth: '/Monat',
        selectPlan: 'Plan wählen',
        contactSales: 'Vertrieb kontaktieren',
        
        guarantee: '30-Tage-Geld-zurück-Garantie',
        guaranteeIcon: '✅',
        guaranteeDesc: 'Testen Sie 30 Tage risikofrei. Nicht zufrieden? Volle Rückerstattung, keine Fragen.',
        
        compare: 'Alle Pläne vergleichen',
        allFeatures: 'Alle Pläne beinhalten',
        allFeature1: '100% klimaneutrales Streaming',
        allFeature2: 'Green-Token-Belohnungsprogramm',
        allFeature3: 'Echtzeit-CO₂-Wirkungsverfolgung',
        allFeature4: 'Plattformübergreifende Geräteunterstützung',
        allFeature5: 'Sichere verschlüsselte Verbindungen',
        allFeature6: '10% Umsatz für Aufforstung',
        
        faq: 'Häufig gestellte Fragen',
        faqQ1: 'Kann ich jederzeit den Plan wechseln?',
        faqA1: 'Ja, up- oder downgraden Sie Ihren Plan jederzeit mit anteiliger Abrechnung.',
        faqQ2: 'Welche Zahlungsmethoden akzeptieren Sie?',
        faqA2: 'Wir akzeptieren alle gängigen Kreditkarten, PayPal und Kryptowährungszahlungen.',
        faqQ3: 'Gibt es eine langfristige Verpflichtung?',
        faqA3: 'Nein, alle Pläne sind monatlich kündbar ohne langfristige Verträge.',
        faqQ4: 'Wie funktionieren CO₂-Kredite?',
        faqA4: 'Enterprise und Custom-Pläne generieren tokenisierte CO₂-Kredite, die gehandelt oder eingelöst werden können.'
      }
    };
    return translations[language][key] || key;
  };

  const plans = [
    {
      id: 'starter',
      name: t('starter'),
      icon: t('starterIcon'),
      price: t('starterPrice'),
      desc: t('starterDesc'),
      features: [
        t('starterFeature1'), t('starterFeature2'), t('starterFeature3'),
        t('starterFeature4'), t('starterFeature5'), t('starterFeature6'),
        t('starterFeature7'), t('starterFeature8')
      ],
      button: t('selectPlan')
    },
    {
      id: 'professional',
      name: t('professional'),
      icon: t('professionalIcon'),
      price: t('professionalPrice'),
      desc: t('professionalDesc'),
      features: [
        t('professionalFeature1'), t('professionalFeature2'), t('professionalFeature3'),
        t('professionalFeature4'), t('professionalFeature5'), t('professionalFeature6'),
        t('professionalFeature7'), t('professionalFeature8'), t('professionalFeature9'),
        t('professionalFeature10')
      ],
      button: t('selectPlan'),
      popular: true
    },
    {
      id: 'enterprise',
      name: t('enterprise'),
      icon: t('enterpriseIcon'),
      price: t('enterprisePrice'),
      desc: t('enterpriseDesc'),
      features: [
        t('enterpriseFeature1'), t('enterpriseFeature2'), t('enterpriseFeature3'),
        t('enterpriseFeature4'), t('enterpriseFeature5'), t('enterpriseFeature6'),
        t('enterpriseFeature7'), t('enterpriseFeature8'), t('enterpriseFeature9'),
        t('enterpriseFeature10'), t('enterpriseFeature11'), t('enterpriseFeature12')
      ],
      button: t('selectPlan')
    },
    {
      id: 'custom',
      name: t('custom'),
      icon: t('customIcon'),
      price: t('customPrice'),
      desc: t('customDesc'),
      features: [
        t('customFeature1'), t('customFeature2'), t('customFeature3'),
        t('customFeature4'), t('customFeature5'), t('customFeature6')
      ],
      button: t('contactSales')
    }
  ];

  const allFeatures = [
    t('allFeature1'), t('allFeature2'), t('allFeature3'),
    t('allFeature4'), t('allFeature5'), t('allFeature6')
  ];

  const faqs = [
    { q: t('faqQ1'), a: t('faqA1') },
    { q: t('faqQ2'), a: t('faqA2') },
    { q: t('faqQ3'), a: t('faqA3') },
    { q: t('faqQ4'), a: t('faqA4') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2026&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2026&auto=format&fit=crop)',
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
          marginTop: '16px'
        }}>{t('heroDescription')}</p>
      </div>

      <div style={{
        maxWidth: '1400px',
        margin: '80px auto',
        padding: isMobile ? '0 20px' : '0 40px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px',
          marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px'
        }}>
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                borderRadius: '24px',
                padding: '48px 40px',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                border: hoveredPlan === plan.id ? '2px solid #00eaaf' : `2px solid ${theme === 'light' ? '#E5E5E7' : '#2D2D2F'}`,
                cursor: 'pointer',
                transform: hoveredPlan === plan.id ? 'scale(1.05)' : 'scale(1)',
                boxShadow: hoveredPlan === plan.id
                  ? '0 30px 60px rgba(0, 234, 175, 0.2)'
                  : '0 4px 12px rgba(0, 0, 0, 0.05)',
                backdropFilter: hoveredPlan === plan.id ? 'blur(20px)' : 'none'
              }}
              onMouseEnter={() => setHoveredPlan(plan.id)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: '20px',
                textAlign: 'center'
              }}>{plan.icon}</div>
              <h2 style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#00eaaf',
                marginBottom: '12px',
                textAlign: 'center'
              }}>{plan.name}</h2>
              <div style={{
                fontSize: '56px',
                fontWeight: '700',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                marginBottom: '8px',
                textAlign: 'center'
              }}>
                {plan.price}
                {plan.price.includes('€') && <span style={{
                  fontSize: '18px',
                  color: '#86868B'
                }}>{t('perMonth')}</span>}
              </div>
              <p style={{
                fontSize: '17px',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
                marginBottom: '32px',
                minHeight: '50px',
                textAlign: 'center'
              }}>{plan.desc}</p>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: '32px 0'
              }}>
                {plan.features.map((feature, i) => (
                  <li key={i} style={{
                    fontSize: '16px',
                    color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                    padding: '12px 0',
                    borderBottom: `1px solid ${theme === 'light' ? '#E5E5E7' : '#2C2C2E'}`,
                    display: 'flex',
                    alignItems: 'center'
                  }}>✓ {feature}</li>
                ))}
              </ul>
              <button style={{
                width: '100%',
                padding: '16px',
                fontSize: '18px',
                fontWeight: '600',
                color: '#FFFFFF',
                backgroundColor: '#00eaaf',
                border: 'none',
                borderRadius: '980px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginTop: '24px'
              }}>{plan.button}</button>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          padding: '60px 40px',
          backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
          borderRadius: '32px',
          marginBottom: '80px'
        }}>
          <div style={{
            fontSize: '56px',
            marginBottom: '16px'
          }}>{t('guaranteeIcon')}</div>
          <h3 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#00eaaf',
            marginBottom: '16px'
          }}>{t('guarantee')}</h3>
          <p style={{
            fontSize: '18px',
            color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
          }}>{t('guaranteeDesc')}</p>
        </div>

        <div style={{
          backgroundColor: theme === 'light' ? '#F0F4F7' : '#1D1D1F',
          borderRadius: '32px',
          padding: '60px',
          marginBottom: '80px'
        }}>
          <h3 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#00eaaf',
            marginBottom: '32px',
            textAlign: 'center'
          }}>{t('allFeatures')}</h3>
          <ul style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            listStyle: 'none',
            padding: 0
          }}>
            {allFeatures.map((feature, idx) => (
              <li key={idx} style={{
                fontSize: '18px',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                padding: '12px 0'
              }}>✓ {feature}</li>
            ))}
          </ul>
        </div>

        <div style={{
          maxWidth: '900px',
          margin: '0 auto 100px'
        }}>
          <h3 style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#00eaaf',
            marginBottom: '32px',
            textAlign: 'center'
          }}>{t('faq')}</h3>
          {faqs.map((faq, idx) => (
            <div key={idx} style={{
              backgroundColor: theme === 'light' ? '#F0F4F7' : '#1D1D1F',
              borderRadius: '18px',
              padding: '32px',
              marginBottom: '24px'
            }}>
              <h4 style={{
                fontSize: '22px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '12px'
              }}>{faq.q}</h4>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.6',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default PlatformPricing;
