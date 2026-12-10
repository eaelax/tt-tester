// File: app/category/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryDetailView from '@/components/CategoryDetailView';
import {
  getCategoryBySlug,
  getCreatorsByCategory,
} from '@/lib/creators-data';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import { getLocalizedCategoryBundle } from '@/lib/i18n/category-faqs';
import { localizeHref } from '@/lib/i18n/types';
import {
  SITE_LAST_UPDATED_ISO,
  buildLocalizedMetadata,
  getRequestLanguage,
} from '@/lib/seo/metadata';
import {
  assessCategoryPageQuality,
  buildCategorySeoMeta,
  safeDecodeRouteParam,
} from '@/lib/seo/quality';
import {
  getCanonicalBaseUrl,
  getSeoPageDefinitionById,
} from '@/lib/seo/registry';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = safeDecodeRouteParam(slug);
  const category = decodedSlug ? getCategoryBySlug(decodedSlug) : undefined;

  if (!category) {
    return {
      title: 'Category Not Found - Tik Profiles Viewer',
      robots: { index: false, follow: false },
    };
  }

  const lang = await getRequestLanguage();
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const brandName = uiDict['brand.name'] || 'Tik Profiles Viewer';
  const categoryDef = getSeoPageDefinitionById('category-detail');
  const quality = assessCategoryPageQuality(category.slug, lang);
  const seoMeta = buildCategorySeoMeta(
    category,
    lang,
    categoryDef?.metadataRequirements.maxTitleLength ?? 68,
    categoryDef?.metadataRequirements.maxDescriptionLength ?? 160
  );
  const snapshotIso = category.snapshotDate
    ? `${category.snapshotDate}T00:00:00.000Z`
    : SITE_LAST_UPDATED_ISO;
  const routePath = `/category/${encodeURIComponent(category.slug)}`;

  return buildLocalizedMetadata({
    pageId: 'category-detail',
    path: routePath,
    canonicalPathOverride: routePath,
    rawTitle: seoMeta.metaTitle,
    rawDescription: seoMeta.metaDesc,
    ogTitle: seoMeta.name,
    ogBadge: brandName,
    type: 'website',
    appendBrand: false,
    supportedLanguages: categoryDef?.supportedLanguages,
    includeHreflang: quality.includeHreflang,
    dateModified: snapshotIso,
    robots: quality.indexable
      ? { index: true, follow: true }
      : { index: false, follow: quality.follow },
  });
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const decodedSlug = safeDecodeRouteParam(slug);
  const category = decodedSlug ? getCategoryBySlug(decodedSlug) : undefined;

  if (!category) {
    notFound();
  }

  const lang = await getRequestLanguage();
  if (decodedSlug !== category.slug) {
    permanentRedirect(
      localizeHref(`/category/${encodeURIComponent(category.slug)}`, lang)
    );
  }

  const bundle = getLocalizedCategoryBundle(category, lang);
  const quality = assessCategoryPageQuality(category.slug, lang);
  const creatorsInNiche = [...getCreatorsByCategory(category.slug)].sort(
    (a, b) => b.followerCount - a.followerCount
  );

  const baseUrl = getCanonicalBaseUrl();
  const canonicalUrl = `${baseUrl}${localizeHref(
    `/category/${encodeURIComponent(category.slug)}`,
    lang
  )}`;
  const snapshotIso = category.snapshotDate
    ? `${category.snapshotDate}T00:00:00.000Z`
    : SITE_LAST_UPDATED_ISO;

  const emitSchemas = quality.includeEntitySchema && creatorsInNiche.length > 0;

  const collectionSchema = emitSchemas
    ? {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: bundle.metaTitle,
        description: bundle.metaDesc,
        url: canonicalUrl,
        inLanguage: lang,
        dateModified: snapshotIso,
      }
    : null;

  const itemListSchema = emitSchemas
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: bundle.name,
        description: bundle.metaDesc,
        inLanguage: lang,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: creatorsInNiche.length,
        itemListElement: creatorsInNiche.map((creator, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${creator.displayName} (@${creator.username})`,
          url: `${baseUrl}${localizeHref(`/profile/${creator.username}`, lang)}`,
        })),
      }
    : null;

  const faqSchema =
    emitSchemas && bundle.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: lang,
          dateModified: snapshotIso,
          mainEntity: bundle.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      {collectionSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(collectionSchema),
          }}
        />
      ) : null}
      {itemListSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      ) : null}
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <CategoryDetailView
        category={category}
        creators={creatorsInNiche}
        lang={lang}
      />
      <Footer />
    </div>
  );
}