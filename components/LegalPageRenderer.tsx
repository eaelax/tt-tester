// components/LegalPageRenderer.tsx
import Link from 'next/link';
import LegalLayout from '@/components/LegalLayout';
import {
  getLocalizedLegalDocument,
  getLocalizedLegalReviewDate,
} from '@/lib/i18n/legal-registry';
import type {
  LegalBlock,
  LegalInlineContent,
  LegalInlineRun,
  LegalPageSlug,
} from '@/lib/i18n/legal-types';
import { localizeHref, type LanguageCode } from '@/lib/i18n/types';
import { getBaseUrl } from '@/lib/seo/sitemap';

function renderInlineRun(
  run: LegalInlineRun,
  lang: LanguageCode,
  key: number
): React.ReactNode {
  switch (run.type) {
    case 'text':
      return <span key={key}>{run.text}</span>;
    case 'strong':
      return <strong key={key}>{run.text}</strong>;
    case 'code':
      return (
        <code key={key} dir="ltr">
          {run.text}
        </code>
      );
    case 'link':
      return (
        <Link
          key={key}
          href={localizeHref(run.href, lang)}
          className="text-[var(--accent-primary-text)] font-semibold hover:underline"
        >
          {run.text}
        </Link>
      );
    case 'external':
      return (
        <a
          key={key}
          href={run.href}
          target="_blank"
          rel="noreferrer noopener"
          className="text-[var(--accent-primary-text)] font-semibold hover:underline"
        >
          {run.text}
        </a>
      );
    case 'email':
      return (
        <a
          key={key}
          href={`mailto:${run.email}`}
          dir="ltr"
          className="text-[var(--accent-primary-text)] font-semibold hover:underline"
        >
          {run.email}
        </a>
      );
  }
}

function renderInlineContent(
  content: LegalInlineContent,
  lang: LanguageCode
): React.ReactNode {
  if (typeof content === 'string') {
    return content;
  }
  return content.map((run, idx) => renderInlineRun(run, lang, idx));
}

function renderBlock(
  block: LegalBlock,
  lang: LanguageCode,
  key: number
): React.ReactNode {
  switch (block.kind) {
    case 'p':
      return <p key={key}>{renderInlineContent(block.content, lang)}</p>;
    case 'ul':
      return (
        <ul
          key={key}
          className="list-disc ps-5 space-y-1.5 text-[var(--ink-secondary)]"
        >
          {block.items.map((item, idx) => (
            <li key={idx}>{renderInlineContent(item, lang)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol
          key={key}
          className="list-decimal ps-5 space-y-1.5 text-[var(--ink-secondary)]"
        >
          {block.items.map((item, idx) => (
            <li key={idx}>{renderInlineContent(item, lang)}</li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div
          key={key}
          className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)]"
        >
          <table className="w-full text-start border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)] text-[var(--ink-primary)]">
                {block.headers.map((header, idx) => (
                  <th key={idx} className="p-3 font-bold text-start">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
              {block.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={
                        cellIdx === 0
                          ? 'p-3 font-bold text-[var(--ink-primary)] whitespace-nowrap'
                          : cellIdx === row.length - 1
                          ? 'p-3 whitespace-nowrap'
                          : 'p-3'
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'box':
      return (
        <div
          key={key}
          className="p-4 sm:p-5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] text-xs sm:text-sm space-y-1.5 text-[var(--ink-secondary)]"
        >
          {block.items.map((entry, idx) => (
            <p key={idx}>
              <strong className="text-[var(--ink-primary)]">
                {entry.label}:
              </strong>{' '}
              {typeof entry.value === 'string'
                ? entry.value
                : renderInlineRun(entry.value, lang, idx)}
            </p>
          ))}
        </div>
      );
  }
}

interface LegalPageRendererProps {
  slug: LegalPageSlug;
  lang: LanguageCode;
}

export default function LegalPageRenderer({
  slug,
  lang,
}: LegalPageRendererProps) {
  const doc = getLocalizedLegalDocument(slug, lang);
  const reviewDate = getLocalizedLegalReviewDate(lang);

  return (
    <LegalLayout
      title={doc.title}
      subtitle={doc.subtitle}
      summary={doc.summary}
      lastUpdated={reviewDate}
      currentPath={`/${slug}`}
      baseUrl={getBaseUrl()}
    >
      {doc.sections.map((section, idx) => (
        <section key={idx} className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
            {section.heading}
          </h2>
          {section.blocks.map((block, bIdx) => renderBlock(block, lang, bIdx))}
        </section>
      ))}
    </LegalLayout>
  );
}