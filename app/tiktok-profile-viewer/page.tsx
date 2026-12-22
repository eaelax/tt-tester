// app/tiktok-profile-viewer/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LocalizedToolView from '@/components/LocalizedToolView';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    path: '/tiktok-profile-viewer',
    titleKey: 'page.viewer.title',
    descriptionKey: 'page.viewer.subtitle',
    fallbackTitle: 'Anonymous TikTok Profile Viewer - No Login, Free HD Stream',
    fallbackDescription:
      'Search any public TikTok creator anonymously with no login, view live follower stats, and watch or save free HD MP4 videos without watermark.',
  });
}

export default async function ProfileViewerPage() {
  const features = [
    {
      titleKey: 'page.viewer.f1Title',
      descKey: 'page.viewer.f1Desc',
      iconName: 'eyeOff',
      iconBgClass: 'bg-[var(--pastel-blue)]',
      iconTextClass: 'text-[var(--accent-cyan-text)]',
      iconBorderClass: 'border-[var(--pastel-blue-border)]',
    },
    {
      titleKey: 'page.viewer.f2Title',
      descKey: 'page.viewer.f2Desc',
      iconName: 'userCheck',
      iconBgClass: 'bg-[var(--pastel-pink)]',
      iconTextClass: 'text-[var(--accent-primary-text)]',
      iconBorderClass: 'border-[var(--pastel-pink-border)]',
    },
    {
      titleKey: 'page.viewer.f3Title',
      descKey: 'page.viewer.f3Desc',
      iconName: 'barChart2',
      iconBgClass: 'bg-[var(--accent-dark)]',
      iconTextClass: 'text-[var(--accent-contrast)]',
    },
  ] as const;

  const faqs = [
    { qKey: 'page.viewer.q1', aKey: 'page.viewer.a1' },
    { qKey: 'page.viewer.q2', aKey: 'page.viewer.a2' },
    { qKey: 'page.viewer.q3', aKey: 'page.viewer.a3' },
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
        toolKey="viewer"
        features={features}
        faqs={faqs}
        baseUrl={baseUrl}
      />
      <Footer />
    </div>
  );
}