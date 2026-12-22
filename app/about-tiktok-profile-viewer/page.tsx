// app/about-tiktok-profile-viewer/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AboutPageView from '@/components/AboutPageView';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { localizeHref } from '@/lib/i18n/types';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    path: '/about-us',
    titleKey: 'page.about.title',
    descriptionKey: 'page.about.subtitle',
    fallbackTitle: 'About Tik Profiles Viewer',
    fallbackDescription:
      'Tik Profiles Viewer is a free web service built to inspect public TikTok profiles anonymously with no login and download HD MP4 videos without watermark.',
    type: 'article',
  });
}

export default async function AboutPage() {
  const lang = await getRequestLanguage();
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const baseUrl = getBaseUrl();

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: pageDict['page.about.title'] || PAGE_DICTIONARIES.en['page.about.title'],
    description:
      pageDict['page.about.subtitle'] || PAGE_DICTIONARIES.en['page.about.subtitle'],
    url: `${baseUrl}${localizeHref('/about-us', lang)}`,
    inLanguage: lang,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutPageView baseUrl={baseUrl} />
      <Footer />
    </div>
  );
}