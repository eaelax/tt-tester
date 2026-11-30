// File: app/layout.tsx
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { I18nProvider } from '@/lib/i18n/context';
import { getLocaleDictionaries } from '@/lib/i18n/server';
import {
  DEFAULT_LANGUAGE,
  LanguageCode,
  getLanguageInfo,
  isSupportedLanguage,
} from '@/lib/i18n/types';
import { getBaseUrl } from '@/lib/seo/sitemap';
import { getServerSettings } from '@/lib/server-settings';
import {
  DEFAULT_SETTINGS,
  hasActiveAdSlots,
  sanitizeVerificationCode,
} from '@/lib/settings-defaults';
import { SiteSettingsProvider } from '@/lib/settings-store';
import CustomHeadScripts from '@/components/CustomHeadScripts';
import ConsentBanner from '@/components/ConsentBanner';
import './globals.css';

const EEA_UK_CH_COUNTRIES = new Set([
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IS',
  'IE',
  'IT',
  'LV',
  'LI',
  'LT',
  'LU',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'GB',
  'UK',
  'CH',
]);

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: 'Tik Profiles Viewer - Free TikTok Profile Viewer & HD Downloader',
  description:
    'View any TikTok profile anonymously, watch videos, and download watermark-free HD videos and MP3 audio for free on TikProfilesViewer.com.',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    title: 'Tik Profiles Viewer - Free TikTok Profile Viewer & HD Downloader',
    description:
      'View any TikTok profile anonymously, watch videos, and download watermark-free HD videos and MP3 audio for free on TikProfilesViewer.com.',
    url: 'https://tikprofilesviewer.com',
    siteName: 'Tik Profiles Viewer',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tik Profiles Viewer - Free TikTok Profile Viewer & HD Downloader',
    description:
      'View any TikTok profile anonymously, watch videos, and download watermark-free HD videos and MP3 audio for free on TikProfilesViewer.com.',
  },
  icons: {
    icon: '/assets/aistudio/tik-profiles-viewer-logo_c4487561.png',
    shortcut: '/assets/aistudio/tik-profiles-viewer-logo_c4487561.png',
    apple: '/assets/aistudio/tik-profiles-viewer-logo_c4487561.png',
  },
};

function buildGoogleFontsHref(lang: LanguageCode): string {
  const families: string[] = ['JetBrains+Mono:wght@400;600;700'];

  if (lang === 'ar') {
    families.push('Cairo:wght@400;600;700');
  } else if (lang !== 'zh' && lang !== 'hi') {
    families.push('Rubik:wght@400;500;600;700');
  }

  return `https://fonts.googleapis.com/css2?${families
    .map((f) => `family=${f}`)
    .join('&')}&display=swap`;
}

function buildConsentInitScript(isEeaRegion: boolean): string {
  const defaultFlag = isEeaRegion ? 'false' : 'true';
  return `(function(){try{window.dataLayer=window.dataLayer||[];if(typeof window.gtag!=='function'){window.gtag=function(){window.dataLayer.push(arguments);};}var ads=${defaultFlag};var analytics=${defaultFlag};try{var raw=window.localStorage.getItem('tpv_consent_v2');if(raw){var parsed=JSON.parse(raw);if(parsed&&typeof parsed.ads==='boolean'&&typeof parsed.analytics==='boolean'){ads=parsed.ads;analytics=parsed.analytics;}}}catch(e){}window.gtag('consent','default',{ad_storage:ads?'granted':'denied',ad_user_data:ads?'granted':'denied',ad_personalization:ads?'granted':'denied',analytics_storage:analytics?'granted':'denied',wait_for_update:500});}catch(e){}})();`;
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const reqHeaders = await headers();
  const headerLang = reqHeaders.get('x-tpv-lang') || DEFAULT_LANGUAGE;
  const lang: LanguageCode = isSupportedLanguage(headerLang)
    ? headerLang
    : DEFAULT_LANGUAGE;
  const langInfo = getLanguageInfo(lang);
  const { uiDict, pageDict } = getLocaleDictionaries(lang);
  const googleFontsHref = buildGoogleFontsHref(lang);

  const countryCode = (
    reqHeaders.get('cf-ipcountry') ||
    reqHeaders.get('x-vercel-ip-country') ||
    ''
  )
    .trim()
    .toUpperCase();
  const isEeaRegion = !countryCode || EEA_UK_CH_COUNTRIES.has(countryCode);

  let settings = DEFAULT_SETTINGS;
  try {
    const resolved = await getServerSettings();
    settings = resolved.settings;
  } catch {
    settings = DEFAULT_SETTINGS;
  }

  const customHeadCode = settings.customHeadCode || '';
  const googleSiteVerification = sanitizeVerificationCode(
    settings.googleSiteVerification
  );
  const bingSiteVerification = sanitizeVerificationCode(
    settings.bingSiteVerification
  );
  const consentInitialEnabled =
    Boolean(settings.consentModeEnabled) && hasActiveAdSlots(settings);

  return (
    <html lang={langInfo.code} dir={langInfo.dir} suppressHydrationWarning>
      <head>
        {googleSiteVerification ? (
          <meta
            name="google-site-verification"
            content={googleSiteVerification}
          />
        ) : null}
        {bingSiteVerification ? (
          <meta name="msvalidate.01" content={bingSiteVerification} />
        ) : null}
        {consentInitialEnabled ? (
          <script
            dangerouslySetInnerHTML={{
              __html: buildConsentInitScript(isEeaRegion),
            }}
          />
        ) : null}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] font-sans antialiased overflow-x-clip selection:bg-[var(--accent-soft)] selection:text-[var(--accent-primary-text)]">
        <SiteSettingsProvider initialSettings={settings}>
          <I18nProvider
            initialLang={lang}
            initialUiDict={uiDict}
            initialPageDict={pageDict}
          >
            <CustomHeadScripts initialCode={customHeadCode} />
            {children}
            <ConsentBanner
              initialEnabled={consentInitialEnabled}
              isEeaRegion={isEeaRegion}
            />
          </I18nProvider>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}