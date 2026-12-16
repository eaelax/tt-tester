export type LegalPageSlug =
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

export type LegalInlineRun =
  | { type: 'text'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string }
  | { type: 'external'; text: string; href: string }
  | { type: 'email'; email: string };

export type LegalInlineContent = string | LegalInlineRun[];

export type LegalBlock =
  | { kind: 'p'; content: LegalInlineContent }
  | { kind: 'ul'; items: LegalInlineContent[] }
  | { kind: 'ol'; items: LegalInlineContent[] }
  | { kind: 'table'; headers: string[]; rows: string[][] }
  | {
      kind: 'box';
      items: {
        label: string;
        value: string | LegalInlineRun;
      }[];
    };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocumentData {
  title: string;
  subtitle: string;
  summary: string;
  metaDescription: string;
  sections: LegalSection[];
}

export type LegalDocumentMap = Record<LegalPageSlug, LegalDocumentData>;