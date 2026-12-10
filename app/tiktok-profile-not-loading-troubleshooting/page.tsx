// File: app/tiktok-profile-not-loading-troubleshooting/page.tsx
import type { Metadata } from 'next';
import InformationalGuideView from '@/components/InformationalGuideView';
import { getGuideDocument } from '@/lib/guides-data-b';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getGuideDocument(
    'tiktok-profile-not-loading-troubleshooting',
    lang
  );

  return buildLocalizedMetadata({
    pageId: 'profile-loading-troubleshooting',
    path: '/tiktok-profile-not-loading-troubleshooting',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    ogTitle: doc.title,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default async function TikTokProfileNotLoadingTroubleshootingPage() {
  const lang = await getRequestLanguage();
  return (
    <InformationalGuideView
      slug="tiktok-profile-not-loading-troubleshooting"
      lang={lang}
    />
  );
}