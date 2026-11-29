// File: app/tiktok-independence-disclaimer/page.tsx
import type { Metadata } from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import { getLegalDocument } from '@/lib/i18n/legal-docs';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLegalDocument('tiktok-independence-disclaimer', lang);

  return buildLocalizedMetadata({
    path: '/tiktok-independence-disclaimer',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default function TikTokIndependenceDisclaimerPage() {
  return <LegalDocumentView slug="tiktok-independence-disclaimer" />;
}