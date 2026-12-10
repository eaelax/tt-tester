// File: app/can-someone-see-tiktok-profile-views/page.tsx
import type { Metadata } from 'next';
import InformationalGuideView from '@/components/InformationalGuideView';
import { getGuideDocument } from '@/lib/guides-data-b';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getGuideDocument('can-someone-see-tiktok-profile-views', lang);

  return buildLocalizedMetadata({
    pageId: 'profile-view-notifications-qa',
    path: '/can-someone-see-tiktok-profile-views',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    ogTitle: doc.title,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default async function CanSomeoneSeeTikTokProfileViewsPage() {
  const lang = await getRequestLanguage();
  return (
    <InformationalGuideView
      slug="can-someone-see-tiktok-profile-views"
      lang={lang}
    />
  );
}