// File: lib/i18n/legal-docs-eu.ts
import type { LegalSlugMap } from './legal-types';

const LAST_UPDATED_ISO = '2026-11-06T00:00:00.000Z';

export const FR_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'Conditions d’Utilisation',
    metaTitle: 'Conditions d’Utilisation',
    metaDescription: 'Conditions d’utilisation et règles applicables à Tik Profiles Viewer sur TikProfilesViewer.com.',
    subtitle: 'Les règles et conditions régissant l’accès et l’utilisation de Tik Profiles Viewer sur TikProfilesViewer.com.',
    summary:
      'En utilisant Tik Profiles Viewer, vous acceptez ces Conditions d’Utilisation. Notre service permet de consulter des profils publics et d’enregistrer des médias publics pour un usage personnel et non commercial.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Acceptation des Conditions',
        blocks: [
          {
            type: 'p',
            text: 'Bienvenue sur Tik Profiles Viewer (TikProfilesViewer.com). Ces Conditions d’Utilisation forment un accord contraignant entre vous et les opérateurs du site.',
          },
          {
            type: 'p',
            text: 'En visitant ce site ou en utilisant ses outils, vous acceptez ces conditions ainsi que notre Politique de Confidentialité, notre Politique de Cookies, notre Politique d’Utilisation Acceptable et notre Politique de Droits d’Auteur.',
          },
        ],
      },
      {
        heading: '2. Description du Service',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer est un outil web gratuit permettant de consulter les informations publiques du réseau TikTok. Les fonctionnalités incluent :',
          },
          {
            type: 'list',
            items: [
              'Affichage des photos de profil publiques, noms, biographies, abonnés, abonnements et mentions j’aime.',
              'Lecture de vidéos courtes publiques dans votre navigateur sans connexion.',
              'Enregistrement de vidéos HD (MP4), photos de diaporamas (JPG) et pistes audio (MP3) pour un usage personnel hors ligne.',
              'Utilisation de calculateurs gratuits pour le taux d’engagement et les estimations créateur.',
            ],
          },
          {
            type: 'p',
            text: 'Notre outil lit uniquement les données visibles publiquement sur internet. Nous n’accédons jamais aux comptes privés ou aux vidéos supprimées.',
          },
        ],
      },
      {
        heading: '3. Usage Personnel Autorisé',
        blocks: [
          {
            type: 'p',
            text: 'Vous disposez d’une licence personnelle, limitée et non exclusive pour un usage légal et non commercial. Vous vous engagez à ne pas revendre ni exploiter commercialement les fichiers téléchargés sans autorisation du titulaire des droits.',
          },
        ],
      },
      {
        heading: '4. Activités Interdites',
        blocks: [
          {
            type: 'list',
            items: [
              'Utiliser le site à des fins illicites, diffamatoires ou de harcèlement.',
              'Tenter de contourner nos contrôles de sécurité, limites de débit ou protections réseau.',
              'Exécuter des robots ou scripts automatisés surchargeant nos serveurs.',
              'Diffuser du contenu protégé par le droit d’auteur à des fins commerciales sans autorisation.',
              'Usurper l’identité d’un tiers ou prétendre être affilié à TikTok ou ByteDance.',
            ],
          },
        ],
      },
      {
        heading: '5. Propriété Intellectuelle',
        blocks: [
          {
            type: 'p',
            text: 'L’interface, le code logiciel et les textes créés par Tik Profiles Viewer appartiennent à Tik Profiles Viewer. Tous les logos TikTok, musiques et vidéos restent la propriété de leurs titulaires respectifs et de ByteDance Ltd.',
          },
        ],
      },
      {
        heading: '6. Réseaux Tiers & Responsabilité',
        blocks: [
          {
            type: 'p',
            text: 'Le site s’appuie sur des réseaux publics tiers dont nous ne contrôlons pas la disponibilité. Le service est fourni tel quel, sans garantie d’absence d’interruption. Nous pouvons mettre à jour ces conditions à tout moment.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'Politique de Confidentialité',
    metaTitle: 'Politique de Confidentialité',
    metaDescription: 'Consultez la Politique de Confidentialité de Tik Profiles Viewer sur TikProfilesViewer.com.',
    subtitle: 'Comment Tik Profiles Viewer protège votre vie privée, traite les journaux techniques temporaires et explique les cookies publicitaires.',
    summary:
      'Tik Profiles Viewer ne demande ni inscription, ni connexion, ni données personnelles. Seuls des journaux techniques temporaires sont traités pour sécuriser le site, et vous contrôlez vos préférences de cookies.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Aperçu Général',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer (TikProfilesViewer.com) permet de consulter des profils TikTok publics sans créer de compte. Cette politique explique quelles données techniques limitées sont traitées et comment gérer vos choix.',
          },
        ],
      },
      {
        heading: '2. Données que Nous ne Collectons Pas',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Identité Personnelle :', text: 'Nous ne demandons ni nom, ni adresse postale, ni téléphone.' },
              { lead: 'Identifiants TikTok :', text: 'Nous ne demandons jamais votre mot de passe ou jeton privé TikTok.' },
              { lead: 'Historique Personnel :', text: 'Nous ne créons pas de profil publicitaire sur les créateurs que vous consultez.' },
            ],
          },
        ],
      },
      {
        heading: '3. Journaux Techniques Temporaires & E-mails',
        blocks: [
          {
            type: 'p',
            text: 'Nos serveurs conservent des journaux techniques temporaires pour protéger le site contre le trafic automatisé (adresse IP purgée régulièrement, navigateur, appareil, page demandée et code HTTP). Les e-mails envoyés au support servent uniquement à vous répondre.',
          },
        ],
      },
      {
        heading: '4. Cookies et Stockage Local',
        blocks: [
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Le stockage local du navigateur mémorise votre langue et vos préférences simples. Voir notre ' },
              { type: 'link', label: 'Politique de Cookies', href: '/cookie-policy' },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense et Publicité',
        blocks: [
          {
            type: 'p',
            text: 'Pour financer le service gratuit, nous pouvons afficher des annonces via Google AdSense et des partenaires agréés.',
          },
          {
            type: 'list',
            items: [
              'Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces selon vos visites précédentes.',
              'Google diffuse des annonces personnalisées ou non personnalisées selon votre consentement et votre région.',
              {
                lead: 'Gérer les annonces Google :',
                text: 'Désactivez la personnalisation sur ',
                link: { label: 'Paramètres des annonces Google', href: 'https://adssettings.google.com', external: true },
                suffix: '.',
              },
              {
                lead: 'Choix tiers :',
                text: 'Gérez vos préférences sur ',
                link: { label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
                suffix: '.',
              },
            ],
          },
        ],
      },
      {
        heading: '6. Chargement Direct & Droits des Utilisateurs',
        blocks: [
          {
            type: 'p',
            text: 'Les vidéos et images se chargent directement depuis les réseaux publics vers votre navigateur. Vous pouvez demander la suppression de vos e-mails envoyés ou effacer vos cookies à tout moment. Le site ne s’adresse pas aux enfants de moins de 13 ans et ne vend aucune donnée personnelle.',
          },
          {
            type: 'callout',
            rows: [
              { label: 'Opérateur du site', value: 'Équipe Tik Profiles Viewer' },
              { label: 'Contact officiel', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Date d’effet', value: 'Novembre 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Politique de Cookies',
    metaTitle: 'Politique de Cookies',
    metaDescription: 'Politique de cookies et stockage local pour TikProfilesViewer.com.',
    subtitle: 'Informations simples sur l’usage des cookies et du stockage navigateur sur TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer utilise le stockage local pour retenir vos préférences et sécuriser le site. Si des publicités sont affichées, des partenaires comme Google AdSense peuvent placer des cookies selon votre consentement.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Que Sont les Cookies et le Stockage Local ?',
        blocks: [
          {
            type: 'p',
            text: 'Les cookies sont de petits fichiers texte enregistrés sur votre appareil. Les navigateurs proposent aussi LocalStorage et SessionStorage pour conserver des réglages simples sans compte.',
          },
        ],
      },
      {
        heading: '2. Catégories Utilisées sur ce Site',
        blocks: [
          {
            type: 'table',
            headers: ['Catégorie', 'Finalité', 'Durée'],
            rows: [
              ['Strictement nécessaires', 'Assure le routage, la sécurité de base et les sessions admin autorisées.', 'Session'],
              ['Préférences (LocalStorage)', 'Mémorise la langue choisie et les réglages sur votre appareil.', 'Jusqu’à suppression'],
              ['Analytique', 'Mesure la vitesse des pages et corrige les erreurs techniques.', 'Jusqu’à 12 mois'],
              ['Publicité (Google AdSense)', 'Affiche les annonces et limite la répétition selon votre choix.', 'Selon partenaire'],
            ],
          },
        ],
      },
      {
        heading: '3. Contrôle dans Votre Navigateur',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Chrome :', text: 'Paramètres > Confidentialité et sécurité > Cookies tiers' },
              { lead: 'Safari :', text: 'Réglages > Confidentialité > Gérer les données de sites web' },
              { lead: 'Firefox :', text: 'Paramètres > Vie privée et sécurité > Cookies et données' },
              { lead: 'Edge :', text: 'Paramètres > Cookies et autorisations de site' },
            ],
          },
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Pour toute question sur les cookies : ' },
              { type: 'link', label: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { type: 'text', value: '. Consultez aussi notre ' },
              { type: 'link', label: 'Politique de Confidentialité', href: '/privacy-policy' },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'Avertissement Général',
    metaTitle: 'Avertissement Général',
    metaDescription: 'Avertissement général et technique pour TikProfilesViewer.com.',
    subtitle: 'Précisions importantes sur l’exactitude des données, les estimations et les limites externes.',
    summary:
      'Toutes les données de profils et statistiques affichées proviennent de sources publiques à titre informatif uniquement, sans garantie d’exactitude en temps réel.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Usage Informatif Uniquement',
        blocks: [
          {
            type: 'p',
            text: 'Les données et outils sur TikProfilesViewer.com sont fournis uniquement à titre d’information générale et d’archivage personnel, sans valeur de conseil financier ou marketing.',
          },
        ],
      },
      {
        heading: '2. Fiabilité des Données Publiques',
        blocks: [
          {
            type: 'list',
            items: [
              'Les compteurs d’abonnés ou de vues peuvent présenter un léger délai ou arrondi.',
              'Les comptes passés en privé peuvent renvoyer des résultats vides ou mis en cache.',
              'Les calculateurs d’engagement et de revenus fournissent des estimations mathématiques indicatives.',
            ],
          },
        ],
      },
      {
        heading: '3. Indépendance & Contenus Tiers',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer est indépendant de TikTok et ByteDance Ltd. Les droits des vidéos, images et musiques restent la propriété exclusive de leurs auteurs. L’utilisation du site se fait sous votre propre responsabilité.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'Mentions Légales',
    metaTitle: 'Mentions Légales',
    metaDescription: 'Mentions légales et coordonnées officielles de TikProfilesViewer.com.',
    subtitle: 'Identification de l’éditeur, hébergement technique et contacts officiels.',
    summary:
      'Mentions légales officielles de Tik Profiles Viewer précisant l’identité du service, l’hébergement cloud et les voies de contact.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Identification du Service',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Nom du service', value: 'Tik Profiles Viewer' },
              { label: 'Domaine officiel', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: 'Support', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: 'Légal & DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
        ],
      },
      {
        heading: '2. Hébergement & Responsabilité Éditoriale',
        blocks: [
          {
            type: 'p',
            text: 'Le site est hébergé sur une infrastructure cloud distribuée et des réseaux CDN certifiés ISO/IEC 27001 en Amérique du Nord et en Europe. Nous n’éditons ni n’hébergeons les vidéos publiques des créateurs.',
          },
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Pour demander une exclusion de profil, consultez notre ' },
              { type: 'link', label: 'Politique de Suppression', href: '/content-removal-policy' },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'Politique de Droits d’Auteur & DMCA',
    metaTitle: 'Politique de Droits d’Auteur & DMCA',
    metaDescription: 'Procédure officielle de notification DMCA sur TikProfilesViewer.com.',
    subtitle: 'Respect des créateurs et procédure de demande de retrait d’indexation.',
    summary:
      'Tik Profiles Viewer respecte les droits d’auteur et n’héberge aucun fichier média sur ses serveurs. Les ayants droit peuvent demander l’exclusion de liens via la procédure DMCA.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Aucun Hébergement Média',
        blocks: [
          {
            type: 'p',
            text: 'Nous agissons comme un index de recherche et lecteur navigateur. Aucun fichier vidéo, audio ou photo n’est stocké sur nos serveurs.',
          },
        ],
      },
      {
        heading: '2. Envoyer une Notification DMCA',
        blocks: [
          {
            type: 'p',
            text: 'Envoyez un e-mail à legal@tikprofilesviewer.com incluant :',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Votre signature physique ou électronique.',
              'La description précise de l’œuvre protégée.',
              'Les URL exactes concernées.',
              'Vos coordonnées complètes (nom, adresse, téléphone, e-mail).',
              'Une déclaration de bonne foi et d’exactitude sous peine de parjure.',
            ],
          },
          {
            type: 'callout',
            rows: [
              { label: 'Agent désigné', value: 'Responsable Conformité & Propriété Intellectuelle' },
              { label: 'E-mail', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Objet suggéré', value: '[DMCA Notice] - Copyright Claim - <URL>', code: true },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'Avis d’Indépendance TikTok',
    metaTitle: 'Avis d’Indépendance TikTok',
    metaDescription: 'Déclaration confirmant l’absence de lien entre Tik Profiles Viewer et TikTok / ByteDance.',
    subtitle: 'Divulgation claire de notre indépendance vis-à-vis de TikTok Inc. et ByteDance Ltd.',
    summary:
      'Tik Profiles Viewer est un site indépendant qui n’est ni détenu, ni approuvé, ni sponsorisé, ni affilié à TikTok Inc. ou ByteDance Ltd.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Indépendance Complète',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer (TikProfilesViewer.com) est maintenu par des développeurs indépendants sans lien commercial avec TikTok Inc., ByteDance Ltd. ou Musical.ly. La marque TikTok appartient exclusivement à ByteDance Ltd.',
          },
        ],
      },
      {
        heading: '2. Canaux Officiels TikTok',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Site officiel', value: 'https://www.tiktok.com', href: 'https://www.tiktok.com' },
              { label: 'Actualités', value: 'https://newsroom.tiktok.com', href: 'https://newsroom.tiktok.com' },
              { label: 'Assistance officielle', value: 'https://support.tiktok.com', href: 'https://support.tiktok.com' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'Politique de Contenu Public',
    metaTitle: 'Politique de Contenu Public',
    metaDescription: 'Comment Tik Profiles Viewer affiche uniquement des contenus accessibles publiquement.',
    subtitle: 'Accès strictement limité aux données publiques sans contournement de confidentialité.',
    summary:
      'Tik Profiles Viewer n’interagit qu’avec les contenus publiés en mode Public et ne contourne jamais les comptes privés ou les protections techniques.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Données Publiques Uniquement',
        blocks: [
          {
            type: 'list',
            items: [
              'Les comptes privés ne sont jamais accessibles ni affichés.',
              'Les vidéos supprimées disparaissent dès l’expiration du cache public.',
              'Aucun contournement de mot de passe ou de contrôle d’accès n’est effectué.',
            ],
          },
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Un créateur peut passer son compte en privé sur TikTok ou demander une exclusion via notre ' },
              { type: 'link', label: 'Politique de Suppression', href: '/content-removal-policy' },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'Politique de Révision & Suppression',
    metaTitle: 'Politique de Révision & Suppression',
    metaDescription: 'Procédure pour demander l’exclusion d’un profil sur TikProfilesViewer.com.',
    subtitle: 'Procédure claire pour les créateurs souhaitant exclure leur profil ou vidéo.',
    summary:
      'Les créateurs et ayants droit peuvent demander à exclure leur pseudo ou identifiant vidéo des résultats de recherche sur TikProfilesViewer.com.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Comment Soumettre une Demande',
        blocks: [
          {
            type: 'p',
            text: 'Écrivez à legal@tikprofilesviewer.com avec votre @pseudo ou URL exacte, une preuve de propriété (e-mail de votre bio ou code temporaire dans la bio) et le motif. Les demandes vérifiées sont traitées sous 24 à 48 heures ouvrées.',
          },
          {
            type: 'p',
            text: 'Remarque : l’exclusion bloque l’affichage sur TikProfilesViewer.com uniquement. Pour supprimer une vidéo d’internet, supprimez-la directement sur TikTok.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'Politique d’Utilisation Acceptable',
    metaTitle: 'Politique d’Utilisation Acceptable',
    metaDescription: 'Règles de conduite et interdiction du scraping sur TikProfilesViewer.com.',
    subtitle: 'Comportements et pratiques techniques interdits sur TikProfilesViewer.com.',
    summary:
      'Le site est destiné à une consultation légale et respectueuse. Le harcèlement, le scraping automatisé, les attaques DDoS et la fraude publicitaire sont strictement interdits.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Pratiques Interdites',
        blocks: [
          {
            type: 'list',
            items: [
              'Harcèlement, usurpation d’identité, discours haineux ou exploitation de mineurs.',
              'Scraping automatisé par robots ou navigateurs headless.',
              'Surcharge réseau (DoS/DDoS), scan de vulnérabilités ou fraude publicitaire.',
            ],
          },
          {
            type: 'p',
            text: 'Signalez tout abus à legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'Politique de Sécurité',
    metaTitle: 'Politique de Sécurité',
    metaDescription: 'Chiffrement TLS, protection cloud et signalement responsable sur TikProfilesViewer.com.',
    subtitle: 'Normes de chiffrement et divulgation responsable des vulnérabilités.',
    summary:
      'Tik Profiles Viewer protège les visiteurs grâce au chiffrement TLS, aux pare-feux cloud et à l’absence de base de données de comptes personnels.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Protections & Signalement',
        blocks: [
          {
            type: 'list',
            items: [
              'Chiffrement HTTPS/TLS 1.2 et 1.3 avec HSTS.',
              'Protection cloud anti-DDoS, en-têtes CSP stricts et limitation de débit sur les API.',
              'Signalez toute faille à legal@tikprofilesviewer.com avec l’objet [Security Vulnerability Report].',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'Politique de Disponibilité',
    metaTitle: 'Politique de Disponibilité',
    metaDescription: 'Disponibilité du service, maintenance et dépendances externes sur TikProfilesViewer.com.',
    subtitle: 'Objectifs de disponibilité, mises à jour et limites liées aux réseaux tiers.',
    summary:
      'Nous visons une disponibilité continue 24/7. En raison de la dépendance aux réseaux publics externes, des ralentissements temporaires peuvent survenir.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Disponibilité & Dépannage',
        blocks: [
          {
            type: 'list',
            items: [
              'En tant qu’outil gratuit, aucun accord SLA financier n’est fourni.',
              'Les changements de format ou limites de débit externes peuvent affecter temporairement les recherches.',
              'Vérifiez que le compte est public et réessayez après quelques instants, ou écrivez à support@tikprofilesviewer.com.',
            ],
          },
        ],
      },
    ],
  },
};

export const ES_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'Términos de Servicio',
    metaTitle: 'Términos de Servicio',
    metaDescription: 'Términos de Servicio y reglas de uso de Tik Profiles Viewer en TikProfilesViewer.com.',
    subtitle: 'Términos y condiciones vinculantes para visitar y usar Tik Profiles Viewer en TikProfilesViewer.com.',
    summary:
      'Al usar Tik Profiles Viewer aceptas estos Términos de Servicio. Nuestra herramienta permite ver perfiles públicos y guardar medios públicos para uso personal y no comercial.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Aceptación de los Términos',
        blocks: [
          {
            type: 'p',
            text: 'Bienvenido a Tik Profiles Viewer en TikProfilesViewer.com. Al acceder al sitio aceptas cumplir estos Términos de Servicio junto con nuestras políticas de Privacidad, Cookies, Uso Aceptable y Derechos de Autor.',
          },
        ],
      },
      {
        heading: '2. Descripción del Servicio',
        blocks: [
          {
            type: 'list',
            items: [
              'Visualización de avatares, biografías, seguidores, seguidos y me gusta públicos.',
              'Reproducción de videos cortos públicos en el navegador sin iniciar sesión.',
              'Guardado de videos HD (MP4), fotos de carruseles (JPG) y audio (MP3) para uso personal.',
              'Calculadoras gratuitas de tasa de engagement y métricas estimadas.',
            ],
          },
        ],
      },
      {
        heading: '3. Uso Permitido y Prohibiciones',
        blocks: [
          {
            type: 'p',
            text: 'El servicio se ofrece únicamente para uso personal no comercial. Queda prohibido el uso de bots o scrapers automatizados, el acoso, la evasión de límites de seguridad y la redistribución comercial sin permiso del titular.',
          },
        ],
      },
      {
        heading: '4. Propiedad Intelectual y Responsabilidad',
        blocks: [
          {
            type: 'p',
            text: 'Todos los derechos de las marcas y videos de TikTok pertenecen a sus autores y a ByteDance Ltd. El servicio se ofrece tal cual, sin garantías de disponibilidad continua.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'Política de Privacidad',
    metaTitle: 'Política de Privacidad',
    metaDescription: 'Lee la Política de Privacidad de Tik Profiles Viewer en TikProfilesViewer.com.',
    subtitle: 'Cómo protegemos tu privacidad, tratamos registros técnicos temporales y explicamos las cookies publicitarias.',
    summary:
      'Tik Profiles Viewer no te pide registro, inicio de sesión ni datos personales. Solo procesamos registros técnicos temporales para proteger el sitio y tú controlas tus cookies.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Datos que No Recopilamos',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Identidad personal:', text: 'No solicitamos nombre, dirección ni teléfono.' },
              { lead: 'Cuentas de TikTok:', text: 'Nunca pedimos tu usuario ni contraseña.' },
              { lead: 'Perfiles de búsqueda:', text: 'No creamos historiales personales de tus consultas.' },
            ],
          },
        ],
      },
      {
        heading: '2. Registros Temporales y Correo de Soporte',
        blocks: [
          {
            type: 'p',
            text: 'Los servidores generan registros técnicos breves (IP purgada periódicamente, navegador, dispositivo y ruta) para seguridad y control de bots. Los correos enviados a soporte se usan solo para responderte.',
          },
        ],
      },
      {
        heading: '3. Cookies y Google AdSense',
        blocks: [
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Usamos almacenamiento local para guardar tu idioma. Consulta nuestra ' },
              { type: 'link', label: 'Política de Cookies', href: '/cookie-policy' },
              { type: 'text', value: '. Si hay anuncios activos, Google y socios aprobados pueden usar cookies según tu consentimiento. Puedes desactivar los anuncios personalizados en ' },
              { type: 'link', label: 'Configuración de anuncios de Google', href: 'https://adssettings.google.com', external: true },
              { type: 'text', value: ' o en ' },
              { type: 'link', label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. Carga Directa y Derechos',
        blocks: [
          {
            type: 'p',
            text: 'Los medios cargan directamente en tu navegador desde redes públicas. No vendemos datos personales y el sitio no está dirigido a menores de 13 años.',
          },
          {
            type: 'callout',
            rows: [
              { label: 'Operador', value: 'Equipo de Tik Profiles Viewer' },
              { label: 'Contacto oficial', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Vigencia', value: 'Noviembre de 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Política de Cookies',
    metaTitle: 'Política de Cookies',
    metaDescription: 'Política de Cookies para Tik Profiles Viewer en TikProfilesViewer.com.',
    subtitle: 'Información clara sobre cómo funcionan las cookies y el almacenamiento local en TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer usa almacenamiento básico del navegador para recordar preferencias y proteger el sitio. Si se muestran anuncios, socios como Google AdSense pueden usar cookies según tu consentimiento.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Categorías de Almacenamiento',
        blocks: [
          {
            type: 'table',
            headers: ['Categoría', 'Propósito', 'Retención'],
            rows: [
              ['Estrictamente necesarias', 'Mantiene rutas, controles de seguridad y sesiones admin autorizadas.', 'Sesión'],
              ['Preferencias (LocalStorage)', 'Recuerda tu idioma y ajustes en tu dispositivo.', 'Hasta borrar'],
              ['Analítica', 'Mide velocidad y corrige errores técnicos agregados.', 'Hasta 12 meses'],
              ['Publicidad (Google AdSense)', 'Muestra anuncios y limita repeticiones según tu consentimiento.', 'Según socio'],
            ],
          },
        ],
      },
      {
        heading: '2. Control en tu Navegador',
        blocks: [
          {
            type: 'list',
            items: [
              'Chrome: Configuración > Privacidad y seguridad > Cookies de terceros',
              'Safari: Ajustes > Privacidad > Gestionar datos de sitios web',
              'Firefox: Ajustes > Privacidad y seguridad > Cookies y datos del sitio',
              'Edge: Configuración > Cookies y permisos del sitio',
            ],
          },
          {
            type: 'p',
            text: 'Para consultas sobre cookies escribe a legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'Descargo General de Responsabilidad',
    metaTitle: 'Descargo General de Responsabilidad',
    metaDescription: 'Descargo general y técnico para TikProfilesViewer.com.',
    subtitle: 'Aclaraciones sobre exactitud de métricas, estimaciones y plataformas externas.',
    summary:
      'Los datos de perfiles y estadísticas se obtienen de puntos públicos solo con fines informativos, sin garantía de exactitud en tiempo real.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Uso Informativo e Independencia',
        blocks: [
          {
            type: 'p',
            text: 'La información en TikProfilesViewer.com es solo informativa y educativa. Los cálculos de ingresos y engagement son estimaciones matemáticas. No estamos afiliados con TikTok ni ByteDance Ltd. Cada usuario usa el sitio bajo su propia responsabilidad.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'Aviso Legal',
    metaTitle: 'Aviso Legal',
    metaDescription: 'Aviso legal y datos del operador de TikProfilesViewer.com.',
    subtitle: 'Identificación del proveedor, alojamiento técnico y contacto oficial.',
    summary:
      'Aviso legal oficial de Tik Profiles Viewer con datos de operación, alojamiento cloud y canales de contacto.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Datos del Proveedor',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Nombre del servicio', value: 'Tik Profiles Viewer' },
              { label: 'Dominio oficial', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: 'Soporte', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: 'Legal y DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
          {
            type: 'p',
            text: 'El servicio opera sobre infraestructura cloud distribuida certificada ISO/IEC 27001 y no edita ni aloja videos de terceros.',
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'Política de Derechos de Autor y DMCA',
    metaTitle: 'Política de Derechos de Autor y DMCA',
    metaDescription: 'Procedimiento oficial DMCA para Tik Profiles Viewer en TikProfilesViewer.com.',
    subtitle: 'Respeto a los creadores y pasos formales para avisos de infracción.',
    summary:
      'Tik Profiles Viewer respeta la propiedad intelectual y no almacena archivos multimedia en sus servidores. Los titulares pueden pedir exclusión siguiendo la guía DMCA.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Cómo Enviar un Aviso DMCA',
        blocks: [
          {
            type: 'p',
            text: 'Envía un correo a legal@tikprofilesviewer.com con firma, descripción de la obra, URL exactas, datos de contacto y declaración de buena fe y exactitud. Respondemos en 24 a 48 horas hábiles.',
          },
          {
            type: 'callout',
            rows: [
              { label: 'Agente designado', value: 'Oficial de Cumplimiento y Copyright' },
              { label: 'Correo', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Asunto sugerido', value: '[DMCA Notice] - Copyright Claim - <URL>', code: true },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'Aviso de Independencia de TikTok',
    metaTitle: 'Aviso de Independencia de TikTok',
    metaDescription: 'Declaración de independencia total respecto a TikTok Inc. y ByteDance Ltd.',
    subtitle: 'Declaración transparente sobre nuestra independencia operativa frente a TikTok y ByteDance.',
    summary:
      'Tik Profiles Viewer es un servicio web independiente y no pertenece ni está respaldado por TikTok Inc. ni ByteDance Ltd.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Declaración de Independencia',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer no mantiene vínculo corporativo alguno con TikTok Inc. o ByteDance Ltd. Las marcas mencionadas pertenecen a sus propietarios y se citan solo de forma descriptiva.',
          },
          {
            type: 'callout',
            rows: [
              { label: 'Sitio oficial TikTok', value: 'https://www.tiktok.com', href: 'https://www.tiktok.com' },
              { label: 'Soporte oficial', value: 'https://support.tiktok.com', href: 'https://support.tiktok.com' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'Política de Contenido Público',
    metaTitle: 'Política de Contenido Público',
    metaDescription: 'Cómo Tik Profiles Viewer muestra solo contenido público sin evadir controles de privacidad.',
    subtitle: 'Acceso exclusivo a contenido configurado como público en internet.',
    summary:
      'Tik Profiles Viewer trabaja únicamente con contenido público y nunca accede a cuentas privadas ni evade barreras de autenticación.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Límites Estrictos de Acceso',
        blocks: [
          {
            type: 'list',
            items: [
              'Cuentas privadas y mensajes directos nunca son accesibles.',
              'Videos eliminados dejan de mostrarse al actualizarse la caché.',
              {
                text: 'Cualquier creador puede pedir exclusión mediante nuestra ',
                link: { label: 'Política de Eliminación', href: '/content-removal-policy' },
                suffix: '.',
              },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'Política de Revisión y Eliminación',
    metaTitle: 'Política de Revisión y Eliminación',
    metaDescription: 'Procedimiento para solicitar la exclusión de un perfil en TikProfilesViewer.com.',
    subtitle: 'Pasos sencillos para que creadores soliciten la exclusión de su perfil.',
    summary:
      'Ofrecemos un canal abierto para que creadores y titulares soliciten excluir su usuario o videos de los resultados en TikProfilesViewer.com.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Cómo Solicitar la Exclusión',
        blocks: [
          {
            type: 'p',
            text: 'Envía tu @usuario o URL a legal@tikprofilesviewer.com con prueba de titularidad (correo en tu bio o código temporal). Procesamos las solicitudes verificadas en 24 a 48 horas hábiles. Esto bloquea el acceso en TikProfilesViewer.com sin borrar videos en TikTok.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'Política de Uso Aceptable',
    metaTitle: 'Política de Uso Aceptable',
    metaDescription: 'Reglas de conducta y prohibición de scraping en TikProfilesViewer.com.',
    subtitle: 'Conductas personales y prácticas técnicas prohibidas en TikProfilesViewer.com.',
    summary:
      'El servicio es para uso respetuoso y legal. Prohibimos el acoso, el scraping automatizado, ataques de denegación de servicio y fraude publicitario.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Actividades Prohibidas',
        blocks: [
          {
            type: 'list',
            items: [
              'Acoso, suplantación, discurso de odio o explotación de menores.',
              'Extracción masiva automatizada con bots o navegadores headless.',
              'Pruebas de vulnerabilidad no autorizadas, tráfico DDoS o clics fraudulentos.',
            ],
          },
          {
            type: 'p',
            text: 'Reporta abusos a legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'Política de Seguridad',
    metaTitle: 'Política de Seguridad',
    metaDescription: 'Política de seguridad, cifrado TLS y reporte responsable en TikProfilesViewer.com.',
    subtitle: 'Protecciones técnicas, cifrado y pautas de divulgación responsable.',
    summary:
      'Protegemos a los visitantes mediante cifrado TLS, firewalls en la nube, limitación de tasa en APIs y cero bases de cuentas personales.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Medidas y Reporte Responsable',
        blocks: [
          {
            type: 'list',
            items: [
              'Cifrado HTTPS/TLS 1.2 y 1.3 con HSTS y encabezados CSP.',
              'Sin almacenamiento de contraseñas ni tarjetas de pago.',
              'Reporta fallos de seguridad a legal@tikprofilesviewer.com con el asunto [Security Vulnerability Report].',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'Política de Disponibilidad',
    metaTitle: 'Política de Disponibilidad',
    metaDescription: 'Disponibilidad del servicio y factores externos en TikProfilesViewer.com.',
    subtitle: 'Objetivos de tiempo activo, mantenimiento y límites externos.',
    summary:
      'Buscamos disponibilidad 24/7, aunque al depender de redes públicas externas pueden producirse interrupciones o límites temporales.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Disponibilidad y Soporte',
        blocks: [
          {
            type: 'p',
            text: 'Como herramienta gratuita no ofrecemos SLA financiero. Si una consulta falla temporalmente, verifica que la cuenta sea pública, espera un momento y reintenta, o escribe a support@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },
};

export const DE_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'Nutzungsbedingungen',
    metaTitle: 'Nutzungsbedingungen',
    metaDescription: 'Nutzungsbedingungen für Tik Profiles Viewer auf TikProfilesViewer.com.',
    subtitle: 'Verbindliche Bedingungen für den Besuch und die Nutzung von TikProfilesViewer.com.',
    summary:
      'Mit der Nutzung von Tik Profiles Viewer stimmst du diesen Nutzungsbedingungen zu. Unser Tool erlaubt das Ansehen öffentlicher Profile und Speichern öffentlicher Medien für den privaten, nicht-kommerziellen Gebrauch.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Geltungsbereich & Dienstbeschreibung',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer (TikProfilesViewer.com) ist ein kostenloses Web-Tool zum Ansehen öffentlich zugänglicher TikTok-Profile, Videos, Diashow-Fotos und Audiospuren im Browser ohne Login. Private Konten werden nicht abgerufen.',
          },
        ],
      },
      {
        heading: '2. Erlaubte Nutzung & Verbote',
        blocks: [
          {
            type: 'list',
            items: [
              'Nur für persönliche, rechtmäßige und nicht-kommerzielle Zwecke erlaubt.',
              'Keine automatisierten Bots, Scraper, DDoS-Angriffe oder Umgehung von Sicherheitsgrenzen.',
              'Alle Marken und Medienrechte verbleiben bei den jeweiligen Urhebern und ByteDance Ltd.',
              'Der Dienst wird wie besehen ohne Gewährleistung bereitgestellt.',
            ],
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'Datenschutzerklärung',
    metaTitle: 'Datenschutzerklärung',
    metaDescription: 'Datenschutzerklärung von Tik Profiles Viewer auf TikProfilesViewer.com.',
    subtitle: 'Wie wir deine Privatsphäre schützen, temporäre Serverprotokolle verarbeiten und Werbe-Cookies erklären.',
    summary:
      'Tik Profiles Viewer verlangt keine Registrierung, keinen Login und keine persönlichen Daten. Es fallen nur kurzfristige technische Sicherheitsprotokolle an, und du steuerst deine Cookie-Auswahl.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Keine Erhebung persönlicher Kontodaten',
        blocks: [
          {
            type: 'p',
            text: 'Wir fragen weder nach Namen, Adressen, Telefonnummern noch nach TikTok-Passwörtern und erstellen keine persönlichen Suchprofile. Edge-Server speichern lediglich kurzfristige technische Logs (regelmäßig gelöschte IP, Browser, angefragte Seite) zum Schutz vor Missbrauch.',
          },
        ],
      },
      {
        heading: '2. Cookies & Google AdSense',
        blocks: [
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Lokaler Speicher merkt sich deine Sprache. Details stehen in der ' },
              { type: 'link', label: 'Cookie-Richtlinie', href: '/cookie-policy' },
              { type: 'text', value: '. Bei aktiven Anzeigen nutzen Google und Partner Cookies je nach deiner Einwilligung. Personalisierte Werbung kannst du unter ' },
              { type: 'link', label: 'Google-Anzeigeneinstellungen', href: 'https://adssettings.google.com', external: true },
              { type: 'text', value: ' oder ' },
              { type: 'link', label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
              { type: 'text', value: ' deaktivieren.' },
            ],
          },
          {
            type: 'callout',
            rows: [
              { label: 'Betreiber', value: 'Tik Profiles Viewer Operations Team' },
              { label: 'Kontakt', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Stand', value: 'November 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Cookie-Richtlinie',
    metaTitle: 'Cookie-Richtlinie',
    metaDescription: 'Cookie-Richtlinie für Tik Profiles Viewer auf TikProfilesViewer.com.',
    subtitle: 'Klare Informationen über Cookies und lokalen Browserspeicher auf TikProfilesViewer.com.',
    summary:
      'Wir nutzen einfachen Browserspeicher für Einstellungen und Sicherheit. Wenn Anzeigen aktiv sind, setzen Partner wie Google AdSense Cookies je nach Einwilligung.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Speicher-Kategorien',
        blocks: [
          {
            type: 'table',
            headers: ['Kategorie', 'Zweck', 'Speicherdauer'],
            rows: [
              ['Unbedingt erforderlich', 'Sichert Routing, Schutzprüfungen und autorisierte Admin-Sitzungen.', 'Sitzung'],
              ['Präferenzen (LocalStorage)', 'Merkt sich Sprache und Anzeige auf deinem Gerät.', 'Bis zum Löschen'],
              ['Analyse', 'Misst Ladezeiten und behebt technische Fehler aggregiert.', 'Bis 12 Monate'],
              ['Werbung (Google AdSense)', 'Zeigt Anzeigen gemäß Einwilligung und begrenzt Wiederholungen.', 'Nach Partnerregeln'],
            ],
          },
          {
            type: 'p',
            text: 'Du kannst Cookies jederzeit in den Einstellungen von Chrome, Safari, Firefox oder Edge blockieren. Fragen bitte an legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'Allgemeiner Haftungsausschluss',
    metaTitle: 'Allgemeiner Haftungsausschluss',
    metaDescription: 'Haftungsausschluss für TikProfilesViewer.com.',
    subtitle: 'Hinweise zu Datengenauigkeit, Schätzungen und Drittanbieter-Grenzen.',
    summary:
      'Alle Profildaten und Statistiken stammen aus öffentlichen Quellen nur zu Informationszwecken ohne Gewähr auf Echtzeitgenauigkeit.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Hinweise & Unabhängigkeit',
        blocks: [
          {
            type: 'p',
            text: 'Kennzahlen können verzögert oder gerundet sein; Rechner liefern mathematische Schätzungen. Tik Profiles Viewer ist unabhängig von TikTok und ByteDance Ltd. Die Nutzung erfolgt auf eigenes Risiko.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'Impressum',
    metaTitle: 'Impressum',
    metaDescription: 'Impressum und Anbieterkennzeichnung für TikProfilesViewer.com.',
    subtitle: 'Anbieterkennzeichnung, technisches Hosting und offizielle Kontaktdaten.',
    summary: 'Offizielle Anbieterinformationen und Kontaktadressen für Tik Profiles Viewer.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Anbieterinformationen',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Dienst', value: 'Tik Profiles Viewer' },
              { label: 'Domain', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: 'Support', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: 'Rechtliches & DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
          {
            type: 'p',
            text: 'Die Plattform läuft auf ISO/IEC 27001-zertifizierten Cloud-Rechenzentren in Nordamerika und Europa und hostet keine eigenen Videos.',
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'Urheberrechts- & DMCA-Richtlinie',
    metaTitle: 'Urheberrechts- & DMCA-Richtlinie',
    metaDescription: 'Urheberrechts- und DMCA-Verfahren für TikProfilesViewer.com.',
    subtitle: 'Respekt vor Urhebern und Verfahren für Löschanfragen.',
    summary:
      'Wir hosten keine Mediendateien auf eigenen Servern. Rechteinhaber können über DMCA den Ausschluss bestimmter URLs beantragen.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. DMCA-Meldung einreichen',
        blocks: [
          {
            type: 'p',
            text: 'Sende eine Nachricht an legal@tikprofilesviewer.com mit Unterschrift, Beschreibung des Werks, genauen URLs, Kontaktdaten sowie einer Erklärung nach Treu und Glauben. Bearbeitung erfolgt binnen 24 bis 48 Werktagen.',
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'TikTok-Unabhängigkeitserklärung',
    metaTitle: 'TikTok-Unabhängigkeitserklärung',
    metaDescription: 'Erklärung zur Unabhängigkeit von TikTok Inc. und ByteDance Ltd.',
    subtitle: 'Klare Offenlegung unserer Unabhängigkeit von TikTok und ByteDance.',
    summary:
      'Tik Profiles Viewer ist ein eigenständiger Webdienst ohne Verbindung, Billigung oder Sponsoring durch TikTok Inc. oder ByteDance Ltd.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Unabhängigkeit',
        blocks: [
          {
            type: 'p',
            text: 'Alle TikTok-Marken gehören ByteDance Ltd. Offizielle Kanäle sind unter tiktok.com und support.tiktok.com erreichbar.',
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'Richtlinie für öffentliche Inhalte',
    metaTitle: 'Richtlinie für öffentliche Inhalte',
    metaDescription: 'Warum Tik Profiles Viewer nur öffentlich sichtbare Daten anzeigt.',
    subtitle: 'Strikte Beschränkung auf öffentlich zugängliche Inhalte.',
    summary:
      'Wir verarbeiten ausschließlich öffentliche Inhalte und umgehen niemals private Konten oder Login-Schranken.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Zugangsgrenzen',
        blocks: [
          {
            type: 'p',
            text: 'Private Konten, gelöschte Videos und Direktnachrichten werden nie abgerufen. Creator können ihr Konto auf Privat stellen oder einen Ausschluss über unsere Entfernungsrichtlinie anfragen.',
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'Richtlinie zur Inhaltsentfernung',
    metaTitle: 'Richtlinie zur Inhaltsentfernung',
    metaDescription: 'Anleitung zum Ausschluss eines Profils auf TikProfilesViewer.com.',
    subtitle: 'Einfacher Weg für Creator zur Sperrung ihres Profils in unserer Suche.',
    summary:
      'Creator können beantragen, dass ihr Benutzername oder Video-Links auf TikProfilesViewer.com ausgeschlossen werden.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Antrag stellen',
        blocks: [
          {
            type: 'p',
            text: 'Sende deinen @Benutzernamen, einen Inhabernachweis und den Grund an legal@tikprofilesviewer.com. Geprüfte Anträge werden binnen 24 bis 48 Stunden umgesetzt.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'Richtlinie zur zulässigen Nutzung',
    metaTitle: 'Richtlinie zur zulässigen Nutzung',
    metaDescription: 'Verhaltensregeln und Verbot von Scraping auf TikProfilesViewer.com.',
    subtitle: 'Verbotene Verhaltensweisen und technische Missbrauchsgrenzen.',
    summary:
      'Belästigung, automatisiertes Scraping, DDoS-Angriffe und Anzeigenbetrug sind streng untersagt.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Verbotene Handlungen',
        blocks: [
          {
            type: 'p',
            text: 'Bots, Massendownloads, Sicherheitstests ohne Genehmigung sowie jugendgefährdende oder hasserfüllte Nutzung führen zur sofortigen Sperrung. Missbrauch melden an legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'Sicherheitsrichtlinie',
    metaTitle: 'Sicherheitsrichtlinie',
    metaDescription: 'TLS-Verschlüsselung, Edge-Schutz und Schwachstellenmeldung auf TikProfilesViewer.com.',
    subtitle: 'Technische Schutzmaßnahmen und verantwortungsvolle Meldung von Sicherheitslücken.',
    summary:
      'Wir schützen Besucher durch TLS-Verschlüsselung, Cloud-Firewalls und Verzicht auf persönliche Kontodatenbanken.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Sicherheitsstandards',
        blocks: [
          {
            type: 'p',
            text: 'Alle Verbindungen nutzen TLS 1.2/1.3 mit HSTS, CSP und Rate-Limiting. Sicherheitsmeldungen bitte an legal@tikprofilesviewer.com mit Betreff [Security Vulnerability Report].',
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'Richtlinie zur Dienstverfügbarkeit',
    metaTitle: 'Richtlinie zur Dienstverfügbarkeit',
    metaDescription: 'Verfügbarkeit, Wartung und externe Einflüsse auf TikProfilesViewer.com.',
    subtitle: 'Informationen zu Betriebszeiten, Wartung und externen Netzwerkgrenzen.',
    summary:
      'Wir streben 24/7-Verfügbarkeit an; durch externe öffentliche Netzwerke können jedoch vorübergehende Verzögerungen auftreten.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Hinweise zur Verfügbarkeit',
        blocks: [
          {
            type: 'p',
            text: 'Als kostenloser Dienst besteht kein verbindliches SLA. Bei Problemen prüfe, ob das Konto öffentlich ist, und versuche es später erneut oder schreibe an support@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },
};

export const PT_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'Termos de Uso',
    metaTitle: 'Termos de Uso',
    metaDescription: 'Termos de Uso e condições de acesso ao Tik Profiles Viewer em TikProfilesViewer.com.',
    subtitle: 'Regras e condições aplicáveis ao uso do Tik Profiles Viewer em TikProfilesViewer.com.',
    summary:
      'Ao usar o Tik Profiles Viewer, você concorda com estes Termos de Uso. O serviço permite ver perfis públicos e salvar mídias públicas para uso pessoal e não comercial.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Aceitação e Descrição',
        blocks: [
          {
            type: 'p',
            text: 'O Tik Profiles Viewer é uma ferramenta gratuita para visualizar perfis públicos do TikTok, assistir a vídeos sem login e salvar arquivos MP4, JPG e MP3 para uso pessoal. Nunca acessamos contas privadas.',
          },
        ],
      },
      {
        heading: '2. Regras de Uso e Propriedade',
        blocks: [
          {
            type: 'p',
            text: 'É proibido usar robôs de raspagem, sobrecarregar servidores ou explorar arquivos comercialmente sem autorização do criador. O serviço é fornecido no estado em que se encontra.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'Política de Privacidade',
    metaTitle: 'Política de Privacidade',
    metaDescription: 'Leia a Política de Privacidade do Tik Profiles Viewer em TikProfilesViewer.com.',
    subtitle: 'Como protegemos sua privacidade, lidamos com registros temporários e explicamos cookies de anúncios.',
    summary:
      'O Tik Profiles Viewer não pede cadastro, login nem dados pessoais. Processamos apenas registros técnicos temporários de segurança e você controla suas escolhas de cookies.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Sem Coleta de Dados Pessoais',
        blocks: [
          {
            type: 'p',
            text: 'Não coletamos nome, telefone, endereço ou senhas do TikTok. Registros técnicos temporários (IP limpo periodicamente, navegador e rota) servem apenas para segurança contra abusos.',
          },
        ],
      },
      {
        heading: '2. Cookies e Google AdSense',
        blocks: [
          {
            type: 'pParts',
            parts: [
              { type: 'text', value: 'Usamos armazenamento local para salvar seu idioma. Veja a ' },
              { type: 'link', label: 'Política de Cookies', href: '/cookie-policy' },
              { type: 'text', value: '. Quando anúncios estiverem ativos, o Google AdSense poderá usar cookies conforme seu consentimento. Gerencie preferências em ' },
              { type: 'link', label: 'Configurações de Anúncios do Google', href: 'https://adssettings.google.com', external: true },
              { type: 'text', value: ' ou ' },
              { type: 'link', label: 'www.aboutads.info', href: 'https://www.aboutads.info/choices/', external: true },
              { type: 'text', value: '.' },
            ],
          },
          {
            type: 'callout',
            rows: [
              { label: 'Operador', value: 'Equipe Tik Profiles Viewer' },
              { label: 'Contato oficial', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
              { label: 'Vigência', value: 'Novembro de 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Política de Cookies',
    metaTitle: 'Política de Cookies',
    metaDescription: 'Política de Cookies para TikProfilesViewer.com.',
    subtitle: 'Como cookies e armazenamento local funcionam em TikProfilesViewer.com.',
    summary:
      'Usamos armazenamento básico no navegador para guardar idioma e segurança. Quando houver anúncios, parceiros como Google AdSense podem usar cookies conforme seu consentimento.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Categorias Utilizadas',
        blocks: [
          {
            type: 'table',
            headers: ['Categoria', 'Finalidade', 'Retenção'],
            rows: [
              ['Estritamente necessários', 'Mantém rotas, segurança básica e sessões admin autorizadas.', 'Sessão'],
              ['Preferências (LocalStorage)', 'Lembra o idioma escolhido no seu dispositivo.', 'Até apagar'],
              ['Análises', 'Mede velocidade e corrige falhas técnicas agregadas.', 'Até 12 meses'],
              ['Publicidade (Google AdSense)', 'Exibe anúncios conforme seu consentimento.', 'Regras do parceiro'],
            ],
          },
          {
            type: 'p',
            text: 'Você pode limpar ou bloquear cookies no Chrome, Safari, Firefox ou Edge. Dúvidas: legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'Aviso Legal Geral',
    metaTitle: 'Aviso Legal Geral',
    metaDescription: 'Aviso legal e técnico para TikProfilesViewer.com.',
    subtitle: 'Esclarecimentos sobre precisão dos dados e independência.',
    summary:
      'Os dados e estimativas exibidos têm caráter informativo, sem garantia de precisão em tempo real.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Uso Informativo',
        blocks: [
          {
            type: 'p',
            text: 'Números e cálculos de ganhos ou engajamento são estimativas. O site não tem vínculo com a TikTok ou ByteDance Ltd. e seu uso ocorre por conta e risco do visitante.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'Informações Legais',
    metaTitle: 'Informações Legais',
    metaDescription: 'Identificação e contato oficial do TikProfilesViewer.com.',
    subtitle: 'Dados do provedor, hospedagem e canais de contato.',
    summary: 'Identificação oficial e contatos do Tik Profiles Viewer.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Contato Oficial',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Serviço', value: 'Tik Profiles Viewer' },
              { label: 'Domínio', value: 'https://tikprofilesviewer.com', href: 'https://tikprofilesviewer.com' },
              { label: 'Suporte', value: 'support@tikprofilesviewer.com', href: 'mailto:support@tikprofilesviewer.com' },
              { label: 'Legal e DMCA', value: 'legal@tikprofilesviewer.com', href: 'mailto:legal@tikprofilesviewer.com' },
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'Direitos Autorais e DMCA',
    metaTitle: 'Direitos Autorais e DMCA',
    metaDescription: 'Política de Direitos Autorais e procedimento DMCA em TikProfilesViewer.com.',
    subtitle: 'Respeito aos criadores e procedimento para pedidos de remoção.',
    summary:
      'Não hospedamos arquivos de mídia em nossos servidores. Titulares de direitos podem solicitar exclusão de URLs via procedimento DMCA.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Enviar Notificação DMCA',
        blocks: [
          {
            type: 'p',
            text: 'Envie e-mail para legal@tikprofilesviewer.com com assinatura, obra protegida, URLs exatas, contato e declaração de boa-fé. Respondemos em 24 a 48 horas úteis.',
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'Independência do TikTok',
    metaTitle: 'Independência do TikTok',
    metaDescription: 'Declaração de não afiliação com TikTok Inc. ou ByteDance Ltd.',
    subtitle: 'Esclarecimento sobre nossa autonomia operacional.',
    summary:
      'O Tik Profiles Viewer é um site independente e não pertence nem é endossado pela TikTok Inc. ou ByteDance Ltd.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Declaração',
        blocks: [
          {
            type: 'p',
            text: 'Todas as marcas do TikTok pertencem exclusivamente à ByteDance Ltd. Suporte oficial está disponível em tiktok.com e support.tiktok.com.',
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'Política de Conteúdo Público',
    metaTitle: 'Política de Conteúdo Público',
    metaDescription: 'Uso exclusivo de dados públicos em TikProfilesViewer.com.',
    subtitle: 'Acesso estrito a conteúdos públicos sem contornar privacidade.',
    summary:
      'Exibimos apenas perfis públicos e nunca acessamos contas privadas ou mensagens.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Limites Técnicos',
        blocks: [
          {
            type: 'p',
            text: 'Contas privadas e vídeos apagados não são acessíveis. Criadores podem solicitar exclusão pela nossa Política de Remoção de Conteúdo.',
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'Política de Remoção de Conteúdo',
    metaTitle: 'Política de Remoção de Conteúdo',
    metaDescription: 'Como solicitar exclusão de perfil em TikProfilesViewer.com.',
    subtitle: 'Procedimento direto para criadores pedirem exclusão da busca.',
    summary:
      'Criadores podem solicitar exclusão do próprio perfil ou vídeos dos resultados de TikProfilesViewer.com.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Como Solicitar',
        blocks: [
          {
            type: 'p',
            text: 'Envie seu @usuário, prova de titularidade e motivo para legal@tikprofilesviewer.com. Pedidos válidos são processados em 24 a 48 horas úteis.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'Política de Uso Aceitável',
    metaTitle: 'Política de Uso Aceitável',
    metaDescription: 'Regras de conduta e proibição de scraping em TikProfilesViewer.com.',
    subtitle: 'Condutas pessoais e práticas técnicas proibidas.',
    summary:
      'Proibimos assédio, scraping automatizado, ataques DDoS e fraude em anúncios.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Regras',
        blocks: [
          {
            type: 'p',
            text: 'Bots, testes de invasão sem autorização ou conteúdos ilegais resultam em bloqueio imediato. Denúncias: legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'Política de Segurança',
    metaTitle: 'Política de Segurança',
    metaDescription: 'Criptografia TLS e proteção na nuvem do TikProfilesViewer.com.',
    subtitle: 'Padrões de segurança e divulgação responsável de falhas.',
    summary:
      'Protegemos o site com HTTPS/TLS, firewalls de borda e nenhuma base de contas de visitantes.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Segurança e Relatos',
        blocks: [
          {
            type: 'p',
            text: 'Usamos TLS 1.2/1.3, HSTS, CSP e limitação de requisições. Relate falhas para legal@tikprofilesviewer.com com assunto [Security Vulnerability Report].',
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'Disponibilidade do Serviço',
    metaTitle: 'Disponibilidade do Serviço',
    metaDescription: 'Disponibilidade e limites externos em TikProfilesViewer.com.',
    subtitle: 'Objetivos de funcionamento, manutenção e fatores externos.',
    summary:
      'Buscamos operação contínua 24/7, sujeita a limites temporários das redes públicas externas.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Disponibilidade',
        blocks: [
          {
            type: 'p',
            text: 'Como utilidade gratuita não há SLA financeiro. Se um perfil público falhar, aguarde alguns instantes e tente de novo ou contate support@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },
};