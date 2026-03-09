import React, { useState } from 'react';
import AppleFooter from './components/AppleFooter.jsx';
import { useLanguage } from './context/LanguageContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const GDPRCompliance = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');

  const content = {
    en: {
      title: 'GDPR Compliance',
      subtitle: 'Our Commitment to Data Protection & Privacy',
      lastUpdated: 'Last Updated: February 2024',
      
      tabs: {
        overview: 'Overview',
        principles: 'GDPR Principles',
        mechanisms: 'Compliance Mechanisms',
        security: 'Security & Encryption',
        consent: 'Consent Management',
        transfers: 'Data Transfers',
      },

      overview: {
        intro: 'Zero-Carbon UG is fully compliant with the EU General Data Protection Regulation (GDPR) and the German Federal Data Protection Act (BDSG). We have implemented comprehensive technical and organizational measures to ensure the protection of personal data.',
        certification: {
          title: 'Certifications & Compliance',
          items: [
            '✓ ISO 27001:2022 Information Security Management',
            '✓ ISO 27701:2019 Privacy Information Management',
            '✓ SOC 2 Type II Certified',
            '✓ GDPR Compliant since May 2018',
            '✓ Privacy Shield Framework (legacy)',
            '✓ Standard Contractual Clauses (SCCs) implemented',
          ],
        },
        dpo: {
          title: 'Data Protection Officer',
          text: 'We have appointed a qualified Data Protection Officer (DPO) as required by Art. 37 GDPR:',
          name: 'Dr. Maria Schmidt',
          email: 'dpo@zero-carbon.de',
          qualifications: 'Certified Data Protection Officer (TÜV), Legal Expert in EU Privacy Law',
        },
        assessment: {
          title: 'Data Protection Impact Assessments (DPIA)',
          text: 'We conduct regular DPIAs for all high-risk processing activities, including:',
          items: [
            'AI-powered content recommendations and profiling',
            'Blockchain-based transaction processing',
            'Cross-border data transfers',
            'Automated decision-making systems',
            'Large-scale monitoring of streaming behavior',
          ],
        },
      },

      principles: {
        intro: 'Our data processing adheres strictly to the six GDPR principles (Art. 5 GDPR):',
        list: [
          {
            title: '1. Lawfulness, Fairness & Transparency',
            icon: '⚖️',
            description: 'All data processing is based on valid legal grounds (consent, contract, legitimate interest, legal obligation). We provide clear, accessible information about our data practices.',
            practices: [
              'Transparent Privacy Policy in plain language',
              'Layered privacy notices at point of collection',
              'Explicit consent mechanisms for optional processing',
              'Regular privacy training for all employees',
            ],
          },
          {
            title: '2. Purpose Limitation',
            icon: '🎯',
            description: 'We collect personal data only for specified, explicit, and legitimate purposes. Data is not processed in ways incompatible with those purposes.',
            practices: [
              'Clear purpose documentation for each data category',
              'Separate consent for different processing purposes',
              'No repurposing without additional consent',
              'Purpose-based data access controls',
            ],
          },
          {
            title: '3. Data Minimization',
            icon: '📉',
            description: 'We collect only data that is adequate, relevant, and limited to what is necessary for the specified purposes.',
            practices: [
              'Minimal account creation requirements (email + password)',
              'Optional fields clearly marked',
              'Anonymous/pseudonymous processing where possible',
              'Regular data inventory and necessity reviews',
            ],
          },
          {
            title: '4. Accuracy',
            icon: '✓',
            description: 'We take reasonable steps to ensure personal data is accurate and kept up to date. Inaccurate data is erased or rectified without delay.',
            practices: [
              'User self-service profile management',
              'Data validation at point of entry',
              'Regular data quality audits',
              'Easy correction and update mechanisms',
            ],
          },
          {
            title: '5. Storage Limitation',
            icon: '⏳',
            description: 'Personal data is kept only as long as necessary for the purposes. We have defined retention periods for all data categories.',
            practices: [
              'Automated deletion schedules',
              'Clear retention policy (see Privacy Policy)',
              'Anonymous archiving for statistical purposes',
              'User-initiated deletion options',
            ],
          },
          {
            title: '6. Integrity & Confidentiality',
            icon: '🔒',
            description: 'We implement appropriate security measures to protect against unauthorized processing, loss, destruction, or damage.',
            practices: [
              'End-to-end encryption (TLS 1.3, AES-256)',
              'Multi-factor authentication',
              'Regular security audits and penetration testing',
              'Incident response and breach notification procedures',
            ],
          },
        ],
      },

      mechanisms: {
        intro: 'We have implemented robust mechanisms to ensure ongoing GDPR compliance:',
        measures: [
          {
            title: 'Privacy by Design & Default',
            icon: '🏗️',
            description: 'Data protection is integrated into our product development lifecycle from the earliest stages.',
            details: [
              'Privacy impact assessments for new features',
              'Default privacy-friendly settings',
              'Pseudonymization and anonymization by default',
              'Minimal data collection as standard',
            ],
          },
          {
            title: 'Data Processing Agreements (DPAs)',
            icon: '📝',
            description: 'All third-party processors have signed comprehensive DPAs ensuring GDPR compliance.',
            details: [
              'Standard Contractual Clauses (SCCs) for non-EU processors',
              'Regular processor audits and assessments',
              'Subprocessor approval and monitoring',
              'Liability and indemnification clauses',
            ],
          },
          {
            title: 'Records of Processing Activities',
            icon: '📊',
            description: 'We maintain detailed records as required by Art. 30 GDPR.',
            details: [
              'Complete inventory of processing activities',
              'Purpose, legal basis, and categories documented',
              'Recipient and transfer information',
              'Retention periods and security measures',
            ],
          },
          {
            title: 'Data Subject Rights Management',
            icon: '👤',
            description: 'Streamlined processes to handle data subject requests within 30 days.',
            details: [
              'Automated identity verification',
              'Self-service data export (JSON format)',
              'One-click data deletion',
              'Dedicated privacy team for complex requests',
            ],
          },
          {
            title: 'Breach Notification Procedures',
            icon: '🚨',
            description: 'Established protocols to detect, assess, and report data breaches.',
            details: [
              '72-hour notification to supervisory authority (Art. 33)',
              'Individual notification for high-risk breaches (Art. 34)',
              'Incident response team and escalation procedures',
              'Post-breach reviews and remediation',
            ],
          },
        ],
      },

      security: {
        intro: 'We employ industry-leading security and encryption practices:',
        layers: [
          {
            title: 'Transport Layer Security',
            icon: '🔐',
            measures: [
              'TLS 1.3 encryption for all data in transit',
              'HSTS (HTTP Strict Transport Security) enforced',
              'Certificate pinning for mobile apps',
              'Perfect forward secrecy',
            ],
          },
          {
            title: 'Data Encryption at Rest',
            icon: '💾',
            measures: [
              'AES-256 encryption for all databases',
              'Encrypted backups with separate key management',
              'Full disk encryption on all servers',
              'Hardware Security Modules (HSM) for key storage',
            ],
          },
          {
            title: 'Access Controls',
            icon: '🔑',
            measures: [
              'Role-based access control (RBAC)',
              'Principle of least privilege',
              'Multi-factor authentication mandatory for employees',
              'Regular access reviews and revocation',
            ],
          },
          {
            title: 'Network Security',
            icon: '🌐',
            measures: [
              'Firewall and intrusion detection systems',
              'DDoS protection (Cloudflare)',
              'Network segmentation and isolation',
              'VPN for remote employee access',
            ],
          },
          {
            title: 'Application Security',
            icon: '🛡️',
            measures: [
              'OWASP Top 10 vulnerability testing',
              'Regular penetration testing (quarterly)',
              'Secure code reviews',
              'Bug bounty program',
            ],
          },
          {
            title: 'Monitoring & Logging',
            icon: '📈',
            measures: [
              'Real-time security event monitoring',
              'Centralized logging with 90-day retention',
              'Automated anomaly detection',
              'Security Information and Event Management (SIEM)',
            ],
          },
        ],
      },

      consent: {
        intro: 'We have implemented granular consent management complying with GDPR requirements:',
        features: [
          {
            title: 'Consent Characteristics',
            icon: '✅',
            requirements: [
              'Freely Given: No conditional service access for non-essential processing',
              'Specific: Separate consent for different purposes (marketing, analytics, etc.)',
              'Informed: Clear explanation of what is being consented to',
              'Unambiguous: Explicit opt-in, no pre-ticked boxes',
              'Withdrawable: Easy one-click consent withdrawal',
            ],
          },
          {
            title: 'Cookie Consent Management',
            icon: '🍪',
            implementation: [
              'Cookie banner with granular controls',
              'Categories: Essential, Analytics, Marketing, Preferences',
              'Detailed cookie descriptions and purposes',
              'Consent logged with timestamp and version',
              'Easy access to cookie settings anytime',
            ],
          },
          {
            title: 'Consent Documentation',
            icon: '📋',
            practices: [
              'Who consented (user ID)',
              'What was consented to (specific purposes)',
              'When consent was given (timestamp)',
              'How consent was obtained (UI element)',
              'Consent version and policy link',
            ],
          },
        ],
        preferences: {
          title: 'User Control Dashboard',
          description: 'Users can manage all privacy settings in one place:',
          controls: [
            'Marketing communications (email, push notifications)',
            'Personalized content recommendations',
            'Data sharing with third parties',
            'Analytics and performance cookies',
            'Account activity history',
          ],
        },
      },

      transfers: {
        intro: 'We ensure adequate protection for international data transfers:',
        safeguards: [
          {
            title: 'Primary Data Locations',
            icon: '🇪🇺',
            description: 'Data is primarily stored and processed within the European Union:',
            locations: [
              'Primary: AWS Frankfurt (Germany)',
              'Backup: Google Cloud Amsterdam (Netherlands)',
              'CDN Edge: Cloudflare EU Data Centers',
              'Compliance: GDPR, German BDSG, ePrivacy Directive',
            ],
          },
          {
            title: 'Standard Contractual Clauses (SCCs)',
            icon: '📄',
            description: 'For limited non-EU transfers, we use EU Commission-approved SCCs:',
            details: [
              'Adopted new SCCs (June 2021 version)',
              'Supplementary measures implemented',
              'Transfer Impact Assessments (TIAs) conducted',
              'Monitoring of third-country laws affecting data',
            ],
          },
          {
            title: 'EU-US Data Privacy Framework',
            icon: '🇺🇸',
            description: 'For US-based services, we rely on the adequacy decision:',
            details: [
              'Processors certified under DPF',
              'Additional contractual safeguards',
              'Regular compliance monitoring',
              'Alternative mechanisms as backup (SCCs)',
            ],
          },
          {
            title: 'Data Localization Options',
            icon: '🌍',
            description: 'Enterprise customers can request EU-only data processing:',
            features: [
              'Guaranteed EU data residency',
              'No transfers to third countries',
              'Regional support teams',
              'Premium compliance reporting',
            ],
          },
        ],
      },
    },
    de: {
      title: 'DSGVO-Konformität',
      subtitle: 'Unser Engagement für Datenschutz & Privatsphäre',
      lastUpdated: 'Stand: Februar 2024',
      
      tabs: {
        overview: 'Übersicht',
        principles: 'DSGVO-Grundsätze',
        mechanisms: 'Compliance-Mechanismen',
        security: 'Sicherheit & Verschlüsselung',
        consent: 'Einwilligungsverwaltung',
        transfers: 'Datenübermittlungen',
      },

      overview: {
        intro: 'Zero-Carbon UG ist vollständig konform mit der EU-Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz (BDSG). Wir haben umfassende technische und organisatorische Maßnahmen zum Schutz personenbezogener Daten implementiert.',
        certification: {
          title: 'Zertifizierungen & Compliance',
          items: [
            '✓ ISO 27001:2022 Informationssicherheitsmanagement',
            '✓ ISO 27701:2019 Privacy Information Management',
            '✓ SOC 2 Type II zertifiziert',
            '✓ DSGVO-konform seit Mai 2018',
            '✓ Privacy Shield Framework (Legacy)',
            '✓ Standardvertragsklauseln (SCC) implementiert',
          ],
        },
        dpo: {
          title: 'Datenschutzbeauftragter',
          text: 'Wir haben gemäß Art. 37 DSGVO einen qualifizierten Datenschutzbeauftragten (DSB) ernannt:',
          name: 'Dr. Maria Schmidt',
          email: 'dpo@zero-carbon.de',
          qualifications: 'Zertifizierter Datenschutzbeauftragter (TÜV), Rechtsexpertin für EU-Datenschutzrecht',
        },
        assessment: {
          title: 'Datenschutz-Folgenabschätzungen (DSFA)',
          text: 'Wir führen regelmäßig DSFAs für alle Hochrisiko-Verarbeitungsaktivitäten durch:',
          items: [
            'KI-gestützte Inhaltsempfehlungen und Profiling',
            'Blockchain-basierte Transaktionsverarbeitung',
            'Grenzüberschreitende Datenübermittlungen',
            'Automatisierte Entscheidungssysteme',
            'Großangelegte Überwachung des Streaming-Verhaltens',
          ],
        },
      },

      principles: {
        intro: 'Unsere Datenverarbeitung hält sich strikt an die sechs DSGVO-Grundsätze (Art. 5 DSGVO):',
        list: [
          {
            title: '1. Rechtmäßigkeit, Fairness & Transparenz',
            icon: '⚖️',
            description: 'Alle Datenverarbeitung basiert auf gültigen Rechtsgrundlagen (Einwilligung, Vertrag, berechtigtes Interesse, rechtliche Verpflichtung). Wir bieten klare, zugängliche Informationen über unsere Datenpraktiken.',
            practices: [
              'Transparente Datenschutzerklärung in verständlicher Sprache',
              'Gestufte Datenschutzhinweise am Punkt der Erhebung',
              'Explizite Einwilligungsmechanismen für optionale Verarbeitung',
              'Regelmäßige Datenschutzschulungen für alle Mitarbeiter',
            ],
          },
          {
            title: '2. Zweckbindung',
            icon: '🎯',
            description: 'Wir erheben personenbezogene Daten nur für festgelegte, eindeutige und legitime Zwecke. Daten werden nicht in einer mit diesen Zwecken unvereinbaren Weise verarbeitet.',
            practices: [
              'Klare Zweckdokumentation für jede Datenkategorie',
              'Separate Einwilligung für unterschiedliche Verarbeitungszwecke',
              'Keine Zweckänderung ohne zusätzliche Einwilligung',
              'Zweckbasierte Datenzugriffskontrollen',
            ],
          },
          {
            title: '3. Datenminimierung',
            icon: '📉',
            description: 'Wir erheben nur Daten, die dem Zweck angemessen, erheblich und auf das notwendige Maß beschränkt sind.',
            practices: [
              'Minimale Anforderungen zur Kontoerstellung (E-Mail + Passwort)',
              'Optionale Felder deutlich markiert',
              'Anonyme/pseudonyme Verarbeitung wo möglich',
              'Regelmäßige Datenbestandsprüfungen',
            ],
          },
          {
            title: '4. Richtigkeit',
            icon: '✓',
            description: 'Wir ergreifen angemessene Maßnahmen, um sicherzustellen, dass personenbezogene Daten richtig und aktuell sind. Unrichtige Daten werden unverzüglich gelöscht oder berichtigt.',
            practices: [
              'Self-Service-Profilverwaltung für Nutzer',
              'Datenvalidierung bei der Eingabe',
              'Regelmäßige Datenqualitätsprüfungen',
              'Einfache Korrektur- und Aktualisierungsmechanismen',
            ],
          },
          {
            title: '5. Speicherbegrenzung',
            icon: '⏳',
            description: 'Personenbezogene Daten werden nur so lange gespeichert, wie es für die Zwecke erforderlich ist. Wir haben für alle Datenkategorien Aufbewahrungsfristen definiert.',
            practices: [
              'Automatisierte Löschfristen',
              'Klare Aufbewahrungsrichtlinie (siehe Datenschutzerklärung)',
              'Anonyme Archivierung für statistische Zwecke',
              'Nutzerinitierte Löschoptionen',
            ],
          },
          {
            title: '6. Integrität & Vertraulichkeit',
            icon: '🔒',
            description: 'Wir implementieren angemessene Sicherheitsmaßnahmen zum Schutz vor unbefugter Verarbeitung, Verlust, Zerstörung oder Beschädigung.',
            practices: [
              'Ende-zu-Ende-Verschlüsselung (TLS 1.3, AES-256)',
              'Multi-Faktor-Authentifizierung',
              'Regelmäßige Sicherheitsaudits und Penetrationstests',
              'Vorfallreaktion und Meldeverfahren bei Datenschutzverletzungen',
            ],
          },
        ],
      },

      mechanisms: {
        intro: 'Wir haben robuste Mechanismen zur Gewährleistung laufender DSGVO-Konformität implementiert:',
        measures: [
          {
            title: 'Privacy by Design & Default',
            icon: '🏗️',
            description: 'Datenschutz ist von den frühesten Phasen an in unseren Produktentwicklungszyklus integriert.',
            details: [
              'Datenschutz-Folgenabschätzungen für neue Funktionen',
              'Standardmäßig datenschutzfreundliche Einstellungen',
              'Pseudonymisierung und Anonymisierung als Standard',
              'Minimale Datenerhebung als Voreinstellung',
            ],
          },
          {
            title: 'Auftragsverarbeitungsverträge (AVV)',
            icon: '📝',
            description: 'Alle Drittanbieter-Auftragsverarbeiter haben umfassende AVVs zur DSGVO-Konformität unterzeichnet.',
            details: [
              'Standardvertragsklauseln (SCC) für Nicht-EU-Verarbeiter',
              'Regelmäßige Audits und Bewertungen der Auftragsverarbeiter',
              'Genehmigung und Überwachung von Unterauftragsverarbeitern',
              'Haftungs- und Schadensersatzklauseln',
            ],
          },
          {
            title: 'Verzeichnis von Verarbeitungstätigkeiten',
            icon: '📊',
            description: 'Wir führen detaillierte Aufzeichnungen gemäß Art. 30 DSGVO.',
            details: [
              'Vollständiges Inventar der Verarbeitungsaktivitäten',
              'Zweck, Rechtsgrundlage und Kategorien dokumentiert',
              'Empfänger- und Übermittlungsinformationen',
              'Aufbewahrungsfristen und Sicherheitsmaßnahmen',
            ],
          },
          {
            title: 'Betroffenenrechteverwaltung',
            icon: '👤',
            description: 'Optimierte Prozesse zur Bearbeitung von Betroffenenanfragen innerhalb von 30 Tagen.',
            details: [
              'Automatisierte Identitätsprüfung',
              'Self-Service-Datenexport (JSON-Format)',
              'Ein-Klick-Datenlöschung',
              'Dediziertes Datenschutzteam für komplexe Anfragen',
            ],
          },
          {
            title: 'Meldeverfahren bei Datenschutzverletzungen',
            icon: '🚨',
            description: 'Etablierte Protokolle zur Erkennung, Bewertung und Meldung von Datenschutzverletzungen.',
            details: [
              '72-Stunden-Meldung an Aufsichtsbehörde (Art. 33)',
              'Benachrichtigung betroffener Personen bei hohem Risiko (Art. 34)',
              'Incident-Response-Team und Eskalationsverfahren',
              'Post-Breach-Reviews und Abhilfemaßnahmen',
            ],
          },
        ],
      },

      security: {
        intro: 'Wir setzen branchenführende Sicherheits- und Verschlüsselungspraktiken ein:',
        layers: [
          {
            title: 'Transportverschlüsselung',
            icon: '🔐',
            measures: [
              'TLS 1.3-Verschlüsselung für alle Daten in Übertragung',
              'HSTS (HTTP Strict Transport Security) erzwungen',
              'Certificate Pinning für mobile Apps',
              'Perfect Forward Secrecy',
            ],
          },
          {
            title: 'Datenverschlüsselung im Ruhezustand',
            icon: '💾',
            measures: [
              'AES-256-Verschlüsselung für alle Datenbanken',
              'Verschlüsselte Backups mit separater Schlüsselverwaltung',
              'Vollständige Festplattenverschlüsselung auf allen Servern',
              'Hardware Security Modules (HSM) für Schlüsselspeicherung',
            ],
          },
          {
            title: 'Zugriffskontrollen',
            icon: '🔑',
            measures: [
              'Rollenbasierte Zugriffskontrolle (RBAC)',
              'Prinzip der geringsten Berechtigung',
              'Multi-Faktor-Authentifizierung für Mitarbeiter verpflichtend',
              'Regelmäßige Zugriffsprüfungen und Widerrufe',
            ],
          },
          {
            title: 'Netzwerksicherheit',
            icon: '🌐',
            measures: [
              'Firewall und Intrusion-Detection-Systeme',
              'DDoS-Schutz (Cloudflare)',
              'Netzwerksegmentierung und Isolation',
              'VPN für Fernzugriff von Mitarbeitern',
            ],
          },
          {
            title: 'Anwendungssicherheit',
            icon: '🛡️',
            measures: [
              'OWASP Top 10 Schwachstellentests',
              'Regelmäßige Penetrationstests (vierteljährlich)',
              'Sichere Code-Reviews',
              'Bug-Bounty-Programm',
            ],
          },
          {
            title: 'Überwachung & Protokollierung',
            icon: '📈',
            measures: [
              'Echtzeit-Sicherheitsereignis-Überwachung',
              'Zentrale Protokollierung mit 90-Tage-Aufbewahrung',
              'Automatisierte Anomalieerkennung',
              'Security Information and Event Management (SIEM)',
            ],
          },
        ],
      },

      consent: {
        intro: 'Wir haben eine granulare Einwilligungsverwaltung implementiert, die den DSGVO-Anforderungen entspricht:',
        features: [
          {
            title: 'Einwilligungsmerkmale',
            icon: '✅',
            requirements: [
              'Freiwillig: Kein bedingter Zugang zu Diensten für nicht-essenzielle Verarbeitung',
              'Spezifisch: Separate Einwilligung für verschiedene Zwecke (Marketing, Analysen usw.)',
              'Informiert: Klare Erklärung, wozu eingewilligt wird',
              'Eindeutig: Explizites Opt-in, keine vorausgewählten Kästchen',
              'Widerrufbar: Einfacher Ein-Klick-Widerruf der Einwilligung',
            ],
          },
          {
            title: 'Cookie-Einwilligungsverwaltung',
            icon: '🍪',
            implementation: [
              'Cookie-Banner mit granularen Kontrollen',
              'Kategorien: Essenziell, Analytisch, Marketing, Präferenzen',
              'Detaillierte Cookie-Beschreibungen und Zwecke',
              'Einwilligung protokolliert mit Zeitstempel und Version',
              'Einfacher Zugriff auf Cookie-Einstellungen jederzeit',
            ],
          },
          {
            title: 'Einwilligungsdokumentation',
            icon: '📋',
            practices: [
              'Wer eingewilligt hat (Nutzer-ID)',
              'Wozu eingewilligt wurde (spezifische Zwecke)',
              'Wann Einwilligung gegeben wurde (Zeitstempel)',
              'Wie Einwilligung eingeholt wurde (UI-Element)',
              'Einwilligungsversion und Richtlinienlink',
            ],
          },
        ],
        preferences: {
          title: 'Nutzerkontroll-Dashboard',
          description: 'Nutzer können alle Datenschutzeinstellungen an einem Ort verwalten:',
          controls: [
            'Marketingkommunikation (E-Mail, Push-Benachrichtigungen)',
            'Personalisierte Inhaltsempfehlungen',
            'Datenweitergabe an Dritte',
            'Analyse- und Performance-Cookies',
            'Kontoaktivitätsverlauf',
          ],
        },
      },

      transfers: {
        intro: 'Wir gewährleisten angemessenen Schutz für internationale Datenübermittlungen:',
        safeguards: [
          {
            title: 'Primäre Datenstandorte',
            icon: '🇪🇺',
            description: 'Daten werden primär innerhalb der Europäischen Union gespeichert und verarbeitet:',
            locations: [
              'Primär: AWS Frankfurt (Deutschland)',
              'Backup: Google Cloud Amsterdam (Niederlande)',
              'CDN Edge: Cloudflare EU-Rechenzentren',
              'Compliance: DSGVO, deutsches BDSG, ePrivacy-Richtlinie',
            ],
          },
          {
            title: 'Standardvertragsklauseln (SCC)',
            icon: '📄',
            description: 'Für begrenzte Nicht-EU-Übermittlungen nutzen wir von der EU-Kommission genehmigte SCCs:',
            details: [
              'Neue SCCs übernommen (Version Juni 2021)',
              'Ergänzende Maßnahmen implementiert',
              'Transfer Impact Assessments (TIAs) durchgeführt',
              'Überwachung von Drittlandgesetzen, die Daten betreffen',
            ],
          },
          {
            title: 'EU-US Data Privacy Framework',
            icon: '🇺🇸',
            description: 'Für US-basierte Dienste verlassen wir uns auf den Angemessenheitsbeschluss:',
            details: [
              'Auftragsverarbeiter unter DPF zertifiziert',
              'Zusätzliche vertragliche Schutzmaßnahmen',
              'Regelmäßige Compliance-Überwachung',
              'Alternative Mechanismen als Backup (SCCs)',
            ],
          },
          {
            title: 'Datenlokalisierungsoptionen',
            icon: '🌍',
            description: 'Unternehmenskunden können reine EU-Datenverarbeitung beantragen:',
            features: [
              'Garantierte EU-Datenresidenz',
              'Keine Übermittlungen in Drittländer',
              'Regionale Support-Teams',
              'Premium-Compliance-Reporting',
            ],
          },
        ],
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
      marginBottom: '0.5rem',
    },
    lastUpdated: {
      fontSize: '15px',
      color: theme === 'light' ? '#86868B' : '#6E6E73',
      fontStyle: 'italic',
    },
    tabs: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1rem',
      padding: '2rem',
      flexWrap: 'wrap',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      borderBottom: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
      position: 'sticky',
      top: '48px',
      zIndex: 100,
    },
    tab: (isActive) => ({
      padding: '0.75rem 1.5rem',
      fontSize: '15px',
      fontWeight: isActive ? '600' : '400',
      color: isActive ? '#FFFFFF' : (theme === 'light' ? '#1D1D1F' : '#F5F5F7'),
      backgroundColor: isActive ? '#00eaaf' : 'transparent',
      border: `1px solid ${isActive ? '#00eaaf' : (theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)')}`,
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    }),
    content: {
      maxWidth: '1000px',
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
    },
    card: {
      padding: '2rem',
      backgroundColor: theme === 'light' ? '#ffffff' : '#191919',
      borderRadius: '12px',
      marginBottom: '1.5rem',
    },
    cardTitle: {
      fontSize: '21px',
      fontWeight: '600',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    cardText: {
      fontSize: '17px',
      lineHeight: '1.6',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginBottom: '1rem',
    },
    list: {
      fontSize: '17px',
      lineHeight: '1.8',
      color: theme === 'light' ? '#1D1D1F' : '#F5F5F7',
      marginLeft: '1.5rem',
    },
    badge: {
      display: 'inline-block',
      padding: '0.5rem 1rem',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      border: `1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'}`,
      borderRadius: '6px',
      fontSize: '15px',
      margin: '0.5rem 0.5rem 0.5rem 0',
    },
  };

  const renderContent = () => {
    const section = t[activeTab];
    
    switch(activeTab) {
      case 'overview':
        return (
          <>
            <div style={styles.intro}>{section.intro}</div>
            
            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>{section.certification.title}</h2>
              <ul style={styles.list}>
                {section.certification.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>👤 {section.dpo.title}</h3>
              <p style={styles.cardText}>{section.dpo.text}</p>
              <p style={styles.cardText}><strong>{section.dpo.name}</strong></p>
              <p style={styles.cardText}>{section.dpo.email}</p>
              <p style={styles.cardText}><em>{section.dpo.qualifications}</em></p>
            </div>

            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>{section.assessment.title}</h2>
              <p style={styles.cardText}>{section.assessment.text}</p>
              <ul style={styles.list}>
                {section.assessment.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </>
        );

      case 'principles':
        return (
          <>
            <div style={styles.intro}>{section.intro}</div>
            {section.list.map((principle, idx) => (
              <div key={idx} style={styles.card}>
                <h3 style={styles.cardTitle}>
                  <span>{principle.icon}</span>
                  <span>{principle.title}</span>
                </h3>
                <p style={styles.cardText}>{principle.description}</p>
                <ul style={styles.list}>
                  {principle.practices.map((practice, i) => (
                    <li key={i}>{practice}</li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        );

      case 'mechanisms':
        return (
          <>
            <div style={styles.intro}>{section.intro}</div>
            {section.measures.map((measure, idx) => (
              <div key={idx} style={styles.card}>
                <h3 style={styles.cardTitle}>
                  <span>{measure.icon}</span>
                  <span>{measure.title}</span>
                </h3>
                <p style={styles.cardText}>{measure.description}</p>
                <ul style={styles.list}>
                  {measure.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        );

      case 'security':
        return (
          <>
            <div style={styles.intro}>{section.intro}</div>
            {section.layers.map((layer, idx) => (
              <div key={idx} style={styles.card}>
                <h3 style={styles.cardTitle}>
                  <span>{layer.icon}</span>
                  <span>{layer.title}</span>
                </h3>
                <ul style={styles.list}>
                  {layer.measures.map((measure, i) => (
                    <li key={i}>{measure}</li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        );

      case 'consent':
        return (
          <>
            <div style={styles.intro}>{section.intro}</div>
            {section.features.map((feature, idx) => (
              <div key={idx} style={styles.card}>
                <h3 style={styles.cardTitle}>
                  <span>{feature.icon}</span>
                  <span>{feature.title}</span>
                </h3>
                <ul style={styles.list}>
                  {(feature.requirements || feature.implementation || feature.practices).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>⚙️ {section.preferences.title}</h3>
              <p style={styles.cardText}>{section.preferences.description}</p>
              <div>
                {section.preferences.controls.map((control, idx) => (
                  <span key={idx} style={styles.badge}>{control}</span>
                ))}
              </div>
            </div>
          </>
        );

      case 'transfers':
        return (
          <>
            <div style={styles.intro}>{section.intro}</div>
            {section.safeguards.map((safeguard, idx) => (
              <div key={idx} style={styles.card}>
                <h3 style={styles.cardTitle}>
                  <span>{safeguard.icon}</span>
                  <span>{safeguard.title}</span>
                </h3>
                <p style={styles.cardText}>{safeguard.description}</p>
                <ul style={styles.list}>
                  {(safeguard.locations || safeguard.details || safeguard.features).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        );

      default:
        return null;
    }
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
          /* Hide tabs in print mode */
          [style*="position: sticky"] {
            display: none !important;
          }
        }
      `}</style>
      <div style={styles.container}>
        <div style={styles.header}>
        <h1 style={styles.title}>{t.title}</h1>
        <p style={styles.subtitle}>{t.subtitle}</p>
        <p style={styles.lastUpdated}>{t.lastUpdated}</p>
      </div>

      <div style={styles.tabs}>
        {Object.entries(t.tabs).map(([key, label]) => (
          <button
            key={key}
            style={styles.tab(activeTab === key)}
            onClick={() => setActiveTab(key)}
            onMouseEnter={(e) => {
              if (activeTab !== key) {
                e.target.style.backgroundColor = theme === 'light' ? 'rgba(0, 234, 175, 0.1)' : 'rgba(0, 234, 175, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== key) {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={styles.content}>
        {renderContent()}
      </div>

      <AppleFooter />
      </div>
    </>
  );
};

export default GDPRCompliance;
