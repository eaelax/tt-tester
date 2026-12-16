import type { Metadata } from 'next';
import LegalPageRenderer from '@/components/LegalPageRenderer';
import { getLocalizedLegalDocument } from '@/lib/i18n/legal-registry';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLocalizedLegalDocument('terms-of-service', lang);

  return buildLocalizedMetadata({
    path: '/terms-of-service',
    rawTitle: doc.title,
    rawDescription: doc.metaDescription,
    type: 'article',
  });
}

export default async function TermsOfServicePage() {
  const lang = await getRequestLanguage();
  return <LegalPageRenderer slug="terms-of-service" lang={lang} />;
}