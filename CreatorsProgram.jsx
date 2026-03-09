import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const CreatorsProgram = () => {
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
        heroTitle: 'Creator Program',
        heroSubtitle: 'Join the sustainable content revolution',
        heroDescription: 'Earn more, impact more, grow sustainably with the industry\'s best creator program',
        
        revenue: 'Fair Revenue Sharing',
        revenueDesc: '70% revenue share for creators - highest in the streaming industry. Transparent blockchain-based smart contract payments with instant settlements, zero hidden fees, and real-time earnings tracking. Monthly payouts with multi-currency support (EUR, USD, GBP, crypto). Minimum payout threshold: €25. Average creator earnings: €2,400/month',
        
        tokens: 'Green Token Rewards',
        tokensDesc: 'Earn additional green tokens for sustainable content creation with bonus multipliers for climate-positive documentaries, eco-educational content, and sustainability tutorials. Tokens redeemable for platform features, exclusive creator tools, carbon offset certificates, or tradeable on partner exchanges. Top creators earn 5,000+ tokens monthly',
        
        nft: 'NFT Content Monetization',
        nftDesc: 'Mint your premium content as carbon-neutral NFTs on Polygon blockchain with zero gas fees. Exclusive marketplace with 97% creator revenue share. Automatic royalty distribution (10%) on all secondary sales. Limited edition drops, collectible series, and fan engagement NFTs. Average NFT sale: €150-€850',
        
        analytics: 'Advanced Analytics Dashboard',
        analyticsDesc: 'Real-time insights into views, watch time, engagement rates, audience demographics, carbon impact reduction, and earnings forecasts. AI-powered content recommendations to optimize upload timing, title/thumbnail testing, and audience growth strategies. Predictive analytics for revenue projections and trend identification',
        
        support: 'Dedicated Creator Support',
        supportDesc: 'Dedicated creator success team available via email, chat, and video calls. Priority technical support with <2 hour response time. Exclusive monthly workshops on sustainable content creation, audience growth, monetization strategies, and platform optimization. Private creator community forum and quarterly networking events',
        
        grants: 'Climate Content Grants Program',
        grantsDesc: 'Up to €50,000 funding for impactful climate documentaries, sustainability projects, and environmental education content. Quarterly grant program with transparent selection criteria evaluated by independent panel of climate scientists and filmmakers. 2024 total: €200,000 distributed to 12 creators. Application success rate: 18%',
        
        studio: 'Creator Studio Pro',
        studioDesc: 'Professional-grade content management system with advanced editing timeline, multi-track audio mixing, color grading tools, and AI-powered auto-editing. Bulk upload and scheduling, A/B thumbnail testing, and automated social media cross-posting to YouTube, Instagram, TikTok',
        
        collaboration: 'Collaboration Opportunities',
        collaborationDesc: 'Featured creator spotlights on platform homepage reaching 2.8M users. Brand partnership matching service connecting creators with eco-conscious sponsors. Collaborative content programs with other platform creators. Speaking opportunities at climate tech conferences and sustainability events',
        
        benefits: 'Program Benefits',
        benefit1: '✓ 70% revenue share',
        benefit2: '✓ Green token bonuses',
        benefit3: '✓ NFT marketplace (0% gas fees)',
        benefit4: '✓ Zero platform fees first year',
        benefit5: '✓ Exclusive creator events',
        benefit6: '✓ Climate content grants',
        benefit7: '✓ Advanced analytics AI',
        benefit8: '✓ Priority technical support',
        benefit9: '✓ Brand partnership matching',
        benefit10: '✓ Featured homepage spotlights',
        
        stats: 'Creator Impact Stats',
        stat1: '12,500+',
        stat1Label: 'Active Creators',
        stat2: '€8.5M',
        stat2Label: 'Total Creator Earnings 2024',
        stat3: '€2,400',
        stat3Label: 'Average Monthly Earnings',
        stat4: '15,000 tonnes',
        stat4Label: 'CO₂ Offset via Creator Content',
        
        apply: 'Ready to create sustainable content that earns more?',
        applyButton: 'Apply to Creator Program',
        learnMore: 'Download Creator Guide (PDF)'
      },
      de: {
        heroTitle: 'Creator-Programm',
        heroSubtitle: 'Werden Sie Teil der nachhaltigen Content-Revolution',
        heroDescription: 'Mehr verdienen, mehr bewirken, nachhaltig wachsen mit dem besten Creator-Programm der Branche',
        
        revenue: 'Faire Umsatzbeteiligung',
        revenueDesc: '70% Umsatzbeteiligung für Creator - höchste in der Streaming-Branche. Transparente Blockchain-basierte Smart-Contract-Zahlungen mit sofortiger Abwicklung, null versteckten Gebühren und Echtzeit-Ertragsüberwachung. Monatliche Auszahlungen mit Multi-Währungs-Support (EUR, USD, GBP, Krypto). Minimale Auszahlungsschwelle: €25. Durchschnittliche Creator-Einnahmen: €2.400/Monat',
        
        tokens: 'Green-Token-Belohnungen',
        tokensDesc: 'Verdienen Sie zusätzliche Green-Tokens für nachhaltige Content-Erstellung mit Bonus-Multiplikatoren für klimapositive Dokumentationen, Öko-Bildungsinhalte und Nachhaltigkeits-Tutorials. Tokens einlösbar für Plattform-Features, exklusive Creator-Tools, CO₂-Ausgleichszertifikate oder handelbar auf Partner-Börsen. Top-Creator verdienen 5.000+ Tokens monatlich',
        
        nft: 'NFT-Content-Monetarisierung',
        nftDesc: 'Minten Sie Ihren Premium-Content als klimaneutrale NFTs auf Polygon-Blockchain mit null Gas-Gebühren. Exklusiver Marktplatz mit 97% Creator-Umsatzanteil. Automatische Lizenzgebührenverteilung (10%) bei allen Zweitverkäufen. Limitierte Drops, Sammelserien und Fan-Engagement-NFTs. Durchschnittlicher NFT-Verkauf: €150-€850',
        
        analytics: 'Erweiterte Analyse-Dashboard',
        analyticsDesc: 'Echtzeit-Einblicke in Aufrufe, Wiedergabezeit, Engagement-Raten, Zielgruppen-Demografie, CO₂-Impact-Reduktion und Ertrags-Prognosen. KI-gestützte Content-Empfehlungen zur Optimierung von Upload-Timing, Titel/Thumbnail-Tests und Publikumswachstums-Strategien. Prädiktive Analysen für Umsatzprognosen und Trend-Identifikation',
        
        support: 'Dedizierter Creator-Support',
        supportDesc: 'Dediziertes Creator-Erfolgsteam verfügbar via E-Mail, Chat und Video-Calls. Prioritärer technischer Support mit <2 Stunden Reaktionszeit. Exklusive monatliche Workshops zu nachhaltiger Content-Erstellung, Publikumswachstum, Monetarisierungs-Strategien und Plattform-Optimierung. Privates Creator-Community-Forum und vierteljährliche Networking-Events',
        
        grants: 'Klima-Content-Zuschuss-Programm',
        grantsDesc: 'Bis zu €50.000 Finanzierung für wirkungsvolle Klimadokumentationen, Nachhaltigkeitsprojekte und Umweltbildungs-Content. Vierteljährliches Zuschuss-Programm mit transparenten Auswahlkriterien bewertet durch unabhängiges Panel von Klimawissenschaftlern und Filmemachern. 2024 gesamt: €200.000 verteilt an 12 Creator. Bewerbungserfolgsrate: 18%',
        
        studio: 'Creator Studio Pro',
        studioDesc: 'Professionelles Content-Management-System mit erweiterter Bearbeitungs-Timeline, Multi-Track-Audio-Mixing, Farbkorrektur-Tools und KI-gestütztem Auto-Editing. Bulk-Upload und Scheduling, A/B-Thumbnail-Tests und automatisiertes Social-Media-Cross-Posting zu YouTube, Instagram, TikTok',
        
        collaboration: 'Kollaborations-Möglichkeiten',
        collaborationDesc: 'Featured Creator-Spotlights auf Plattform-Homepage erreichen 2,8M Nutzer. Brand-Partnership-Matching-Service verbindet Creator mit umweltbewussten Sponsoren. Kollaborative Content-Programme mit anderen Plattform-Creatorn. Vortragsmöglichkeiten bei Climate-Tech-Konferenzen und Nachhaltigkeits-Events',
        
        benefits: 'Programm-Vorteile',
        benefit1: '✓ 70% Umsatzbeteiligung',
        benefit2: '✓ Green-Token-Boni',
        benefit3: '✓ NFT-Marktplatz (0% Gas-Gebühren)',
        benefit4: '✓ Null Plattformgebühren erstes Jahr',
        benefit5: '✓ Exklusive Creator-Events',
        benefit6: '✓ Klima-Content-Zuschüsse',
        benefit7: '✓ Erweiterte Analyse-KI',
        benefit8: '✓ Prioritärer technischer Support',
        benefit9: '✓ Brand-Partnership-Matching',
        benefit10: '✓ Featured Homepage-Spotlights',
        
        stats: 'Creator-Impact-Statistiken',
        stat1: '12.500+',
        stat1Label: 'Aktive Creator',
        stat2: '€8,5M',
        stat2Label: 'Gesamt-Creator-Einnahmen 2024',
        stat3: '€2.400',
        stat3Label: 'Durchschnittliche monatliche Einnahmen',
        stat4: '15.000 Tonnen',
        stat4Label: 'CO₂-Ausgleich via Creator-Content',
        
        apply: 'Bereit für nachhaltigen Content, der mehr verdient?',
        applyButton: 'Zum Creator-Programm bewerben',
        learnMore: 'Creator-Guide herunterladen (PDF)'
      }
    };
    return translations[language][key] || key;
  };

  const features = [
    { id: 'revenue', title: t('revenue'), desc: t('revenueDesc'), icon: '💰' },
    { id: 'tokens', title: t('tokens'), desc: t('tokensDesc'), icon: '🪙' },
    { id: 'nft', title: t('nft'), desc: t('nftDesc'), icon: '🎨' },
    { id: 'analytics', title: t('analytics'), desc: t('analyticsDesc'), icon: '📊' },
    { id: 'support', title: t('support'), desc: t('supportDesc'), icon: '🤝' },
    { id: 'grants', title: t('grants'), desc: t('grantsDesc'), icon: '🏆' },
    { id: 'studio', title: t('studio'), desc: t('studioDesc'), icon: '🎬' },
    { id: 'collaboration', title: t('collaboration'), desc: t('collaborationDesc'), icon: '✨' }
  ];

  const benefits = [
    t('benefit1'), t('benefit2'), t('benefit3'), t('benefit4'), t('benefit5'),
    t('benefit6'), t('benefit7'), t('benefit8'), t('benefit9'), t('benefit10')
  ];

  const stats = [
    { value: t('stat1'), label: t('stat1Label') },
    { value: t('stat2'), label: t('stat2Label') },
    { value: t('stat3'), label: t('stat3Label') },
    { value: t('stat4'), label: t('stat4Label') }
  ];

  return (
    <div style={{
      minHeight: '100vh'
    }}>
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundImage: theme === 'light'
          ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(255, 232, 242, 0.95) 50%, rgba(255, 240, 245, 0.95) 100%), url(https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop)'
          : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(42, 21, 32, 0.95) 50%, rgba(31, 24, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop)',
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
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '80px'
        }}>
          {stats.map((stat, idx) => (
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
                {stat.value}
              </div>
              <div style={{
                fontSize: '16px',
                color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 40px 80px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '24px' : '32px'
        }}>
          {features.map((feature) => (
            <div
              key={feature.id}
              onMouseEnter={() => setHoveredCard(feature.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                padding: '48px',
                borderRadius: '24px',
                backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.1)'}`,
                boxShadow: hoveredCard === feature.id
                  ? '0 20px 40px rgba(0, 234, 175, 0.15)'
                  : '0 8px 16px rgba(0, 0, 0, 0.08)',
                transform: hoveredCard === feature.id ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
                marginBottom: '24px',
                display: 'block'
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
                fontWeight: '600',
                color: '#00eaaf',
                marginBottom: '20px',
                letterSpacing: '-0.3px'
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: '18px',
                lineHeight: '1.7',
                color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
                opacity: 0.9
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: theme === 'light' ? '#F0F4F7' : '#1D1D1F',
        padding: '80px 40px',
        margin: '0 0 80px 0'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
            fontWeight: '700',
            color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
            marginBottom: '60px'
          }}>
            {t('benefits')}
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {benefits.map((benefit, idx) => (
              <div key={idx} style={{
                fontSize: '19px',
                fontWeight: '500',
                color: '#00eaaf',
                textAlign: 'left',
                padding: '12px 0'
              }}>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
        backgroundColor: theme === 'light' ? '#ffffff' : '#191919'
      }}>
        <h2 style={{
          fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
          fontWeight: '700',
          color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
          marginBottom: '48px',
          maxWidth: '900px',
          margin: '0 auto 48px'
        }}>
          {t('apply')}
        </h2>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            backgroundColor: '#00eaaf',
            color: '#FFFFFF',
            border: 'none',
            padding: '18px 56px',
            borderRadius: '980px',
            fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)'
          }}>
            {t('applyButton')}
          </button>
          <button style={{
            backgroundColor: 'transparent',
            color: '#00eaaf',
            border: `2px solid #00eaaf`,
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

export default CreatorsProgram;
