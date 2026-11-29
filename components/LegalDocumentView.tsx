// File: components/LegalDocumentView.tsx
import React from 'react';
import Link from 'next/link';
import LegalLayout from '@/components/LegalLayout';
import { getLegalDocument } from '@/lib/i18n/legal-docs';
import type {
  LegalBlock,
  LegalInlinePart,
  LegalListItem,
  LegalSlug,
} from '@/lib/i18n/legal-types';
import { localizeHref, type LanguageCode } from '@/lib/i18n/types';
import { getRequestLanguage } from '@/lib/seo/metadata';
import { getBaseUrl } from '@/lib/seo/sitemap';

interface LegalDocumentViewProps {
  slug: LegalSlug;
}

function renderInlinePart(
  part: LegalInlinePart,
  idx: number,
  lang: LanguageCode
): React.ReactNode {
  switch (part.type) {
    case 'text':
      return <React.Fragment key={idx}>{part.value}</React.Fragment>;
    case 'strong':
      return <strong key={idx}>{part.value}</strong>;
    case 'code':
      return (
        <code key={idx} dir="ltr">
          {part.value}
        </code>
      );
    case 'link':
      if (part.external || part.href.startsWith('http') || part.href.startsWith('mailto:')) {
        return (
          <a
            key={idx}
            href={part.href}
            target={part.href.startsWith('http') ? '_blank' : undefined}
            rel={part.href.startsWith('http') ? 'noreferrer noopener' : undefined}
            className="text-[var(--accent-primary-text)] font-semibold hover:underline"
          >
            {part.label}
          </a>
        );
      }
      return (
        <Link
          key={idx}
          href={localizeHref(part.href, lang)}
          className="text-[var(--accent-primary-text)] font-semibold hover:underline"
        >
          {part.label}
        </Link>
      );
  }
}

function renderListItem(
  item: LegalListItem,
  idx: number,
  lang: LanguageCode
): React.ReactNode {
  if (typeof item === 'string') {
    return <li key={idx}>{item}</li>;
  }

  if ('parts' in item) {
    return (
      <li key={idx}>
        {item.parts.map((part, pIdx) => renderInlinePart(part, pIdx, lang))}
      </li>
    );
  }

  return (
    <li key={idx}>
      {item.lead ? <strong>{item.lead} </strong> : null}
      {item.text}
      {item.link
        ? item.link.external ||
          item.link.href.startsWith('http') ||
          item.link.href.startsWith('mailto:')
          ? (
            <a
              href={item.link.href}
              target={item.link.href.startsWith('http') ? '_blank' : undefined}
              rel={
                item.link.href.startsWith('http')
                  ? 'noreferrer noopener'
                  : undefined
              }
              className="text-[var(--accent-primary-text)] font-semibold hover:underline"
            >
              {item.link.label}
            </a>
          )
          : (
            <Link
              href={localizeHref(item.link.href, lang)}
              className="text-[var(--accent-primary-text)] font-semibold hover:underline"
            >
              {item.link.label}
            </Link>
          )
        : null}
      {item.suffix || null}
    </li>
  );
}

function renderBlock(
  block: LegalBlock,
  idx: number,
  lang: LanguageCode
): React.ReactNode {
  switch (block.type) {
    case 'p':
      return <p key={idx}>{block.text}</p>;

    case 'pParts':
      return (
        <p key={idx}>
          {block.parts.map((part, pIdx) => renderInlinePart(part, pIdx, lang))}
        </p>
      );

    case 'list':
      if (block.ordered) {
        return (
          <ol
            key={idx}
            className="list-decimal ps-5 space-y-1.5 text-[var(--ink-secondary)]"
          >
            {block.items.map((item, iIdx) => renderListItem(item, iIdx, lang))}
          </ol>
        );
      }
      return (
        <ul
          key={idx}
          className="list-disc ps-5 space-y-1.5 text-[var(--ink-secondary)]"
        >
          {block.items.map((item, iIdx) => renderListItem(item, iIdx, lang))}
        </ul>
      );

    case 'table':
      return (
        <div
          key={idx}
          className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)]"
        >
          <table className="w-full text-start border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)] text-[var(--ink-primary)]">
                {block.headers.map((header, hIdx) => (
                  <th key={hIdx} className="p-3 font-bold text-start">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={
                        cIdx === 0
                          ? 'p-3 font-bold text-[var(--ink-primary)] whitespace-nowrap'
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

    case 'callout':
      return (
        <div
          key={idx}
          className="p-4 sm:p-5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]"
        >
          {block.rows.map((row, rIdx) => (
            <p key={rIdx}>
              <strong className="text-[var(--ink-primary)]">
                {row.label}:{' '}
              </strong>
              {row.href ? (
                <a
                  href={row.href}
                  target={row.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    row.href.startsWith('http')
                      ? 'noreferrer noopener'
                      : undefined
                  }
                  dir="ltr"
                  className="text-[var(--accent-primary-text)] font-semibold hover:underline"
                >
                  {row.value}
                </a>
              ) : row.code ? (
                <code dir="ltr">{row.value}</code>
              ) : (
                <span>{row.value}</span>
              )}
            </p>
          ))}
        </div>
      );
  }
}

export default async function LegalDocumentView({
  slug,
}: LegalDocumentViewProps) {
  const lang = await getRequestLanguage();
  const doc = getLegalDocument(slug, lang);
  const currentPath = `/${slug}`;
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}${localizeHref(currentPath, lang)}`;

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: doc.title,
    description: doc.metaDescription,
    url: canonicalUrl,
    inLanguage: lang,
    dateModified: doc.lastUpdatedIso,
  };

  return (
    <LegalLayout
      title={doc.title}
      subtitle={doc.subtitle}
      summary={doc.summary}
      lastUpdated={doc.lastUpdatedIso}
      currentPath={currentPath}
      lang={lang}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {doc.sections.map((section, sIdx) => (
        <section key={sIdx} className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
            {section.heading}
          </h2>
          {section.blocks.map((block, bIdx) => renderBlock(block, bIdx, lang))}
        </section>
      ))}
    </LegalLayout>
  );
}