import React, { useState, useEffect, useRef } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import SecureForm from './components/SecureForm.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { getTranslation } from './translations/translations.js';
import apiClient from './utils/apiClient.js';

const contactPageContent = {
  en: {
    officesTitle: 'Contact Offices',
    offices: [
      {
        city: 'Essen',
        country: 'Germany',
        address: 'Schacht Neu-Cöln 26, 45355 Essen, Germany',
        phone: '+49 (0)176 47106180',
        email: 'contact@zero-carbon.de',
        hours: 'Mon-Fri: 9:00-18:00 CET',
      },
      {
        city: 'Hyderabad',
        country: 'India',
        address: '# 5, near AK Residency, Prashanth Nagar, Hyderabad, Telangana 500070',
        phone: '+918500120084',
        email: 'zerocarbon.de@gmail.com',
        hours: 'Mon-Fri: 9:00-18:00 IST',
      },
    ],
    formLabels: {
      name: 'Your Name',
      email: 'Email Address',
      subject: 'Subject',
      message: 'Message',
    },
    formTitle: 'Send us a message',
    placeholders: {
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'How can we help you?',
      message: 'Tell us more about your inquiry...',
    },
    submitButton: 'Send Message',
    ctaTitle: 'Contact Us',
    ctaText: 'support@zero-carbon.de',
  },
  de: {
    officesTitle: 'Kontaktbüros',
    offices: [
      {
        city: 'Essen',
        country: 'Deutschland',
        address: 'Schacht Neu-Cöln 26, 45355 Essen, Germany',
        phone: '+49 (0)176 47106180',
        email: 'contact@zero-carbon.de',
        hours: 'Mo-Fr: 9:00-18:00 CET',
      },
      {
        city: 'Hyderabad',
        country: 'Indien',
        address: '# 5, near AK Residency, Prashanth Nagar, Hyderabad, Telangana 500070',
        phone: '+918500120084',
        email: 'zerocarbon.de@gmail.com',
        hours: 'Mon-Fri: 9:00-18:00 IST',
      },
    ],
    formLabels: {
      name: 'Ihr Name',
      email: 'E-Mail-Adresse',
      subject: 'Betreff',
      message: 'Nachricht',
    },
    formTitle: 'Senden Sie uns eine Nachricht',
    placeholders: {
      name: 'Max Mustermann',
      email: 'max@beispiel.de',
      subject: 'Wie können wir Ihnen helfen?',
      message: 'Sagen Sie uns, wie wir helfen können...',
    },
    submitButton: 'Nachricht Senden',
    ctaTitle: 'Kontaktieren Sie uns',
    ctaText: 'support@zero-carbon.de',
  },
};

const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};

const Contact = () => {
  let theme = 'light';
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  return (
    <div style={{ minHeight: '100vh' }}>
      <Hero />
      <ContactInfo />
      <OfficeLocations />
      <ContactForm />
      <FinalCTA />
      <AppleFooter />
    </div>
  );
};

const Hero = () => {
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const [loaded, setLoaded] = useState(false);
  let theme = 'light';
  
  console.log('[Hero] Current language:', language);
  
  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);
  const pageContent = contactPageContent[language] || contactPageContent.en;
  
  const headline = t('contact.heroTitle');
  const subheadline = t('contact.heroSubtitle');

  const styles = {
    hero: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: isMobile ? '6rem 1rem 3rem' : isTablet ? '7rem 1.5rem 3.5rem' : '8rem 2rem 4rem',
      position: 'relative',
      overflow: 'hidden',
    },
    heroImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      zIndex: 0,
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'scale(1)' : 'scale(1.05)',
      transition: 'opacity 1.2s ease, transform 1.2s ease',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(11, 11, 12, 0.4)',
      backdropFilter: 'blur(2px)',
      zIndex: 1,
      transition: 'background-color 0.3s ease',
    },
    content: {
      maxWidth: isMobile ? '100%' : isTablet ? '700px' : '800px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
    },
    headline: {
      fontSize: isMobile ? '36px' : isTablet ? '48px' : '64px',
      fontWeight: '600',
      lineHeight: '1.08',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      letterSpacing: '-0.015em',
    },
    subheadline: {
      fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      lineHeight: '1.4',
    },
  };

  return (
    <section style={styles.hero}>
      <img 
        src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?w=1920&q=80" 
        alt="Contact"
        style={styles.heroImage}
      />
      <div style={styles.heroOverlay}></div>
      <div style={styles.content}>
        <h1 style={styles.headline}>{headline}</h1>
        <p style={styles.subheadline}>{subheadline}</p>
      </div>
    </section>
  );
};

const ContactInfo = () => {
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  const [ref, isVisible] = useScrollAnimation();
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);
  const pageContent = contactPageContent[language] || contactPageContent.en;

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
      gap: '2rem',
    },
    card: {
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      padding: '2.5rem 2rem',
      borderRadius: '16px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
      textAlign: 'center',
    },
    icon: {
      fontSize: '32px',
      marginBottom: '1rem',
    },
    cardTitle: {
      fontSize: isMobile ? '15px' : '17px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.5rem',
    },
    cardText: {
      fontSize: '15px',
      color: '#00eaaf',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <div style={styles.grid}>
          {[
            { icon: '📧', title: t('contact.emailTitle'), text: t('contact.emailValue') },
            { icon: '📍', title: t('contact.locationTitle'), text: t('contact.locationValue') },
            { icon: '💬', title: t('contact.supportTitle'), text: t('contact.supportValue') },
          ].map((item, index) => (
            <div 
              key={index}
              style={{
                ...styles.card,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
              }}
            >
              <div style={styles.icon}>{item.icon}</div>
              <div style={styles.cardTitle}>{item.title}</div>
              <div style={styles.cardText}>{item.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OfficeLocations = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);
  const pageContent = contactPageContent[language] || contactPageContent.en;
  const offices = pageContent.offices;

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textAlign: 'center',
      marginBottom: isMobile ? '3rem' : '4rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: '2rem',
    },
    officeCard: {
      padding: '2rem',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '16px',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)'}`,
    },
    city: {
      fontSize: '24px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.25rem',
    },
    country: {
      fontSize: '15px',
      color: '#00eaaf',
      marginBottom: '1.5rem',
    },
    detail: {
      fontSize: '15px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      marginBottom: '0.5rem',
      lineHeight: '1.5',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{pageContent.officesTitle}</h2>
        <div style={styles.grid}>
          {offices.map((office, index) => (
            <div
              key={index}
              style={{
                ...styles.officeCard,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`,
              }}
            >
              <div style={styles.city}>{office.city}</div>
              <div style={styles.country}>{office.country}</div>
              <div style={styles.detail}>{office.address}</div>
              {office.phone ? <div style={styles.detail}>{office.phone}</div> : null}
              {office.email ? <div style={styles.detail}>{office.email}</div> : null}
              {office.hours ? <div style={styles.detail}>{office.hours}</div> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => {
    const translation = getTranslation(language || 'en', key);
    console.log(`[Translation] ${key} -> ${translation}`);
    return translation;
  };
  const pageContent = contactPageContent[language] || contactPageContent.en;

  const fields = [
    {
      name: 'name',
      label: pageContent.formLabels.name,
      type: 'text',
      placeholder: pageContent.placeholders.name,
      required: true
    },
    {
      name: 'email',
      label: pageContent.formLabels.email,
      type: 'email',
      placeholder: pageContent.placeholders.email,
      required: true
    },
    {
      name: 'subject',
      label: pageContent.formLabels.subject,
      type: 'text',
      placeholder: pageContent.placeholders.subject,
      required: true
    },
    {
      name: 'message',
      label: pageContent.formLabels.message,
      type: 'textarea',
      placeholder: pageContent.placeholders.message,
      required: true
    }
  ];

  const validationRules = {
    name: {
      required: true,
      type: 'name',
      minLength: 2,
      maxLength: 100
    },
    email: {
      required: true,
      type: 'email'
    },
    subject: {
      required: true,
      minLength: 3,
      maxLength: 200
    },
    message: {
      required: true,
      minLength: 10,
      maxLength: 5000
    }
  };

  const handleSubmit = async (formData) => {
    try {
      const response = await apiClient.post('/api/contact', formData);
      console.log('Form submitted successfully:', response.data);
      return { success: true, message: t('contact.successMessage') || 'Message sent successfully!' };
    } catch (error) {
      console.error('Form submission error:', error);
      return { 
        success: false, 
        message: error.message || t('contact.errorMessage') || 'Failed to send message. Please try again.' 
      };
    }
  };

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '600px',
      margin: '0 auto',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      textAlign: 'center',
      marginBottom: '3rem',
      letterSpacing: '-0.015em',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>{pageContent.formTitle}</h2>
        <SecureForm
          fields={fields}
          validationRules={validationRules}
          onSubmit={handleSubmit}
          submitButtonText={pageContent.submitButton}
          theme={theme}
          isMobile={isMobile}
        />
      </div>
    </section>
  );
};

const FinalCTA = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { language } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);
  let theme = 'light';

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
  } catch (e) {}

  const t = (key) => getTranslation(language, key);
  const pageContent = contactPageContent[language] || contactPageContent.en;

  const styles = {
    section: {
      padding: isMobile ? '4rem 1.5rem' : isTablet ? '6rem 2rem' : '8rem 2rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      textAlign: 'center',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    title: {
      fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      letterSpacing: '-0.015em',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    description: {
      fontSize: isMobile ? '17px' : '19px',
      color: theme === 'light' ? '#6E6E73' : '#A1A1A6',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
    },
  };

  return (
    <section ref={ref} style={styles.section}>
      <h2 style={styles.title}>{pageContent.ctaTitle}</h2>
      <p style={styles.description}>{pageContent.ctaText}</p>
    </section>
  );
};

export default Contact;
