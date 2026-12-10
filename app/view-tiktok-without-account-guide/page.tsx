// File: app/view-tiktok-without-account-guide/page.tsx
import type { Metadata } from 'next';
import InformationalGuideView from '@/components/InformationalGuideView';
import { getGuideDocument } from '@/lib/guides-data-b';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getGuideDocument('view-tiktok-without-account-guide', lang);

  return buildLocalizedMetadata({
    pageId: 'no-account-viewing-guide',
    path: '/view-tiktok-without-account-guide',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    ogTitle: doc.title,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default async function ViewTikTokWithoutAccountGuidePage() {
  const lang = await getRequestLanguage();
  return (
    <InformationalGuideView
      slug="view-tiktok-without-account-guide"
      lang={lang}
    />
  );
}