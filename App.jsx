import React, { useState, useEffect } from 'react';
import Home from './Home.jsx';
import Platform from './Platform.jsx';
import Technology from './Technology.jsx';
import Sustainability from './Sustainability.jsx';
import Creators from './Creators.jsx';
import Investors from './Investors.jsx';
import Contact from './Contact.jsx';
import About from './About.jsx';
import PlatformFeatures from './PlatformFeatures.jsx';
import PlatformPricing from './PlatformPricing.jsx';
import PlatformAPI from './PlatformAPI.jsx';
import TechnologyAI from './TechnologyAI.jsx';
import TechnologyBlockchain from './TechnologyBlockchain.jsx';
import TechnologyInfrastructure from './TechnologyInfrastructure.jsx';
import SustainabilityCommitment from './SustainabilityCommitment.jsx';
import SustainabilityImpact from './SustainabilityImpact.jsx';
import SustainabilityPartners from './SustainabilityPartners.jsx';
import CreatorsProgram from './CreatorsProgram.jsx';
import CreatorsResources from './CreatorsResources.jsx';
import InvestorsRelations from './InvestorsRelations.jsx';
import InvestorsGrowth from './InvestorsGrowth.jsx';
import InvestorsGovernance from './InvestorsGovernance.jsx';
import ProspectDelivery from './ProspectDelivery.jsx';
import OpportunityCard from './OpportunityCard.jsx';
import EnergyStreaming from './EnergyStreaming.jsx';
import Imprint from './Imprint.jsx';
import PrivacyPolicy from './PrivacyPolicy.jsx';
import GDPRCompliance from './GDPRCompliance.jsx';
import SecurityProvider from './components/SecurityProvider.jsx';
import FloatingHelpButton from './components/FloatingHelpButton.jsx';
import AccessibilityControls from './components/AccessibilityControls.jsx';
import PageTransition from './components/PageTransition.jsx';
import PageLayout from './components/PageLayout.jsx';
import MegaMenuHeader from './components/MegaMenuHeader.jsx';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '50px', fontFamily: 'Arial', background: '#ffe0e0' }}>
          <h1 style={{ color: '#d00' }}>⚠️ Error Loading Website</h1>
          <p><strong>Error:</strong> {this.state.error?.toString()}</p>
          <p>Check browser console (F12) for details.</p>
          <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    console.log('✓ App component mounted');
    const hash = window.location.hash.slice(1) || 'home';
    setCurrentPage(hash);
    console.log('✓ Current page:', hash);

    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1) || 'home';
      setCurrentPage(newHash);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Determine which pages have hero sections
  const hasHero = [
    'home', 
    'platform', 
    'technology', 
    'sustainability', 
    'creators', 
    'investors',
    'about',
    'contact'
  ].includes(currentPage);

  const renderPage = () => {
    console.log('✓ Rendering page:', currentPage);
    switch (currentPage) {
      case 'platform':
        return <Platform />;
      case 'platform-features':
        return <PlatformFeatures />;
      case 'platform-pricing':
        return <PlatformPricing />;
      case 'platform-api':
        return <PlatformAPI />;
      case 'technology':
        return <Technology />;
      case 'technology-ai':
        return <TechnologyAI />;
      case 'technology-blockchain':
        return <TechnologyBlockchain />;
      case 'technology-infrastructure':
        return <TechnologyInfrastructure />;
      case 'sustainability':
        return <Sustainability />;
      case 'sustainability-commitment':
        return <SustainabilityCommitment />;
      case 'sustainability-impact':
        return <SustainabilityImpact />;
      case 'sustainability-partners':
        return <SustainabilityPartners />;
      case 'creators':
        return <Creators />;
      case 'creators-program':
        return <CreatorsProgram />;
      case 'creators-resources':
        return <CreatorsResources />;
      case 'investors':
        return <Investors />;
      case 'investors-relations':
        return <InvestorsRelations />;
      case 'investors-growth':
        return <InvestorsGrowth />;
      case 'investors-governance':
        return <InvestorsGovernance />;
      case 'prospect-delivery':
        return <ProspectDelivery />;
      case 'opportunity-card':
        return <OpportunityCard />;
      case 'energy-streaming':
        return <EnergyStreaming />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'imprint':
        return <Imprint />;
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'gdpr-compliance':
        return <GDPRCompliance />;
      default:
        return <Home />;
    }
  };

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <SecurityProvider>
          <ScrollProgressBar position="top" />
          <MegaMenuHeader />
          <PageLayout hasHero={hasHero}>
            <PageTransition pageKey={currentPage}>
              {renderPage()}
            </PageTransition>
          </PageLayout>
          <FloatingHelpButton />
          <AccessibilityControls />
          <CookieConsent />
        </SecurityProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
