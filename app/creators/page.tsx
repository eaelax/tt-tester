// app/creators/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CreatorsDirectoryView from '@/components/CreatorsDirectoryView';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { localizeHref } from '@/lib/i18n/types';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    path: '/creators',
    titleKey: 'page.creators.title',
    descriptionKey: 'page.creators.subtitle',
    fallbackTitle: 'Top TikTok Creators',
    fallbackDescription:
      'Browse the most followed TikTok creators. View their profiles and download videos without watermarks.',
  });
}

export default async function CreatorsDirectoryPage() {
  const lang = await getRequestLanguage();
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const baseUrl = getBaseUrl();

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name:
      pageDict['page.creators.title'] ||
      PAGE_DICTIONARIES.en['page.creators.title'],
    description:
      pageDict['page.creators.subtitle'] ||
      PAGE_DICTIONARIES.en['page.creators.subtitle'],
    url: `${baseUrl}${localizeHref('/creators', lang)}`,
    inLanguage: lang,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <CreatorsDirectoryView baseUrl={baseUrl} />
      <Footer />
    </div>
  );
}