import type { LegalDocumentMap } from './legal-types';

export const LEGAL_DE: LegalDocumentMap = {
  'terms-of-service': {
    title: 'Nutzungsbedingungen',
    subtitle:
      'Die verbindlichen Bedingungen und Regeln für den Zugriff auf und die Nutzung von Tik Profiles Viewer auf TikProfilesViewer.com.',
    summary:
      'Durch den Zugriff auf Tik Profiles Viewer stimmen Sie diesen Nutzungsbedingungen zu. Unser Dienst ermöglicht es, öffentliche Creator-Profile anzusehen und öffentliche Medien für den persönlichen, nicht-kommerziellen Gebrauch herunterzuladen.',
    metaDescription: 'Nutzungsbedingungen für Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Annahme der Bedingungen',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Willkommen bei Tik Profiles Viewer auf ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: '. Diese Nutzungsbedingungen bilden eine verbindliche Vereinbarung zwischen Ihnen und den Betreibern des Dienstes.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'Mit dem Besuch oder der Nutzung dieser Website akzeptieren Sie diese Nutzungsbedingungen sowie unsere Datenschutzerklärung, Cookie-Richtlinie, Richtlinie für zulässige Nutzung und Urheberrechtsrichtlinie.',
          },
        ],
      },
      {
        heading: '2. Beschreibung des Dienstes',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Anzeige öffentlicher Profilbilder, Anzeigenamen, Biografien, Follower-Zahlen und Likes.',
              'Wiedergabe öffentlich verfügbarer Kurzvideos ohne Kontoanmeldung.',
              'Speichern von HD-Videos (MP4), Diashow-Fotos (JPG) und Audiospuren (MP3) für den persönlichen Gebrauch.',
              'Anzeige öffentlicher Aufruf-, Like-, Kommentar- und Share-Zahlen im Browser.',
            ],
          },
          {
            kind: 'p',
            content:
              'Wir verarbeiten ausschließlich im offenen Internet zugängliche Daten und gewähren keinen Zugriff auf private Konten oder geschützte Bereiche.',
          },
        ],
      },
      {
        heading: '3. Zulässige, nicht-kommerzielle Nutzung',
        blocks: [
          {
            kind: 'p',
            content:
              'Sie erhalten eine beschränkte, widerrufliche, nicht-exklusive Lizenz zur persönlichen und rechtmäßigen Nutzung ohne kommerzielle Weiterverbreitung.',
          },
        ],
      },
      {
        heading: '4. Verpflichtungen und verbotene Handlungen',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Keine rechtswidrige, betrügerische oder belästigende Nutzung.',
              'Keine Umgehung technischer Schutzmaßnahmen oder Ratenbegrenzungen.',
              'Kein automatisiertes Massenscraping durch Bots oder Crawler.',
              'Keine kommerzielle Verwertung urheberrechtlich geschützter Werke ohne Erlaubnis.',
              'Keine Vortäuschung einer Verbindung zu TikTok oder ByteDance.',
            ],
          },
        ],
      },
      {
        heading: '5. Geistiges Eigentum',
        blocks: [
          {
            kind: 'p',
            content:
              'Eigene Marken, Texte und Software gehören Tik Profiles Viewer. Alle TikTok-Marken und Creator-Inhalte verbleiben bei den jeweiligen Rechteinhabern und ByteDance Ltd.',
          },
        ],
      },
      {
        heading: '6. Externe Netzwerke und APIs',
        blocks: [
          {
            kind: 'p',
            content:
              'Wir beziehen Daten aus öffentlichen Drittnetzwerken, auf deren Verfügbarkeit oder Änderungen wir keinen direkten Einfluss haben.',
          },
        ],
      },
      {
        heading: '7. Gewährleistungsausschluss',
        blocks: [
          {
            kind: 'p',
            content:
              'Der Dienst wird im Ist-Zustand und nach Verfügbarkeit ohne ausdrückliche oder stillschweigende Gewährleistung bereitgestellt.',
          },
        ],
      },
      {
        heading: '8. Haftungsbeschränkung',
        blocks: [
          {
            kind: 'p',
            content:
              'Soweit gesetzlich zulässig, haften Tik Profiles Viewer und seine Betreiber nicht für mittelbare Schäden, Datenverlust oder entgangenen Gewinn.',
          },
        ],
      },
      {
        heading: '9. Änderungen des Dienstes',
        blocks: [
          {
            kind: 'p',
            content:
              'Wir behalten uns vor, Funktionen oder diese Bedingungen jederzeit anzupassen. Die weitere Nutzung gilt als Zustimmung.',
          },
        ],
      },
      {
        heading: '10. Anwendbares Recht und Salvatorische Klausel',
        blocks: [
          {
            kind: 'p',
            content:
              'Sollte eine Bestimmung unwirksam sein, bleibt die Wirksamkeit der übrigen Regelungen unberührt.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: 'Datenschutzerklärung',
    subtitle:
      'Wie Tik Profiles Viewer Ihre Privatsphäre schützt, Server-Logs behandelt und Werbe-Cookies verständlich erklärt.',
    summary:
      'Tik Profiles Viewer verlangt keine Registrierung, keinen Login und keine persönlichen Daten. Wir verarbeiten nur kurzfristige technische Logs zum sicheren Betrieb.',
    metaDescription: 'Datenschutzerklärung von Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Überblick',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer auf TikProfilesViewer.com ermöglicht das Ansehen öffentlicher TikTok-Profile und das Speichern öffentlicher Medien ohne Kontoerstellung.',
          },
        ],
      },
      {
        heading: '2. Daten, die wir nicht erheben',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Keine Namen, Wohnadressen oder Telefonnummern.',
              'Keine TikTok-Anmeldedaten, Passwörter oder privaten Token.',
              'Keine personenbezogene Speicherung Ihres Such- oder Download-Verlaufs.',
            ],
          },
        ],
      },
      {
        heading: '3. Temporäre Server-Logs und E-Mail-Kontakt',
        blocks: [
          {
            kind: 'p',
            content:
              'Unsere Cloud-Infrastruktur erfasst kurzzeitig technische Logs (IP-Adresse zur Missbrauchsabwehr, Browsertyp, angefragte Seite, Zeitstempel), die rollierend gelöscht werden. Kontakt-E-Mails nutzen wir ausschließlich zur Bearbeitung Ihres Anliegens.',
          },
        ],
      },
      {
        heading: '4. Cookies und Browserspeicher',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Wir nutzen LocalStorage zur Speicherung Ihrer Sprachwahl im Browser. Details finden Sie in unserer ' },
              { type: 'link', text: 'Cookie-Richtlinie', href: '/cookie-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense und Werbe-Cookies',
        blocks: [
          {
            kind: 'p',
            content:
              'Zur Finanzierung unseres kostenlosen Angebots können Anzeigen über Google AdSense und zugelassene Partner eingeblendet werden.',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'text', text: 'Sie können personalisierte Werbung jederzeit in den ' },
                { type: 'external', text: 'Google-Anzeigeneinstellungen', href: 'https://adssettings.google.com' },
                { type: 'text', text: ' deaktivieren.' },
              ],
              [
                { type: 'text', text: 'Weitere Opt-out-Optionen bietet ' },
                { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. Externe Mediennetzwerke',
        blocks: [
          {
            kind: 'p',
            content:
              'Videos und Dateien werden direkt von öffentlichen Drittanbieter-CDNs in Ihren Browser geladen, ohne unsere Server zu durchlaufen.',
          },
        ],
      },
      {
        heading: '7. Aufbewahrung und Ihre Rechte',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Auskunft, Berichtigung oder Löschung von Support-E-Mails.',
              'Widerruf von Cookie-Einwilligungen über Browser- oder Google-Einstellungen.',
              'Kein Verkauf personenbezogener Daten an Dritte.',
            ],
          },
        ],
      },
      {
        heading: '8. Kinder unter 13 Jahren',
        blocks: [
          {
            kind: 'p',
            content:
              'Dieses Angebot richtet sich an die allgemeine Öffentlichkeit und erhebt wissentlich keine Daten von Kindern unter 13 Jahren.',
          },
        ],
      },
      {
        heading: '9. Betreiberangaben',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Betreiber', value: 'Tik Profiles Viewer Operations Team' },
              { label: 'Kontakt-E-Mail', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'Standards', value: 'Internationale E-Commerce- und Datenschutzstandards' },
              { label: 'Stand', value: 'November 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'Cookie-Richtlinie',
    subtitle: 'Klare Informationen über Cookies und lokalen Browserspeicher auf TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer nutzt lokalen Speicher für Ihre Einstellungen und Sicherheit. Wenn Anzeigen aktiv sind, können Werbepartner wie Google AdSense Cookies setzen.',
    metaDescription: 'Cookie-Richtlinie für Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Was sind Cookies und LocalStorage?',
        blocks: [
          {
            kind: 'p',
            content:
              'Cookies sind kleine Textdateien im Browser. LocalStorage und SessionStorage speichern Einstellungen direkt auf Ihrem Gerät ohne Benutzerkonto.',
          },
        ],
      },
      {
        heading: '2. Verwendete Cookie-Kategorien',
        blocks: [
          {
            kind: 'table',
            headers: ['Kategorie', 'Zweck', 'Speicherdauer'],
            rows: [
              ['Unbedingt erforderlich', 'Sichert Routing, Sicherheitsprüfungen und geschützte Admin-Sitzungen.', 'Sitzung'],
              ['Präferenzen (LocalStorage)', 'Merkt sich gewählte Sprache und Anzeigeoptionen lokal.', 'Bis zur Löschung'],
              ['Analyse', 'Misst Ladezeiten und hilft bei der Fehlerbehebung.', 'Bis zu 12 Monate'],
              ['Werbung (Google AdSense)', 'Ermöglicht Google und Partnern die Auslieferung und Begrenzung von Anzeigen.', 'Gemäß Partnerregeln'],
            ],
          },
        ],
      },
      {
        heading: '3. Google AdSense Einstellungen',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Widerspruch gegen personalisierte Werbung unter ' },
              { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
              { type: 'text', text: ' oder ' },
              { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. Cookies im Browser verwalten',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Google Chrome: Einstellungen > Datenschutz und Sicherheit > Drittanbieter-Cookies',
              'Apple Safari: Einstellungen > Datenschutz > Website-Daten verwalten',
              'Mozilla Firefox: Einstellungen > Datenschutz & Sicherheit > Cookies und Website-Daten',
              'Microsoft Edge: Einstellungen > Cookies und Websiteberechtigungen',
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Weitere Details in unserer ' },
              { type: 'link', text: 'Datenschutzerklärung', href: '/privacy-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Aktualisierungen',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Bei Fragen schreiben Sie an ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Allgemeiner Haftungsausschluss',
    subtitle: 'Wichtige rechtliche Hinweise zur Datengenauigkeit, Schätzungen und Drittanbietern.',
    summary:
      'Alle Profildaten und Video-Metriken stammen aus öffentlichen Quellen und dienen nur der Information ohne Gewähr für Echtzeit-Genauigkeit.',
    metaDescription: 'Allgemeiner Haftungsausschluss für Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Nur zu Informationszwecken',
        blocks: [
          {
            kind: 'p',
            content:
              'Die Inhalte auf TikProfilesViewer.com dienen ausschließlich allgemeinen Informations- und privaten Archivierungszwecken.',
          },
        ],
      },
      {
        heading: '2. Genauigkeit öffentlicher Daten',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Zahlen können verzögert, gerundet oder zwischengespeichert sein.',
              'Private oder gesperrte Konten liefern unter Umständen keine Daten.',
              'Engagement- und Verdienstrechner liefern mathematische Schätzwerte.',
            ],
          },
        ],
      },
      {
        heading: '3. Keine Verbindung zu TikTok',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer ist ein unabhängiges Tool und steht in keiner Verbindung zu TikTok, ByteDance Ltd. oder Musical.ly.',
          },
        ],
      },
      {
        heading: '4. Verantwortung für Drittinhalte',
        blocks: [
          {
            kind: 'p',
            content:
              'Alle Urheberrechte verbleiben bei den jeweiligen Erstellern. Nutzer sind für die Einhaltung geltender Urhebergesetze selbst verantwortlich.',
          },
        ],
      },
      {
        heading: '5. Nutzung auf eigenes Risiko',
        blocks: [
          {
            kind: 'p',
            content:
              'Die Nutzung erfolgt auf eigene Gefahr ohne Gewähr für unterbrechungsfreie oder fehlerfreie Verfügbarkeit.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: 'Impressum & Rechtlicher Hinweis',
    subtitle: 'Anbieterkennzeichnung, redaktionelle Verantwortung und offizielle Kontaktwege für TikProfilesViewer.com.',
    summary:
      'Offizielle Anbieterinformationen zu Tik Profiles Viewer einschließlich technischem Hosting und Kontaktadressen.',
    metaDescription: 'Impressum und rechtlicher Hinweis für Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Anbieterkennzeichnung',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Dienst', value: 'Tik Profiles Viewer' },
              { label: 'Domain', value: { type: 'external', text: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' } },
              { label: 'Art des Dienstes', value: 'Kostenloses Web-Tool zum Betrachten öffentlich zugänglicher Profile.' },
              { label: 'Support', value: { type: 'email', email: 'support@tikprofilesviewer.com' } },
              { label: 'Rechtliches & DMCA', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
            ],
          },
        ],
      },
      {
        heading: '2. Technisches Hosting',
        blocks: [
          {
            kind: 'p',
            content:
              'Der Betrieb erfolgt über global verteilte Cloud-Infrastruktur und Content Delivery Networks nach modernen Sicherheitsstandards.',
          },
        ],
      },
      {
        heading: '3. Inhaltliche Verantwortung',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer erstellt keine eigenen Creator-Beiträge, sondern zeigt auf Anfrage öffentlich abrufbare Daten; die Verantwortung liegt bei den ursprünglichen Urhebern.',
          },
        ],
      },
      {
        heading: '4. Kontaktverfahren',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'Allgemeiner Support: ' }, { type: 'code', text: 'support@tikprofilesviewer.com' }],
              [{ type: 'strong', text: 'Urheberrecht & DMCA: ' }, { type: 'code', text: 'legal@tikprofilesviewer.com' }],
              [
                { type: 'strong', text: 'Entfernungsanträge: ' },
                { type: 'text', text: 'über unsere ' },
                { type: 'link', text: 'Entfernungsrichtlinie', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: 'Urheberrechts- & DMCA-Richtlinie',
    subtitle: 'Unsere Grundsätze zum geistigen Eigentum und das Verfahren für Urheberrechtsmeldungen.',
    summary:
      'Tik Profiles Viewer achtet Urheberrechte und speichert keine Mediendateien auf eigenen Servern. Nutzen Sie das DMCA-Verfahren unten für Löschanfragen.',
    metaDescription: 'Urheberrechts- und DMCA-Richtlinie für Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Grundsatz',
        blocks: [
          {
            kind: 'p',
            content:
              'Wir reagieren zügig auf ordnungsgemäße Meldungen von Urheberrechtsverletzungen gemäß DMCA (17 U.S.C. 512) und internationalen Abkommen.',
          },
        ],
      },
      {
        heading: '2. Technische Funktionsweise (kein Datei-Hosting)',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Wir betreiben einen automatisierten Suchindex und Browser-Player.',
              'Es werden keine Videos, Bilder oder MP3-Dateien dauerhaft auf unseren Servern gespeichert.',
              'Bei Löschung oder Privatschaltung auf TikTok ist der Inhalt nicht mehr abrufbar.',
            ],
          },
        ],
      },
      {
        heading: '3. Anforderungen an eine DMCA-Meldung',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Senden Sie Ihre schriftliche Mitteilung an ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' mit folgenden Angaben:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'Unterschrift der berechtigten Person.',
              'Genaue Bezeichnung des geschützten Werkes.',
              'Konkrete URLs auf TikProfilesViewer.com oder TikTok.',
              'Vollständige Kontaktdaten (Name, Anschrift, Telefon, E-Mail).',
              'Erklärung nach Treu und Glauben über die fehlende Genehmigung.',
              'Eidesstattliche Versicherung der Richtigkeit und Vertretungsbefugnis.',
            ],
          },
        ],
      },
      {
        heading: '4. Bearbeitungszeit',
        blocks: [
          {
            kind: 'p',
            content:
              'Gültige Anträge werden innerhalb von 24 bis 48 Geschäftsstunden geprüft und betroffene URLs aus dem Index entfernt.',
          },
        ],
      },
      {
        heading: '5. Zuständige Kontaktstelle',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Ansprechpartner', value: 'Copyright & IP Compliance Officer' },
              { label: 'E-Mail', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'Betreff', value: { type: 'code', text: '[DMCA Notice] - Copyright Claim - <Title/URL>' } },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'Hinweis zur TikTok-Unabhängigkeit',
    subtitle: 'Eindeutige Offenlegung unserer Unabhängigkeit von ByteDance und TikTok.',
    summary:
      'Tik Profiles Viewer ist ein vollständig unabhängiger Dienst und wird nicht von TikTok Inc. oder ByteDance Ltd. betrieben, autorisiert oder gesponsert.',
    metaDescription: 'Unabhängigkeitserklärung gegenüber TikTok und ByteDance auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Unabhängigkeitserklärung',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer wird eigenständig betrieben und steht in keiner geschäftlichen oder rechtlichen Verbindung zu TikTok Inc., ByteDance Ltd. oder Musical.ly.',
          },
        ],
      },
      {
        heading: '2. Markenrechte',
        blocks: [
          {
            kind: 'p',
            content:
              'Der Name „TikTok“ und zugehörige Logos sind Marken der ByteDance Ltd. Die Nennung erfolgt rein beschreibend zur Benennung der angezeigten öffentlichen Plattform.',
          },
        ],
      },
      {
        heading: '3. Offizielle TikTok-Kanäle',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'Offizielle Website: ' }, { type: 'code', text: 'https://www.tiktok.com' }],
              [{ type: 'strong', text: 'Newsroom: ' }, { type: 'code', text: 'https://newsroom.tiktok.com' }],
              [{ type: 'strong', text: 'Support-Portal: ' }, { type: 'code', text: 'https://support.tiktok.com' }],
            ],
          },
        ],
      },
      {
        heading: '4. Kontakt',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Rückfragen an: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: 'Richtlinie für öffentliche Inhalte',
    subtitle: 'Wie Tik Profiles Viewer ausschließlich öffentlich zugängliche Daten anzeigt.',
    summary:
      'Unser Dienst verarbeitet nur Inhalte, die Ersteller öffentlich im Internet freigegeben haben, und umgeht niemals private Konten.',
    metaDescription: 'Richtlinie für öffentliche Inhalte auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Grundsatz öffentlicher Zugänglichkeit',
        blocks: [
          {
            kind: 'p',
            content:
              'Wenn ein Profil als „Öffentlich“ eingestellt ist, können Webbrowser diese Inhalte ohne Login abrufen. Unser Tool liest diese öffentlichen Daten bei Bedarf.',
          },
        ],
      },
      {
        heading: '2. Strikte Zugriffsbeschränkungen',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Private Konten werden niemals abgerufen oder entschlüsselt.',
              'Gelöschte Videos sind nach Ablauf von Caches nicht mehr abrufbar.',
              'Eingeschränkte Beiträge und Direktnachrichten bleiben unzugänglich.',
              'Keine Umgehung von DRM- oder Anmeldeschranken.',
            ],
          },
        ],
      },
      {
        heading: '3. Respekt vor Creator-Entscheidungen',
        blocks: [
          {
            kind: 'ol',
            items: [
              'Stellen Sie Ihr TikTok-Konto in der offiziellen App auf „Privat“.',
              [
                { type: 'text', text: 'Oder beantragen Sie eine Sperrung über unsere ' },
                { type: 'link', text: 'Entfernungsrichtlinie', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Kontakt',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Kontakt: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: 'Richtlinie zur Inhaltsprüfung & Entfernung',
    subtitle: 'Transparentes Verfahren für Creator und Rechteinhaber zur Ausschließung von Profilen oder Inhalten.',
    summary:
      'Creator und Betroffene können jederzeit beantragen, dass ihre Profile oder Video-IDs aus den Suchergebnissen von Tik Profiles Viewer ausgeschlossen werden.',
    metaDescription: 'Richtlinie zur Inhaltsentfernung auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Verpflichtung zur fairen Entfernung',
        blocks: [
          {
            kind: 'p',
            content:
              'Jeder Creator soll steuern können, ob sein öffentliches Profil über unseren Dienst angezeigt wird.',
          },
        ],
      },
      {
        heading: '2. Berechtigte Gründe',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Ausschluss auf Wunsch des Profilinhabers.',
              [
                { type: 'text', text: 'Urheberrechtsverletzungen gemäß unserer ' },
                { type: 'link', text: 'Urheberrechts- & DMCA-Richtlinie', href: '/copyright-policy' },
                { type: 'text', text: '.' },
              ],
              'Datenschutz- und Sicherheitsbedenken (Minderjährige, sensible Privatdaten).',
              'Gerichtliche oder behördliche Anordnungen.',
            ],
          },
        ],
      },
      {
        heading: '3. Antrag einreichen',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Senden Sie Ihren Antrag an ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' mit:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'TikTok-Benutzername (@name) oder betroffene URLs.',
              'Nachweis der Kontoinhaberschaft.',
              'Kurze Begründung.',
              'Ihr Name und Ihre Antwort-E-Mail-Adresse.',
            ],
          },
        ],
      },
      {
        heading: '4. Bearbeitungszeit',
        blocks: [
          {
            kind: 'p',
            content:
              'Bestätigte Anträge werden in der Regel innerhalb von 24 bis 48 Geschäftsstunden umgesetzt.',
          },
        ],
      },
      {
        heading: '5. Wichtiger technischer Hinweis',
        blocks: [
          {
            kind: 'p',
            content:
              'Die Sperrung auf TikProfilesViewer.com entfernt keine Inhalte von TikTok selbst. Für eine dauerhafte Löschung müssen Beiträge direkt bei TikTok entfernt werden.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: 'Richtlinie für zulässige Nutzung',
    subtitle: 'Verhaltensregeln und verbotene technische Praktiken für alle Besucher auf TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer ist für eine rechtmäßige und respektvolle Nutzung konzipiert. Belästigung, Massenscraping und DoS-Angriffe sind streng untersagt.',
    metaDescription: 'Richtlinie für zulässige Nutzung auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Zweck und Geltungsbereich',
        blocks: [
          {
            kind: 'p',
            content:
              'Diese Richtlinie gilt für alle Besucher, Skripte und Verbindungen zur Anwendung und Infrastruktur.',
          },
        ],
      },
      {
        heading: '2. Verbotenes persönliches Verhalten',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Belästigung, Stalking, Drohungen oder Doxing.',
              'Identitätsmissbrauch oder Täuschung.',
              'Verbreitung von Hassrede oder Gewaltaufrufen.',
              'Ausbeutung Minderjähriger (Null-Toleranz-Politik und sofortige Anzeige).',
            ],
          },
        ],
      },
      {
        heading: '3. Verbotene technische Aktivitäten',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Automatisiertes Massenscraping ohne schriftliche Erlaubnis.',
              'DoS-/DDoS-Angriffe oder Lasttests gegen unsere Infrastruktur.',
              'Schwachstellenscans oder Umgehung von Sicherheitskontrollen.',
              'Reverse Engineering der Serverlogik.',
              'Anzeigenbetrug oder künstlicher Bot-Traffic.',
            ],
          },
        ],
      },
      {
        heading: '4. Durchsetzung',
        blocks: [
          {
            kind: 'p',
            content:
              'Wir setzen WAF-Filter und Ratenbegrenzungen ein und behalten uns vor, missbräuchliche IP-Adressen ohne Vorwarnung zu sperren.',
          },
        ],
      },
      {
        heading: '5. Missbrauch melden',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Meldungen an: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: 'Sicherheitsrichtlinie',
    subtitle: 'Technische Standards, Verschlüsselung und Schutzmaßnahmen für Plattform und Nutzer.',
    summary:
      'Wir schützen unsere Plattform durch moderne HTTPS/TLS-Verschlüsselung, Edge-DDoS-Schutz und konsequente Datensparsamkeit.',
    metaDescription: 'Sicherheitsrichtlinie von Tik Profiles Viewer auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Sicherheitsüberblick',
        blocks: [
          {
            kind: 'p',
            content:
              'Unser Sicherheitskonzept kombiniert Transportverschlüsselung, Edge-Schutz und minimale Speicherung auf dem Endgerät.',
          },
        ],
      },
      {
        heading: '2. Transportverschlüsselung (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content:
              'Alle Verbindungen sind per TLS und HSTS gegen Abhören und Manipulation geschützt.',
          },
        ],
      },
      {
        heading: '3. Edge-Schutz & DDoS-Abwehr',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Abwehr volumetrischer DDoS-Angriffe am Netzwerk-Edge.',
              'Web Application Firewall (WAF) zur Filterung schädlicher Anfragen.',
              'Ratenbegrenzung gegen automatisierten Missbrauch.',
            ],
          },
        ],
      },
      {
        heading: '4. Minimale Angriffsfläche',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Keine Kontodatenbanken oder Passwörter für öffentliche Besucher.',
              'Keine Zahlungs- oder Kartendaten.',
              'Einstellungen verbleiben lokal im Browser.',
            ],
          },
        ],
      },
      {
        heading: '5. Laufende Updates',
        blocks: [
          {
            kind: 'p',
            content:
              'Abhängigkeiten und Sicherheitsupdates werden fortlaufend geprüft und eingespielt.',
          },
        ],
      },
      {
        heading: '6. Verantwortungsvolle Offenlegung',
        blocks: [
          {
            kind: 'ol',
            items: [
              [{ type: 'text', text: 'Bericht an ' }, { type: 'strong', text: 'legal@tikprofilesviewer.com' }, { type: 'text', text: ' mit Betreff ' }, { type: 'code', text: '[Security Vulnerability Report]' }],
              'Reproduzierbare Schritte beifügen.',
              'Angemessene Zeit zur Behebung einräumen.',
              'Keine fremden Daten verändern und den Betrieb nicht stören.',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: 'Richtlinie zur Dienstverfügbarkeit',
    subtitle: 'Informationen zu Betriebszeiten, Wartungen und externen Abhängigkeiten.',
    summary:
      'Wir streben eine hohe Erreichbarkeit rund um die Uhr an; externe Netzwerklatenzen oder Plattformänderungen können jedoch vorübergehende Einschränkungen verursachen.',
    metaDescription: 'Richtlinie zur Dienstverfügbarkeit auf TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Verfügbarkeitsziele',
        blocks: [
          {
            kind: 'p',
            content:
              'Wir nutzen verteilte Cloud-Infrastruktur für stabile Verfügbarkeit, bieten als kostenloses Tool jedoch kein verbindliches SLA.',
          },
        ],
      },
      {
        heading: '2. Externe Abhängigkeiten',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Technische Änderungen an externen Plattformen können vorübergehend Anpassungen erfordern.',
              'Hohes Verkehrsaufkommen kann zu kurzzeitigen Ratenbegrenzungen führen.',
              'Einzelne Inhalte können regional durch die Ursprungsplattform eingeschränkt sein.',
            ],
          },
        ],
      },
      {
        heading: '3. Geplante Wartungen',
        blocks: [
          {
            kind: 'p',
            content:
              'Wartungsarbeiten werden möglichst unbemerkt und mit minimaler Unterbrechung durchgeführt.',
          },
        ],
      },
      {
        heading: '4. Höhere Gewalt',
        blocks: [
          {
            kind: 'p',
            content:
              'Keine Haftung bei Ausfällen von Telekommunikationsnetzen, Cloud-Anbietern oder höherer Gewalt.',
          },
        ],
      },
      {
        heading: '5. Hilfe & Support',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Prüfen Sie Schreibweise des Benutzernamens und ob das Konto öffentlich ist.',
              'Warten Sie bei vorübergehender Überlastung kurz und versuchen Sie es erneut.',
              [{ type: 'text', text: 'Bei anhaltenden Störungen schreiben Sie an ' }, { type: 'strong', text: 'support@tikprofilesviewer.com' }, { type: 'text', text: '.' }],
            ],
          },
        ],
      },
    ],
  },
};

export const LEGAL_RU: LegalDocumentMap = {
  'terms-of-service': {
    title: 'Условия использования',
    subtitle: 'Правила и условия доступа к сервису Tik Profiles Viewer на TikProfilesViewer.com.',
    summary:
      'Используя Tik Profiles Viewer, вы соглашаетесь с данными Условиями. Сервис позволяет просматривать публичные профили и сохранять открытые медиафайлы для личного некоммерческого использования.',
    metaDescription: 'Условия использования сервиса Tik Profiles Viewer на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Принятие условий',
        blocks: [
          {
            kind: 'p',
            content:
              'Посещая TikProfilesViewer.com, вы принимаете настоящие Условия использования, Политику конфиденциальности, Политику Cookie, Правила использования и Политику авторских прав.',
          },
        ],
      },
      {
        heading: '2. Описание сервиса',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Просмотр открытых аватаров, имен, описаний, подписчиков и лайков.',
              'Воспроизведение публичных коротких видео без авторизации.',
              'Сохранение видео HD (MP4), фото каруселей (JPG) и аудио (MP3) для личного пользования.',
              'Просмотр публичных счетчиков просмотров, лайков, комментариев и репостов в браузере.',
            ],
          },
          {
            kind: 'p',
            content: 'Сервис работает только с открытыми данными и не открывает доступ к закрытым аккаунтам.',
          },
        ],
      },
      {
        heading: '3. Личное некоммерческое использование',
        blocks: [
          {
            kind: 'p',
            content:
              'Предоставляется ограниченная неисключительная лицензия исключительно для личных законных целей без коммерческого распространения.',
          },
        ],
      },
      {
        heading: '4. Запрещенные действия',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Незаконное, мошенническое или оскорбительное использование.',
              'Обход технических ограничений и средств защиты.',
              'Массовый автоматизированный парсинг ботами.',
              'Коммерческое использование материалов без разрешения правообладателя.',
              'Выдача себя за представителя TikTok или ByteDance.',
            ],
          },
        ],
      },
      {
        heading: '5. Интеллектуальная собственность',
        blocks: [
          {
            kind: 'p',
            content:
              'Элементы сайта принадлежат Tik Profiles Viewer. Все материалы и знаки TikTok принадлежат их авторам и ByteDance Ltd.',
          },
        ],
      },
      {
        heading: '6. Внешние сервисы',
        blocks: [
          {
            kind: 'p',
            content:
              'Сервис получает открытые данные от сторонних сетей и не отвечает за их доступность.',
          },
        ],
      },
      {
        heading: '7. Отказ от гарантий',
        blocks: [
          {
            kind: 'p',
            content: 'Сервис предоставляется «как есть» без гарантий бесперебойной работы.',
          },
        ],
      },
      {
        heading: '8. Ограничение ответственности',
        blocks: [
          {
            kind: 'p',
            content: 'Операторы не несут ответственности за косвенные убытки или потерю данных.',
          },
        ],
      },
      {
        heading: '9. Изменения условий',
        blocks: [
          {
            kind: 'p',
            content: 'Мы можем обновлять сервис и данные условия в любое время.',
          },
        ],
      },
      {
        heading: '10. Делимость положений',
        blocks: [
          {
            kind: 'p',
            content: 'Недействительность отдельного пункта не влияет на действие остальных правил.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: 'Политика конфиденциальности',
    subtitle: 'Как Tik Profiles Viewer защищает приватность, обрабатывает технические журналы и объясняет рекламные cookie.',
    summary:
      'Сервис не требует регистрации, входа или личных данных. Мы обрабатываем только временные технические журналы для безопасной работы сайта.',
    metaDescription: 'Политика конфиденциальности Tik Profiles Viewer на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Общие положения',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com позволяет открывать публичные профили TikTok и сохранять открытые медиа без регистрации.',
          },
        ],
      },
      {
        heading: '2. Какие данные мы не собираем',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Мы не запрашиваем имя, адрес или номер телефона.',
              'Мы не запрашиваем логины, пароли и токены TikTok.',
              'Мы не ведем персональную историю ваших поисков и загрузок.',
            ],
          },
        ],
      },
      {
        heading: '3. Временные журналы сервера и переписка',
        blocks: [
          {
            kind: 'p',
            content:
              'Инфраструктура кратковременно фиксирует технические параметры (IP-адрес для защиты от злоупотреблений, тип браузера, адрес страницы и время), которые регулярно удаляются. Адрес электронной почты из обращений используется только для ответа вам.',
          },
        ],
      },
      {
        heading: '4. Cookie и локальное хранилище',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Настройки языка хранятся локально в браузере (LocalStorage). Подробнее в ' },
              { type: 'link', text: 'Политике Cookie', href: '/cookie-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense и рекламные Cookie',
        blocks: [
          {
            kind: 'p',
            content:
              'Для поддержки бесплатной работы сайта могут показываться объявления Google AdSense и партнеров в соответствии с вашими настройками согласия.',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'text', text: 'Отключить персонализированную рекламу можно в ' },
                { type: 'external', text: 'настройках рекламы Google', href: 'https://adssettings.google.com' },
                { type: 'text', text: '.' },
              ],
              [
                { type: 'text', text: 'Управление сторонними cookie доступно на ' },
                { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. Сторонние медиасети',
        blocks: [
          {
            kind: 'p',
            content: 'Браузер загружает публичные медиа напрямую со сторонних CDN без прохождения файлов через наши серверы.',
          },
        ],
      },
      {
        heading: '7. Хранение данных и права пользователей',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Запрос доступа, исправления или удаления переписки по электронной почте.',
              'Отзыв согласия и очистка cookie в браузере.',
              'Мы не продаем персональные данные брокерам.',
            ],
          },
        ],
      },
      {
        heading: '8. Дети младше 13 лет',
        blocks: [
          {
            kind: 'p',
            content: 'Сайт предназначен для общей аудитории и сознательно не собирает данные детей до 13 лет.',
          },
        ],
      },
      {
        heading: '9. Данные оператора',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Оператор', value: 'Команда Tik Profiles Viewer' },
              { label: 'Официальный e-mail', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'Стандарты', value: 'Международные стандарты открытого веб-доступа' },
              { label: 'Дата вступления', value: 'Ноябрь 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'Политика использования Cookie',
    subtitle: 'Понятное описание работы cookie и локального хранилища на TikProfilesViewer.com.',
    summary:
      'Сайт использует базовое хранилище браузера для настроек и безопасности. При показе рекламы партнеры вроде Google AdSense могут использовать cookie согласно вашим настройкам.',
    metaDescription: 'Политика использования Cookie на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Что такое Cookie и LocalStorage?',
        blocks: [
          {
            kind: 'p',
            content:
              'Cookie представляют собой небольшие текстовые файлы. LocalStorage и SessionStorage сохраняют настройки прямо на вашем устройстве без аккаунта.',
          },
        ],
      },
      {
        heading: '2. Категории используемых данных',
        blocks: [
          {
            kind: 'table',
            headers: ['Категория', 'Назначение', 'Срок хранения'],
            rows: [
              ['Строго необходимые', 'Маршрутизация страниц, проверки безопасности и сессии администратора.', 'Сессия'],
              ['Настройки (LocalStorage)', 'Запоминание выбранного языка и параметров отображения.', 'До очистки'],
              ['Аналитика', 'Оценка скорости работы и исправление технических сбоев.', 'До 12 месяцев'],
              ['Реклама (Google AdSense)', 'Показ и ограничение повторов рекламы Google и партнерами.', 'По правилам партнера'],
            ],
          },
        ],
      },
      {
        heading: '3. Настройки рекламы Google AdSense',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Отключить персонализацию можно в ' },
              { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
              { type: 'text', text: ' или на ' },
              { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. Управление Cookie в браузере',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Google Chrome: Настройки > Конфиденциальность и безопасность > Файлы cookie',
              'Apple Safari: Настройки > Конфиденциальность > Управление данными сайтов',
              'Mozilla Firefox: Настройки > Приватность и защита > Куки и данные сайтов',
              'Microsoft Edge: Параметры > Файлы cookie и разрешения сайтов',
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Подробнее читайте в ' },
              { type: 'link', text: 'Политике конфиденциальности', href: '/privacy-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Обновления политики',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'По вопросам обращайтесь на ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Общий отказ от ответственности',
    subtitle: 'Разъяснение точности сведений, оценочных расчетов и ограничений сторонних сервисов.',
    summary:
      'Все данные профилей и статистика получены из открытых источников исключительно в информационных целях без гарантий точности в реальном времени.',
    metaDescription: 'Отказ от ответственности Tik Profiles Viewer на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Информационный характер',
        blocks: [
          {
            kind: 'p',
            content: 'Материалы и инструменты сайта предназначены только для справочных и личных целей.',
          },
        ],
      },
      {
        heading: '2. Точность открытых показателей',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Статистика может обновляться с задержкой или кэшироваться.',
              'Приватные или заблокированные аккаунты могут не отображаться.',
              'Калькуляторы дохода и вовлеченности дают примерные расчетные оценки.',
            ],
          },
        ],
      },
      {
        heading: '3. Отсутствие связи с TikTok',
        blocks: [
          {
            kind: 'p',
            content: 'Сервис полностью независим и не аффилирован с TikTok, ByteDance Ltd. или Musical.ly.',
          },
        ],
      },
      {
        heading: '4. Ответственность за контент третьих лиц',
        blocks: [
          {
            kind: 'p',
            content: 'Все права на медиа принадлежат их авторам. Пользователь сам отвечает за соблюдение авторских прав.',
          },
        ],
      },
      {
        heading: '5. Использование на свой риск',
        blocks: [
          {
            kind: 'p',
            content: 'Сервис предоставляется «как есть» без гарантии непрерывной работы.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: 'Правовая информация',
    subtitle: 'Идентификация поставщика услуг и официальные контакты TikProfilesViewer.com.',
    summary: 'Официальные сведения об операторе, облачной инфраструктуре и каналах правовой связи.',
    metaDescription: 'Правовая информация Tik Profiles Viewer на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Сведения о сервисе',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Название', value: 'Tik Profiles Viewer' },
              { label: 'Домен', value: { type: 'external', text: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' } },
              { label: 'Характер сервиса', value: 'Бесплатный веб-инструмент просмотра публичных профилей.' },
              { label: 'Поддержка', value: { type: 'email', email: 'support@tikprofilesviewer.com' } },
              { label: 'Правовые вопросы и DMCA', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
            ],
          },
        ],
      },
      {
        heading: '2. Хостинг и инфраструктура',
        blocks: [
          {
            kind: 'p',
            content: 'Размещен в распределенной облачной инфраструктуре и сетях доставки контента.',
          },
        ],
      },
      {
        heading: '3. Редакционная ответственность',
        blocks: [
          {
            kind: 'p',
            content: 'Сервис лишь отображает по запросу открытую информацию; ответственность за публикации несут их авторы.',
          },
        ],
      },
      {
        heading: '4. Контактные каналы',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'Общие вопросы: ' }, { type: 'code', text: 'support@tikprofilesviewer.com' }],
              [{ type: 'strong', text: 'DMCA и права: ' }, { type: 'code', text: 'legal@tikprofilesviewer.com' }],
              [
                { type: 'strong', text: 'Удаление контента: ' },
                { type: 'text', text: 'через раздел ' },
                { type: 'link', text: 'Политика удаления контента', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: 'Политика авторских прав и DMCA',
    subtitle: 'Принципы защиты интеллектуальной собственности и порядок подачи уведомлений DMCA.',
    summary:
      'Мы уважаем авторские права и не храним медиафайлы на собственных серверах. Для исключения ссылок из индекса следуйте процедуре DMCA.',
    metaDescription: 'Политика авторских прав и DMCA на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Основной принцип',
        blocks: [
          {
            kind: 'p',
            content: 'Мы оперативно рассматриваем корректные уведомления о нарушении авторских прав в соответствии с DMCA.',
          },
        ],
      },
      {
        heading: '2. Отсутствие файлового хостинга',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Сайт работает как автоматизированный индекс и клиентский плеер.',
              'Видео, аудио и фото не хранятся на наших серверах.',
              'После удаления контента в TikTok он перестает быть доступным после обновления кэша.',
            ],
          },
        ],
      },
      {
        heading: '3. Требования к уведомлению DMCA',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Направьте письменный запрос на ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ', указав:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'Физическую или электронную подпись правообладателя или представителя.',
              'Описание защищенного произведения.',
              'Точные URL-адреса спорного материала.',
              'Контактные данные (ФИО, адрес, телефон, e-mail).',
              'Заявление о добросовестном убеждении в отсутствии разрешения.',
              'Заявление о достоверности сведений под страхом ответственности за лжесвидетельство.',
            ],
          },
        ],
      },
      {
        heading: '4. Сроки рассмотрения',
        blocks: [
          {
            kind: 'p',
            content: 'Запросы рассматриваются в течение 24-48 рабочих часов с блокировкой указанных URL и письменным подтверждением.',
          },
        ],
      },
      {
        heading: '5. Контактное лицо по DMCA',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Агент', value: 'Copyright & IP Compliance Officer' },
              { label: 'E-mail', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: 'Тема письма', value: { type: 'code', text: '[DMCA Notice] - Copyright Claim - <Title/URL>' } },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'Заявление о независимости от TikTok',
    subtitle: 'Четкое уведомление об отсутствии корпоративной связи с ByteDance и TikTok.',
    summary:
      'Tik Profiles Viewer является полностью независимым веб-сервисом и не связан с TikTok Inc. или ByteDance Ltd.',
    metaDescription: 'Заявление о независимости от TikTok и ByteDance на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Независимый статус',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com поддерживается независимыми разработчиками без связи с TikTok Inc., ByteDance Ltd. или Musical.ly.',
          },
        ],
      },
      {
        heading: '2. Товарные знаки',
        blocks: [
          {
            kind: 'p',
            content: 'Знак «TikTok» и логотипы принадлежат исключительно ByteDance Ltd. и упоминаются только для описания отображаемой платформы.',
          },
        ],
      },
      {
        heading: '3. Официальные ресурсы TikTok',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: 'Официальный сайт: ' }, { type: 'code', text: 'https://www.tiktok.com' }],
              [{ type: 'strong', text: 'Новости: ' }, { type: 'code', text: 'https://newsroom.tiktok.com' }],
              [{ type: 'strong', text: 'Поддержка: ' }, { type: 'code', text: 'https://support.tiktok.com' }],
            ],
          },
        ],
      },
      {
        heading: '4. Контакты',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Правовые вопросы: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: 'Политика публичного контента',
    subtitle: 'Как сервис отображает исключительно общедоступные данные.',
    summary:
      'Мы взаимодействуем только с открытым контентом, который авторы сделали публичным, и не обходим приватные настройки.',
    metaDescription: 'Политика публичного контента на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Принцип открытости',
        blocks: [
          {
            kind: 'p',
            content: 'При статусе аккаунта «Публичный» его посты доступны веб-браузерам без входа; наш интерфейс запрашивает только эти открытые данные.',
          },
        ],
      },
      {
        heading: '2. Ограничения доступа',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Приватные аккаунты не открываются и не расшифровываются.',
              'Удаленные видео недоступны после обновления кэша.',
              'Личные сообщения и посты «только для друзей» недоступны.',
              'Мы не обходим DRM и механизмы авторизации.',
            ],
          },
        ],
      },
      {
        heading: '3. Настройки приватности автора',
        blocks: [
          {
            kind: 'ol',
            items: [
              'Переключите аккаунт в режим «Приватный» в официальном приложении TikTok.',
              [
                { type: 'text', text: 'Либо подайте запрос через ' },
                { type: 'link', text: 'Политику удаления контента', href: '/content-removal-policy' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Контакт',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Обращения: ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: 'Политика проверки и удаления контента',
    subtitle: 'Понятный порядок подачи запросов на исключение профиля или роликов из поиска.',
    summary:
      'Авторы и правообладатели могут легко запросить исключение своего профиля или видео из результатов на Tik Profiles Viewer.',
    metaDescription: 'Политика удаления контента на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Добросовестное исключение',
        blocks: [
          {
            kind: 'p',
            content: 'Мы уважаем право авторов контролировать отображение своих публичных профилей на сторонних порталах.',
          },
        ],
      },
      {
        heading: '2. Основания для удаления',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Запрос владельца публичного профиля на исключение.',
              [
                { type: 'text', text: 'Нарушение авторских прав согласно ' },
                { type: 'link', text: 'Политике DMCA', href: '/copyright-policy' },
                { type: 'text', text: '.' },
              ],
              'Вопросы приватности, несовершеннолетних или персональных данных.',
              'Официальные судебные или регуляторные предписания.',
            ],
          },
        ],
      },
      {
        heading: '3. Как подать заявку',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Отправьте письмо на ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ', указав:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'Ник в TikTok (@username) или конкретные ссылки.',
              'Подтверждение владения аккаунтом.',
              'Краткую причину обращения.',
              'Контактное имя и e-mail.',
            ],
          },
        ],
      },
      {
        heading: '4. Сроки обработки',
        blocks: [
          {
            kind: 'p',
            content: 'Проверенные запросы обычно обрабатываются за 24-48 рабочих часов с добавлением идентификатора в список исключений.',
          },
        ],
      },
      {
        heading: '5. Важное уточнение',
        blocks: [
          {
            kind: 'p',
            content:
              'Исключение скрывает профиль на TikProfilesViewer.com, но не удаляет ролики с самого TikTok; для полного удаления измените настройки в TikTok.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: 'Правила допустимого использования',
    subtitle: 'Правила поведения и запрещенные технические практики на TikProfilesViewer.com.',
    summary:
      'Сервис предназначен для законного и уважительного просмотра публичных данных. Запрещены травля, массовый парсинг и DoS-атаки.',
    metaDescription: 'Правила допустимого использования на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Назначение',
        blocks: [
          {
            kind: 'p',
            content: 'Правила распространяются на всех посетителей, скрипты и обращения к инфраструктуре сайта.',
          },
        ],
      },
      {
        heading: '2. Запрещенное поведение',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Преследование, травля, угрозы и доксинг.',
              'Выдача себя за других лиц или компании.',
              'Распространение вражды и дискриминации.',
              'Любые материалы с эксплуатацией несовершеннолетних (нулевая терпимость).',
            ],
          },
        ],
      },
      {
        heading: '3. Запрещенные технические действия',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Массовый автоматический сбор данных (скрейпинг) без разрешения.',
              'Атаки отказа в обслуживании (DoS/DDoS) и нагрузочные атаки.',
              'Поиск уязвимостей и взлом защиты.',
              'Обратная разработка серверного кода.',
              'Скликивание рекламы и бот-трафик.',
            ],
          },
        ],
      },
      {
        heading: '4. Контроль и меры',
        blocks: [
          {
            kind: 'p',
            content: 'Мы применяем WAF и ограничение частоты запросов, оставляя за собой право блокировать нарушающие IP без предупреждения.',
          },
        ],
      },
      {
        heading: '5. Сообщить о нарушении',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Пишите на ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: 'Политика безопасности',
    subtitle: 'Технические стандарты, шифрование и защита инфраструктуры.',
    summary:
      'Мы защищаем платформу современным HTTPS/TLS-шифрованием, облачной защитой от DDoS и минимальным объемом хранимых данных.',
    metaDescription: 'Политика безопасности Tik Profiles Viewer на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Обзор безопасности',
        blocks: [
          {
            kind: 'p',
            content: 'Стратегия сочетает шифрование канала передачи, защиту периметра и отказ от хранения персональных баз.',
          },
        ],
      },
      {
        heading: '2. Шифрование (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content: 'Весь трафик шифруется по протоколу TLS с обязательным HSTS.',
          },
        ],
      },
      {
        heading: '3. Защита от DDoS и WAF',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Подавление DDoS-атак на периферии сети.',
              'Межсетевой экран веб-приложений (WAF).',
              'Ограничение частоты запросов против автоматических злоупотреблений.',
            ],
          },
        ],
      },
      {
        heading: '4. Минимальная поверхность атаки',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Нет баз учетных записей и паролей посетителей.',
              'Нет хранения платежных данных.',
              'Локальные настройки хранятся только в браузере пользователя.',
            ],
          },
        ],
      },
      {
        heading: '5. Обновления безопасности',
        blocks: [
          {
            kind: 'p',
            content: 'Зависимости и компоненты среды выполнения регулярно проверяются и обновляются.',
          },
        ],
      },
      {
        heading: '6. Ответственное раскрытие уязвимостей',
        blocks: [
          {
            kind: 'ol',
            items: [
              [{ type: 'text', text: 'Отправьте отчет на ' }, { type: 'strong', text: 'legal@tikprofilesviewer.com' }, { type: 'text', text: ' с темой ' }, { type: 'code', text: '[Security Vulnerability Report]' }],
              'Приложите шаги воспроизведения.',
              'Предоставьте разумный срок на исправление до публикации.',
              'Не изменяйте чужие данные и не нарушайте работу сервиса.',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: 'Политика доступности сервиса',
    subtitle: 'Целевые показатели работы, плановое обслуживание и внешние зависимости.',
    summary:
      'Мы стремимся обеспечивать круглосуточную работу сервиса, однако из-за зависимости от внешних сетей возможны временные сбои или ограничения.',
    metaDescription: 'Политика доступности сервиса на TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Цели доступности',
        blocks: [
          {
            kind: 'p',
            content: 'Облачное развертывание рассчитано на высокую доступность 24/7, без юридических гарантий SLA для бесплатной утилиты.',
          },
        ],
      },
      {
        heading: '2. Внешние зависимости',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Изменения в структуре сторонних платформ могут временно влиять на загрузку потоков.',
              'Внешние лимиты запросов в пиковые часы могут вызывать задержки.',
              'Отдельные аккаунты могут иметь региональные ограничения источника.',
            ],
          },
        ],
      },
      {
        heading: '3. Плановое обслуживание',
        blocks: [
          {
            kind: 'p',
            content: 'Технические обновления выполняются с минимально возможным простоем.',
          },
        ],
      },
      {
        heading: '4. Форс-мажор',
        blocks: [
          {
            kind: 'p',
            content: 'Мы не отвечаем за сбои магистральных операторов связи, облачных провайдеров или стихийные обстоятельства.',
          },
        ],
      },
      {
        heading: '5. Поддержка',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Проверьте написание ника и публичность аккаунта.',
              'Подождите немного и повторите попытку при временной перегрузке.',
              [{ type: 'text', text: 'При длительной ошибке пишите на ' }, { type: 'strong', text: 'support@tikprofilesviewer.com' }, { type: 'text', text: '.' }],
            ],
          },
        ],
      },
    ],
  },
};

export const LEGAL_ZH: LegalDocumentMap = {
  'terms-of-service': {
    title: '服务条款',
    subtitle: '规范访问和使用 TikProfilesViewer.com 上 Tik Profiles Viewer 服务的约束性条款与规则。',
    summary:
      '访问或使用 Tik Profiles Viewer 即表示您同意本服务条款。本服务仅支持在符合适用法律的前提下查看公开创作者主页并下载公开媒体用于个人非商业用途。',
    metaDescription: 'TikProfilesViewer.com 上 Tik Profiles Viewer 的服务条款。',
    sections: [
      {
        heading: '1. 条款接受',
        blocks: [
          {
            kind: 'p',
            content:
              '访问或使用 TikProfilesViewer.com 即表示您已阅读并同意受本服务条款以及隐私政策、Cookie 政策、可接受使用政策与版权政策的约束。',
          },
        ],
      },
      {
        heading: '2. 服务说明',
        blocks: [
          {
            kind: 'ul',
            items: [
              '查看公开创作者头像、昵称、简介、粉丝数及点赞总数。',
              '无需登录账号即可流畅播放公开短视频。',
              '保存高清 MP4 视频、幻灯片 JPG 图片和 MP3 音频供个人离线使用。',
              '在浏览器中查看公开的播放、点赞、评论与分享统计。',
            ],
          },
          {
            kind: 'p',
            content: '本服务仅索引互联网上的公开信息，不提供私密账号或已删除视频的访问途径。',
          },
        ],
      },
      {
        heading: '3. 允许的个人非商业用途',
        blocks: [
          {
            kind: 'p',
            content: '我们授予您有限的、可撤销的个人非商业使用许可，不得将获取的内容用于商业转售或侵权分发。',
          },
        ],
      },
      {
        heading: '4. 禁止行为',
        blocks: [
          {
            kind: 'ul',
            items: [
              '禁止用于违法、欺诈、诽谤或骚扰行为。',
              '禁止绕过或破坏网站安全控制与请求限制。',
              '禁止部署高频爬虫或自动化机器人加重服务器负担。',
              '禁止未经权利人许可商业变现受版权保护的内容。',
              '禁止冒充他人或虚假声称与 TikTok 或字节跳动存在关联。',
            ],
          },
        ],
      },
      {
        heading: '5. 知识产权',
        blocks: [
          {
            kind: 'p',
            content: '网站自有品牌与代码归 Tik Profiles Viewer 所有；TikTok 商标及创作者内容归各自权利人与 ByteDance Ltd. 所有。',
          },
        ],
      },
      {
        heading: '6. 第三方网络与接口',
        blocks: [
          {
            kind: 'p',
            content: '本服务从公开第三方网络获取信息，我们无法控制外部平台的可用性或变更。',
          },
        ],
      },
      {
        heading: '7. 免责保证',
        blocks: [
          {
            kind: 'p',
            content: '本服务按“现状”和“可用”基础提供，不作任何明示或默示的不间断或无错误保证。',
          },
        ],
      },
      {
        heading: '8. 责任限制',
        blocks: [
          {
            kind: 'p',
            content: '在法律允许范围内，网站运营方不对使用服务引起的间接损失或数据丢失承担责任。',
          },
        ],
      },
      {
        heading: '9. 服务与条款变更',
        blocks: [
          {
            kind: 'p',
            content: '我们可随时更新本条款或调整服务功能；继续使用即视为接受更新后的条款。',
          },
        ],
      },
      {
        heading: '10. 可分割性',
        blocks: [
          {
            kind: 'p',
            content: '若本条款中任何条文被认定无效，其余条文仍继续完全有效。',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: '隐私政策',
    subtitle: '以清晰直白的语言说明 Tik Profiles Viewer 如何保护隐私、处理服务器日志及说明广告 Cookie。',
    summary:
      'Tik Profiles Viewer 不要求注册、登录或提供个人信息。我们仅处理保障网站安全运行所需的临时技术日志。',
    metaDescription: '阅读 TikProfilesViewer.com 上 Tik Profiles Viewer 的隐私政策。',
    sections: [
      {
        heading: '1. 概述',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com 致力于让访客无需创建账号即可查看公开 TikTok 主页和保存公开媒体。',
          },
        ],
      },
      {
        heading: '2. 我们不收集的信息',
        blocks: [
          {
            kind: 'ul',
            items: [
              '不要求提供姓名、家庭住址或电话号码。',
              '绝不索取您的 TikTok 用户名、密码或私密令牌。',
              '不建立个人搜索记录或下载偏好档案。',
            ],
          },
        ],
      },
      {
        heading: '3. 临时服务器日志与联系邮件',
        blocks: [
          {
            kind: 'p',
            content: '边缘基础设施会短期记录安全日志（用于防滥用限流的 IP 地址、浏览器类型、请求页面与时间戳）并按期滚动清除。您发送邮件联系我们时，我们仅使用您的邮箱回复您的请求。',
          },
        ],
      },
      {
        heading: '4. Cookie 与浏览器存储',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '我们使用浏览器 LocalStorage 记住您选择的语言偏好。详情请参阅 ' },
              { type: 'link', text: 'Cookie 政策', href: '/cookie-policy' },
              { type: 'text', text: '。' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense 与广告 Cookie',
        blocks: [
          {
            kind: 'p',
            content: '为保持工具免费提供，我们可能通过 Google AdSense 及其合作方根据您的同意选择展示广告。',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'text', text: '您可随时访问 ' },
                { type: 'external', text: 'Google 广告设置', href: 'https://adssettings.google.com' },
                { type: 'text', text: ' 关闭个性化广告。' },
              ],
              [
                { type: 'text', text: '也可通过 ' },
                { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
                { type: 'text', text: ' 管理第三方广告 Cookie。' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. 第三方媒体分发网络',
        blocks: [
          {
            kind: 'p',
            content: '播放视频或下载文件时，浏览器直接从第三方公开 CDN 加载数据，不会经过我们的服务器中转。',
          },
        ],
      },
      {
        heading: '7. 数据保留与您的权利',
        blocks: [
          {
            kind: 'ul',
            items: [
              '可请求查阅、更正或删除您发送给我们的邮件记录。',
              '可随时在浏览器或 Google 设置中撤回广告 Cookie 同意。',
              '我们绝不向数据经纪商出售个人信息。',
            ],
          },
        ],
      },
      {
        heading: '8. 未满 13 周岁儿童',
        blocks: [
          {
            kind: 'p',
            content: '本网站面向普通大众，不会故意收集 13 岁以下儿童的个人信息。',
          },
        ],
      },
      {
        heading: '9. 运营方信息',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: '网站运营方', value: 'Tik Profiles Viewer Operations Team' },
              { label: '官方邮箱', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: '适用标准', value: '国际电子商务与公共网络访问标准' },
              { label: '生效日期', value: '2026年11月' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'Cookie 政策',
    subtitle: '清楚说明 TikProfilesViewer.com 上 Cookie 与本地浏览器存储的工作方式及控制方法。',
    summary:
      '本网站使用基础浏览器存储保存您的偏好并保障安全。展示广告时，Google AdSense 等合作伙伴可能会依据您的浏览器与同意设置放置 Cookie。',
    metaDescription: 'TikProfilesViewer.com 上 Tik Profiles Viewer 的 Cookie 政策。',
    sections: [
      {
        heading: '1. 什么是 Cookie 和本地存储？',
        blocks: [
          {
            kind: 'p',
            content: 'Cookie 是浏览器保存的小型文本文件；LocalStorage 与 SessionStorage 则直接在您的设备上保存偏好设置，无需登录账号。',
          },
        ],
      },
      {
        heading: '2. 本站使用的 Cookie 类别',
        blocks: [
          {
            kind: 'table',
            headers: ['类别', '用途', '保留期限'],
            rows: [
              ['严格必要', '保障页面路由、基础安全检查和受保护的管理会话正常运行。', '会话期间'],
              ['偏好设置 (LocalStorage)', '在您的设备上记住语言和界面显示设置。', '直至手动清除'],
              ['分析统计', '通过汇总数据衡量页面速度并排查技术故障。', '最长 12 个月'],
              ['广告 (Google AdSense)', '帮助 Google 及合作方展示广告并控制展示频次。', '依合作方规则'],
            ],
          },
        ],
      },
      {
        heading: '3. Google AdSense 广告选项',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '可在 ' },
              { type: 'external', text: 'Google Ads Settings', href: 'https://adssettings.google.com' },
              { type: 'text', text: ' 或 ' },
              { type: 'external', text: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/' },
              { type: 'text', text: ' 管理广告偏好。' },
            ],
          },
        ],
      },
      {
        heading: '4. 如何在浏览器中管理 Cookie',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Google Chrome：设置 > 隐私和安全 > 第三方 Cookie',
              'Apple Safari：设置 > 隐私与安全性 > 管理网站数据',
              'Mozilla Firefox：设置 > 隐私与安全 > Cookie 和网站数据',
              'Microsoft Edge：设置 > Cookie 和网站权限',
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: '更多详情请参阅我们的 ' },
              { type: 'link', text: '隐私政策', href: '/privacy-policy' },
              { type: 'text', text: '。' },
            ],
          },
        ],
      },
      {
        heading: '5. 政策更新',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '如有相关问题请联系 ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '。' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: '一般免责声明',
    subtitle: '关于信息准确性、数据估算与第三方平台限制的重要法律说明。',
    summary:
      '本网站展示的所有主页数据、粉丝数与视频指标均获取自公开接口，仅供参考，不保证实时准确性或绝对连续可用。',
    metaDescription: 'TikProfilesViewer.com 上 Tik Profiles Viewer 的一般与技术免责声明。',
    sections: [
      {
        heading: '1. 仅供参考用途',
        blocks: [
          {
            kind: 'p',
            content: '本站内容与工具仅用于一般信息查询、学习研究与个人资料归档，不构成专业投资或商业合作保证。',
          },
        ],
      },
      {
        heading: '2. 公开数据的准确性',
        blocks: [
          {
            kind: 'ul',
            items: [
              '指标可能存在缓存延迟或四舍五入。',
              '近期转为私密或停用的账号可能返回空数据。',
              '互动率与收益计算器结果属于基于行业基准的数学估算，并非审计财务数据。',
            ],
          },
        ],
      },
      {
        heading: '3. 独立声明',
        blocks: [
          {
            kind: 'p',
            content: 'Tik Profiles Viewer 是独立网页工具，与 TikTok、ByteDance Ltd. 或 Musical.ly 无任何关联或授权关系。',
          },
        ],
      },
      {
        heading: '4. 第三方内容与版权责任',
        blocks: [
          {
            kind: 'p',
            content: '所有视频、图片与音频的知识产权均归原作者所有，用户须自行遵守所在地区的版权法规。',
          },
        ],
      },
      {
        heading: '5. 风险自担条款',
        blocks: [
          {
            kind: 'p',
            content: '本服务按“现状”提供，不承诺永不中断或完全无误，使用风险由用户自行承担。',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: '法律声明',
    subtitle: 'TikProfilesViewer.com 的服务提供方信息、内容责任说明与官方联系方式。',
    summary: 'Tik Profiles Viewer 官方法律披露，涵盖服务性质、云端托管与官方联系途径。',
    metaDescription: 'TikProfilesViewer.com 上 Tik Profiles Viewer 的法律声明。',
    sections: [
      {
        heading: '1. 服务提供方信息',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: '服务名称', value: 'Tik Profiles Viewer' },
              { label: '官方域名', value: { type: 'external', text: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' } },
              { label: '服务性质', value: '免费公开社交媒体资料查看网页工具。' },
              { label: '技术支持邮箱', value: { type: 'email', email: 'support@tikprofilesviewer.com' } },
              { label: '法务与 DMCA', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
            ],
          },
        ],
      },
      {
        heading: '2. 技术托管与基础设施',
        blocks: [
          {
            kind: 'p',
            content: '部署于全球分布式云端主机及边缘内容分发网络（CDN）。',
          },
        ],
      },
      {
        heading: '3. 内容责任说明',
        blocks: [
          {
            kind: 'p',
            content: '本服务仅按需展示第三方平台已公开发布的信息，原发布者对其发布内容承担全部法律责任。',
          },
        ],
      },
      {
        heading: '4. 联系流程',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: '一般咨询：' }, { type: 'code', text: 'support@tikprofilesviewer.com' }],
              [{ type: 'strong', text: '版权与 DMCA：' }, { type: 'code', text: 'legal@tikprofilesviewer.com' }],
              [
                { type: 'strong', text: '内容移除请求：' },
                { type: 'text', text: '请通过我们的 ' },
                { type: 'link', text: '内容移除政策', href: '/content-removal-policy' },
                { type: 'text', text: ' 渠道提交。' },
              ],
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: '版权与 DMCA 政策',
    subtitle: '我们的知识产权原则与提交版权侵权通知的正式流程。',
    summary:
      'Tik Profiles Viewer 尊重创作者版权，不在自有服务器上托管媒体文件。如需请求从搜索索引中移除内容，请按以下 DMCA 流程提交。',
    metaDescription: 'TikProfilesViewer.com 上的版权与 DMCA 政策。',
    sections: [
      {
        heading: '1. 原则声明',
        blocks: [
          {
            kind: 'p',
            content: '我们尊重全球创作者与权利人的知识产权，并依据 DMCA（17 U.S.C. 512）及相关国际条约及时处理有效侵权通知。',
          },
        ],
      },
      {
        heading: '2. 技术架构（无文件托管）',
        blocks: [
          {
            kind: 'ul',
            items: [
              '本网站仅作为自动化索引与客户端播放器运行。',
              '不在我们的服务器上永久存储任何视频、音频或图片文件。',
              '当原发布者在 TikTok 删除视频或设为私密后，缓存刷新即无法再访问。',
            ],
          },
        ],
      },
      {
        heading: '3. 正式 DMCA 下架通知要件',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '请将书面通知发送至 ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '，并包含以下全部内容：' },
            ],
          },
          {
            kind: 'ol',
            items: [
              '权利人或授权代理人的手写或电子签名。',
              '被主张侵权的受版权保护作品清晰说明。',
              'TikProfilesViewer.com 或 TikTok 上的具体涉事 URL。',
              '足以联系您的姓名、地址、电话及官方邮箱。',
              '诚意声明：确认涉事使用未获版权人、代理人或法律授权。',
              '愿受伪证罪处罚的准确性与授权声明。',
            ],
          },
        ],
      },
      {
        heading: '4. 处理时效',
        blocks: [
          {
            kind: 'p',
            content: '收到合规通知后，我们通常在 24 至 48 个工作小时内审核并从索引中屏蔽相关 URL，并书面回复确认。',
          },
        ],
      },
      {
        heading: '5. 指定版权代理联系方式',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: '指定代理', value: 'Copyright & IP Compliance Officer' },
              { label: '邮箱地址', value: { type: 'email', email: 'legal@tikprofilesviewer.com' } },
              { label: '建议邮件主题', value: { type: 'code', text: '[DMCA Notice] - Copyright Claim - <Title/URL>' } },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'TikTok 独立性免责声明',
    subtitle: '关于本网站独立运营且与 ByteDance 或 TikTok 无公司隶属关系的明确声明。',
    summary:
      'Tik Profiles Viewer 是完全独立的网络平台，与 TikTok Inc.、ByteDance Ltd. 及其全球子公司均无所有权、授权、背书或赞助关系。',
    metaDescription: 'TikProfilesViewer.com 上关于与 TikTok 和 ByteDance 无关联的官方声明。',
    sections: [
      {
        heading: '1. 独立声明',
        blocks: [
          {
            kind: 'p',
            content: 'TikProfilesViewer.com 由独立开发者运营，与 TikTok Inc.、ByteDance Ltd. 或 Musical.ly 无任何关联。',
          },
        ],
      },
      {
        heading: '2. 商标归属',
        blocks: [
          {
            kind: 'p',
            content: '“TikTok”文字商标及音符标志均归 ByteDance Ltd. 专有，本站仅作指示性说明用途。',
          },
        ],
      },
      {
        heading: '3. TikTok 官方渠道',
        blocks: [
          {
            kind: 'ul',
            items: [
              [{ type: 'strong', text: '官方网站：' }, { type: 'code', text: 'https://www.tiktok.com' }],
              [{ type: 'strong', text: '官方新闻中心：' }, { type: 'code', text: 'https://newsroom.tiktok.com' }],
              [{ type: 'strong', text: '帮助中心：' }, { type: 'code', text: 'https://support.tiktok.com' }],
            ],
          },
        ],
      },
      {
        heading: '4. 联系我们',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '法务联系邮箱：' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '。' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: '公开内容政策',
    subtitle: '说明 Tik Profiles Viewer 如何仅识别并展示公开发布的社交媒体信息。',
    summary:
      '本网站仅访问创作者选择向公共互联网开放的内容，绝不绕过私密账号、年龄限制或安全防护屏障。',
    metaDescription: 'TikProfilesViewer.com 的公开内容访问政策。',
    sections: [
      {
        heading: '1. 公开可访问原则',
        blocks: [
          {
            kind: 'p',
            content: '当创作者将账号设为“公开”时，全球浏览器无需登录即可访问其公开资料与视频。本服务仅按需读取此类公开信息。',
          },
        ],
      },
      {
        heading: '2. 严格访问边界',
        blocks: [
          {
            kind: 'ul',
            items: [
              '私密账号：绝不访问或破解。',
              '已删除内容：缓存过期后即不可用。',
              '仅好友可见或私信内容：无法访问。',
              '不规避 DRM 或身份验证控制。',
            ],
          },
        ],
      },
      {
        heading: '3. 尊重创作者隐私选择',
        blocks: [
          {
            kind: 'ol',
            items: [
              '在官方 TikTok 应用中将账号设为“私密”即可立即阻止公开读取。',
              [
                { type: 'text', text: '或通过我们的 ' },
                { type: 'link', text: '内容移除政策', href: '/content-removal-policy' },
                { type: 'text', text: ' 提交屏蔽申请。' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. 联系方式',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '请联系：' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '。' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: '内容审查与移除政策',
    subtitle: '创作者、权利人与个人申请排除或移除内容的清晰快捷流程。',
    summary:
      '我们提供透明渠道，允许创作者与个人申请将其主页或视频标识从 Tik Profiles Viewer 搜索结果中排除。',
    metaDescription: 'TikProfilesViewer.com 的内容移除政策与申请指南。',
    sections: [
      {
        heading: '1. 公平移除承诺',
        blocks: [
          {
            kind: 'p',
            content: '虽然我们仅索引互联网公开内容，但仍尊重并受理正当的主页排除或视频屏蔽请求。',
          },
        ],
      },
      {
        heading: '2. 有效申请理由',
        blocks: [
          {
            kind: 'ul',
            items: [
              '公开账号所有者申请不再被本站检索。',
              [
                { type: 'text', text: '依据 ' },
                { type: 'link', text: '版权与 DMCA 政策', href: '/copyright-policy' },
                { type: 'text', text: ' 提交的版权投诉。' },
              ],
              '隐私与安全顾虑（未成年人或敏感个人资料泄露）。',
              '有效法院裁定或监管机构指令。',
            ],
          },
        ],
      },
      {
        heading: '3. 提交申请方式',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '请发送邮件至 ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '，提供：' },
            ],
          },
          {
            kind: 'ol',
            items: [
              'TikTok 用户名（@username）或具体视频链接。',
              '账号所有权验证信息。',
              '申请原因说明。',
              '您的姓名与确认邮箱。',
            ],
          },
        ],
      },
      {
        heading: '4. 处理时间',
        blocks: [
          {
            kind: 'p',
            content: '经核实的请求通常会在 24 至 48 个工作小时内加入系统排除列表。',
          },
        ],
      },
      {
        heading: '5. 重要技术说明',
        blocks: [
          {
            kind: 'p',
            content: '在本站排除主页仅阻止通过 TikProfilesViewer.com 访问，不会删除 TikTok 原平台上的视频；如需彻底删除，请在 TikTok 中操作。',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: '可接受使用政策',
    subtitle: 'TikProfilesViewer.com 所有访客须遵守的行为准则与禁止的技术行为。',
    summary:
      '本平台旨在支持合法、礼貌地浏览公开社交内容，严禁骚扰、自动化抓取、拒绝服务攻击与恶意行为。',
    metaDescription: 'TikProfilesViewer.com 的可接受使用政策。',
    sections: [
      {
        heading: '1. 目的与范围',
        blocks: [
          {
            kind: 'p',
            content: '本政策适用于所有与网页应用、接口及云端基础设施交互的用户与自动化系统。',
          },
        ],
      },
      {
        heading: '2. 禁止的个人行为',
        blocks: [
          {
            kind: 'ul',
            items: [
              '骚扰、网络霸凌、威胁或人肉搜索。',
              '冒充他人或虚假陈述身份。',
              '传播仇恨言论或煽动暴力。',
              '任何涉及剥削或虐待未成年人的内容（零容忍并立即向执法部门举报）。',
            ],
          },
        ],
      },
      {
        heading: '3. 禁止的技术行为',
        blocks: [
          {
            kind: 'ul',
            items: [
              '未经书面许可的高频自动化抓取或机器人采集。',
              'DoS/DDoS 流量攻击或恶意压力测试。',
              '漏洞探测或绕过安全认证。',
              '反编译或逆向工程后端路由机制。',
              '广告欺诈或制造虚假流量。',
            ],
          },
        ],
      },
      {
        heading: '4. 监控与执行',
        blocks: [
          {
            kind: 'p',
            content: '我们部署边缘防火墙与速率限制策略，有权不经提前通知封禁违规 IP。',
          },
        ],
      },
      {
        heading: '5. 举报滥用',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: '请发送至 ' },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '。' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: '安全政策',
    subtitle: '用于保护网络平台与用户的技术标准、加密协议与管理控制。',
    summary:
      'Tik Profiles Viewer 通过现代 HTTPS/TLS 加密、云端 DDoS 防护以及零个人数据存储机制保障访问安全。',
    metaDescription: 'TikProfilesViewer.com 上 Tik Profiles Viewer 的安全政策。',
    sections: [
      {
        heading: '1. 安全概述',
        blocks: [
          {
            kind: 'p',
            content: '我们采用纵深防御原则，结合传输加密、边界防护与客户端本地边界来守护系统安全。',
          },
        ],
      },
      {
        heading: '2. 传输层加密 (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content: '所有通信均采用 TLS 加密并启用 HSTS，防止中间人窃听或篡改。',
          },
        ],
      },
      {
        heading: '3. 云端边缘防护与 DDoS 缓解',
        blocks: [
          {
            kind: 'ul',
            items: [
              '在网络边缘节点抵御分布式拒绝服务攻击。',
              '通过 Web 应用防火墙 (WAF) 拦截异常请求。',
              '实施速率限制以防止恶意刷取。',
            ],
          },
        ],
      },
      {
        heading: '4. 最小攻击面与零个人存储',
        blocks: [
          {
            kind: 'ul',
            items: [
              '不运营存储访客密码的消费端账号数据库。',
              '不存储支付卡或财务信息。',
              '显示偏好仅保存在您的本地浏览器中。',
            ],
          },
        ],
      },
      {
        heading: '5. 持续漏洞管理',
        blocks: [
          {
            kind: 'p',
            content: '定期扫描和更新运行时依赖包以应对已知安全漏洞。',
          },
        ],
      },
      {
        heading: '6. 负责任的安全漏洞披露',
        blocks: [
          {
            kind: 'ol',
            items: [
              [{ type: 'text', text: '发送报告至 ' }, { type: 'strong', text: 'legal@tikprofilesviewer.com' }, { type: 'text', text: '，主题注明 ' }, { type: 'code', text: '[Security Vulnerability Report]' }],
              '附上可复现的步骤说明。',
              '在公开前给予我们合理时间修复。',
              '测试期间不得影响正常服务或访问他人数据。',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: '服务可用性政策',
    subtitle: '关于正常运行目标、计划维护及影响可用性的外部依赖说明。',
    summary:
      '我们致力于提供全天候稳定服务，但因依赖外部公开网络接口，可能出现非我们直接控制的短暂中断或限流。',
    metaDescription: 'TikProfilesViewer.com 的服务可用性政策。',
    sections: [
      {
        heading: '1. 可用性目标',
        blocks: [
          {
            kind: 'p',
            content: '我们采用分布式云部署和 CDN 力求实现高可用，但作为免费实用工具不提供带赔偿条款的 SLA。',
          },
        ],
      },
      {
        heading: '2. 外部依赖与限制',
        blocks: [
          {
            kind: 'ul',
            items: [
              '第三方公开网页或接口变更可能暂时影响解析，直至更新适配。',
              '全球流量高峰期可能触发外部限流。',
              '部分账号或视频可能受原平台地区政策限制。',
            ],
          },
        ],
      },
      {
        heading: '3. 计划维护',
        blocks: [
          {
            kind: 'p',
            content: '系统更新与维护通常安排在低流量时段以尽量减少停机影响。',
          },
        ],
      },
      {
        heading: '4. 不可抗力',
        blocks: [
          {
            kind: 'p',
            content: '对于电信运营商故障、海底光缆中断、供电故障或云服务不可抗力造成的延迟，我们不承担责任。',
          },
        ],
      },
      {
        heading: '5. 故障排查与支持',
        blocks: [
          {
            kind: 'ul',
            items: [
              '请确认用户名拼写正确且账号处于公开状态。',
              '遇到短暂限流时请稍候片刻重试。',
              [{ type: 'text', text: '若问题持续，请联系 ' }, { type: 'strong', text: 'support@tikprofilesviewer.com' }, { type: 'text', text: '。' }],
            ],
          },
        ],
      },
    ],
  },
};