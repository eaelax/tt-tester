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
  referrer: 'no-referrer',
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
        <meta name="referrer" content="no-referrer" />
        {googleSiteVerification ? (
          <meta
            name="google-site-verification"
            content={googleSiteVerification}
          />
        ) : null}
        {bingSiteVerification ? (
          <meta name="msvalidate.01" content={bingSiteVerification} />
        ) : null}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={googleFontsHref} />
        <link
          rel="icon"
          type="image/png"
          href="/assets/aistudio/tik-profiles-viewer-logo_c4487561.png"
        />
        <link
          rel="apple-touch-icon"
          href="/assets/aistudio/tik-profiles-viewer-logo_c4487561.png"
        />
      </head>
      <body className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] font-sans antialiased overflow-x-clip selection:bg-[var(--accent-soft)] selection:text-[var(--accent-primary-text)]">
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
      </body>
    </html>
  );
}