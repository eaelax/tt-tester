// File: app/tiktok-viewer-vs-tiktok-app/page.tsx
import type { Metadata } from 'next';
import InformationalGuideView from '@/components/InformationalGuideView';
import { getGuideDocument } from '@/lib/guides-data-b';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getGuideDocument('tiktok-viewer-vs-tiktok-app', lang);

  return buildLocalizedMetadata({
    pageId: 'viewer-vs-app-comparison',
    path: '/tiktok-viewer-vs-tiktok-app',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    ogTitle: doc.title,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default async function TikTokViewerVsTikTokAppPage() {
  const lang = await getRequestLanguage();
  return (
    <InformationalGuideView slug="tiktok-viewer-vs-tiktok-app" lang={lang} />
  );
}