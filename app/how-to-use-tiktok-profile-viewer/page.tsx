// app/how-to-use-tiktok-profile-viewer/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HowToUsePageView from '@/components/HowToUsePageView';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { localizeHref } from '@/lib/i18n/types';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    path: '/how-to-use-tiktok-profile-viewer',
    titleKey: 'page.howto.title',
    descriptionKey: 'page.howto.subtitle',
    fallbackTitle: 'How to Use Tik Profiles Viewer',
    fallbackDescription:
      'Follow this step-by-step guide to search any public TikTok profile anonymously with no login, stream videos smoothly, and download free HD MP4 and MP3 files.',
    type: 'article',
  });
}

export default async function HowToUsePage() {
  const lang = await getRequestLanguage();
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const baseUrl = getBaseUrl();
  const pageUrl = `${baseUrl}${localizeHref('/how-to-use-tiktok-profile-viewer', lang)}`;

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: pageDict['page.howto.title'] || PAGE_DICTIONARIES.en['page.howto.title'],
    description:
      pageDict['page.howto.subtitle'] || PAGE_DICTIONARIES.en['page.howto.subtitle'],
    url: pageUrl,
    inLanguage: lang,
    step: [1, 2, 3, 4, 5].map((num) => ({
      '@type': 'HowToStep',
      name:
        pageDict[`page.howto.s${num}Title`] ||
        PAGE_DICTIONARIES.en[`page.howto.s${num}Title`],
      text:
        pageDict[`page.howto.s${num}Desc`] ||
        PAGE_DICTIONARIES.en[`page.howto.s${num}Desc`],
      url: `${pageUrl}#step-${num}`,
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <HowToUsePageView baseUrl={baseUrl} />
      <Footer />
    </div>
  );
}