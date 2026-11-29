// File: app/public-content-policy/page.tsx
import type { Metadata } from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import { getLegalDocument } from '@/lib/i18n/legal-docs';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLegalDocument('public-content-policy', lang);

  return buildLocalizedMetadata({
    path: '/public-content-policy',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default function PublicContentPolicyPage() {
  return <LegalDocumentView slug="public-content-policy" />;
}