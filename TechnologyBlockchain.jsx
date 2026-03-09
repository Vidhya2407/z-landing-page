import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const TechnologyBlockchain = () => {
  const { language } = useLanguage();
  const [activeCard, setActiveCard] = useState(null);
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
        heroTitle: 'Blockchain & Web3 Technology',
        heroSubtitle: 'Decentralized carbon economy powered by blockchain',
        heroDescription: 'Transparent, immutable, and secure environmental impact tracking on-chain',
        
        featuresTitle: 'Blockchain Features',
        featuresDesc: 'Next-generation Web3 infrastructure for sustainable streaming',
        
        carbon: 'Carbon Credit Tokenization',
        carbonIcon: '🪙',
        carbonDesc: 'Every ton of CO₂ saved is minted as a verifiable ERC-721 carbon credit NFT on Polygon blockchain. Transparent tracking with immutable proof of environmental impact. Real-time verification through smart contracts. ISO 14064-3 certified carbon accounting integrated on-chain',
        
        nft: 'Climate-Positive Content NFTs',
        nftIcon: '🖼️',
        nftDesc: 'Own exclusive climate-positive content as carbon-neutral NFTs minted with renewable energy. Each purchase directly funds renewable energy infrastructure and verified reforestation projects. Limited edition creator collections with provable environmental impact. Secondary market royalties support ongoing sustainability initiatives',
        
        smart: 'Automated Smart Contracts',
        smartIcon: '📜',
        smartDesc: 'Transparent, trustless smart contract execution for reward distribution to creators and viewers based on sustainable behavior. Automated carbon credit allocation. Instant settlement with zero intermediaries. Open-source contract code verified on-chain. Gas-optimized for minimal energy consumption',
        
        wallet: 'Web3 Wallet Integration',
        walletIcon: '👛',
        walletDesc: 'Seamless integration with MetaMask, WalletConnect, Coinbase Wallet, and Ledger hardware wallets. Secure decentralized identity management. Green token portfolio tracking. Multi-chain support (Polygon, Ethereum, Arbitrum). One-click authentication with wallet signatures',
        
        governance: 'Decentralized Governance (DAO)',
        governanceIcon: '🗳️',
        governanceDesc: 'Token holders participate in platform decisions through decentralized autonomous organization voting. Propose and vote on sustainability initiatives, carbon offset projects, and platform features. Quadratic voting ensures fair representation. Treasury management through multi-sig governance. On-chain proposal execution',
        
        marketplace: 'Carbon Credit Marketplace',
        marketplaceIcon: '🏪',
        marketplaceDesc: 'Trade, redeem, or hold verified carbon credits on our blockchain-powered marketplace with real-time pricing and liquidity. Automated market maker (AMM) for instant swaps. Staking rewards for liquidity providers. Transparent order books. Cross-chain bridge for multi-chain carbon credit trading',
        
        additionalTitle: 'Advanced Capabilities',
        
        interop: 'Cross-Chain Interoperability',
        interopIcon: '🔗',
        interopDesc: 'Bridge carbon credits across Ethereum, Polygon, Arbitrum, and Optimism. Layer-2 scaling for low-cost transactions. Unified identity across chains',
        
        oracle: 'Decentralized Oracle Network',
        oracleIcon: '📡',
        oracleDesc: 'Chainlink oracles provide verified real-world data on renewable energy generation, carbon emissions, and reforestation progress directly to smart contracts',
        
        privacy: 'Zero-Knowledge Privacy',
        privacyIcon: '🔐',
        privacyDesc: 'zk-SNARK technology enables private carbon credit transactions while maintaining public auditability and transparency of total platform impact',
        
        security: 'Security & Audits',
        securityIcon: '🛡️',
        securityDesc: 'Multi-signature treasury management. Regular smart contract audits by CertiK and Trail of Bits. Bug bounty program. $10M+ insurance coverage through Nexus Mutual',
        
        cta: 'Join the decentralized carbon economy',
        ctaButton: 'Connect Wallet',
        learnMore: 'Explore Carbon Marketplace'
      },
      de: {
        heroTitle: 'Blockchain & Web3-Technologie',
        heroSubtitle: 'Dezentralisierte CO₂-Wirtschaft powered by Blockchain',
        heroDescription: 'Transparente, unveränderliche und sichere Umwelt-Impact-Verfolgung On-Chain',
        
        featuresTitle: 'Blockchain-Funktionen',
        featuresDesc: 'Next-Generation Web3-Infrastruktur für nachhaltiges Streaming',
        
        carbon: 'CO₂-Kredit-Tokenisierung',
        carbonIcon: '🪙',
        carbonDesc: 'Jede Tonne eingesparten CO₂s wird als verifizierbarer ERC-721 Carbon-Credit-NFT auf der Polygon-Blockchain geminted. Transparente Nachverfolgung mit unveränderlichem Nachweis der Umweltwirkung. Echtzeit-Verifizierung durch Smart Contracts. ISO 14064-3 zertifizierte CO₂-Buchhaltung On-Chain integriert',
        
        nft: 'Klimapositive Content-NFTs',
        nftIcon: '🖼️',
        nftDesc: 'Besitzen Sie exklusive klimapositive Inhalte als klimaneutrale NFTs, geminted mit erneuerbarer Energie. Jeder Kauf finanziert direkt erneuerbare Energieinfrastruktur und verifizierte Aufforstungsprojekte. Limitierte Creator-Kollektionen mit nachweisbarer Umweltwirkung. Sekundärmarkt-Royalties unterstützen laufende Nachhaltigkeitsinitiativen',
        
        smart: 'Automatisierte Smart Contracts',
        smartIcon: '📜',
        smartDesc: 'Transparente, vertrauensfreie Smart-Contract-Ausführung für Belohnungsverteilung an Creators und Zuschauer basierend auf nachhaltigem Verhalten. Automatisierte CO₂-Kredit-Zuteilung. Sofortige Abwicklung ohne Vermittler. Open-Source-Contract-Code On-Chain verifiziert. Gas-optimiert für minimalen Energieverbrauch',
        
        wallet: 'Web3-Wallet-Integration',
        walletIcon: '👛',
        walletDesc: 'Nahtlose Integration mit MetaMask, WalletConnect, Coinbase Wallet und Ledger Hardware-Wallets. Sichere dezentralisierte Identitätsverwaltung. Green-Token-Portfolio-Tracking. Multi-Chain-Unterstützung (Polygon, Ethereum, Arbitrum). Ein-Klick-Authentifizierung mit Wallet-Signaturen',
        
        governance: 'Dezentralisierte Governance (DAO)',
        governanceIcon: '🗳️',
        governanceDesc: 'Token-Inhaber nehmen an Plattformentscheidungen durch dezentralisierte autonome Organisationsabstimmungen teil. Schlagen Sie Nachhaltigkeitsinitiativen, CO₂-Ausgleichsprojekte und Plattformfunktionen vor und stimmen Sie ab. Quadratisches Voting gewährleistet faire Repräsentation. Treasury-Management durch Multi-Sig-Governance. On-Chain-Proposal-Ausführung',
        
        marketplace: 'Carbon-Credit-Marktplatz',
        marketplaceIcon: '🏪',
        marketplaceDesc: 'Handeln, einlösen oder halten Sie verifizierte CO₂-Zertifikate auf unserem Blockchain-gestützten Marktplatz mit Echtzeit-Preisgestaltung und Liquidität. Automated Market Maker (AMM) für sofortige Swaps. Staking-Belohnungen für Liquiditätsanbieter. Transparente Orderbücher. Cross-Chain-Bridge für Multi-Chain-CO₂-Kredit-Handel',
        
        additionalTitle: 'Erweiterte Funktionen',
        
        interop: 'Cross-Chain-Interoperabilität',
        interopIcon: '🔗',
        interopDesc: 'Brücken Sie CO₂-Kredite über Ethereum, Polygon, Arbitrum und Optimism. Layer-2-Skalierung für kostengünstige Transaktionen. Einheitliche Identität über Chains hinweg',
        
        oracle: 'Dezentralisiertes Oracle-Netzwerk',
        oracleIcon: '📡',
        oracleDesc: 'Chainlink-Oracles liefern verifizierte Real-World-Daten über erneuerbare Energieerzeugung, CO₂-Emissionen und Aufforstungsfortschritt direkt an Smart Contracts',
        
        privacy: 'Zero-Knowledge-Datenschutz',
        privacyIcon: '🔐',
        privacyDesc: 'zk-SNARK-Technologie ermöglicht private CO₂-Kredit-Transaktionen bei Beibehaltung öffentlicher Prüfbarkeit und Transparenz der Gesamt-Plattform-Impact',
        
        security: 'Sicherheit & Audits',
        securityIcon: '🛡️',
        securityDesc: 'Multi-Signatur-Treasury-Management. Regelmäßige Smart-Contract-Audits durch CertiK und Trail of Bits. Bug-Bounty-Programm. $10M+ Versicherungsschutz durch Nexus Mutual',
        
        cta: 'Treten Sie der dezentralisierten CO₂-Wirtschaft bei',
        ctaButton: 'Wallet verbinden',
        learnMore: 'Carbon-Marktplatz erkunden'
      }
    };
    return translations[language][key] || key;
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212'
    },
    hero: {
      textAlign: 'center',
      padding: isMobile ? '80px 16px 60px' : isTablet ? '100px 20px 70px' : '120px 20px 80px',
      backgroundImage: theme === 'light'
        ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070&auto=format&fit=crop)'
        : 'linear-gradient(135deg, rgba(18, 18, 18, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070&auto=format&fit=crop)',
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
      maxWidth: '800px',
      margin: '0 auto 60px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(360px, 1fr))',
      gap: isMobile ? '24px' : '32px',
      marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
    },
    card: {
      padding: '48px',
      borderRadius: '18px',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer'
    },
    cardHover: {
      transform: 'translateY(-8px)',
      boxShadow: theme === 'light' 
        ? '0 20px 40px rgba(0, 234, 175, 0.15)' 
        : '0 20px 40px rgba(0, 234, 175, 0.25)'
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
    additionalGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '32px',
      marginBottom: '100px'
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
      transition: 'transform 0.2s ease'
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
      transition: 'transform 0.2s ease'
    }
  };

  const coreFeatures = [
    { icon: t('carbonIcon'), title: t('carbon'), desc: t('carbonDesc') },
    { icon: t('nftIcon'), title: t('nft'), desc: t('nftDesc') },
    { icon: t('smartIcon'), title: t('smart'), desc: t('smartDesc') },
    { icon: t('walletIcon'), title: t('wallet'), desc: t('walletDesc') },
    { icon: t('governanceIcon'), title: t('governance'), desc: t('governanceDesc') },
    { icon: t('marketplaceIcon'), title: t('marketplace'), desc: t('marketplaceDesc') }
  ];

  const additionalFeatures = [
    { icon: t('interopIcon'), title: t('interop'), desc: t('interopDesc') },
    { icon: t('oracleIcon'), title: t('oracle'), desc: t('oracleDesc') },
    { icon: t('privacyIcon'), title: t('privacy'), desc: t('privacyDesc') },
    { icon: t('securityIcon'), title: t('security'), desc: t('securityDesc') }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>{t('heroTitle')}</h1>
        <p style={styles.heroSubtitle}>{t('heroSubtitle')}</p>
        <p style={styles.heroDescription}>{t('heroDescription')}</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('featuresTitle')}</h2>
        <p style={styles.sectionDesc}>{t('featuresDesc')}</p>
        <div style={styles.grid}>
          {coreFeatures.map((feature, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeCard === idx ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveCard(idx)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{feature.icon}</div>
              <h3 style={styles.cardTitle}>{feature.title}</h3>
              <p style={styles.cardDesc}>{feature.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('additionalTitle')}</h2>
        <div style={styles.additionalGrid}>
          {additionalFeatures.map((feature, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.card,
                ...(activeCard === `add-${idx}` ? styles.cardHover : {})
              }}
              onMouseEnter={() => setActiveCard(`add-${idx}`)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{feature.icon}</div>
              <h3 style={styles.cardTitle}>{feature.title}</h3>
              <p style={styles.cardDesc}>{feature.desc}</p>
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

export default TechnologyBlockchain;
