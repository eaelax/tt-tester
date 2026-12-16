import type { Metadata } from 'next';
import LegalPageRenderer from '@/components/LegalPageRenderer';
import { getLocalizedLegalDocument } from '@/lib/i18n/legal-registry';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLocalizedLegalDocument('copyright-policy', lang);

  return buildLocalizedMetadata({
    path: '/copyright-policy',
    rawTitle: doc.title,
    rawDescription: doc.metaDescription,
    type: 'article',
  });
}

export default async function CopyrightPolicyPage() {
  const lang = await getRequestLanguage();
  return <LegalPageRenderer slug="copyright-policy" lang={lang} />;
}