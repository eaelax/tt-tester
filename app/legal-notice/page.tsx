import type { Metadata } from 'next';
import LegalPageRenderer from '@/components/LegalPageRenderer';
import { getLocalizedLegalDocument } from '@/lib/i18n/legal-registry';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLocalizedLegalDocument('legal-notice', lang);

  return buildLocalizedMetadata({
    path: '/legal-notice',
    rawTitle: doc.title,
    rawDescription: doc.metaDescription,
    type: 'article',
  });
}

export default async function LegalNoticePage() {
  const lang = await getRequestLanguage();
  return <LegalPageRenderer slug="legal-notice" lang={lang} />;
}