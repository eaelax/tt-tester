// app/tiktok-mp3-downloader/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LocalizedToolView from '@/components/LocalizedToolView';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    path: '/tiktok-mp3-downloader',
    titleKey: 'page.mp3Dl.title',
    descriptionKey: 'page.mp3Dl.subtitle',
    fallbackTitle: 'Free TikTok MP3 Audio Extractor & Sound Downloader',
    fallbackDescription:
      'Extract and download clean MP3 music tracks and original voice audio from any public TikTok video for free with no login.',
  });
}

export default async function AudioDownloaderPage() {
  const features = [
    {
      titleKey: 'page.mp3Dl.f1Title',
      descKey: 'page.mp3Dl.f1Desc',
      iconName: 'volume2',
      iconBgClass: 'bg-[var(--pastel-blue)]',
      iconTextClass: 'text-[var(--accent-cyan-text)]',
      iconBorderClass: 'border-[var(--pastel-blue-border)]',
    },
    {
      titleKey: 'page.mp3Dl.f2Title',
      descKey: 'page.mp3Dl.f2Desc',
      iconName: 'music',
      iconBgClass: 'bg-[var(--pastel-pink)]',
      iconTextClass: 'text-[var(--accent-primary-text)]',
      iconBorderClass: 'border-[var(--pastel-pink-border)]',
    },
    {
      titleKey: 'page.mp3Dl.f3Title',
      descKey: 'page.mp3Dl.f3Desc',
      iconName: 'download',
      iconBgClass: 'bg-[var(--accent-dark)]',
      iconTextClass: 'text-[var(--accent-contrast)]',
    },
  ] as const;

  const faqs = [
    { qKey: 'page.mp3Dl.q1', aKey: 'page.mp3Dl.a1' },
    { qKey: 'page.mp3Dl.q2', aKey: 'page.mp3Dl.a2' },
    { qKey: 'page.mp3Dl.q3', aKey: 'page.mp3Dl.a3' },
  ];

  const lang = await getRequestLanguage();
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const baseUrl = getBaseUrl();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: pageDict[faq.qKey] || PAGE_DICTIONARIES.en[faq.qKey],
      acceptedAnswer: {
        '@type': 'Answer',
        text: pageDict[faq.aKey] || PAGE_DICTIONARIES.en[faq.aKey],
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <LocalizedToolView
        toolKey="mp3Dl"
        features={features}
        faqs={faqs}
        baseUrl={baseUrl}
      />
      <Footer />
    </div>
  );
}