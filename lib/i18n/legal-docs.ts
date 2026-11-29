// File: lib/i18n/legal-docs.ts
import type { LanguageCode } from './types';
import type { LegalDocsRegistry, LegalDocumentData, LegalSlug } from './legal-types';
import { EN_LEGAL_DOCS } from './legal-docs-en';
import { AR_LEGAL_DOCS, HE_LEGAL_DOCS } from './legal-docs-rtl';
import {
  FR_LEGAL_DOCS,
  ES_LEGAL_DOCS,
  DE_LEGAL_DOCS,
  PT_LEGAL_DOCS,
} from './legal-docs-eu';
import {
  RU_LEGAL_DOCS,
  ZH_LEGAL_DOCS,
  HI_LEGAL_DOCS,
} from './legal-docs-global';

export const LEGAL_DOCS_BY_LANG: LegalDocsRegistry = {
  en: EN_LEGAL_DOCS,
  ar: AR_LEGAL_DOCS,
  fr: FR_LEGAL_DOCS,
  es: ES_LEGAL_DOCS,
  de: DE_LEGAL_DOCS,
  ru: RU_LEGAL_DOCS,
  zh: ZH_LEGAL_DOCS,
  pt: PT_LEGAL_DOCS,
  he: HE_LEGAL_DOCS,
  hi: HI_LEGAL_DOCS,
};

export const LEGAL_SIDEBAR_SLUGS: { href: `/${LegalSlug}`; key: string }[] = [
  { href: '/terms-of-service', key: 'terms' },
  { href: '/privacy-policy', key: 'privacy' },
  { href: '/cookie-policy', key: 'cookies' },
  { href: '/disclaimer', key: 'disclaimer' },
  { href: '/legal-notice', key: 'notice' },
  { href: '/copyright-policy', key: 'copyright' },
  { href: '/tiktok-independence-disclaimer', key: 'independence' },
  { href: '/public-content-policy', key: 'publicContent' },
  { href: '/content-removal-policy', key: 'removal' },
  { href: '/acceptable-use-policy', key: 'acceptableUse' },
  { href: '/security-policy', key: 'security' },
  { href: '/service-availability-policy', key: 'availability' },
];

export function getLegalDocument(
  slug: LegalSlug,
  lang: LanguageCode
): LegalDocumentData {
  const langMap = LEGAL_DOCS_BY_LANG[lang] || EN_LEGAL_DOCS;
  return langMap[slug] || EN_LEGAL_DOCS[slug];
}