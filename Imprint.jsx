import React from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const Imprint = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();

  const content = {
    en: {
      title: 'Imprint',
      subtitle: 'Legal Information',
      company: {
        title: 'Company Information',
        name: 'Zero-Carbon UG (haftungsbeschränkt)',
        address: 'Schacht Neu-Cöln 26',
        city: '45355 Essen, Germany',
        registration: 'Commercial Register: HRB 30688 - Amtsgericht Essen',
        court: 'Registration Court: Essen court',
        vat: 'VAT ID: DE328143419',
        taxId: 'Tax ID: 112/5011/3457',
      },
      formerLocations: {
        title: 'Former Office Locations (No Longer Active)',
        location1: 'Duisburger Straße 186, 45479 Mülheim an der Ruhr – Former office',
        location2: 'Rudolfplatz 5, 50674 Köln – Former coworking space for team members',
      },
      representative: {
        title: 'Authorized Representative',
        name: 'Managing Director: Rajeshwar Bachu',
      },
      contact: {
        title: 'Contact Information',
        email: 'contact@zero-carbon.de',
        emailPartnerships: 'partnerships@zero-carbon.de',
        emailSupport: 'support@zero-carbon.de',
        phone: '+49 (0)176 47106180',
        website: 'www.zero-carbon.de',
      },
      supervision: {
        title: 'Supervisory Authority',
        authority: 'Berlin Senate Department for Economics, Energy and Public Enterprises',
        address: 'Martin-Luther-Straße 105, 10825 Berlin',
      },
      disclaimer: {
        title: 'Liability Disclaimer',
        content: {
          title: 'Liability for Content',
          text: 'The contents of our pages were created with the greatest care. However, we cannot guarantee the accuracy, completeness and timeliness of the content. As a service provider, we are responsible for our own content on these pages in accordance with general laws. However, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.',
        },
        links: {
          title: 'Liability for Links',
          text: 'Our offer contains links to external websites of third parties, on whose contents we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the content of the linked pages.',
        },
        copyright: {
          title: 'Copyright',
          text: 'The content and works created by the site operators on these pages are subject to German copyright law. Duplication, processing, distribution and any kind of exploitation outside the limits of copyright require the written consent of the respective author or creator.',
        },
      },
      dataProtection: {
        title: 'Data Protection',
        text: 'For details on how we handle your personal data, please refer to our',
        linkText: 'Privacy Policy',
      },
      onlineDispute: {
        title: 'Online Dispute Resolution',
        text: 'The European Commission provides a platform for online dispute resolution (ODR):',
        link: 'https://ec.europa.eu/consumers/odr',
        consumer: 'We are not willing or obligated to participate in dispute resolution proceedings before a consumer arbitration board.',
      },
    },
    de: {
      title: 'Impressum',
      subtitle: 'Rechtliche Informationen',
      company: {
        title: 'Angaben gemäß § 5 TMG',
        name: 'Zero-Carbon UG (haftungsbeschränkt)',
        address: 'Schacht Neu-Cöln 26',
        city: '45355 Essen, Deutschland',
        registration: 'Handelsregister: HRB 30688 - Amtsgericht Essen',
        court: 'Registergericht: Amtsgericht Essen',
        vat: 'Umsatzsteuer-ID: DE328143419',
        taxId: 'Steuernummer: 112/5011/3457',
      },
      formerLocations: {
        title: 'Ehemalige Bürostandorte (Nicht Mehr Aktiv)',
        location1: 'Duisburger Straße 186, 45479 Mülheim an der Ruhr – Ehemaliges Büro',
        location2: 'Rudolfplatz 5, 50674 Köln – Ehemaliger Coworking-Space für Teammitglieder',
      },
      representative: {
        title: 'Vertreten durch',
        name: 'Geschäftsführer: [Name]',
      },
      contact: {
        title: 'Kontakt',
        email: 'contact@zero-carbon.de',
        emailPartnerships: 'partnerships@zero-carbon.de',
        emailSupport: 'support@zero-carbon.de',
        phone: '+49 (0)176 47106180',
        website: 'www.zero-carbon.de',
      },
      supervision: {
        title: 'Aufsichtsbehörde',
        authority: 'Senatsverwaltung für Wirtschaft, Energie und Betriebe Berlin',
        address: 'Martin-Luther-Straße 105, 10825 Berlin',
      },
      disclaimer: {
        title: 'Haftungsausschluss',
        content: {
          title: 'Haftung für Inhalte',
          text: 'Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.',
        },
        links: {
          title: 'Haftung für Links',
          text: 'Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.',
        },
        copyright: {
          title: 'Urheberrecht',
          text: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.',
        },
      },
      dataProtection: {
        title: 'Datenschutz',
        text: 'Einzelheiten zum Umgang mit Ihren personenbezogenen Daten entnehmen Sie bitte unserer',
        linkText: 'Datenschutzerklärung',
      },
      onlineDispute: {
        title: 'Online-Streitbeilegung',
        text: 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:',
        link: 'https://ec.europa.eu/consumers/odr',
        consumer: 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
      },
    },
  };

  const t = content[language];

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    header: {
      padding: '4rem 2rem 3rem',
      textAlign: 'center',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      borderBottom: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
    },
    title: {
      fontSize: '48px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.5rem',
      letterSpacing: '-0.015em',
    },
    subtitle: {
      fontSize: '21px',
      color: theme === 'light' ? '#6E6E73' : '#86868B',
      fontWeight: '400',
    },
    content: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '3rem 2rem',
    },
    section: {
      marginBottom: '3rem',
    },
    sectionTitle: {
      fontSize: '28px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      letterSpacing: '-0.01em',
    },
    subsectionTitle: {
      fontSize: '21px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      marginTop: '2rem',
    },
    text: {
      fontSize: '17px',
      lineHeight: '1.6',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
    },
    info: {
      fontSize: '17px',
      lineHeight: '1.8',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '0.5rem',
    },
    link: {
      color: '#00eaaf',
      textDecoration: 'none',
      borderBottom: '1px solid transparent',
      transition: 'border-color 0.2s ease',
    },
    printButton: {
      display: 'inline-block',
      padding: '12px 24px',
      backgroundColor: '#00eaaf',
      color: '#FFFFFF',
      fontSize: '17px',
      fontWeight: '500',
      borderRadius: '8px',
      cursor: 'pointer',
      border: 'none',
      marginTop: '2rem',
      transition: 'all 0.2s ease',
    },
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <style>{`
        @media print {
          @page {
            margin: 2cm;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          button {
            display: none !important;
          }
          footer {
            display: none !important;
          }
          header {
            page-break-after: avoid;
          }
          section {
            page-break-inside: avoid;
          }
          h1, h2, h3 {
            page-break-after: avoid;
          }
        }
      `}</style>
      <div style={styles.container}>
        <div style={styles.header}>
        <h1 style={styles.title}>{t.title}</h1>
        <p style={styles.subtitle}>{t.subtitle}</p>
      </div>

      <div style={styles.content}>
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.company.title}</h2>
          <p style={styles.info}>{t.company.name}</p>
          <p style={styles.info}>{t.company.address}</p>
          <p style={styles.info}>{t.company.city}</p>
          <p style={styles.info}>{t.company.registration}</p>
          <p style={styles.info}>{t.company.court}</p>
          <p style={styles.info}>{t.company.vat}</p>
          <p style={styles.info}>{t.company.taxId}</p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.formerLocations.title}</h2>
          <p style={styles.info}>{t.formerLocations.location1}</p>
          <p style={styles.info}>{t.formerLocations.location2}</p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.representative.title}</h2>
          <p style={styles.info}>{t.representative.name}</p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.contact.title}</h2>
          <p style={styles.info}>
            {language === 'en' ? 'General Contact: ' : 'Allgemeiner Kontakt: '}
            <a href={`mailto:${t.contact.email}`} style={styles.link}>
              {t.contact.email}
            </a>
          </p>
          <p style={styles.info}>
            {language === 'en' ? 'Partnerships: ' : 'Partnerschaften: '}
            <a href={`mailto:${t.contact.emailPartnerships}`} style={styles.link}>
              {t.contact.emailPartnerships}
            </a>
          </p>
          <p style={styles.info}>
            {language === 'en' ? 'Support: ' : 'Support: '}
            <a href={`mailto:${t.contact.emailSupport}`} style={styles.link}>
              {t.contact.emailSupport}
            </a>
          </p>
          <p style={styles.info}>
            {language === 'en' ? 'Phone: ' : 'Telefon: '}
            {t.contact.phone}
          </p>
          <p style={styles.info}>
            {language === 'en' ? 'Website: ' : 'Webseite: '}
            <a href={`https://${t.contact.website}`} style={styles.link}>
              {t.contact.website}
            </a>
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.supervision.title}</h2>
          <p style={styles.info}>{t.supervision.authority}</p>
          <p style={styles.info}>{t.supervision.address}</p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.disclaimer.title}</h2>
          
          <h3 style={styles.subsectionTitle}>{t.disclaimer.content.title}</h3>
          <p style={styles.text}>{t.disclaimer.content.text}</p>
          
          <h3 style={styles.subsectionTitle}>{t.disclaimer.links.title}</h3>
          <p style={styles.text}>{t.disclaimer.links.text}</p>
          
          <h3 style={styles.subsectionTitle}>{t.disclaimer.copyright.title}</h3>
          <p style={styles.text}>{t.disclaimer.copyright.text}</p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.dataProtection.title}</h2>
          <p style={styles.text}>
            {t.dataProtection.text}{' '}
            <a href="#privacy-policy" style={styles.link}>
              {t.dataProtection.linkText}
            </a>
            .
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{t.onlineDispute.title}</h2>
          <p style={styles.text}>{t.onlineDispute.text}</p>
          <p style={styles.text}>
            <a href={t.onlineDispute.link} target="_blank" rel="noopener noreferrer" style={styles.link}>
              {t.onlineDispute.link}
            </a>
          </p>
          <p style={styles.text}>{t.onlineDispute.consumer}</p>
        </section>

        <button 
          style={styles.printButton}
          onClick={handlePrint}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#00846c'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#00eaaf'}
        >
          {language === 'en' ? '📄 Print / Save as PDF' : '📄 Drucken / Als PDF speichern'}
        </button>
      </div>

      <AppleFooter />
      </div>
    </>
  );
};

export default Imprint;
