'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/Breadcrumbs';
import { useI18n } from '@/lib/i18n/context';

export interface SubpageCta {
  label: string;
  href: string;
}

export interface SubpageKeywordLink {
  label: string;
  href: string;
}

interface SubpageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  baseUrl?: string;
  primaryCta?: SubpageCta;
  secondaryCta?: SubpageCta;
  keywords?: SubpageKeywordLink[];
  showCapabilities?: boolean;
  children?: ReactNode;
}

export default function SubpageHeader({
  title,
  subtitle,
  breadcrumbs,
  baseUrl,
  primaryCta,
  secondaryCta,
  keywords,
  showCapabilities = true,
  children,
}: SubpageHeaderProps) {
  const { t, localizeHref } = useI18n();

  const resolvedPrimary: SubpageCta = primaryCta ?? {
    label: t('page.about.ctaPrimary'),
    href: '/',
  };

  const resolvedSecondary: SubpageCta = secondaryCta ?? {
    label: t('hero.ctaCreators'),
    href: '/creators',
  };

  const resolvedKeywords: SubpageKeywordLink[] =
    keywords && keywords.length > 0
      ? keywords
      : [
          { label: t('nav.tool.video.label'), href: '/tiktok-video-downloader' },
          { label: t('nav.tool.mp3.label'), href: '/tiktok-mp3-downloader' },
          { label: t('nav.tool.viewer.label'), href: '/tiktok-profile-viewer' },
          { label: t('nav.tool.photo.label'), href: '/tiktok-photo-downloader' },
        ];

  return (
    <section className="w-full hero-studio-backdrop hero-header-uniform border-b border-[var(--border-subtle)]">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} baseUrl={baseUrl} align="center" />
        )}

        <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-[1.2] max-w-3xl">
          {title}
        </h1>

        <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-3 leading-relaxed max-w-2xl">
          {subtitle}
        </p>

        {children && <div className="w-full max-w-2xl mt-6 text-start">{children}</div>}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={localizeHref(resolvedPrimary.href)}
            className="min-h-[44px] px-5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>{resolvedPrimary.label}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>

          <Link
            href={localizeHref(resolvedSecondary.href)}
            className="min-h-[44px] px-5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)] text-[var(--ink-primary)] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>{resolvedSecondary.label}</span>
            <ChevronRight className="w-4 h-4 text-[var(--accent-cyan-text)] rtl:rotate-180" />
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {resolvedKeywords.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
              href={localizeHref(item.href)}
              className="h-8 px-3 rounded-lg bg-slate-900/[0.06] hover:bg-[var(--surface-elevated)] border border-slate-900/[0.08] hover:border-[var(--accent-cyan)] text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] inline-flex items-center transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {showCapabilities && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[var(--ink-primary)]/85">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] shrink-0 stroke-[2.5]" />
              <span>{t('cap.hdVideo')}</span>
            </span>
            <span className="hidden sm:block w-px h-3.5 bg-slate-900/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0 stroke-[2.5]" />
              <span>{t('cap.anonymous')}</span>
            </span>
            <span className="hidden sm:block w-px h-3.5 bg-slate-900/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-violet-600 shrink-0 stroke-[2.5]" />
              <span>{t('cap.mp3Audio')}</span>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}