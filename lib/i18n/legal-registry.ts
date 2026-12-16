import type { LanguageCode } from './types';
import type {
  LegalDocumentData,
  LegalDocumentMap,
  LegalPageSlug,
} from './legal-types';
import { LEGAL_EN } from './legal-en';
import { LEGAL_AR, LEGAL_FR, LEGAL_ES } from './legal-ar-fr-es';
import { LEGAL_DE, LEGAL_RU, LEGAL_ZH } from './legal-de-ru-zh';
import { LEGAL_PT, LEGAL_HE, LEGAL_HI } from './legal-pt-he-hi';

const LEGAL_BY_LANG: Record<LanguageCode, LegalDocumentMap> = {
  en: LEGAL_EN,
  ar: LEGAL_AR,
  fr: LEGAL_FR,
  es: LEGAL_ES,
  de: LEGAL_DE,
  ru: LEGAL_RU,
  zh: LEGAL_ZH,
  pt: LEGAL_PT,
  he: LEGAL_HE,
  hi: LEGAL_HI,
};

const REVIEW_DATE = new Date(Date.UTC(2026, 10, 6));

export function getLocalizedLegalDocument(
  slug: LegalPageSlug,
  lang: LanguageCode
): LegalDocumentData {
  return LEGAL_BY_LANG[lang]?.[slug] || LEGAL_EN[slug];
}

export function getLocalizedLegalReviewDate(lang: LanguageCode): string {
  try {
    return new Intl.DateTimeFormat(lang, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(REVIEW_DATE);
  } catch {
    return 'November 6, 2026';
  }
}