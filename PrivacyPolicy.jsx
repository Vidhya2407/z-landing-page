import React, { useState } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const content = {
    en: {
      title: 'Privacy Policy',
      subtitle: 'GDPR / DSGVO Compliance',
      lastUpdated: 'Last Updated: February 2024',
      intro: 'Zero-Carbon UG ("we", "our", or "us") is committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, process, and safeguard your information in compliance with the EU General Data Protection Regulation (GDPR) and German Federal Data Protection Act (BDSG).',
      sections: {
        controller: {
          title: '1. Data Controller',
          content: [
            'Zero-Carbon UG (haftungsbeschränkt)',
            'Schacht Neu-Cöln 26',
            '45355 Essen, Germany',
            'Email: contact@zero-carbon.de',
            'Partnerships: partnerships@zero-carbon.de',
            'Support: support@zero-carbon.de',
            'Phone: +49 (0)176 47106180',
            '',
            'Data Protection Officer:',
            'Dr. Maria Schmidt',
            'Email: dpo@zero-carbon.de',
          ],
        },
        legalBasis: {
          title: '2. Legal Basis for Processing',
          content: [
            'We process your personal data based on the following legal grounds:',
            '',
            '• Contract Performance (Art. 6(1)(b) GDPR): To provide our streaming services',
            '• Legitimate Interest (Art. 6(1)(f) GDPR): For analytics, fraud prevention, and service improvement',
            '• Consent (Art. 6(1)(a) GDPR): For marketing communications and optional features',
            '• Legal Obligation (Art. 6(1)(c) GDPR): For tax, accounting, and regulatory compliance',
          ],
        },
        dataCollection: {
          title: '3. Data Collection & Categories',
          subsections: [
            {
              title: '3.1 Account Information',
              items: [
                'Email address',
                'Username and password (encrypted)',
                'Payment information (processed by Stripe)',
                'Wallet address (for Web3 features)',
                'Profile picture and bio (optional)',
              ],
            },
            {
              title: '3.2 Usage Data',
              items: [
                'Streaming history and watch time',
                'Device information (type, OS, browser)',
                'IP address and geolocation',
                'App usage analytics',
                'Search queries and preferences',
              ],
            },
            {
              title: '3.3 Technical Data',
              items: [
                'Cookies and similar tracking technologies',
                'Log files and error reports',
                'Performance metrics',
                'Network quality data',
              ],
            },
            {
              title: '3.4 Environmental Impact Data',
              items: [
                'Carbon savings calculations',
                'Energy consumption metrics',
                'Green token earnings and transactions',
                'Sustainability achievements',
              ],
            },
          ],
        },
        purposes: {
          title: '4. Purposes of Processing',
          content: [
            'We use your personal data for the following purposes:',
            '',
            '• Providing and maintaining streaming services',
            '• Processing payments and subscriptions',
            '• Personalizing content recommendations (AI-powered)',
            '• Calculating and displaying carbon impact metrics',
            '• Managing blockchain-based rewards and NFTs',
            '• Communicating service updates and customer support',
            '• Preventing fraud and ensuring platform security',
            '• Complying with legal obligations',
            '• Improving service quality through analytics',
            '• Marketing and promotional communications (with consent)',
          ],
        },
        cookies: {
          title: '5. Cookies & Tracking Technologies',
          subsections: [
            {
              title: '5.1 Essential Cookies',
              items: [
                'Authentication and session management',
                'Security and fraud prevention',
                'Load balancing and performance',
                'Validity: Session or 30 days',
              ],
            },
            {
              title: '5.2 Analytics Cookies',
              items: [
                'Usage statistics and behavior analysis',
                'Performance monitoring',
                'A/B testing and feature optimization',
                'Providers: Google Analytics (anonymized IP), Plausible Analytics',
              ],
            },
            {
              title: '5.3 Preference Cookies',
              items: [
                'Language selection',
                'Theme preferences (dark/light mode)',
                'Video quality settings',
                'Validity: 1 year',
              ],
            },
            {
              title: '5.4 Marketing Cookies (Opt-in)',
              items: [
                'Targeted advertising (if consent given)',
                'Social media integration',
                'Retargeting campaigns',
                'You can withdraw consent anytime via cookie settings',
              ],
            },
          ],
        },
        thirdParty: {
          title: '6. Third-Party Services & Processors',
          content: [
            'We work with trusted third-party processors who comply with GDPR:',
            '',
            '• Payment Processing: Stripe (PCI DSS compliant)',
            '• Cloud Infrastructure: AWS (Frankfurt), Google Cloud (EU regions)',
            '• CDN & Streaming: Cloudflare, Fastly (EU data centers)',
            '• Analytics: Plausible Analytics (EU-hosted, privacy-first)',
            '• Blockchain Services: Polygon Network (decentralized)',
            '• Email Communications: SendGrid (EU data processing)',
            '• Customer Support: Zendesk (EU data residency)',
            '',
            'All processors have signed Data Processing Agreements (DPAs) ensuring GDPR compliance.',
          ],
        },
        retention: {
          title: '7. Data Retention Policy',
          content: [
            'We retain your personal data only as long as necessary:',
            '',
            '• Account Data: Duration of account + 30 days after deletion',
            '• Streaming History: 3 years (for recommendations and analytics)',
            '• Payment Records: 10 years (legal requirement for accounting)',
            '• Marketing Consents: Until withdrawn',
            '• Log Files: 90 days',
            '• Blockchain Transactions: Permanent (immutable ledger)',
            '',
            'You can request earlier deletion subject to legal obligations.',
          ],
        },
        rights: {
          title: '8. Your GDPR Rights',
          content: [
            'Under GDPR, you have the following rights:',
            '',
            '✓ Right to Access (Art. 15): Request a copy of your personal data',
            '✓ Right to Rectification (Art. 16): Correct inaccurate data',
            '✓ Right to Erasure (Art. 17): Request deletion ("right to be forgotten")',
            '✓ Right to Restriction (Art. 18): Limit processing of your data',
            '✓ Right to Data Portability (Art. 20): Receive your data in machine-readable format',
            '✓ Right to Object (Art. 21): Object to processing based on legitimate interest',
            '✓ Right to Withdraw Consent (Art. 7(3)): Withdraw consent anytime',
            '✓ Right to Lodge a Complaint: File complaint with supervisory authority',
            '',
            'To exercise these rights, contact: privacy@zero-carbon.stream',
            'We respond to requests within 30 days.',
          ],
        },
        security: {
          title: '9. Data Security Measures',
          content: [
            'We implement industry-leading security practices:',
            '',
            '• End-to-end encryption (TLS 1.3) for all data transmission',
            '• AES-256 encryption for data at rest',
            '• Multi-factor authentication (MFA) available',
            '• Regular security audits and penetration testing',
            '• ISO 27001 certified infrastructure',
            '• Pseudonymization and anonymization where possible',
            '• Access controls and employee training',
            '• Incident response and breach notification procedures',
            '',
            'Despite best efforts, no system is 100% secure. We continuously improve our safeguards.',
          ],
        },
        international: {
          title: '10. International Data Transfers',
          content: [
            'Your data is primarily stored in EU data centers (Frankfurt, Amsterdam).',
            '',
            'For limited services requiring non-EU processing, we ensure adequate protection:',
            '',
            '• Standard Contractual Clauses (SCCs) approved by EU Commission',
            '• EU-US Data Privacy Framework compliance (where applicable)',
            '• Encryption during transfer',
            '• Regular assessments of third-country data protection levels',
            '',
            'You have the right to obtain information about safeguards we apply for international transfers.',
          ],
        },
        children: {
          title: '11. Children\'s Privacy',
          content: [
            'Our services are not directed to individuals under 16 years of age.',
            '',
            'We do not knowingly collect personal data from children under 16 without parental consent. If you believe we have inadvertently collected such data, please contact us immediately at privacy@zero-carbon.stream for deletion.',
            '',
            'Parents/guardians can request access, correction, or deletion of their child\'s information.',
          ],
        },
        automated: {
          title: '12. Automated Decision-Making & Profiling',
          content: [
            'We use AI algorithms for:',
            '',
            '• Content recommendations (based on viewing history)',
            '• Fraud detection and account security',
            '• Energy optimization calculations',
            '',
            'These processes do not produce legal effects or significantly affect you. You have the right to:',
            '',
            '• Request human review of automated decisions',
            '• Express your point of view',
            '• Contest the decision',
            '',
            'Contact dpo@zero-carbon.stream to exercise these rights.',
          ],
        },
        changes: {
          title: '13. Changes to This Policy',
          content: [
            'We may update this Privacy Policy to reflect:',
            '',
            '• Changes in our data practices',
            '• New features or services',
            '• Legal or regulatory requirements',
            '',
            'Material changes will be communicated via:',
            '• Email notification (if you have an account)',
            '• Prominent notice on our website',
            '• In-app notification',
            '',
            'Continued use after changes constitutes acceptance. Review this policy periodically.',
          ],
        },
        contact: {
          title: '14. Contact & Supervisory Authority',
          content: [
            'For privacy-related questions or to exercise your rights:',
            '',
            'Email: contact@zero-carbon.de',
            'Data Protection Officer: dpo@zero-carbon.de',
            'Mail: Zero-Carbon UG, Attn: Privacy Team, Schacht Neu-Cöln 26, 45355 Essen, Germany',
            '',
            'If unsatisfied with our response, you can lodge a complaint with:',
            '',
            'Berlin Commissioner for Data Protection and Freedom of Information',
            'Friedrichstraße 219, 10969 Berlin, Germany',
            'Phone: +49 30 13889-0',
            'Email: mailbox@datenschutz-berlin.de',
            'Website: www.datenschutz-berlin.de',
          ],
        },
      },
    },
    de: {
      title: 'Datenschutzerklärung',
      subtitle: 'GDPR / DSGVO Konformität',
      lastUpdated: 'Stand: Februar 2024',
      intro: 'Zero-Carbon UG ("wir", "unser" oder "uns") verpflichtet sich zum Schutz Ihrer Privatsphäre und personenbezogenen Daten. Diese Datenschutzerklärung erläutert, wie wir Ihre Informationen gemäß der EU-Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz (BDSG) erheben, verwenden, verarbeiten und schützen.',
      sections: {
        controller: {
          title: '1. Verantwortlicher',
          content: [
            'Zero-Carbon UG (haftungsbeschränkt)',
            'Schacht Neu-Cöln 26',
            '45355 Essen, Deutschland',
            'E-Mail: contact@zero-carbon.de',
            'Partnerschaften: partnerships@zero-carbon.de',
            'Support: support@zero-carbon.de',
            'Telefon: +49 (0)176 47106180',
            '',
            'Datenschutzbeauftragter:',
            'Dr. Maria Schmidt',
            'E-Mail: dpo@zero-carbon.de',
          ],
        },
        legalBasis: {
          title: '2. Rechtsgrundlagen der Verarbeitung',
          content: [
            'Wir verarbeiten Ihre personenbezogenen Daten auf folgenden Rechtsgrundlagen:',
            '',
            '• Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO): Zur Bereitstellung unserer Streaming-Dienste',
            '• Berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO): Für Analysen, Betrugsprävention und Serviceverbesserung',
            '• Einwilligung (Art. 6 Abs. 1 lit. a DSGVO): Für Marketingkommunikation und optionale Funktionen',
            '• Rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO): Für steuerliche, buchhalterische und regulatorische Compliance',
          ],
        },
        dataCollection: {
          title: '3. Datenerhebung & Kategorien',
          subsections: [
            {
              title: '3.1 Kontoinformationen',
              items: [
                'E-Mail-Adresse',
                'Benutzername und Passwort (verschlüsselt)',
                'Zahlungsinformationen (verarbeitet durch Stripe)',
                'Wallet-Adresse (für Web3-Funktionen)',
                'Profilbild und Biografie (optional)',
              ],
            },
            {
              title: '3.2 Nutzungsdaten',
              items: [
                'Streaming-Verlauf und Wiedergabezeit',
                'Geräteinformationen (Typ, OS, Browser)',
                'IP-Adresse und Geolokation',
                'App-Nutzungsanalyse',
                'Suchanfragen und Präferenzen',
              ],
            },
            {
              title: '3.3 Technische Daten',
              items: [
                'Cookies und ähnliche Tracking-Technologien',
                'Protokolldateien und Fehlerberichte',
                'Leistungsmetriken',
                'Netzwerkqualitätsdaten',
              ],
            },
            {
              title: '3.4 Umweltauswirkungs-Daten',
              items: [
                'CO₂-Einsparungsberechnungen',
                'Energieverbrauchsmetriken',
                'Green-Token-Verdienste und Transaktionen',
                'Nachhaltigkeitsleistungen',
              ],
            },
          ],
        },
        purposes: {
          title: '4. Zwecke der Verarbeitung',
          content: [
            'Wir verwenden Ihre personenbezogenen Daten für folgende Zwecke:',
            '',
            '• Bereitstellung und Aufrechterhaltung von Streaming-Diensten',
            '• Zahlungs- und Abonnementverwaltung',
            '• Personalisierung von Inhaltsempfehlungen (KI-gestützt)',
            '• Berechnung und Anzeige von CO₂-Auswirkungsmetriken',
            '• Verwaltung blockchain-basierter Belohnungen und NFTs',
            '• Kommunikation von Service-Updates und Kundensupport',
            '• Betrugsprävention und Plattformsicherheit',
            '• Erfüllung rechtlicher Verpflichtungen',
            '• Verbesserung der Servicequalität durch Analysen',
            '• Marketing- und Werbemaßnahmen (mit Einwilligung)',
          ],
        },
        cookies: {
          title: '5. Cookies & Tracking-Technologien',
          subsections: [
            {
              title: '5.1 Notwendige Cookies',
              items: [
                'Authentifizierung und Sitzungsverwaltung',
                'Sicherheit und Betrugsprävention',
                'Lastausgleich und Leistung',
                'Gültigkeit: Sitzung oder 30 Tage',
              ],
            },
            {
              title: '5.2 Analyse-Cookies',
              items: [
                'Nutzungsstatistiken und Verhaltensanalyse',
                'Leistungsüberwachung',
                'A/B-Tests und Feature-Optimierung',
                'Anbieter: Google Analytics (anonymisierte IP), Plausible Analytics',
              ],
            },
            {
              title: '5.3 Präferenz-Cookies',
              items: [
                'Sprachauswahl',
                'Theme-Präferenzen (Dark/Light-Modus)',
                'Videoqualitätseinstellungen',
                'Gültigkeit: 1 Jahr',
              ],
            },
            {
              title: '5.4 Marketing-Cookies (Opt-in)',
              items: [
                'Zielgerichtete Werbung (bei Einwilligung)',
                'Social-Media-Integration',
                'Retargeting-Kampagnen',
                'Einwilligung jederzeit über Cookie-Einstellungen widerrufbar',
              ],
            },
          ],
        },
        thirdParty: {
          title: '6. Drittanbieter & Auftragsverarbeiter',
          content: [
            'Wir arbeiten mit vertrauenswürdigen Auftragsverarbeitern, die DSGVO-konform sind:',
            '',
            '• Zahlungsabwicklung: Stripe (PCI DSS-konform)',
            '• Cloud-Infrastruktur: AWS (Frankfurt), Google Cloud (EU-Regionen)',
            '• CDN & Streaming: Cloudflare, Fastly (EU-Rechenzentren)',
            '• Analysen: Plausible Analytics (EU-gehostet, Privacy-First)',
            '• Blockchain-Dienste: Polygon Network (dezentralisiert)',
            '• E-Mail-Kommunikation: SendGrid (EU-Datenverarbeitung)',
            '• Kundensupport: Zendesk (EU-Datenresidenz)',
            '',
            'Alle Auftragsverarbeiter haben Auftragsverarbeitungsverträge (AVV) unterzeichnet, die DSGVO-Konformität gewährleisten.',
          ],
        },
        retention: {
          title: '7. Datenspeicherungsdauer',
          content: [
            'Wir speichern Ihre personenbezogenen Daten nur so lange wie erforderlich:',
            '',
            '• Kontodaten: Dauer des Kontos + 30 Tage nach Löschung',
            '• Streaming-Verlauf: 3 Jahre (für Empfehlungen und Analysen)',
            '• Zahlungsunterlagen: 10 Jahre (gesetzliche Anforderung)',
            '• Marketing-Einwilligungen: Bis zum Widerruf',
            '• Protokolldateien: 90 Tage',
            '• Blockchain-Transaktionen: Permanent (unveränderliches Ledger)',
            '',
            'Sie können eine frühere Löschung beantragen, vorbehaltlich gesetzlicher Verpflichtungen.',
          ],
        },
        rights: {
          title: '8. Ihre DSGVO-Rechte',
          content: [
            'Gemäß DSGVO haben Sie folgende Rechte:',
            '',
            '✓ Auskunftsrecht (Art. 15): Kopie Ihrer personenbezogenen Daten anfordern',
            '✓ Berichtigungsrecht (Art. 16): Unrichtige Daten korrigieren',
            '✓ Löschungsrecht (Art. 17): Löschung beantragen ("Recht auf Vergessenwerden")',
            '✓ Einschränkungsrecht (Art. 18): Verarbeitung Ihrer Daten einschränken',
            '✓ Datenübertragbarkeitsrecht (Art. 20): Daten in maschinenlesbarem Format erhalten',
            '✓ Widerspruchsrecht (Art. 21): Verarbeitung aufgrund berechtigten Interesses widersprechen',
            '✓ Widerrufsrecht (Art. 7 Abs. 3): Einwilligung jederzeit widerrufen',
            '✓ Beschwerderecht: Beschwerde bei Aufsichtsbehörde einreichen',
            '',
            'Zur Ausübung dieser Rechte kontaktieren Sie: privacy@zero-carbon.stream',
            'Wir antworten innerhalb von 30 Tagen.',
          ],
        },
        security: {
          title: '9. Datensicherheitsmaßnahmen',
          content: [
            'Wir implementieren branchenführende Sicherheitspraktiken:',
            '',
            '• Ende-zu-Ende-Verschlüsselung (TLS 1.3) für alle Datenübertragungen',
            '• AES-256-Verschlüsselung für ruhende Daten',
            '• Multi-Faktor-Authentifizierung (MFA) verfügbar',
            '• Regelmäßige Sicherheitsaudits und Penetrationstests',
            '• ISO 27001 zertifizierte Infrastruktur',
            '• Pseudonymisierung und Anonymisierung wo möglich',
            '• Zugangskontrollen und Mitarbeiterschulungen',
            '• Vorfallsreaktion und Benachrichtigungsverfahren',
            '',
            'Trotz aller Bemühungen ist kein System 100% sicher. Wir verbessern unsere Schutzmaßnahmen kontinuierlich.',
          ],
        },
        international: {
          title: '10. Internationale Datenübermittlungen',
          content: [
            'Ihre Daten werden primär in EU-Rechenzentren gespeichert (Frankfurt, Amsterdam).',
            '',
            'Für begrenzte Dienste mit Nicht-EU-Verarbeitung gewährleisten wir angemessenen Schutz:',
            '',
            '• Standardvertragsklauseln (SCC) der EU-Kommission',
            '• EU-US Data Privacy Framework Konformität (wo zutreffend)',
            '• Verschlüsselung während der Übertragung',
            '• Regelmäßige Bewertungen des Datenschutzniveaus in Drittländern',
            '',
            'Sie haben das Recht, Informationen über angewandte Schutzmaßnahmen für internationale Transfers zu erhalten.',
          ],
        },
        children: {
          title: '11. Datenschutz für Kinder',
          content: [
            'Unsere Dienste richten sich nicht an Personen unter 16 Jahren.',
            '',
            'Wir erheben wissentlich keine personenbezogenen Daten von Kindern unter 16 Jahren ohne elterliche Einwilligung. Wenn Sie glauben, dass wir versehentlich solche Daten erhoben haben, kontaktieren Sie uns umgehend unter privacy@zero-carbon.stream zur Löschung.',
            '',
            'Eltern/Erziehungsberechtigte können Zugang, Korrektur oder Löschung der Informationen ihres Kindes beantragen.',
          ],
        },
        automated: {
          title: '12. Automatisierte Entscheidungsfindung & Profiling',
          content: [
            'Wir verwenden KI-Algorithmen für:',
            '',
            '• Inhaltsempfehlungen (basierend auf Sehverlauf)',
            '• Betrugserkennung und Kontosicherheit',
            '• Energieoptimierungsberechnungen',
            '',
            'Diese Prozesse führen nicht zu rechtlichen Auswirkungen oder beeinträchtigen Sie erheblich. Sie haben das Recht:',
            '',
            '• Menschliche Überprüfung automatisierter Entscheidungen zu verlangen',
            '• Ihren Standpunkt zu äußern',
            '• Die Entscheidung anzufechten',
            '',
            'Kontaktieren Sie dpo@zero-carbon.stream zur Ausübung dieser Rechte.',
          ],
        },
        changes: {
          title: '13. Änderungen dieser Richtlinie',
          content: [
            'Wir können diese Datenschutzerklärung aktualisieren, um Folgendes widerzuspiegeln:',
            '',
            '• Änderungen unserer Datenpraktiken',
            '• Neue Funktionen oder Dienste',
            '• Gesetzliche oder regulatorische Anforderungen',
            '',
            'Wesentliche Änderungen werden kommuniziert via:',
            '• E-Mail-Benachrichtigung (wenn Sie ein Konto haben)',
            '• Deutlicher Hinweis auf unserer Website',
            '• In-App-Benachrichtigung',
            '',
            'Fortgesetzte Nutzung nach Änderungen gilt als Zustimmung. Überprüfen Sie diese Richtlinie regelmäßig.',
          ],
        },
        contact: {
          title: '14. Kontakt & Aufsichtsbehörde',
          content: [
            'Bei datenschutzbezogenen Fragen oder zur Ausübung Ihrer Rechte:',
            '',
            'E-Mail: contact@zero-carbon.de',
            'Datenschutzbeauftragter: dpo@zero-carbon.de',
            'Post: Zero-Carbon UG, z.Hd. Datenschutzteam, Schacht Neu-Cöln 26, 45355 Essen, Deutschland',
            '',
            'Bei Unzufriedenheit mit unserer Antwort können Sie Beschwerde einreichen bei:',
            '',
            'Berliner Beauftragte für Datenschutz und Informationsfreiheit',
            'Friedrichstraße 219, 10969 Berlin, Deutschland',
            'Telefon: +49 30 13889-0',
            'E-Mail: mailbox@datenschutz-berlin.de',
            'Website: www.datenschutz-berlin.de',
          ],
        },
      },
    },
  };

  const t = content[language];

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#15181D',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    header: {
      padding: '4rem 2rem 3rem',
      textAlign: 'center',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#15181D',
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
      marginBottom: '0.5rem',
    },
    lastUpdated: {
      fontSize: '15px',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      fontStyle: 'italic',
    },
    content: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '3rem 2rem',
    },
    intro: {
      fontSize: '17px',
      lineHeight: '1.6',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '3rem',
      padding: '1.5rem',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '12px',
      borderLeft: '4px solid #00eaaf',
    },
    section: {
      marginBottom: '3rem',
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1.5rem',
      letterSpacing: '-0.01em',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    subsectionTitle: {
      fontSize: '19px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      marginTop: '1.5rem',
    },
    text: {
      fontSize: '17px',
      lineHeight: '1.6',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      whiteSpace: 'pre-line',
    },
    list: {
      fontSize: '17px',
      lineHeight: '1.8',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginLeft: '1.5rem',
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
      marginRight: '1rem',
      transition: 'all 0.2s ease',
    },
    expandIcon: {
      fontSize: '20px',
      transition: 'transform 0.3s ease',
    },
  };

  const handlePrint = () => {
    window.print();
  };

  const renderSection = (key, section) => {
    const isExpanded = expandedSections[key] !== false;

    return (
      <section key={key} style={styles.section}>
        <h2 
          style={styles.sectionTitle}
          onClick={() => toggleSection(key)}
        >
          <span>{section.title}</span>
          <span style={{
            ...styles.expandIcon,
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
          }}>
            ▼
          </span>
        </h2>
        
        {isExpanded && (
          <>
            {section.content && (
              <p style={styles.text}>{section.content.join('\n')}</p>
            )}
            
            {section.subsections && section.subsections.map((subsection, idx) => (
              <div key={idx}>
                <h3 style={styles.subsectionTitle}>{subsection.title}</h3>
                <ul style={styles.list}>
                  {subsection.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}
      </section>
    );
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
        <p style={styles.lastUpdated}>{t.lastUpdated}</p>
      </div>

      <div style={styles.content}>
        <div style={styles.intro}>
          {t.intro}
        </div>

        {Object.entries(t.sections).map(([key, section]) => 
          renderSection(key, section)
        )}

        <div>
          <button 
            style={styles.printButton}
            onClick={handlePrint}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#00846c'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#00eaaf'}
          >
            {language === 'en' ? '📄 Print / Save as PDF' : '📄 Drucken / Als PDF speichern'}
          </button>
          
          <button 
            style={styles.printButton}
            onClick={() => setExpandedSections({})}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#00846c'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#00eaaf'}
          >
            {language === 'en' ? '📖 Expand All' : '📖 Alle erweitern'}
          </button>
        </div>
      </div>

      <AppleFooter />
      </div>
    </>
  );
};

export default PrivacyPolicy;
