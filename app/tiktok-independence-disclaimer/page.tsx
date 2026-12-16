import type { Metadata } from 'next';
import LegalPageRenderer from '@/components/LegalPageRenderer';
import { getLocalizedLegalDocument } from '@/lib/i18n/legal-registry';
import { buildLocalizedMetadata, getRequestLanguage } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const doc = getLocalizedLegalDocument('tiktok-independence-disclaimer', lang);

  return buildLocalizedMetadata({
    path: '/tiktok-independence-disclaimer',
    rawTitle: doc.title,
    rawDescription: doc.metaDescription,
    type: 'article',
  });
}

export default async function TikTokIndependenceDisclaimerPage() {
  const lang = await getRequestLanguage();
  return <LegalPageRenderer slug="tiktok-independence-disclaimer" lang={lang} />;
}