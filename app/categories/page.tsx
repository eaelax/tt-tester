// app/categories/page.tsx
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoriesPageView from '@/components/CategoriesPageView';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { localizeHref } from '@/lib/i18n/types';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    path: '/categories',
    titleKey: 'page.categories.title',
    descriptionKey: 'page.categories.subtitle',
    fallbackTitle: 'Explore TikTok Creators by Category',
    fallbackDescription:
      'Browse public TikTok creators and HD videos by topic including comedy, cooking, tech, gaming, fitness, dance, beauty, science, travel, and pets.',
    type: 'website',
  });
}

export default async function CategoriesPage() {
  const lang = await getRequestLanguage();
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const baseUrl = getBaseUrl();

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name:
      pageDict['page.categories.title'] ||
      PAGE_DICTIONARIES.en['page.categories.title'],
    description:
      pageDict['page.categories.subtitle'] ||
      PAGE_DICTIONARIES.en['page.categories.subtitle'],
    url: `${baseUrl}${localizeHref('/categories', lang)}`,
    inLanguage: lang,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <CategoriesPageView baseUrl={baseUrl} />
      <Footer />
    </div>
  );
}