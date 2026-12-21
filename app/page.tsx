import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TikTokProfileViewer from '@/components/TikTokProfileViewer';
import HomeLowerSections from '@/components/HomeLowerSections';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import {
  LanguageCode,
  SUPPORTED_LANGUAGES,
  localizeHref,
} from '@/lib/i18n/types';
import {
  buildAlternates,
  getDefaultOgImages,
  getRequestLanguage,
  truncateDescription,
} from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

const HOME_SEO_TITLES: Record<LanguageCode, string> = {
  en: 'Tik Profiles Viewer - Free TikTok Viewer & HD Downloader',
  ar: 'عارض حسابات تيك توك - تصفح سري وتنزيل فيديو HD مجاناً',
  fr: 'Tik Profiles Viewer - Visionneuse TikTok & Vidéos HD Gratuites',
  es: 'Tik Profiles Viewer - Visor TikTok Gratis y Descargador HD',
  de: 'Tik Profiles Viewer - Anonymer TikTok Viewer & HD Downloader',
  ru: 'Tik Profiles Viewer - Просмотр TikTok и скачивание HD видео',
  zh: 'Tik Profiles Viewer - 免费 TikTok 主页查看与无水印高清下载',
  pt: 'Tik Profiles Viewer - Visualizador TikTok Grátis e Vídeos HD',
  he: 'צפייה בפרופילי טיקטוק - צפייה אנונימית והורדת HD בחינם',
  hi: 'Tik Profiles Viewer - मुफ्त TikTok व्यूअर और HD डाउनलोडर',
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const dict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const pageTitle = HOME_SEO_TITLES[lang] || HOME_SEO_TITLES.en;
  const pageDesc = truncateDescription(dict['hero.homeSubtitle']);
  const alternates = buildAlternates('/', lang);
  const ogImages = getDefaultOgImages(dict['brand.name']);

  return {
    title: pageTitle,
    description: pageDesc,
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: alternates.canonical,
      siteName: dict['brand.name'],
      locale: lang,
      alternateLocale: SUPPORTED_LANGUAGES.filter((item) => item.code !== lang).map(
        (item) => item.code
      ),
      type: 'website',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: ogImages.map((img) => img.url),
    },
    alternates,
  };
}

export default async function HomePage() {
  const lang = await getRequestLanguage();
  const dict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const baseUrl = getBaseUrl();
  const localizedHomeUrl = `${baseUrl}${localizeHref('/', lang)}`;

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: dict['brand.name'],
    url: localizedHomeUrl,
    inLanguage: lang,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'All',
    description: dict['schema.webAppDesc'],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: [
      {
        '@type': 'Question',
        name: dict['schema.faq1Q'],
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict['schema.faq1A'],
        },
      },
      {
        '@type': 'Question',
        name: dict['schema.faq2Q'],
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict['schema.faq2A'],
        },
      },
      {
        '@type': 'Question',
        name: dict['schema.faq3Q'],
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict['schema.faq3A'],
        },
      },
      {
        '@type': 'Question',
        name: dict['schema.faq4Q'],
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict['schema.faq4A'],
        },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <TikTokProfileViewer
          initialUsername=""
          autoSearch={false}
          heroVariant="workbench"
          heroSize="tall"
          titleKey="hero.homeTitle"
          subtitleKey="hero.homeSubtitle"
          title={dict['hero.homeTitle']}
          subtitle={dict['hero.homeSubtitle']}
        >
          <HomeLowerSections />
        </TikTokProfileViewer>
      </main>

      <Footer />
    </div>
  );
}