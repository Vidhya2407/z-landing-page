import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const EnergyStreaming = () => {
  const { language } = useLanguage();
  const [activeMetric, setActiveMetric] = useState(null);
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
        heroTitle: 'Energy & Streaming Efficiency',
        heroSubtitle: 'Premium quality streaming with minimal environmental impact',
        heroDescription: 'How Zero-Carbon delivers 4K/8K content while reducing energy consumption by 85%',
        
        energyTitle: 'Renewable Energy Sources',
        energyDesc: 'Every stream powered by 100% verified renewable energy',
        
        energy1: 'Solar-Powered Data Centers',
        energy1Icon: '☀️',
        energy1Desc: '60% of infrastructure powered by direct solar installations. 250MW solar capacity across 12 data center locations in Spain, Portugal, and North Africa. Real-time solar tracking systems maximize energy capture with 98% efficiency',
        
        energy2: 'Wind Energy Integration',
        energy2Icon: '💨',
        energy2Desc: '30% wind-powered infrastructure through partnerships with offshore wind farms in Northern Europe. 180MW contracted capacity from certified wind installations. Load balancing prioritizes wind-powered servers during high generation periods',
        
        energy3: 'Hydroelectric Power',
        energy3Icon: '💧',
        energy3Desc: '8% hydroelectric power from run-of-river installations with minimal environmental impact. Strategic partnerships in Norway, Switzerland, and Austria. Zero reservoir-based hydro to avoid methane emissions',
        
        energy4: 'Green Data Centers',
        energy4Icon: '🏢',
        energy4Desc: '100% LEED Platinum certified facilities. Advanced cooling using ambient air and geothermal systems reducing energy consumption by 40%. Power Usage Effectiveness (PUE) of 1.15 vs. industry average of 1.6. Waste heat recovery for local district heating',
        
        carbonTitle: 'Video CO₂-eq (Carbon Emissions)',
        carbonDesc: 'Transparent measurement and aggressive reduction of streaming carbon footprint',
        
        carbon1: 'Emissions Measurement',
        carbon1Icon: '📊',
        carbon1Desc: 'Real-time CO₂-eq calculation per streaming hour: Zero-Carbon: 2.8g CO₂-eq/hour (4K streaming) | Traditional platforms: 36g CO₂-eq/hour (industry average). Measurement includes: Data center energy, Network transmission, End-user device consumption, Content delivery infrastructure',
        
        carbon2: 'Comparison with Traditional Platforms',
        carbon2Icon: '📉',
        carbon2Desc: 'vs. Netflix: 85% lower emissions | vs. YouTube: 82% lower emissions | vs. Amazon Prime Video: 88% lower emissions. Annual savings per user: 2.4kg CO₂-eq (equivalent to 15km car travel avoided). Verified by third-party carbon accounting firm (ISO 14064-3 certified)',
        
        carbon3: 'Reduction Mechanisms',
        carbon3Icon: '⚙️',
        carbon3Desc: 'AI-powered codec optimization (AV1, H.266/VVC) reduces bitrate by 40%. Edge computing reduces transmission distance by 65%. Intelligent caching during renewable energy peaks. Server consolidation and workload optimization',
        
        carbon4: 'Offset Programs',
        carbon4Icon: '🌳',
        carbon4Desc: '150% carbon offset for remaining emissions. Direct investment in verified reforestation: 500,000 trees planted annually. Marine ecosystem restoration (seagrass, mangrove). Direct air capture technology partnerships. Real-time offset tracking dashboard for users',
        
        aiAdTitle: 'AI-Integrated Advertising',
        aiAdDesc: 'Smarter ads that respect users while reducing energy waste',
        
        aiAd1: 'Highly Relevant Targeting',
        aiAd1Icon: '🎯',
        aiAd1Desc: 'Machine learning analyzes viewing patterns to serve contextually appropriate ads. 94% relevance score vs. 67% industry average. Content-based targeting instead of invasive behavioral tracking. Reduced ad fatigue increases engagement by 240%',
        
        aiAd2: 'Fewer, Meaningful Impressions',
        aiAd2Icon: '✨',
        aiAd2Desc: 'Quality over quantity approach: 60% fewer ads than traditional platforms. Average 2 ads per hour vs. industry 5-8 ads. Higher conversion rates compensate for lower frequency. User satisfaction scores 4.7/5.0 vs. industry 2.9/5.0',
        
        aiAd3: 'Lower Data Transfer',
        aiAd3Icon: '📦',
        aiAd3Desc: 'AI-compressed ad creatives reduce file sizes by 55%. Smart pre-loading during idle bandwidth periods. Adaptive resolution matching user connection speed. Total advertising bandwidth reduced by 70%',
        
        aiAd4: 'Energy Efficiency',
        aiAd4Icon: '⚡',
        aiAd4Desc: 'Ads cached at edge servers reducing repeated transfers. Single creative serves multiple ad placements. Eliminated redundant ad server requests. Energy savings: 1.2g CO₂-eq per ad impression',
        
        streamingTitle: 'Low-Data, High-Quality Streaming',
        streamingDesc: 'Breakthrough technology delivering premium quality with minimal bandwidth',
        
        streaming1: 'AI-Based Compression',
        streaming1Icon: '🧠',
        streaming1Desc: 'Neural network compression trained on 10M+ hours of video. Deep learning models predict and reconstruct frames reducing data packets by 42%. Perceptual quality optimization maintains visual fidelity. 4K streaming at 8Mbps vs. industry 25Mbps | 8K streaming at 18Mbps vs. industry 80Mbps',
        
        streaming2: 'Adaptive Streaming Quality',
        streaming2Icon: '📶',
        streaming2Desc: 'Real-time bitrate adaptation based on: Network conditions (latency, jitter, packet loss), Device capabilities (screen size, GPU, decoder support), Available renewable energy at serving location. Seamless quality transitions imperceptible to viewers',
        
        streaming3: 'Advanced Codecs',
        streaming3Icon: '🎬',
        streaming3Desc: 'AV1 codec: 30% more efficient than H.265/HEVC. H.266/VVC early adoption: 40% improvement over AV1. Hardware acceleration support for 95% of devices. Fallback to H.264 for legacy devices',
        
        streaming4: 'Edge Computing Architecture',
        streaming4Icon: '🌐',
        streaming4Desc: '150+ edge locations globally reduce latency to <50ms. Content pre-positioned based on ML prediction models. 95% of requests served from edge (not origin). Reduced long-haul network transmission saves 65% energy',
        
        privacyTitle: 'Privacy & Security',
        privacyDesc: 'Premium streaming without compromising user privacy or data security',
        
        privacy1: 'Privacy-First Advertising',
        privacy1Icon: '🔒',
        privacy1Desc: 'Zero third-party tracking cookies. No cross-site user profiling. Contextual targeting based on current content only. Anonymous aggregated analytics only. GDPR, CCPA, LGPD fully compliant',
        
        privacy2: 'Secure Data Handling',
        privacy2Icon: '🛡️',
        privacy2Desc: 'End-to-end TLS 1.3 encryption for all streams. AES-256 content encryption at rest. Zero-knowledge architecture for user preferences. Regular third-party security audits (SOC 2 Type II)',
        
        privacy3: 'Transparent Controls',
        privacy3Icon: '⚙️',
        privacy3Desc: 'User dashboard for all privacy settings. One-click data export (GDPR Article 15). Permanent data deletion within 24 hours. Granular consent management for all features. Clear, readable privacy policy (no legal jargon)',
        
        privacy4: 'No Data Selling',
        privacy4Icon: '🚫',
        privacy4Desc: 'Strict policy: User data never sold to third parties. No sharing with data brokers. Advertising served from first-party systems only. Revenue from subscriptions, not data exploitation',
        
        metricsTitle: 'Performance Metrics Comparison',
        
        comparisonTitle: 'Zero-Carbon vs. Industry Average',
        comparisonMetric1: 'Energy per Stream Hour',
        comparisonZC1: '7.8 Wh',
        comparisonIndustry1: '52 Wh',
        comparisonSavings1: '85% reduction',
        
        comparisonMetric2: 'CO₂ Emissions (4K)',
        comparisonZC2: '2.8g CO₂-eq',
        comparisonIndustry2: '36g CO₂-eq',
        comparisonSavings2: '92% lower',
        
        comparisonMetric3: 'Bandwidth (4K)',
        comparisonZC3: '8 Mbps',
        comparisonIndustry3: '25 Mbps',
        comparisonSavings3: '68% less data',
        
        comparisonMetric4: 'Ads per Hour',
        comparisonZC4: '2 ads',
        comparisonIndustry4: '7 ads',
        comparisonSavings4: '71% fewer ads',
        
        comparisonMetric5: 'User Privacy Score',
        comparisonZC5: '9.4/10',
        comparisonIndustry5: '4.2/10',
        comparisonSavings5: '124% better',
        
        comparisonMetric6: 'Stream Quality',
        comparisonZC6: '4K/8K HDR',
        comparisonIndustry6: '4K SDR',
        comparisonSavings6: 'Superior',
        
        infographicTitle: 'Annual Impact Calculator',
        infographic1: 'Regular User (10 hrs/week)',
        infographic1Impact: 'Energy saved: 23 kWh/year | CO₂ avoided: 17.2 kg | Equivalent to: 108 km not driven',
        
        infographic2: 'Heavy User (30 hrs/week)',
        infographic2Impact: 'Energy saved: 69 kWh/year | CO₂ avoided: 51.6 kg | Equivalent to: 324 km not driven',
        
        infographic3: 'Family (4 users, 50 hrs/week total)',
        infographic3Impact: 'Energy saved: 115 kWh/year | CO₂ avoided: 86 kg | Equivalent to: 540 km not driven',
        
        cta: 'Experience sustainable streaming without compromise',
        ctaButton: 'Start 30-Day Free Trial',
        learnMore: 'Download Technical Whitepaper'
      },
      de: {
        heroTitle: 'Energie & Streaming-Effizienz',
        heroSubtitle: 'Premium-Qualität-Streaming mit minimaler Umweltbelastung',
        heroDescription: 'Wie Zero-Carbon 4K/8K-Inhalte liefert und gleichzeitig Energieverbrauch um 85% reduziert',
        
        energyTitle: 'Erneuerbare Energiequellen',
        energyDesc: 'Jeder Stream betrieben mit 100% verifizierter erneuerbarer Energie',
        
        energy1: 'Solar-betriebene Rechenzentren',
        energy1Icon: '☀️',
        energy1Desc: '60% der Infrastruktur durch direkte Solarinstallationen betrieben. 250MW Solarkapazität über 12 Rechenzentrumsstandorte in Spanien, Portugal und Nordafrika. Echtzeit-Solar-Tracking-Systeme maximieren Energiegewinnung mit 98% Effizienz',
        
        energy2: 'Windenergie-Integration',
        energy2Icon: '💨',
        energy2Desc: '30% windkraftbetriebene Infrastruktur durch Partnerschaften mit Offshore-Windparks in Nordeuropa. 180MW vertraglich gesicherte Kapazität von zertifizierten Windanlagen. Load-Balancing priorisiert windkraftbetriebene Server während hoher Erzeugungsperioden',
        
        energy3: 'Wasserkraft',
        energy3Icon: '💧',
        energy3Desc: '8% Wasserkraft aus Laufwasserkraftwerken mit minimaler Umweltbelastung. Strategische Partnerschaften in Norwegen, Schweiz und Österreich. Null Staudamm-basierte Wasserkraft zur Vermeidung von Methanemissionen',
        
        energy4: 'Grüne Rechenzentren',
        energy4Icon: '🏢',
        energy4Desc: '100% LEED Platinum zertifizierte Einrichtungen. Fortschrittliche Kühlung mit Umgebungsluft und Geothermie-Systemen reduziert Energieverbrauch um 40%. Power Usage Effectiveness (PUE) von 1,15 vs. Branchendurchschnitt 1,6. Abwärmenutzung für lokale Fernwärme',
        
        carbonTitle: 'Video CO₂-Äquivalent (Kohlenstoffemissionen)',
        carbonDesc: 'Transparente Messung und aggressive Reduzierung des Streaming-CO₂-Fußabdrucks',
        
        carbon1: 'Emissionsmessung',
        carbon1Icon: '📊',
        carbon1Desc: 'Echtzeit-CO₂-eq-Berechnung pro Streaming-Stunde: Zero-Carbon: 2,8g CO₂-eq/Stunde (4K-Streaming) | Traditionelle Plattformen: 36g CO₂-eq/Stunde (Branchendurchschnitt). Messung umfasst: Rechenzentrumsenergie, Netzwerkübertragung, Endgeräteverbrauch, Content-Delivery-Infrastruktur',
        
        carbon2: 'Vergleich mit traditionellen Plattformen',
        carbon2Icon: '📉',
        carbon2Desc: 'vs. Netflix: 85% niedrigere Emissionen | vs. YouTube: 82% niedrigere Emissionen | vs. Amazon Prime Video: 88% niedrigere Emissionen. Jährliche Einsparung pro Nutzer: 2,4kg CO₂-eq (entspricht 15km vermiedener Autofahrt). Verifiziert durch unabhängige CO₂-Buchhaltungsfirma (ISO 14064-3 zertifiziert)',
        
        carbon3: 'Reduzierungsmechanismen',
        carbon3Icon: '⚙️',
        carbon3Desc: 'KI-gestützte Codec-Optimierung (AV1, H.266/VVC) reduziert Bitrate um 40%. Edge-Computing reduziert Übertragungsdistanz um 65%. Intelligentes Caching während erneuerbarer Energiespitzen. Server-Konsolidierung und Workload-Optimierung',
        
        carbon4: 'Ausgleichsprogramme',
        carbon4Icon: '🌳',
        carbon4Desc: '150% CO₂-Ausgleich für verbleibende Emissionen. Direktinvestition in verifizierte Aufforstung: 500.000 Bäume jährlich gepflanzt. Meeresökosystem-Wiederherstellung (Seegras, Mangroven). Partnerschaften für Direct-Air-Capture-Technologie. Echtzeit-Offset-Tracking-Dashboard für Nutzer',
        
        aiAdTitle: 'KI-integrierte Werbung',
        aiAdDesc: 'Intelligentere Werbung mit Nutzerrespekt und reduzierter Energieverschwendung',
        
        aiAd1: 'Hochrelevantes Targeting',
        aiAd1Icon: '🎯',
        aiAd1Desc: 'Machine Learning analysiert Sehgewohnheiten für kontextgerechte Werbung. 94% Relevanzscore vs. 67% Branchendurchschnitt. Inhaltsbasiertes Targeting statt invasives Verhaltenstracking. Reduzierte Werbeermüdung steigert Engagement um 240%',
        
        aiAd2: 'Weniger, bedeutungsvolle Impressionen',
        aiAd2Icon: '✨',
        aiAd2Desc: 'Qualität-vor-Quantität-Ansatz: 60% weniger Werbung als traditionelle Plattformen. Durchschnittlich 2 Anzeigen pro Stunde vs. Branche 5-8 Anzeigen. Höhere Konversionsraten kompensieren niedrigere Frequenz. Nutzerzufriedenheit 4,7/5,0 vs. Branche 2,9/5,0',
        
        aiAd3: 'Niedrigerer Datentransfer',
        aiAd3Icon: '📦',
        aiAd3Desc: 'KI-komprimierte Werbekreationen reduzieren Dateigrößen um 55%. Intelligentes Vorladen während Leerlaufbandbreite. Adaptive Auflösung entsprechend Nutzerverbindungsgeschwindigkeit. Gesamt-Werbungsbandbreite um 70% reduziert',
        
        aiAd4: 'Energieeffizienz',
        aiAd4Icon: '⚡',
        aiAd4Desc: 'Werbung an Edge-Servern gecacht reduziert wiederholte Übertragungen. Einzelne Kreation bedient mehrere Werbeplatzierungen. Eliminierte redundante Ad-Server-Anfragen. Energieeinsparung: 1,2g CO₂-eq pro Werbeimpression',
        
        streamingTitle: 'Niedrige Daten, hohe Qualität Streaming',
        streamingDesc: 'Durchbruch-Technologie liefert Premium-Qualität mit minimaler Bandbreite',
        
        streaming1: 'KI-basierte Kompression',
        streaming1Icon: '🧠',
        streaming1Desc: 'Neuronale Netzwerk-Kompression trainiert auf 10M+ Stunden Video. Deep-Learning-Modelle prognostizieren und rekonstruieren Frames, reduzieren Datenpakete um 42%. Perzeptuelle Qualitätsoptimierung erhält visuelle Treue. 4K-Streaming mit 8Mbps vs. Branche 25Mbps | 8K-Streaming mit 18Mbps vs. Branche 80Mbps',
        
        streaming2: 'Adaptive Streaming-Qualität',
        streaming2Icon: '📶',
        streaming2Desc: 'Echtzeit-Bitrate-Anpassung basierend auf: Netzwerkbedingungen (Latenz, Jitter, Paketverlust), Gerätefähigkeiten (Bildschirmgröße, GPU, Decoder-Unterstützung), Verfügbare erneuerbare Energie am Bereitstellungsort. Nahtlose Qualitätsübergänge für Zuschauer nicht wahrnehmbar',
        
        streaming3: 'Fortschrittliche Codecs',
        streaming3Icon: '🎬',
        streaming3Desc: 'AV1-Codec: 30% effizienter als H.265/HEVC. H.266/VVC frühe Adoption: 40% Verbesserung gegenüber AV1. Hardware-Beschleunigung-Unterstützung für 95% der Geräte. Fallback zu H.264 für Legacy-Geräte',
        
        streaming4: 'Edge-Computing-Architektur',
        streaming4Icon: '🌐',
        streaming4Desc: '150+ Edge-Standorte weltweit reduzieren Latenz auf <50ms. Inhalte vorpositioniert basierend auf ML-Vorhersagemodellen. 95% der Anfragen vom Edge bedient (nicht Origin). Reduzierte Langstrecken-Netzwerkübertragung spart 65% Energie',
        
        privacyTitle: 'Datenschutz & Sicherheit',
        privacyDesc: 'Premium-Streaming ohne Kompromisse bei Nutzerdatenschutz oder Datensicherheit',
        
        privacy1: 'Datenschutz-orientierte Werbung',
        privacy1Icon: '🔒',
        privacy1Desc: 'Null Drittanbieter-Tracking-Cookies. Kein Cross-Site-Nutzerprofiling. Kontextbezogenes Targeting nur basierend auf aktuellem Inhalt. Nur anonyme aggregierte Analysen. DSGVO, CCPA, LGPD vollständig konform',
        
        privacy2: 'Sichere Datenverarbeitung',
        privacy2Icon: '🛡️',
        privacy2Desc: 'End-to-End TLS 1.3 Verschlüsselung für alle Streams. AES-256 Content-Verschlüsselung im Ruhezustand. Zero-Knowledge-Architektur für Nutzerpräferenzen. Regelmäßige Drittanbieter-Sicherheitsaudits (SOC 2 Type II)',
        
        privacy3: 'Transparente Kontrollen',
        privacy3Icon: '⚙️',
        privacy3Desc: 'Nutzer-Dashboard für alle Datenschutzeinstellungen. Ein-Klick-Datenexport (DSGVO Artikel 15). Permanente Datenlöschung innerhalb 24 Stunden. Granulare Einwilligungsverwaltung für alle Funktionen. Klare, lesbare Datenschutzrichtlinie (kein Juristenjargon)',
        
        privacy4: 'Kein Datenverkauf',
        privacy4Icon: '🚫',
        privacy4Desc: 'Strikte Richtlinie: Nutzerdaten niemals an Dritte verkauft. Keine Weitergabe an Datenbroker. Werbung nur von Erstanbieter-Systemen. Umsatz durch Abonnements, nicht Datenausbeutung',
        
        metricsTitle: 'Leistungsmetriken-Vergleich',
        
        comparisonTitle: 'Zero-Carbon vs. Branchendurchschnitt',
        comparisonMetric1: 'Energie pro Stream-Stunde',
        comparisonZC1: '7,8 Wh',
        comparisonIndustry1: '52 Wh',
        comparisonSavings1: '85% Reduktion',
        
        comparisonMetric2: 'CO₂-Emissionen (4K)',
        comparisonZC2: '2,8g CO₂-eq',
        comparisonIndustry2: '36g CO₂-eq',
        comparisonSavings2: '92% niedriger',
        
        comparisonMetric3: 'Bandbreite (4K)',
        comparisonZC3: '8 Mbps',
        comparisonIndustry3: '25 Mbps',
        comparisonSavings3: '68% weniger Daten',
        
        comparisonMetric4: 'Werbung pro Stunde',
        comparisonZC4: '2 Anzeigen',
        comparisonIndustry4: '7 Anzeigen',
        comparisonSavings4: '71% weniger Werbung',
        
        comparisonMetric5: 'Nutzer-Datenschutz-Score',
        comparisonZC5: '9,4/10',
        comparisonIndustry5: '4,2/10',
        comparisonSavings5: '124% besser',
        
        comparisonMetric6: 'Stream-Qualität',
        comparisonZC6: '4K/8K HDR',
        comparisonIndustry6: '4K SDR',
        comparisonSavings6: 'Überlegen',
        
        infographicTitle: 'Jährlicher Impact-Rechner',
        infographic1: 'Regulärer Nutzer (10 Std./Woche)',
        infographic1Impact: 'Energie gespart: 23 kWh/Jahr | CO₂ vermieden: 17,2 kg | Entspricht: 108 km nicht gefahren',
        
        infographic2: 'Intensiv-Nutzer (30 Std./Woche)',
        infographic2Impact: 'Energie gespart: 69 kWh/Jahr | CO₂ vermieden: 51,6 kg | Entspricht: 324 km nicht gefahren',
        
        infographic3: 'Familie (4 Nutzer, 50 Std./Woche gesamt)',
        infographic3Impact: 'Energie gespart: 115 kWh/Jahr | CO₂ vermieden: 86 kg | Entspricht: 540 km nicht gefahren',
        
        cta: 'Erleben Sie nachhaltiges Streaming ohne Kompromisse',
        ctaButton: 'Kostenlose 30-Tage-Testversion starten',
        learnMore: 'Technisches Whitepaper herunterladen'
      }
    };
    return translations[language][key] || key;
  };

  const styles = {
    container: {
      minHeight: '100vh',
    },
    hero: {
      textAlign: 'center',
      padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
      backgroundImage: theme === 'light'
        ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop)'
        : 'linear-gradient(135deg, rgba(18, 18, 18, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    },
    heroTitle: {
      fontSize: isMobile ? '36px' : isTablet ? '48px' : '64px',
      fontWeight: '700',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '20px',
      letterSpacing: '-0.5px'
    },
    heroSubtitle: {
      fontSize: isMobile ? '20px' : isTablet ? '24px' : '28px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      marginBottom: '12px'
    },
    heroDescription: {
      fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
      color: '#86868B'
    },
    section: {
      maxWidth: '1280px',
      margin: isMobile ? '60px auto' : isTablet ? '80px auto' : '100px auto',
      padding: isMobile ? '0 20px' : '0 40px'
    },
    sectionTitle: {
      fontSize: isMobile ? '32px' : isTablet ? '40px' : '48px',
      fontWeight: '700',
      color: '#00eaaf',
      marginBottom: '24px',
      textAlign: 'center'
    },
    sectionDesc: {
      fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      textAlign: 'center',
      marginBottom: '60px',
      maxWidth: '900px',
      margin: '0 auto 60px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: isMobile ? '24px' : '32px',
      marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
    },
    card: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '18px',
      padding: '40px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    cardHover: {
      transform: 'translateY(-8px)',
      boxShadow: '0 20px 40px rgba(0, 234, 175, 0.2)'
    },
    cardTitle: {
      fontSize: '28px',
      fontWeight: '600',
      color: '#00eaaf',
      marginBottom: '16px'
    },
    cardDesc: {
      fontSize: '17px',
      lineHeight: '1.7',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
    },
    comparisonTable: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '24px',
      padding: '60px',
      marginBottom: '100px'
    },
    tableTitle: {
      fontSize: '42px',
      fontWeight: '700',
      color: '#00eaaf',
      marginBottom: '48px',
      textAlign: 'center'
    },
    tableRow: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
      gap: '24px',
      padding: '24px 0',
      borderBottom: `1px solid ${theme === 'light' ? '#D2D2D7' : '#424245'}`,
      alignItems: 'center'
    },
    tableHeader: {
      fontWeight: '700',
      fontSize: '18px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
    },
    tableCell: {
      fontSize: '17px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
    },
    tableCellZC: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#00eaaf'
    },
    tableCellSavings: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#00eaaf'
    },
    infographicGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '40px',
      marginBottom: '100px'
    },
    infographicCard: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '24px',
      padding: '48px',
      textAlign: 'center'
    },
    infographicTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '24px'
    },
    infographicImpact: {
      fontSize: '17px',
      lineHeight: '1.8',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
    },
    ctaSection: {
      textAlign: 'center',
      padding: '100px 40px',
      background: theme === 'light'
        ? 'linear-gradient(135deg, #e8f5f2 0%, #c8ede3 100%)'
        : 'linear-gradient(135deg, #0e2820 0%, #083d2f 100%)',
      borderRadius: '24px',
      marginBottom: '100px'
    },
    ctaTitle: {
      fontSize: '48px',
      fontWeight: '700',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '40px'
    },
    ctaButtons: {
      display: 'flex',
      gap: '24px',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    primaryButton: {
      padding: '20px 50px',
      fontSize: '20px',
      fontWeight: '600',
      color: '#FFFFFF',
      backgroundColor: '#00eaaf',
      border: 'none',
      borderRadius: '980px',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    secondaryButton: {
      padding: '20px 50px',
      fontSize: '20px',
      fontWeight: '600',
      color: '#00eaaf',
      backgroundColor: 'transparent',
      border: '2px solid #00eaaf',
      borderRadius: '980px',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }
  };

  const energySources = [
    { icon: t('energy1Icon'), title: t('energy1'), desc: t('energy1Desc') },
    { icon: t('energy2Icon'), title: t('energy2'), desc: t('energy2Desc') },
    { icon: t('energy3Icon'), title: t('energy3'), desc: t('energy3Desc') },
    { icon: t('energy4Icon'), title: t('energy4'), desc: t('energy4Desc') }
  ];

  const carbonMetrics = [
    { icon: t('carbon1Icon'), title: t('carbon1'), desc: t('carbon1Desc') },
    { icon: t('carbon2Icon'), title: t('carbon2'), desc: t('carbon2Desc') },
    { icon: t('carbon3Icon'), title: t('carbon3'), desc: t('carbon3Desc') },
    { icon: t('carbon4Icon'), title: t('carbon4'), desc: t('carbon4Desc') }
  ];

  const aiAdFeatures = [
    { icon: t('aiAd1Icon'), title: t('aiAd1'), desc: t('aiAd1Desc') },
    { icon: t('aiAd2Icon'), title: t('aiAd2'), desc: t('aiAd2Desc') },
    { icon: t('aiAd3Icon'), title: t('aiAd3'), desc: t('aiAd3Desc') },
    { icon: t('aiAd4Icon'), title: t('aiAd4'), desc: t('aiAd4Desc') }
  ];

  const streamingFeatures = [
    { icon: t('streaming1Icon'), title: t('streaming1'), desc: t('streaming1Desc') },
    { icon: t('streaming2Icon'), title: t('streaming2'), desc: t('streaming2Desc') },
    { icon: t('streaming3Icon'), title: t('streaming3'), desc: t('streaming3Desc') },
    { icon: t('streaming4Icon'), title: t('streaming4'), desc: t('streaming4Desc') }
  ];

  const privacyFeatures = [
    { icon: t('privacy1Icon'), title: t('privacy1'), desc: t('privacy1Desc') },
    { icon: t('privacy2Icon'), title: t('privacy2'), desc: t('privacy2Desc') },
    { icon: t('privacy3Icon'), title: t('privacy3'), desc: t('privacy3Desc') },
    { icon: t('privacy4Icon'), title: t('privacy4'), desc: t('privacy4Desc') }
  ];

  const comparisonData = [
    { metric: t('comparisonMetric1'), zc: t('comparisonZC1'), industry: t('comparisonIndustry1'), savings: t('comparisonSavings1') },
    { metric: t('comparisonMetric2'), zc: t('comparisonZC2'), industry: t('comparisonIndustry2'), savings: t('comparisonSavings2') },
    { metric: t('comparisonMetric3'), zc: t('comparisonZC3'), industry: t('comparisonIndustry3'), savings: t('comparisonSavings3') },
    { metric: t('comparisonMetric4'), zc: t('comparisonZC4'), industry: t('comparisonIndustry4'), savings: t('comparisonSavings4') },
    { metric: t('comparisonMetric5'), zc: t('comparisonZC5'), industry: t('comparisonIndustry5'), savings: t('comparisonSavings5') },
    { metric: t('comparisonMetric6'), zc: t('comparisonZC6'), industry: t('comparisonIndustry6'), savings: t('comparisonSavings6') }
  ];

  const infographics = [
    { title: t('infographic1'), impact: t('infographic1Impact') },
    { title: t('infographic2'), impact: t('infographic2Impact') },
    { title: t('infographic3'), impact: t('infographic3Impact') }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>{t('heroTitle')}</h1>
        <p style={styles.heroSubtitle}>{t('heroSubtitle')}</p>
        <p style={styles.heroDescription}>{t('heroDescription')}</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('energyTitle')}</h2>
        <p style={styles.sectionDesc}>{t('energyDesc')}</p>
        <div style={styles.grid}>
          {energySources.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeMetric === `energy-${idx}` ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveMetric(`energy-${idx}`)}
              onMouseLeave={() => setActiveMetric(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('carbonTitle')}</h2>
        <p style={styles.sectionDesc}>{t('carbonDesc')}</p>
        <div style={styles.grid}>
          {carbonMetrics.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeMetric === `carbon-${idx}` ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveMetric(`carbon-${idx}`)}
              onMouseLeave={() => setActiveMetric(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('aiAdTitle')}</h2>
        <p style={styles.sectionDesc}>{t('aiAdDesc')}</p>
        <div style={styles.grid}>
          {aiAdFeatures.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeMetric === `aiad-${idx}` ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveMetric(`aiad-${idx}`)}
              onMouseLeave={() => setActiveMetric(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('streamingTitle')}</h2>
        <p style={styles.sectionDesc}>{t('streamingDesc')}</p>
        <div style={styles.grid}>
          {streamingFeatures.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeMetric === `stream-${idx}` ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveMetric(`stream-${idx}`)}
              onMouseLeave={() => setActiveMetric(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('privacyTitle')}</h2>
        <p style={styles.sectionDesc}>{t('privacyDesc')}</p>
        <div style={styles.grid}>
          {privacyFeatures.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeMetric === `privacy-${idx}` ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveMetric(`privacy-${idx}`)}
              onMouseLeave={() => setActiveMetric(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('metricsTitle')}</h2>
        <div style={styles.comparisonTable}>
          <h3 style={styles.tableTitle}>{t('comparisonTitle')}</h3>
          <div style={styles.tableRow}>
            <div style={styles.tableHeader}>Metric</div>
            <div style={styles.tableHeader}>Zero-Carbon</div>
            <div style={styles.tableHeader}>Industry Avg</div>
            <div style={styles.tableHeader}>Improvement</div>
          </div>
          {comparisonData.map((row, idx) => (
            <div key={idx} style={styles.tableRow}>
              <div style={styles.tableCell}>{row.metric}</div>
              <div style={styles.tableCellZC}>{row.zc}</div>
              <div style={styles.tableCell}>{row.industry}</div>
              <div style={styles.tableCellSavings}>{row.savings}</div>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('infographicTitle')}</h2>
        <div style={styles.infographicGrid}>
          {infographics.map((item, idx) => (
            <div key={idx} style={styles.infographicCard}>
              <h3 style={styles.infographicTitle}>{item.title}</h3>
              <p style={styles.infographicImpact}>{item.impact}</p>
            </div>
          ))}
        </div>

        <div style={styles.ctaSection}>
          <h2 style={styles.ctaTitle}>{t('cta')}</h2>
          <div style={styles.ctaButtons}>
            <button style={styles.primaryButton}>{t('ctaButton')}</button>
            <button style={styles.secondaryButton}>{t('learnMore')}</button>
          </div>
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default EnergyStreaming;
