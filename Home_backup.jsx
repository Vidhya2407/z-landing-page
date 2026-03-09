import React, { useState, useEffect } from 'react';
import Logo from './components/Logo.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { getTranslation } from './translations/translations.js';
import useScrollReveal from './hooks/useScrollReveal.jsx';

const Home = () => {
  const [co2Saved, setCo2Saved] = useState(0);
  const [energyReduced, setEnergyReduced] = useState(0);
  const [treesEquivalent, setTreesEquivalent] = useState(0);

  useScrollReveal();

  useEffect(() => {
    const animateCounter = (setter, target, duration) => {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    animateCounter(setCo2Saved, 2547893, 2000);
    animateCounter(setEnergyReduced, 67, 2000);
    animateCounter(setTreesEquivalent, 112430, 2000);
  }, []);

  return (
    <div style={styles.container}>
      <Header />
      <Hero />
      <ValuePropositions />
      <CarbonImpact co2Saved={co2Saved} energyReduced={energyReduced} treesEquivalent={treesEquivalent} />
      <PlatformFeatures />
      <HowItWorks />
      <CallToAction />
      <Footer />
    </div>
  );
};

const Header = () => {
  const { language, toggleLanguage } = useLanguage();
  const t = (key) => getTranslation(language, key);
  const currentPage = window.location.hash.slice(1) || 'home';

  return (
    <header style={styles.header}>
      <div style={styles.headerContainer}>
        <div className="logo-animate" style={styles.logo}>
          <a href="#home" style={{textDecoration: 'none', display: 'flex', alignItems: 'center'}}>
            <Logo size="medium" variant="default" />
          </a>
        </div>
        <nav style={styles.nav}>
          <a href="#platform" className={`nav-link delay-100 ${currentPage === 'platform' ? 'active' : ''}`} style={styles.navLink}>{t('nav.platform')}</a>
          <a href="#technology" className={`nav-link delay-200 ${currentPage === 'technology' ? 'active' : ''}`} style={styles.navLink}>{t('nav.technology')}</a>
          <a href="#sustainability" className={`nav-link delay-300 ${currentPage === 'sustainability' ? 'active' : ''}`} style={styles.navLink}>{t('nav.sustainability')}</a>
          <a href="#creators" className={`nav-link delay-400 ${currentPage === 'creators' ? 'active' : ''}`} style={styles.navLink}>{t('nav.creators')}</a>
          <a href="#investors" className={`nav-link delay-500 ${currentPage === 'investors' ? 'active' : ''}`} style={styles.navLink}>{t('nav.investors')}</a>
          <a href="#about" className={`nav-link delay-600 ${currentPage === 'about' ? 'active' : ''}`} style={styles.navLink}>{t('nav.about')}</a>
          <a href="#contact" className={`nav-link delay-700 ${currentPage === 'contact' ? 'active' : ''}`} style={styles.navLink}>{t('nav.contact')}</a>
        </nav>
        <div style={styles.headerRight}>
          <button onClick={toggleLanguage} className="lang-button" style={styles.langButton} title={language === 'en' ? 'Deutsch' : 'English'}>
            {language === 'en' ? '🇩🇪' : '🇬🇧'}
          </button>
          <button className="btn-primary header-cta-animate" style={styles.headerCta}>{t('nav.headerCta')}</button>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  return (
    <section style={styles.hero}>
      <div style={styles.heroBackground}>
        <img 
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80" 
          alt="Renewable energy landscape"
          style={styles.heroImage}
        />
        <div style={styles.heroOverlay}></div>
      </div>
      <div style={styles.heroContent}>
        <h1 style={styles.heroTitle}>{t('home.heroTitle')}</h1>
        <p style={styles.heroSubtitle}>{t('home.heroSubtitle')}</p>
        <div style={styles.heroButtons}>
          <button className="btn-primary" style={styles.heroPrimaryBtn}>{t('home.heroPrimaryBtn')}</button>
          <button className="btn-secondary" style={styles.heroSecondaryBtn}>{t('home.heroSecondaryBtn')}</button>
        </div>
      </div>
    </section>
  );
};

const ValuePropositions = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  const values = [
    {
      icon: '🤖',
      titleKey: 'home.value1Title',
      descKey: 'home.value1Desc'
    },
    {
      icon: '🌱',
      titleKey: 'home.value2Title',
      descKey: 'home.value2Desc'
    },
    {
      icon: '⚡',
      titleKey: 'home.value3Title',
      descKey: 'home.value3Desc'
    },
    {
      icon: '☀️',
      titleKey: 'home.value4Title',
      descKey: 'home.value4Desc'
    }
  ];

  return (
    <section style={styles.valuePropositions}>
      <div style={styles.valuesGrid}>
          {values.map((value, index) => (
            <div 
              key={index} 
              className={`scroll-reveal card-hover delay-${(index + 1) * 100}`}
              style={styles.valueCard}
            >
              <div style={styles.valueIcon}>{value.icon}</div>
              <h3 style={styles.valueTitle}>{t(value.titleKey)}</h3>
              <p style={styles.valueDescription}>{t(value.descKey)}</p>
            </div>
          ))}
      </div>
    </section>
  );
};

const CarbonImpact = ({ co2Saved, energyReduced, treesEquivalent }) => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  return (
    <section style={styles.carbonImpact}>
      {/* Background Image Layer */}
      <div style={styles.impactBackground}>
        <img 
          src="https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1920&q=80" 
          alt="Beautiful nature landscape"
          style={styles.impactBackgroundImage}
        />
        <div style={styles.impactOverlay}></div>
      </div>

      {/* Content Layer */}
      <div style={styles.impactContent}>
        <div style={styles.ctaContainer}>
          {/* Icon Row */}
          <div style={styles.ctaIconRow}>
            <span className="animate-pulse" style={styles.ctaEmoji}>🌍</span>
            <span className="animate-pulse delay-200" style={styles.ctaEmoji}>♻️</span>
            <span className="animate-pulse delay-400" style={styles.ctaEmoji}>🌱</span>
          </div>

          <h2 className="scroll-reveal" style={styles.ctaTitle}>{t('home.impactTitle')}</h2>
          
          <p className="scroll-reveal delay-200" style={styles.ctaSubtitle}>
            {language === 'en' 
              ? 'Real-time environmental impact powered by renewable energy and sustainable infrastructure'
              : 'Echtzeit-Umweltauswirkungen durch erneuerbare Energie und nachhaltige Infrastruktur'}
          </p>

          {/* Stats Row */}
          <div className="scroll-reveal delay-300" style={styles.ctaStatsRow}>
            <div style={styles.ctaStat}>
              <div style={styles.ctaStatNumber}>{co2Saved.toLocaleString()}</div>
              <div style={styles.ctaStatLabel}>{t('home.impactCo2')}</div>
            </div>
            <div style={styles.ctaStatDivider}></div>
            <div style={styles.ctaStat}>
              <div style={styles.ctaStatNumber}>{energyReduced}%</div>
              <div style={styles.ctaStatLabel}>{t('home.impactEnergy')}</div>
            </div>
            <div style={styles.ctaStatDivider}></div>
            <div style={styles.ctaStat}>
              <div style={styles.ctaStatNumber}>{treesEquivalent.toLocaleString()}</div>
              <div style={styles.ctaStatLabel}>{t('home.impactTrees')}</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="scroll-reveal delay-400" style={styles.ctaButtonGroup}>
            <button className="btn-primary animate-glow" style={styles.ctaPrimaryButton}>
              {language === 'en' ? 'View Full Impact' : 'Gesamtauswirkung Anzeigen'}
            </button>
            <button className="btn-secondary" style={styles.ctaSecondaryButton}>
              {language === 'en' ? 'Impact Report' : 'Wirkungsbericht'}
            </button>
          </div>

          {/* Trust Badges */}
          <div className="scroll-reveal delay-500" style={styles.ctaBadges}>
            <span style={styles.ctaBadge}>✓ {language === 'en' ? '100% Renewable' : '100% Erneuerbar'}</span>
            <span style={styles.ctaBadge}>✓ {language === 'en' ? 'Real-time Tracking' : 'Echtzeit-Tracking'}</span>
            <span style={styles.ctaBadge}>✓ {language === 'en' ? 'Verified Impact' : 'Verifizierte Auswirkung'}</span>
          </div>

          {/* Visual Comparison */}
          <div style={styles.comparisonSection}>
            <h3 style={styles.comparisonTitle}>
              {language === 'en' ? 'Energy Consumption Per Stream' : 'Energieverbrauch Pro Stream'}
            </h3>
            <div style={styles.comparisonContainer}>
              <div style={styles.comparisonItem}>
                <div style={styles.comparisonHeader}>
                  <span style={styles.comparisonLabel}>{t('home.traditionalStreaming')}</span>
                  <span style={styles.comparisonValue}>100%</span>
                </div>
                <div style={styles.barContainer}>
                  <div style={styles.barFillRed}></div>
                </div>
                <div style={styles.comparisonFooter}>
                  <span style={styles.footerText}>
                    {language === 'en' ? 'High carbon footprint' : 'Hoher CO₂-Fußabdruck'}
                  </span>
                </div>
              </div>
              <div style={styles.comparisonItem}>
                <div style={styles.comparisonHeader}>
                  <span style={styles.comparisonLabel}>{t('home.zeroCarbonPlatform')}</span>
                  <span style={styles.comparisonValueGreen}>15%</span>
                </div>
                <div style={styles.barContainer}>
                  <div style={styles.barFillGreenNew}></div>
                </div>
                <div style={styles.comparisonFooter}>
                  <span style={styles.footerText}>
                    {language === 'en' ? 'Carbon-neutral streaming' : 'Klimaneutrales Streaming'}
                  </span>
                </div>
              </div>
            </div>
            <div style={styles.comparisonNote}>
              <span style={styles.noteIcon}>✓</span>
              <span style={styles.noteText}>
                {language === 'en' 
                  ? '85% reduction in energy consumption through renewable data centers and AI optimization'
                  : '85% Reduzierung des Energieverbrauchs durch erneuerbare Rechenzentren und KI-Optimierung'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PlatformFeatures = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  const features = [
    {
      titleKey: 'home.feature1Title',
      descKey: 'home.feature1Desc',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80'
    },
    {
      titleKey: 'home.feature2Title',
      descKey: 'home.feature2Desc',
      image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80'
    },
    {
      titleKey: 'home.feature3Title',
      descKey: 'home.feature3Desc',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80'
    },
    {
      titleKey: 'home.feature4Title',
      descKey: 'home.feature4Desc',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
    },
    {
      titleKey: 'home.feature5Title',
      descKey: 'home.feature5Desc',
      image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&q=80'
    },
    {
      titleKey: 'home.feature6Title',
      descKey: 'home.feature6Desc',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
    }
  ];

  return (
    <section style={styles.platformFeatures}>
      <h2 className="scroll-reveal" style={styles.sectionTitle}>{t('home.platformFeaturesTitle')}</h2>
      <div style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`scroll-reveal-scale card-hover delay-${(index + 1) * 100}`}
              style={styles.featureCard}
            >
              <div style={styles.featureImageContainer}>
                <img 
                  src={feature.image} 
                  alt={t(feature.titleKey)} 
                  style={styles.featureImage} 
                />
              </div>
              <h3 style={styles.featureTitle}>{t(feature.titleKey)}</h3>
              <p style={styles.featureDescription}>{t(feature.descKey)}</p>
            </div>
          ))}
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  const steps = [
    {
      number: '1',
      titleKey: 'home.step1Title',
      descKey: 'home.step1Desc'
    },
    {
      number: '2',
      titleKey: 'home.step2Title',
      descKey: 'home.step2Desc'
    },
    {
      number: '3',
      titleKey: 'home.step3Title',
      descKey: 'home.step3Desc'
    },
    {
      number: '4',
      titleKey: 'home.step4Title',
      descKey: 'home.step4Desc'
    }
  ];

  return (
    <section style={styles.howItWorks}>
      <h2 style={styles.sectionTitle}>{t('home.howItWorksTitle')}</h2>
      <div style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <div key={index} style={styles.stepCard}>
              <div style={styles.stepNumber}>{step.number}</div>
              <h3 style={styles.stepTitle}>{t(step.titleKey)}</h3>
              <p style={styles.stepDescription}>{t(step.descKey)}</p>
              {index < steps.length - 1 && <div style={styles.stepArrow}>→</div>}
            </div>
          ))}
      </div>
    </section>
  );
};

const CallToAction = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  return (
    <section style={styles.callToAction}>
      {/* Background Layer */}
      <div style={styles.ctaBackground}>
        <img 
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80" 
          alt="Entertainment streaming"
          style={styles.ctaBackgroundImage}
        />
        <div style={styles.ctaOverlay}></div>
      </div>

      {/* Content Layer */}
      <div style={styles.ctaContent}>
        <div style={styles.ctaContainer}>
          {/* Icon Row */}
          <div style={styles.ctaIconRow}>
            <span className="animate-pulse" style={styles.ctaEmoji}>🌍</span>
            <span className="animate-pulse delay-200" style={styles.ctaEmoji}>💚</span>
            <span className="animate-pulse delay-400" style={styles.ctaEmoji}>🎬</span>
          </div>

          <h2 className="scroll-reveal" style={styles.ctaTitle}>{t('home.ctaTitle')}</h2>
          
          <p className="scroll-reveal delay-200" style={styles.ctaSubtitle}>
            {language === 'en' 
              ? 'Join thousands of creators and viewers building a carbon-neutral future for digital entertainment'
              : 'Schließen Sie sich Tausenden von Kreativen und Zuschauern an, die eine CO₂-neutrale Zukunft für digitale Unterhaltung aufbauen'}
          </p>

          {/* CTA Buttons */}
          <div className="scroll-reveal delay-300" style={styles.ctaButtonGroup}>
            <button className="btn-primary animate-glow" style={styles.ctaPrimaryButton}>
              {t('home.ctaButton')}
            </button>
            <button className="btn-secondary" style={styles.ctaSecondaryButton}>
              {language === 'en' ? 'Learn More' : 'Mehr Erfahren'}
            </button>
          </div>

          {/* Stats Row */}
          <div className="scroll-reveal delay-400" style={styles.ctaStatsRow}>
            <div style={styles.ctaStat}>
              <div style={styles.ctaStatNumber}>10K+</div>
              <div style={styles.ctaStatLabel}>
                {language === 'en' ? 'Waitlist' : 'Warteliste'}
              </div>
            </div>
            <div style={styles.ctaStatDivider}></div>
            <div style={styles.ctaStat}>
              <div style={styles.ctaStatNumber}>100%</div>
              <div style={styles.ctaStatLabel}>
                {language === 'en' ? 'Green Energy' : 'Grüne Energie'}
              </div>
            </div>
            <div style={styles.ctaStatDivider}></div>
            <div style={styles.ctaStat}>
              <div style={styles.ctaStatNumber}>0g</div>
              <div style={styles.ctaStatLabel}>
                {language === 'en' ? 'CO₂ Per Stream' : 'CO₂ Pro Stream'}
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="scroll-reveal delay-500" style={styles.ctaBadges}>
            <span style={styles.ctaBadge}>✓ {language === 'en' ? 'Carbon Certified' : 'CO₂-Zertifiziert'}</span>
            <span style={styles.ctaBadge}>✓ {language === 'en' ? 'EU Compliant' : 'EU-Konform'}</span>
            <span style={styles.ctaBadge}>✓ {language === 'en' ? 'Blockchain Verified' : 'Blockchain-Verifiziert'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, key);

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContainer}>
        <div style={styles.footerBrand}>
          <span style={styles.footerLogo}>Zero-Carbon</span>
          <p style={styles.footerTagline}>{t('footer.tagline')}</p>
        </div>
        <div style={styles.footerLinks}>
          <a href="#about" style={styles.footerLink}>{t('nav.about')}</a>
          <a href="#privacy" style={styles.footerLink}>{t('footer.privacy')}</a>
          <a href="#terms" style={styles.footerLink}>{t('footer.terms')}</a>
          <a href="#sustainability" style={styles.footerLink}>{t('footer.sustainabilityReport')}</a>
        </div>
        <div style={styles.footerSocial}>
          <span style={styles.socialIcon}>𝕏</span>
          <span style={styles.socialIcon}>in</span>
          <span style={styles.socialIcon}>IG</span>
          <span style={styles.socialIcon}>YT</span>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <p style={styles.copyright}>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

const styles = {
  container: {
    backgroundColor: '#ffffff',
    color: '#1d1d1f',
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif',
    minHeight: '100vh',
  },
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'saturate(180%) blur(20px)',
    WebkitBackdropFilter: 'saturate(180%) blur(20px)',
    borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
    padding: '0.625rem 1.5rem',
    zIndex: 1000,
  },
  headerContainer: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '2rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  logoText: {
    fontSize: '1.375rem',
    fontWeight: '600',
    color: '#1d1d1f',
    letterSpacing: '-0.02em',
  },
  nav: {
    display: 'flex',
    gap: '1.75rem',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  navLink: {
    color: '#1d1d1f',
    textDecoration: 'none',
    fontSize: '0.8125rem',
    fontWeight: '400',
    transition: 'opacity 0.3s ease',
    cursor: 'pointer',
    opacity: 0.75,
    whiteSpace: 'nowrap',
  },
  headerRight: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
    flexShrink: 0,
  },
  langButton: {
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '6px',
    padding: '0.25rem 0.375rem',
    fontSize: '1.125rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    opacity: 0.7,
  },
  headerCta: {
    backgroundColor: '#00eaaf',
    color: '#ffffff',
    border: 'none',
    padding: '0.4375rem 1rem',
    borderRadius: '980px',
    fontSize: '0.8125rem',
    fontWeight: '500',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  hero: {
    position: 'relative',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: '60px',
    overflow: 'hidden',
    background: '#f5f5f7',
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
    opacity: 1,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.65) 100%)',
    zIndex: 1,
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    maxWidth: '850px',
    padding: '0 2rem',
  },
  heroTitle: {
    fontSize: '3.75rem',
    fontWeight: '600',
    lineHeight: '1.08',
    marginBottom: '0.75rem',
    color: '#ffffff',
    letterSpacing: '-0.015em',
    textShadow: '0 2px 20px rgba(0, 0, 0, 0.4)',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    color: '#f5f5f7',
    marginBottom: '2rem',
    fontWeight: '400',
    lineHeight: '1.4',
    letterSpacing: '-0.01em',
    textShadow: '0 1px 10px rgba(0, 0, 0, 0.3)',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '2rem',
  },
  heroPrimaryBtn: {
    backgroundColor: '#00eaaf',
    color: '#ffffff',
    border: 'none',
    padding: '0.75rem 1.75rem',
    borderRadius: '980px',
    fontSize: '1.0625rem',
    fontWeight: '500',
    cursor: 'pointer',
    letterSpacing: '-0.01em',
  },
  heroSecondaryBtn: {
    backgroundColor: 'transparent',
    color: '#00eaaf',
    border: '2px solid #00eaaf',
    padding: '0.75rem 1.75rem',
    borderRadius: '980px',
    fontSize: '1.0625rem',
    fontWeight: '500',
    cursor: 'pointer',
    letterSpacing: '-0.01em',
  },
  valuePropositions: {
    padding: '3rem 2rem',
    backgroundColor: '#ffffff',
    background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
  },
  valuesGrid: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1.5rem',
  },
  valueCard: {
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '20px',
    border: '1px solid rgba(0, 0, 0, 0.06)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
  },
  valueIcon: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  valueTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1d1d1f',
    marginBottom: '0.75rem',
    letterSpacing: '-0.01em',
  },
  valueDescription: {
    fontSize: '1rem',
    color: '#6e6e73',
    lineHeight: '1.5',
    fontWeight: '400',
  },
  carbonImpact: {
    position: 'relative',
    minHeight: '50vh',
    padding: '4rem 2rem',
    overflow: 'hidden',
    backgroundColor: '#004d40',
  },
  impactBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
    backgroundColor: '#00695c',
  },
  impactBackgroundImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
    opacity: 0.3,
  },
  impactOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(0, 132, 108, 0.92) 0%, rgba(0, 40, 33, 0.95) 50%, rgba(0, 132, 108, 0.92) 100%)',
    zIndex: 1,
  },
  impactContent: {
    position: 'relative',
    zIndex: 2,
  },
  impactSectionTitle: {
    fontSize: '3.5rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '1rem',
    color: '#ffffff',
    letterSpacing: '-0.015em',
    textShadow: '0 4px 20px rgba(0, 0, 0, 0.6), 0 2px 8px rgba(0, 0, 0, 0.4)',
  },
  impactSubtitle: {
    fontSize: '1.25rem',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: '4rem',
    color: '#ffffff',
    maxWidth: '800px',
    margin: '0 auto 4rem',
    lineHeight: '1.6',
    textShadow: '0 2px 12px rgba(0, 0, 0, 0.5), 0 1px 6px rgba(0, 0, 0, 0.3)',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#1d1d1f',
    letterSpacing: '-0.015em',
  },
  impactGrid: {
    maxWidth: '1200px',
    margin: '0 auto 5rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  impactCard: {
    backgroundColor: '#ffffff',
    padding: '2.5rem 2rem',
    borderRadius: '18px',
    textAlign: 'center',
    border: 'none',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
  },
  impactCardNew: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '3rem 2rem',
    borderRadius: '24px',
    textAlign: 'center',
    border: 'none',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
    backdropFilter: 'blur(10px)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  impactIconWrapper: {
    marginBottom: '1.5rem',
  },
  impactIcon: {
    fontSize: '4rem',
    display: 'block',
  },
  impactNumber: {
    fontSize: '3rem',
    fontWeight: '600',
    color: '#00846c',
    marginBottom: '0.5rem',
    letterSpacing: '-0.02em',
  },
  impactNumberNew: {
    fontSize: '3.5rem',
    fontWeight: '700',
    color: '#00846c',
    marginBottom: '0.75rem',
    letterSpacing: '-0.02em',
  },
  impactLabel: {
    fontSize: '1rem',
    color: '#6e6e73',
    fontWeight: '400',
  },
  impactLabelNew: {
    fontSize: '1.125rem',
    color: '#1d1d1f',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  impactDescription: {
    fontSize: '0.9375rem',
    color: '#6e6e73',
    fontWeight: '400',
    lineHeight: '1.4',
  },
  comparisonSection: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '3.5rem 3rem',
    borderRadius: '24px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
    backdropFilter: 'blur(10px)',
  },
  comparisonTitle: {
    fontSize: '1.875rem',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: '2.5rem',
    color: '#1d1d1f',
    letterSpacing: '-0.015em',
  },
  comparisonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
    marginBottom: '2rem',
  },
  comparisonItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  comparisonHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  comparisonLabel: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#1d1d1f',
  },
  comparisonValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#ff3b30',
  },
  comparisonValueGreen: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#00846c',
  },
  barContainer: {
    width: '100%',
    height: '48px',
    backgroundColor: '#f5f5f7',
    borderRadius: '12px',
    overflow: 'hidden',
    position: 'relative',
  },
  barFillRed: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, #ff3b30 0%, #ff6961 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    animation: 'slideIn 1.5s ease-out',
  },
  barFillGreenNew: {
    width: '15%',
    height: '100%',
    background: 'linear-gradient(90deg, #00846c 0%, #00eaaf 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    animation: 'slideIn 1.5s ease-out',
  },
  comparisonFooter: {
    textAlign: 'left',
  },
  footerText: {
    fontSize: '0.9375rem',
    color: '#6e6e73',
    fontWeight: '400',
  },
  comparisonNote: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1.5rem',
    backgroundColor: 'rgba(0, 234, 175, 0.1)',
    borderRadius: '16px',
    borderLeft: '4px solid #00eaaf',
  },
  noteIcon: {
    fontSize: '1.5rem',
    color: '#00846c',
    flexShrink: 0,
  },
  noteText: {
    fontSize: '1rem',
    color: '#1d1d1f',
    fontWeight: '500',
    lineHeight: '1.5',
  },
  comparisonGraphic: {
    maxWidth: '800px',
    margin: '0 auto',
    backgroundColor: '#1a1a1a',
    padding: '3rem',
    borderRadius: '16px',
  },
  comparisonBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  traditionalBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  zeroCarbonBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  barLabel: {
    fontSize: '1rem',
    color: '#e0e0e0',
  },
  barFill: {
    width: '100%',
    height: '40px',
    backgroundColor: '#ff4444',
    borderRadius: '8px',
  },
  barFillGreen: {
    width: '15%',
    height: '40px',
    backgroundColor: '#228B22',
    borderRadius: '8px',
  },
  platformFeatures: {
    padding: '3rem 2rem 1rem',
    backgroundColor: '#ffffff',
    background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
  },
  featuresGrid: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
  },
  featureCard: {
    backgroundColor: '#ffffff',
    padding: '0',
    borderRadius: '20px',
    border: '1px solid rgba(0, 0, 0, 0.06)',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  featureImageContainer: {
    position: 'relative',
    width: '100%',
    height: '220px',
    overflow: 'hidden',
    backgroundColor: '#f5f5f7',
  },
  featureImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  featureTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1d1d1f',
    marginBottom: '0.75rem',
    padding: '1.5rem 1.75rem 0',
    letterSpacing: '-0.01em',
  },
  featureDescription: {
    fontSize: '0.9375rem',
    color: '#6e6e73',
    lineHeight: '1.5',
    padding: '0 1.75rem 1.75rem',
    fontWeight: '400',
  },
  howItWorks: {
    padding: '3rem 2rem',
    backgroundColor: '#ffffff',
    background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
  },
  stepsContainer: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  stepCard: {
    flex: '1',
    minWidth: '250px',
    textAlign: 'center',
    position: 'relative',
    backgroundColor: '#ffffff',
    padding: '2rem 1.5rem',
    borderRadius: '20px',
    border: '1px solid rgba(0, 0, 0, 0.06)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  stepNumber: {
    width: '64px',
    height: '64px',
    backgroundColor: '#00846c',
    color: '#ffffff',
    fontSize: '1.875rem',
    fontWeight: '600',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem',
  },
  stepTitle: {
    fontSize: '1.3125rem',
    fontWeight: '600',
    color: '#1d1d1f',
    marginBottom: '0.75rem',
    letterSpacing: '-0.015em',
  },
  stepDescription: {
    fontSize: '1rem',
    color: '#6e6e73',
    lineHeight: '1.5',
    fontWeight: '400',
  },
  stepArrow: {
    position: 'absolute',
    top: '32px',
    right: '-2rem',
    fontSize: '1.5rem',
    color: '#00846c',
  },
  callToAction: {
    position: 'relative',
    minHeight: '50vh',
    padding: '4rem 2rem',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  ctaBackgroundImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  ctaOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(0, 132, 108, 0.92) 0%, rgba(0, 40, 33, 0.95) 50%, rgba(0, 132, 108, 0.92) 100%)',
    zIndex: 1,
  },
  ctaContent: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
  },
  ctaContainer: {
    maxWidth: '900px',
    margin: '0 auto',
    textAlign: 'center',
  },
  ctaIconRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    marginBottom: '2rem',
  },
  ctaEmoji: {
    fontSize: '4rem',
    filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3))',
  },
  ctaTitle: {
    fontSize: '4rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
    color: '#ffffff',
    letterSpacing: '-0.02em',
    lineHeight: '1.1',
    textShadow: '0 2px 20px rgba(0, 0, 0, 0.4)',
  },
  ctaSubtitle: {
    fontSize: '1.375rem',
    fontWeight: '400',
    color: '#f5f5f7',
    marginBottom: '3rem',
    lineHeight: '1.6',
    maxWidth: '700px',
    margin: '0 auto 3rem',
    textShadow: '0 1px 10px rgba(0, 0, 0, 0.3)',
  },
  ctaButtonGroup: {
    display: 'flex',
    gap: '1.5rem',
    justifyContent: 'center',
    marginBottom: '4rem',
    flexWrap: 'wrap',
  },
  ctaPrimaryButton: {
    backgroundColor: '#00eaaf',
    color: '#ffffff',
    border: 'none',
    padding: '1.125rem 3rem',
    borderRadius: '980px',
    fontSize: '1.125rem',
    fontWeight: '600',
    cursor: 'pointer',
    letterSpacing: '-0.01em',
    boxShadow: '0 10px 30px rgba(0, 234, 175, 0.4)',
    transition: 'all 0.3s ease',
  },
  ctaSecondaryButton: {
    backgroundColor: 'transparent',
    color: '#ffffff',
    border: '2px solid rgba(255, 255, 255, 0.5)',
    padding: '1.125rem 3rem',
    borderRadius: '980px',
    fontSize: '1.125rem',
    fontWeight: '600',
    cursor: 'pointer',
    letterSpacing: '-0.01em',
    transition: 'all 0.3s ease',
  },
  ctaStatsRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '3rem',
    marginBottom: '3rem',
    flexWrap: 'wrap',
  },
  ctaStat: {
    textAlign: 'center',
  },
  ctaStatNumber: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#00eaaf',
    marginBottom: '0.5rem',
    textShadow: '0 2px 15px rgba(0, 234, 175, 0.5)',
  },
  ctaStatLabel: {
    fontSize: '0.9375rem',
    color: '#f5f5f7',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  ctaStatDivider: {
    width: '1px',
    height: '60px',
    background: 'rgba(255, 255, 255, 0.3)',
  },
  ctaBadges: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  ctaBadge: {
    fontSize: '0.9375rem',
    color: '#ffffff',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    padding: '0.75rem 1.5rem',
    borderRadius: '50px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    fontWeight: '500',
  },
  footer: {
    backgroundColor: '#f5f5f7',
    borderTop: '1px solid rgba(0, 0, 0, 0.08)',
    padding: '3rem 2rem 2rem',
  },
  footerContainer: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '3rem',
    marginBottom: '2rem',
  },
  footerBrand: {
    flex: '1',
    minWidth: '250px',
  },
  footerLogo: {
    fontSize: '1.3125rem',
    fontWeight: '600',
    color: '#1d1d1f',
    letterSpacing: '-0.02em',
  },
  footerTagline: {
    fontSize: '0.875rem',
    color: '#6e6e73',
    marginTop: '0.5rem',
    fontWeight: '400',
  },
  footerLinks: {
    display: 'flex',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  footerLink: {
    color: '#6e6e73',
    textDecoration: 'none',
    fontSize: '0.875rem',
    transition: 'color 0.3s',
    fontWeight: '400',
  },
  footerSocial: {
    display: 'flex',
    gap: '1.5rem',
  },
  socialIcon: {
    width: '36px',
    height: '36px',
    backgroundColor: '#ffffff',
    color: '#00846c',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.1rem',
    cursor: 'pointer',
    transition: 'all 0.3s',
    border: '1px solid rgba(0, 0, 0, 0.08)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
  },
  footerBottom: {
    textAlign: 'center',
    paddingTop: '1.5rem',
    borderTop: '1px solid rgba(0, 0, 0, 0.08)',
  },
  copyright: {
    fontSize: '0.8125rem',
    color: '#86868b',
    fontWeight: '400',
  },
};

export default Home;
