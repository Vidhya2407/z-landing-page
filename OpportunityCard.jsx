import React, { useState, useEffect } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const OpportunityCard = () => {
  const { language } = useLanguage();
  const [expandedService, setExpandedService] = useState(null);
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
        heroTitle: 'Germany Opportunity Card Assistance',
        heroSubtitle: 'Your complete pathway to working and living in Germany',
        heroDescription: 'End-to-end support for Germany\'s Opportunity Card (Chancenkarte) immigration program',
        
        overviewTitle: 'What is the Opportunity Card?',
        overviewDesc: 'Germany\'s Opportunity Card (Chancenkarte) is a residence permit allowing skilled workers from non-EU countries to come to Germany to search for employment. Based on a points system evaluating qualifications, language skills, age, and professional experience.',
        
        eligibilityTitle: 'Eligibility Assessment & Guidance',
        eligibilityDesc: 'Comprehensive evaluation to determine your qualification for the Opportunity Card',
        
        eligibility1: 'Points Calculation',
        eligibility1Icon: '📊',
        eligibility1Desc: 'Detailed assessment of your points based on: Academic qualifications (Bachelor\'s/Master\'s degree), Professional experience (3+ years preferred), German language proficiency (A1-C2), Age criteria (under 35 gets maximum points), Previous stays in Germany, Language skills in other languages',
        
        eligibility2: 'Personalized Consultation',
        eligibility2Icon: '👨‍💼',
        eligibility2Desc: 'One-on-one sessions with certified immigration advisors. Analysis of your professional profile and career goals. Strategic recommendations to maximize your points score. Timeline planning for your Germany journey',
        
        eligibility3: 'Documentation Review',
        eligibility3Icon: '📋',
        eligibility3Desc: 'Comprehensive review of existing credentials and certifications. Identification of missing or required documents. Guidance on obtaining necessary educational equivalency certificates. Apostille and translation requirements assessment',
        
        documentationTitle: 'Documentation & Application Support',
        documentationDesc: 'Professional assistance with all required paperwork and submission',
        
        doc1: 'Document Preparation',
        doc1Icon: '📄',
        doc1Desc: 'Complete checklist of required documents including passport copies, educational certificates, proof of professional experience, language certificates (Goethe, TELC), proof of financial means (€1,027/month minimum), health insurance confirmation, curriculum vitae in German format, and motivation letter',
        
        doc2: 'Translation Services',
        doc2Icon: '🌐',
        doc2Desc: 'Certified translation of all documents into German by sworn translators. Official notarization and apostille services. Fast-track processing for urgent applications. Quality assurance and accuracy verification',
        
        doc3: 'Application Filing',
        doc3Icon: '📨',
        doc3Desc: 'Embassy appointment scheduling and coordination. Application form completion assistance. Document submission to German missions. Follow-up with authorities on application status. Appeals and resubmission support if required',
        
        languageTitle: 'Language Training & Integration',
        languageDesc: 'Comprehensive German language and cultural integration programs',
        
        lang1: 'German Language Courses',
        lang1Icon: '🎓',
        lang1Desc: 'Structured courses from A1 to C2 levels. Online and in-person learning options. Specialized business German (Wirtschaftsdeutsch) courses. Exam preparation for Goethe-Zertifikat, TELC, TestDaF. Native German instructors with immigration expertise',
        
        lang2: 'Cultural Integration',
        lang2Icon: '🤝',
        lang2Desc: 'German workplace culture and business etiquette training. Understanding German bureaucracy and administrative systems. Social integration workshops and networking events. Regional culture guides (Bavaria, Berlin, NRW, etc.)',
        
        lang3: 'Pre-Arrival Training',
        lang3Icon: '✈️',
        lang3Desc: 'Virtual orientation sessions before departure. German tax system and social security overview. Healthcare system navigation. Banking and financial services setup guidance',
        
        accommodationTitle: 'Accommodation Assistance',
        accommodationDesc: 'Finding your home in Germany made simple and stress-free',
        
        acc1: 'Temporary Housing',
        acc1Icon: '🏨',
        acc1Desc: 'Serviced apartments and short-term rentals for initial arrival. Partnerships with verified landlords across major German cities. Flexible booking options (1-6 months). Airport pickup and check-in assistance',
        
        acc2: 'Permanent Housing Search',
        acc2Icon: '🏠',
        acc2Desc: 'Personalized apartment search based on budget and preferences. Assistance with German rental applications (SCHUFA, income proof). Contract review and negotiation support. Registration (Anmeldung) assistance with local authorities',
        
        acc3: 'Relocation Support',
        acc3Icon: '📦',
        acc3Desc: 'Furniture rental and purchase guidance. Utility setup (electricity, internet, heating). Neighborhood orientation and local amenities tours. Public transportation pass assistance',
        
        jobTitle: 'Job Assistance - Part-Time & Full-Time',
        jobDesc: 'Comprehensive employment support to launch your German career',
        
        job1: 'Job Market Analysis',
        job1Icon: '📊',
        job1Desc: 'Industry-specific job market research and demand analysis. Salary benchmarking for your profession and experience level. Identification of top employers in your field. Regional job market comparison (Munich, Frankfurt, Hamburg, etc.)',
        
        job2: 'Application Support',
        job2Icon: '📝',
        job2Desc: 'German CV (Lebenslauf) optimization and formatting. Cover letter (Anschreiben) writing assistance. LinkedIn profile optimization for German market. Portfolio and credentials presentation guidance',
        
        job3: 'Interview Preparation',
        job3Icon: '🎯',
        job3Desc: 'Mock interviews with German HR professionals. Common interview questions and best practices. Video interview technical setup support. Salary negotiation strategies and benefits overview',
        
        job4: 'Part-Time Opportunities',
        job4Icon: '⏰',
        job4Desc: 'Access to part-time job database (up to 20 hours/week permitted on Opportunity Card). Student jobs (Werkstudent) and mini-jobs (450€) guidance. Freelance and gig economy opportunities. Networking events with potential employers',
        
        job5: 'Full-Time Placement',
        job5Icon: '💼',
        job5Desc: 'Direct connections with 500+ partner companies hiring internationally. Industry-specific job fairs and recruitment events. Transition support from Opportunity Card to work visa (§18a, §18b). Contract review and employment law consultation',
        
        postLandingTitle: 'Post-Landing Services & Ongoing Support',
        postLandingDesc: 'Continued assistance after your arrival in Germany',
        
        post1: 'Administrative Support',
        post1Icon: '📋',
        post1Desc: 'City registration (Anmeldung) appointment and assistance. Tax ID (Steueridentifikationsnummer) application. Health insurance enrollment (public or private). Bank account opening with English support',
        
        post2: 'Visa Transition',
        post2Icon: '🛂',
        post2Desc: 'Job seeker visa to work visa conversion assistance. Blue Card application support for eligible candidates. Family reunion visa guidance for dependents. Permanent residence pathway consultation',
        
        post3: 'Career Development',
        post3Icon: '📈',
        post3Desc: 'Professional networking groups and mentorship programs. Continuing education and certification opportunities. Career advancement coaching. Industry association memberships',
        
        post4: 'Community Integration',
        post4Icon: '🤝',
        post4Desc: 'Expat community connections and social events. German conversation practice groups. Cultural activities and local traditions participation. Family support services for spouses and children',
        
        post5: 'Ongoing Consultation',
        post5Icon: '💬',
        post5Desc: '12-month post-arrival support package. Dedicated advisor for questions and concerns. Emergency assistance hotline (24/7). Regular check-ins and progress reviews',
        
        timelineTitle: 'Typical Timeline',
        timeline1: 'Month 1-2: Eligibility assessment, documentation preparation',
        timeline2: 'Month 2-3: Language training begins, application filing',
        timeline3: 'Month 3-5: Application processing, interview (if required)',
        timeline4: 'Month 5-6: Visa approval, pre-departure preparation',
        timeline5: 'Month 6+: Arrival in Germany, job search begins',
        
        pricingTitle: 'Service Packages',
        
        basic: 'Essentials Package',
        basicPrice: '€1,999',
        basicDesc: 'Eligibility assessment, documentation review, application filing support, 3 months email support',
        
        standard: 'Professional Package',
        standardPrice: '€4,999',
        standardDesc: 'Everything in Essentials + German A1-B1 course, accommodation assistance, job application support, 6 months support',
        
        premium: 'Premium Complete',
        premiumPrice: '€8,999',
        premiumDesc: 'Everything in Professional + German B1-C1 course, guaranteed accommodation, interview coaching, job placement assistance, 12 months post-landing support',
        
        successTitle: 'Success Rate',
        successRate: '94% visa approval rate for our clients',
        successDesc: 'Over 2,500 professionals successfully placed in Germany since 2020',
        
        cta: 'Start your German opportunity journey today',
        ctaButton: 'Schedule Free Consultation',
        contactButton: 'Download Information Guide'
      },
      de: {
        heroTitle: 'Chancenkarte-Unterstützung für Deutschland',
        heroSubtitle: 'Ihr kompletter Weg zum Arbeiten und Leben in Deutschland',
        heroDescription: 'End-to-End-Unterstützung für Deutschlands Chancenkarten-Einwanderungsprogramm',
        
        overviewTitle: 'Was ist die Chancenkarte?',
        overviewDesc: 'Deutschlands Chancenkarte ist eine Aufenthaltserlaubnis, die qualifizierten Fachkräften aus Nicht-EU-Ländern ermöglicht, zur Arbeitssuche nach Deutschland zu kommen. Basierend auf einem Punktesystem zur Bewertung von Qualifikationen, Sprachkenntnissen, Alter und Berufserfahrung.',
        
        eligibilityTitle: 'Berechtigungs-Bewertung & Beratung',
        eligibilityDesc: 'Umfassende Bewertung zur Feststellung Ihrer Qualifikation für die Chancenkarte',
        
        eligibility1: 'Punkteberechnung',
        eligibility1Icon: '📊',
        eligibility1Desc: 'Detaillierte Bewertung Ihrer Punkte basierend auf: Akademische Qualifikationen (Bachelor/Master), Berufserfahrung (3+ Jahre bevorzugt), Deutsche Sprachkenntnisse (A1-C2), Alterskriterien (unter 35 erhält Maximalpunkte), Frühere Deutschland-Aufenthalte, Sprachkenntnisse in anderen Sprachen',
        
        eligibility2: 'Persönliche Beratung',
        eligibility2Icon: '👨‍💼',
        eligibility2Desc: 'Einzelsitzungen mit zertifizierten Einwanderungsberatern. Analyse Ihres beruflichen Profils und Ihrer Karriereziele. Strategische Empfehlungen zur Maximierung Ihrer Punktzahl. Zeitplanung für Ihre Deutschland-Reise',
        
        eligibility3: 'Dokumentenprüfung',
        eligibility3Icon: '📋',
        eligibility3Desc: 'Umfassende Überprüfung bestehender Zeugnisse und Zertifikate. Identifizierung fehlender oder erforderlicher Dokumente. Anleitung zum Erhalt notwendiger Bildungsgleichwertigkeitszertifikate. Bewertung von Apostille- und Übersetzungsanforderungen',
        
        documentationTitle: 'Dokumentations- & Antragsunterstützung',
        documentationDesc: 'Professionelle Hilfe bei allen erforderlichen Unterlagen und Einreichungen',
        
        doc1: 'Dokumentenvorbereitung',
        doc1Icon: '📄',
        doc1Desc: 'Vollständige Checkliste erforderlicher Dokumente: Passkopien, Bildungszertifikate, Nachweis der Berufserfahrung, Sprachzertifikate (Goethe, TELC), Nachweis finanzieller Mittel (mind. €1.027/Monat), Krankenversicherungsbestätigung, Lebenslauf im deutschen Format und Motivationsschreiben',
        
        doc2: 'Übersetzungsdienste',
        doc2Icon: '🌐',
        doc2Desc: 'Beglaubigte Übersetzung aller Dokumente ins Deutsche durch vereidigte Übersetzer. Offizielle Beglaubigung und Apostille-Dienste. Schnellverfahren für dringende Anträge. Qualitätssicherung und Genauigkeitsprüfung',
        
        doc3: 'Antragseinreichung',
        doc3Icon: '📨',
        doc3Desc: 'Terminplanung und Koordination mit Botschaften. Hilfe beim Ausfüllen von Antragsformularen. Dokumenteneinreichung bei deutschen Vertretungen. Nachverfolgung des Antragsstatus bei Behörden. Einspruchs- und Wiedervorlageunterstützung bei Bedarf',
        
        languageTitle: 'Sprachtraining & Integration',
        languageDesc: 'Umfassende Programme für deutsche Sprache und kulturelle Integration',
        
        lang1: 'Deutschkurse',
        lang1Icon: '🎓',
        lang1Desc: 'Strukturierte Kurse von A1 bis C2. Online- und Präsenz-Lernoptionen. Spezialisierte Wirtschaftsdeutsch-Kurse. Prüfungsvorbereitung für Goethe-Zertifikat, TELC, TestDaF. Muttersprachliche deutsche Lehrkräfte mit Einwanderungsexpertise',
        
        lang2: 'Kulturelle Integration',
        lang2Icon: '🤝',
        lang2Desc: 'Training für deutsche Arbeitsplatzkultur und Geschäftsetikette. Verständnis deutscher Bürokratie und Verwaltungssysteme. Workshops zur sozialen Integration und Networking-Events. Regionale Kulturführer (Bayern, Berlin, NRW usw.)',
        
        lang3: 'Vorbereitungstraining',
        lang3Icon: '✈️',
        lang3Desc: 'Virtuelle Orientierungssitzungen vor Abreise. Übersicht über deutsches Steuersystem und Sozialversicherung. Navigation im Gesundheitssystem. Anleitung zur Einrichtung von Bank- und Finanzdienstleistungen',
        
        accommodationTitle: 'Unterkunfts-Unterstützung',
        accommodationDesc: 'Ihr Zuhause in Deutschland finden - einfach und stressfrei',
        
        acc1: 'Temporäre Unterkunft',
        acc1Icon: '🏨',
        acc1Desc: 'Serviced Apartments und Kurzzeitmieten für die erste Ankunft. Partnerschaften mit verifizierten Vermietern in deutschen Großstädten. Flexible Buchungsoptionen (1-6 Monate). Flughafenabholung und Check-in-Hilfe',
        
        acc2: 'Dauerhafte Wohnungssuche',
        acc2Icon: '🏠',
        acc2Desc: 'Personalisierte Wohnungssuche nach Budget und Präferenzen. Hilfe bei deutschen Mietbewerbungen (SCHUFA, Einkommensnachweis). Vertragsüberprüfung und Verhandlungsunterstützung. Anmeldungs-Hilfe bei lokalen Behörden',
        
        acc3: 'Umzugsunterstützung',
        acc3Icon: '📦',
        acc3Desc: 'Möbelmiete und Kaufberatung. Einrichtung von Versorgungsleistungen (Strom, Internet, Heizung). Nachbarschaftsorientierung und Touren zu lokalen Annehmlichkeiten. Hilfe bei ÖPNV-Tickets',
        
        jobTitle: 'Job-Vermittlung - Teilzeit & Vollzeit',
        jobDesc: 'Umfassende Beschäftigungsunterstützung für Ihre deutsche Karriere',
        
        job1: 'Arbeitsmarktanalyse',
        job1Icon: '📊',
        job1Desc: 'Branchenspezifische Arbeitsmarktforschung und Bedarfsanalyse. Gehaltsbenchmarking für Ihren Beruf und Erfahrungsstand. Identifikation von Top-Arbeitgebern in Ihrem Bereich. Regionaler Arbeitsmarktvergleich (München, Frankfurt, Hamburg usw.)',
        
        job2: 'Bewerbungsunterstützung',
        job2Icon: '📝',
        job2Desc: 'Optimierung und Formatierung deutscher Lebensläufe. Hilfe beim Verfassen von Anschreiben. LinkedIn-Profil-Optimierung für deutschen Markt. Anleitung zur Präsentation von Portfolio und Zeugnissen',
        
        job3: 'Vorstellungsgesprächsvorbereitung',
        job3Icon: '🎯',
        job3Desc: 'Probe-Interviews mit deutschen HR-Profis. Häufige Interviewfragen und Best Practices. Technische Unterstützung bei Video-Interviews. Gehaltsverhandlungsstrategien und Leistungsübersicht',
        
        job4: 'Teilzeit-Möglichkeiten',
        job4Icon: '⏰',
        job4Desc: 'Zugang zu Teilzeit-Jobbörse (bis 20 Std./Woche mit Chancenkarte erlaubt). Beratung zu Werkstudenten- und Minijobs (450€). Freiberufler- und Gig-Economy-Möglichkeiten. Networking-Events mit potenziellen Arbeitgebern',
        
        job5: 'Vollzeit-Vermittlung',
        job5Icon: '💼',
        job5Desc: 'Direkte Verbindungen zu 500+ Partnerunternehmen mit internationaler Einstellung. Branchenspezifische Jobmessen und Recruiting-Events. Übergangsunterstützung von Chancenkarte zu Arbeitsvisum (§18a, §18b). Vertragsüberprüfung und arbeitsrechtliche Beratung',
        
        postLandingTitle: 'Services nach Ankunft & fortlaufende Unterstützung',
        postLandingDesc: 'Kontinuierliche Hilfe nach Ihrer Ankunft in Deutschland',
        
        post1: 'Administrative Unterstützung',
        post1Icon: '📋',
        post1Desc: 'Termin und Hilfe bei Stadtanmeldung. Beantragung der Steueridentifikationsnummer. Krankenversicherungsanmeldung (gesetzlich oder privat). Bankkontoeröffnung mit englischsprachiger Unterstützung',
        
        post2: 'Visa-Übergang',
        post2Icon: '🛂',
        post2Desc: 'Hilfe bei Umwandlung Arbeitssuchenden-Visum zu Arbeitsvisum. Blue-Card-Antragsunterstützung für berechtigte Kandidaten. Familiennachzugs-Visa-Beratung für Angehörige. Beratung zum Weg zur Niederlassungserlaubnis',
        
        post3: 'Karriereentwicklung',
        post3Icon: '📈',
        post3Desc: 'Professionelle Networking-Gruppen und Mentoring-Programme. Weiterbildungs- und Zertifizierungsmöglichkeiten. Karriereförderungs-Coaching. Mitgliedschaften in Branchenverbänden',
        
        post4: 'Community-Integration',
        post4Icon: '🤝',
        post4Desc: 'Expat-Community-Verbindungen und soziale Events. Deutsche Konversationsübungsgruppen. Teilnahme an kulturellen Aktivitäten und lokalen Traditionen. Familienunterstützungsdienste für Ehepartner und Kinder',
        
        post5: 'Fortlaufende Beratung',
        post5Icon: '💬',
        post5Desc: '12-Monats-Unterstützungspaket nach Ankunft. Dedizierter Berater für Fragen und Anliegen. Notfall-Hotline (24/7). Regelmäßige Check-ins und Fortschrittsüberprüfungen',
        
        timelineTitle: 'Typischer Zeitplan',
        timeline1: 'Monat 1-2: Berechtigungsprüfung, Dokumentenvorbereitung',
        timeline2: 'Monat 2-3: Sprachtraining beginnt, Antragseinreichung',
        timeline3: 'Monat 3-5: Antragsbearbeitung, Interview (falls erforderlich)',
        timeline4: 'Monat 5-6: Visa-Genehmigung, Vorbereitung vor Abreise',
        timeline5: 'Monat 6+: Ankunft in Deutschland, Jobsuche beginnt',
        
        pricingTitle: 'Service-Pakete',
        
        basic: 'Basis-Paket',
        basicPrice: '€1.999',
        basicDesc: 'Berechtigungsprüfung, Dokumentenprüfung, Antragsunterstützung, 3 Monate E-Mail-Support',
        
        standard: 'Professional-Paket',
        standardPrice: '€4.999',
        standardDesc: 'Alles im Basis-Paket + Deutsch A1-B1 Kurs, Unterkunftshilfe, Bewerbungsunterstützung, 6 Monate Support',
        
        premium: 'Premium Komplett',
        premiumPrice: '€8.999',
        premiumDesc: 'Alles im Professional-Paket + Deutsch B1-C1 Kurs, garantierte Unterkunft, Interview-Coaching, Job-Vermittlung, 12 Monate Unterstützung nach Ankunft',
        
        successTitle: 'Erfolgsquote',
        successRate: '94% Visa-Genehmigungsrate für unsere Kunden',
        successDesc: 'Über 2.500 Fachkräfte seit 2020 erfolgreich in Deutschland platziert',
        
        cta: 'Starten Sie Ihre Deutschland-Chance heute',
        ctaButton: 'Kostenlose Beratung vereinbaren',
        contactButton: 'Informationsleitfaden herunterladen'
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
        ? 'linear-gradient(135deg, rgba(245, 245, 247, 0.95) 0%, rgba(232, 245, 242, 0.95) 100%), url(https://images.unsplash.com/photo-1523287562758-66c7fc58967f?q=80&w=2070&auto=format&fit=crop)'
        : 'linear-gradient(135deg, rgba(29, 29, 31, 0.95) 0%, rgba(14, 40, 32, 0.95) 100%), url(https://images.unsplash.com/photo-1523287562758-66c7fc58967f?q=80&w=2070&auto=format&fit=crop)',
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
    overviewCard: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: isMobile ? '16px' : '24px',
      padding: isMobile ? '32px 24px' : isTablet ? '48px' : '60px',
      marginBottom: isMobile ? '60px' : isTablet ? '80px' : '100px',
      textAlign: 'center'
    },
    overviewTitle: {
      fontSize: isMobile ? '28px' : isTablet ? '36px' : '42px',
      fontWeight: '700',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '24px'
    },
    overviewText: {
      fontSize: isMobile ? '16px' : isTablet ? '18px' : '20px',
      lineHeight: '1.7',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
    },
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: isMobile ? '24px' : '32px',
      marginBottom: isMobile ? '80px' : isTablet ? '100px' : '120px'
    },
    serviceCard: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '18px',
      padding: '40px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: `2px solid ${theme === 'light' ? '#F5F5F7' : '#1D1D1F'}`
    },
    serviceCardExpanded: {
      borderColor: '#00eaaf',
      transform: 'scale(1.02)',
      boxShadow: '0 20px 40px rgba(0, 234, 175, 0.2)'
    },
    serviceTitle: {
      fontSize: '24px',
      fontWeight: '600',
      color: '#00eaaf',
      marginBottom: '16px'
    },
    serviceDesc: {
      fontSize: '17px',
      lineHeight: '1.7',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
    },
    timeline: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '24px',
      padding: '60px',
      marginBottom: '100px'
    },
    timelineTitle: {
      fontSize: '42px',
      fontWeight: '700',
      color: '#00eaaf',
      marginBottom: '40px',
      textAlign: 'center'
    },
    timelineItem: {
      fontSize: '20px',
      lineHeight: '2',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '16px',
      paddingLeft: '30px',
      position: 'relative'
    },
    pricingGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '40px',
      marginBottom: '100px'
    },
    pricingCard: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '24px',
      padding: '50px',
      textAlign: 'center',
      transition: 'transform 0.3s ease',
      cursor: 'pointer'
    },
    pricingName: {
      fontSize: '32px',
      fontWeight: '700',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '16px'
    },
    pricingPrice: {
      fontSize: '48px',
      fontWeight: '700',
      color: '#00eaaf',
      marginBottom: '24px'
    },
    pricingDesc: {
      fontSize: '17px',
      lineHeight: '1.7',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6'
    },
    successSection: {
      textAlign: 'center',
      padding: '80px 40px',
      background: theme === 'light'
        ? 'linear-gradient(135deg, #e8f5f2 0%, #c8ede3 100%)'
        : 'linear-gradient(135deg, #0e2820 0%, #083d2f 100%)',
      borderRadius: '24px',
      marginBottom: '100px'
    },
    successRate: {
      fontSize: '64px',
      fontWeight: '700',
      color: '#00eaaf',
      marginBottom: '16px'
    },
    successDesc: {
      fontSize: '24px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7'
    },
    ctaSection: {
      textAlign: 'center',
      padding: '100px 40px',
      background: theme === 'light'
        ? 'linear-gradient(135deg, #f5f5f7 0%, #e8f5f2 100%)'
        : 'linear-gradient(135deg, #1d1d1f 0%, #0e2820 100%)',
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

  const eligibilityServices = [
    { icon: t('eligibility1Icon'), title: t('eligibility1'), desc: t('eligibility1Desc') },
    { icon: t('eligibility2Icon'), title: t('eligibility2'), desc: t('eligibility2Desc') },
    { icon: t('eligibility3Icon'), title: t('eligibility3'), desc: t('eligibility3Desc') }
  ];

  const documentationServices = [
    { icon: t('doc1Icon'), title: t('doc1'), desc: t('doc1Desc') },
    { icon: t('doc2Icon'), title: t('doc2'), desc: t('doc2Desc') },
    { icon: t('doc3Icon'), title: t('doc3'), desc: t('doc3Desc') }
  ];

  const languageServices = [
    { icon: t('lang1Icon'), title: t('lang1'), desc: t('lang1Desc') },
    { icon: t('lang2Icon'), title: t('lang2'), desc: t('lang2Desc') },
    { icon: t('lang3Icon'), title: t('lang3'), desc: t('lang3Desc') }
  ];

  const accommodationServices = [
    { icon: t('acc1Icon'), title: t('acc1'), desc: t('acc1Desc') },
    { icon: t('acc2Icon'), title: t('acc2'), desc: t('acc2Desc') },
    { icon: t('acc3Icon'), title: t('acc3'), desc: t('acc3Desc') }
  ];

  const jobServices = [
    { icon: t('job1Icon'), title: t('job1'), desc: t('job1Desc') },
    { icon: t('job2Icon'), title: t('job2'), desc: t('job2Desc') },
    { icon: t('job3Icon'), title: t('job3'), desc: t('job3Desc') },
    { icon: t('job4Icon'), title: t('job4'), desc: t('job4Desc') },
    { icon: t('job5Icon'), title: t('job5'), desc: t('job5Desc') }
  ];

  const postLandingServices = [
    { icon: t('post1Icon'), title: t('post1'), desc: t('post1Desc') },
    { icon: t('post2Icon'), title: t('post2'), desc: t('post2Desc') },
    { icon: t('post3Icon'), title: t('post3'), desc: t('post3Desc') },
    { icon: t('post4Icon'), title: t('post4'), desc: t('post4Desc') },
    { icon: t('post5Icon'), title: t('post5'), desc: t('post5Desc') }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>{t('heroTitle')}</h1>
        <p style={styles.heroSubtitle}>{t('heroSubtitle')}</p>
        <p style={styles.heroDescription}>{t('heroDescription')}</p>
      </div>

      <div style={styles.section}>
        <div style={styles.overviewCard}>
          <h2 style={styles.overviewTitle}>{t('overviewTitle')}</h2>
          <p style={styles.overviewText}>{t('overviewDesc')}</p>
        </div>

        <h2 style={styles.sectionTitle}>{t('eligibilityTitle')}</h2>
        <p style={styles.sectionDesc}>{t('eligibilityDesc')}</p>
        <div style={styles.servicesGrid}>
          {eligibilityServices.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.serviceCard,
                ...(expandedService === `eligibility-${idx}` ? styles.serviceCardExpanded : {})
              }}
              onMouseEnter={() => setExpandedService(`eligibility-${idx}`)}
              onMouseLeave={() => setExpandedService(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{service.icon}</div>
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('documentationTitle')}</h2>
        <p style={styles.sectionDesc}>{t('documentationDesc')}</p>
        <div style={styles.servicesGrid}>
          {documentationServices.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.serviceCard,
                ...(expandedService === `doc-${idx}` ? styles.serviceCardExpanded : {})
              }}
              onMouseEnter={() => setExpandedService(`doc-${idx}`)}
              onMouseLeave={() => setExpandedService(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{service.icon}</div>
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('languageTitle')}</h2>
        <p style={styles.sectionDesc}>{t('languageDesc')}</p>
        <div style={styles.servicesGrid}>
          {languageServices.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.serviceCard,
                ...(expandedService === `lang-${idx}` ? styles.serviceCardExpanded : {})
              }}
              onMouseEnter={() => setExpandedService(`lang-${idx}`)}
              onMouseLeave={() => setExpandedService(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{service.icon}</div>
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('accommodationTitle')}</h2>
        <p style={styles.sectionDesc}>{t('accommodationDesc')}</p>
        <div style={styles.servicesGrid}>
          {accommodationServices.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.serviceCard,
                ...(expandedService === `acc-${idx}` ? styles.serviceCardExpanded : {})
              }}
              onMouseEnter={() => setExpandedService(`acc-${idx}`)}
              onMouseLeave={() => setExpandedService(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{service.icon}</div>
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('jobTitle')}</h2>
        <p style={styles.sectionDesc}>{t('jobDesc')}</p>
        <div style={styles.servicesGrid}>
          {jobServices.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.serviceCard,
                ...(expandedService === `job-${idx}` ? styles.serviceCardExpanded : {})
              }}
              onMouseEnter={() => setExpandedService(`job-${idx}`)}
              onMouseLeave={() => setExpandedService(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{service.icon}</div>
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>{t('postLandingTitle')}</h2>
        <p style={styles.sectionDesc}>{t('postLandingDesc')}</p>
        <div style={styles.servicesGrid}>
          {postLandingServices.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                ...styles.serviceCard,
                ...(expandedService === `post-${idx}` ? styles.serviceCardExpanded : {})
              }}
              onMouseEnter={() => setExpandedService(`post-${idx}`)}
              onMouseLeave={() => setExpandedService(null)}
            >
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>{service.icon}</div>
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        <div style={styles.timeline}>
          <h2 style={styles.timelineTitle}>{t('timelineTitle')}</h2>
          <div style={styles.timelineItem}>▸ {t('timeline1')}</div>
          <div style={styles.timelineItem}>▸ {t('timeline2')}</div>
          <div style={styles.timelineItem}>▸ {t('timeline3')}</div>
          <div style={styles.timelineItem}>▸ {t('timeline4')}</div>
          <div style={styles.timelineItem}>▸ {t('timeline5')}</div>
        </div>

        <h2 style={styles.sectionTitle}>{t('pricingTitle')}</h2>
        <div style={styles.pricingGrid}>
          <div style={styles.pricingCard}>
            <h3 style={styles.pricingName}>{t('basic')}</h3>
            <div style={styles.pricingPrice}>{t('basicPrice')}</div>
            <p style={styles.pricingDesc}>{t('basicDesc')}</p>
          </div>
          <div style={styles.pricingCard}>
            <h3 style={styles.pricingName}>{t('standard')}</h3>
            <div style={styles.pricingPrice}>{t('standardPrice')}</div>
            <p style={styles.pricingDesc}>{t('standardDesc')}</p>
          </div>
          <div style={styles.pricingCard}>
            <h3 style={styles.pricingName}>{t('premium')}</h3>
            <div style={styles.pricingPrice}>{t('premiumPrice')}</div>
            <p style={styles.pricingDesc}>{t('premiumDesc')}</p>
          </div>
        </div>

        <div style={styles.successSection}>
          <h2 style={styles.sectionTitle}>{t('successTitle')}</h2>
          <div style={styles.successRate}>{t('successRate')}</div>
          <p style={styles.successDesc}>{t('successDesc')}</p>
        </div>

        <div style={styles.ctaSection}>
          <h2 style={styles.ctaTitle}>{t('cta')}</h2>
          <div style={styles.ctaButtons}>
            <button style={styles.primaryButton}>{t('ctaButton')}</button>
            <button style={styles.secondaryButton}>{t('contactButton')}</button>
          </div>
        </div>
      </div>

      <AppleFooter />
    </div>
  );
};

export default OpportunityCard;
