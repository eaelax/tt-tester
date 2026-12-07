// File: components/LegalLayout.tsx
import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import { getLocaleDictionaries } from '@/lib/i18n/server';
import {
  interpolateTemplate,
  localizeHref,
  type LanguageCode,
} from '@/lib/i18n/types';
import { getRequestLanguage, LEGAL_LAST_UPDATED_ISO } from '@/lib/seo/metadata';
import { LEGAL_SIDEBAR_SLUGS } from '@/lib/i18n/legal-docs';

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated?: string;
  summary: string;
  currentPath: string;
  lang?: LanguageCode;
  children: React.ReactNode;
}

export default async function LegalLayout({
  title,
  subtitle,
  lastUpdated = LEGAL_LAST_UPDATED_ISO,
  summary,
  currentPath,
  lang,
  children,
}: LegalLayoutProps) {
  const activeLang = lang ?? (await getRequestLanguage());
  const { uiDict, pageDict } = getLocaleDictionaries(activeLang);

  const parsedDate = new Date(lastUpdated);
  const validDate = Number.isNaN(parsedDate.getTime())
    ? new Date(LEGAL_LAST_UPDATED_ISO)
    : parsedDate;
  const isoDate = validDate.toISOString();

  const formattedDate = new Intl.DateTimeFormat(activeLang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(validDate);

  const tPage = (key: string, vars?: Record<string, string | number>) =>
    interpolateTemplate(pageDict[key] ?? uiDict[key] ?? key, vars);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />

      {/* Unified Blurred Gradient Header */}
      <div className="w-full hero-studio-backdrop border-b border-[var(--border-subtle)] -mt-16 pt-22 pb-8 sm:pt-26 sm:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              {
                label: uiDict['breadcrumb.legalCenter'] || 'Legal Center',
                href: '/terms-of-service',
                translationKey: 'breadcrumb.legalCenter',
              },
              { label: title },
            ]}
          />

          <header className="mt-2">
            <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
              {title}
            </h1>

            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            <div className="flex items-center gap-3 mt-3 text-[11px] text-[var(--ink-muted)] font-mono font-semibold flex-wrap">
              <span>{tPage('legal.effective')}</span>
              <span>•</span>
              <span>
                {interpolateTemplate(
                  pageDict['legal.lastReviewed'] || 'Last reviewed: {date}',
                  { date: '' }
                ).trim()}{' '}
                <time dateTime={isoDate}>{formattedDate}</time>
              </span>
            </div>
          </header>

          {/* Summary Callout */}
          <div className="mt-5 p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
            <div className="text-[var(--ink-primary)] font-bold text-xs sm:text-sm mb-1">
              {tPage('legal.keySummary')}
            </div>
            <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
              {summary}
            </p>
          </div>
        </div>
      </div>

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Main Legal Document */}
          <article className="legal-prose lg:col-span-8 bg-[var(--surface-elevated)] p-6 sm:p-8 rounded-xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-6 text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
            {children}

            <div className="pt-6 border-t border-[var(--border-subtle)] mt-8">
              <h3 className="text-sm font-bold text-[var(--ink-primary)] mb-1.5">
                {tPage('legal.questionsHeading')}
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mb-3.5">
                {tPage('legal.questionsBody')}
              </p>
              <a
                href="mailto:legal@tikprofilesviewer.com"
                className="h-9 inline-flex items-center px-4 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] text-xs font-bold transition-colors"
              >
                legal@tikprofilesviewer.com
              </a>
            </div>
          </article>

          {/* Sticky Sidebar Legal Navigation */}
          <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-20">
            <div className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                {tPage('legal.documentsHeading')}
              </h3>
              <nav
                aria-label={tPage('legal.documentsHeading')}
                className="flex flex-col space-y-1"
              >
                {LEGAL_SIDEBAR_SLUGS.map((page) => {
                  const isActive = currentPath === page.href;
                  return (
                    <Link
                      key={page.href}
                      href={localizeHref(page.href, activeLang)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors border ${
                        isActive
                          ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)]/30 text-[var(--accent-primary-text)]'
                          : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
                      }`}
                    >
                      <span className="truncate">
                        {tPage(`legal.nav.${page.key}`)}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 rtl:rotate-180 ${
                          isActive
                            ? 'text-[var(--accent-primary-text)]'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] text-xs text-[var(--ink-secondary)] leading-relaxed">
              <span className="font-bold text-[var(--ink-primary)] block mb-1">
                {tPage('legal.independentTitle')}
              </span>
              {tPage('legal.independentBody')}
            </div>

            <AdSlot placement="sidebar" className="my-0" />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}