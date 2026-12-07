// File: lib/i18n/legal-types.ts
import type { LanguageCode } from './types';

export type LegalSlug =
  | 'terms-of-service'
  | 'privacy-policy'
  | 'cookie-policy'
  | 'disclaimer'
  | 'legal-notice'
  | 'copyright-policy'
  | 'tiktok-independence-disclaimer'
  | 'public-content-policy'
  | 'content-removal-policy'
  | 'acceptable-use-policy'
  | 'security-policy'
  | 'service-availability-policy';

export type LegalInlinePart =
  | { type: 'text'; value: string }
  | { type: 'strong'; value: string }
  | { type: 'code'; value: string }
  | { type: 'link'; label: string; href: string; external?: boolean };

export type LegalListItem =
  | string
  | {
      lead?: string;
      text: string;
      link?: { label: string; href: string; external?: boolean };
      suffix?: string;
    }
  | {
      parts: LegalInlinePart[];
    };

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'pParts'; parts: LegalInlinePart[] }
  | { type: 'list'; ordered?: boolean; items: LegalListItem[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | {
      type: 'callout';
      rows: { label: string; value: string; href?: string; code?: boolean }[];
    };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocumentData {
  slug: LegalSlug;
  navKey: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  summary: string;
  lastUpdatedIso: string;
  sections: LegalSection[];
}

export type LegalSlugMap = Record<LegalSlug, LegalDocumentData>;

export type LegalDocsRegistry = Record<LanguageCode, LegalSlugMap>;