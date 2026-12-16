import type { Metadata } from 'next';
import LegalPageRenderer from '@/components/LegalPageRenderer';
import { getLocalizedLegalDocument } from '@/lib/i18n/legal-registry';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLocalizedLegalDocument('acceptable-use-policy', lang);

  return buildLocalizedMetadata({
    path: '/acceptable-use-policy',
    rawTitle: doc.title,
    rawDescription: doc.metaDescription,
    type: 'article',
  });
}

export default async function AcceptableUsePolicyPage() {
  const lang = await getRequestLanguage();
  return <LegalPageRenderer slug="acceptable-use-policy" lang={lang} />;
}