// File: app/content-removal-policy/page.tsx
import type { Metadata } from 'next';
import LegalDocumentView from '@/components/LegalDocumentView';
import { getLegalDocument } from '@/lib/i18n/legal-docs';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLegalDocument('content-removal-policy', lang);

  return buildLocalizedMetadata({
    path: '/content-removal-policy',
    rawTitle: doc.metaTitle,
    rawDescription: doc.metaDescription,
    type: 'article',
    datePublished: doc.lastUpdatedIso,
    dateModified: doc.lastUpdatedIso,
  });
}

export default function ContentRemovalPolicyPage() {
  return <LegalDocumentView slug="content-removal-policy" />;
}