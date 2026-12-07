// File: app/cookie-policy/page.tsx
import type { Metadata } from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import { getLegalDocument } from '@/lib/i18n/legal-docs';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLegalDocument('cookie-policy', lang);

  return buildLocalizedMetadata({
    path: '/cookie-policy',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default function CookiePolicyPage() {
  return <LegalDocumentView slug="cookie-policy" />;
}