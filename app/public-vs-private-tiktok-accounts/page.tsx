// File: app/public-vs-private-tiktok-accounts/page.tsx
import type { Metadata } from 'next';
import InformationalGuideView from '@/components/InformationalGuideView';
import { getGuideDocument } from '@/lib/guides-data-b';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getGuideDocument('public-vs-private-tiktok-accounts', lang);

  return buildLocalizedMetadata({
    pageId: 'public-vs-private-accounts-explainer',
    path: '/public-vs-private-tiktok-accounts',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    ogTitle: doc.title,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default async function PublicVsPrivateTikTokAccountsPage() {
  const lang = await getRequestLanguage();
  return (
    <InformationalGuideView
      slug="public-vs-private-tiktok-accounts"
      lang={lang}
    />
  );
}