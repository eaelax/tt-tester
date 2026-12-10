'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import { stripLangPrefix } from '@/lib/i18n/types';

export interface RelatedDiscoveryItem {
  href: string;
  label: string;
  description?: string;
}

interface CreatorToolsSectionProps {
  currentPath?: string;
  excludePaths?: readonly string[];
  filterPaths?: readonly string[];
  extraLinks?: readonly RelatedDiscoveryItem[];
  variant?: 'grid' | 'compact';
  heading?: string;
  subtitle?: string;
  id?: string;
}

const ALL_TOOLS = [
  { href: '/tiktok-profile-viewer', titleKey: 'tools.t3Title', descKey: 'tools.t3Desc' },
  {
    href: '/tiktok-video-viewer',
    titleKey: 'page.videoViewer.crumb',
    descKey: 'page.videoViewer.bandSubtitle',
  },
  {
    href: '/tiktok-username-search',
    titleKey: 'page.usernameSearch.crumb',
    descKey: 'page.usernameSearch.bandSubtitle',
  },
  { href: '/tiktok-video-downloader', titleKey: 'tools.t1Title', descKey: 'tools.t1Desc' },
  { href: '/tiktok-mp3-downloader', titleKey: 'tools.t2Title', descKey: 'tools.t2Desc' },
  { href: '/tiktok-story-downloader', titleKey: 'tools.t5Title', descKey: 'tools.t5Desc' },
  { href: '/tiktok-photo-downloader', titleKey: 'tools.t6Title', descKey: 'tools.t6Desc' },
  { href: '/tiktok-watermark-remover', titleKey: 'tools.t10Title', descKey: 'tools.t10Desc' },
  { href: '/tiktok-analytics', titleKey: 'tools.t4Title', descKey: 'tools.t4Desc' },
  { href: '/tiktok-money-calculator', titleKey: 'tools.t7Title', descKey: 'tools.t7Desc' },
  { href: '/tiktok-engagement-calculator', titleKey: 'tools.t8Title', descKey: 'tools.t8Desc' },
  { href: '/tiktok-caption-generator', titleKey: 'tools.t9Title', descKey: 'tools.t9Desc' },
] as const;

export default function CreatorToolsSection({
  currentPath,
  excludePaths = [],
  filterPaths,
  extraLinks = [],
  variant = 'grid',
  heading,
  subtitle,
  id = 'tools',
}: CreatorToolsSectionProps) {
  const { t, localizeHref } = useI18n();

  const normalizedCurrent = currentPath ? stripLangPrefix(currentPath) : '';
  const blocked = new Set<string>(
    [normalizedCurrent, ...excludePaths.map((p) => stripLangPrefix(p))].filter(Boolean)
  );
  const allowedSet =
    filterPaths && filterPaths.length > 0
      ? new Set(filterPaths.map((p) => stripLangPrefix(p)))
      : null;

  const visibleItems: RelatedDiscoveryItem[] = [];
  const seenHrefs = new Set<string>();

  for (const tool of ALL_TOOLS) {
    if (blocked.has(tool.href)) continue;
    if (allowedSet && !allowedSet.has(tool.href)) continue;
    if (seenHrefs.has(tool.href)) continue;
    seenHrefs.add(tool.href);
    visibleItems.push({
      href: tool.href,
      label: t(tool.titleKey),
      description: t(tool.descKey),
    });
  }

  for (const extra of extraLinks) {
    const cleanHref = stripLangPrefix(extra.href);
    if (!cleanHref || blocked.has(cleanHref) || seenHrefs.has(cleanHref)) {
      continue;
    }
    seenHrefs.add(cleanHref);
    visibleItems.push({
      href: cleanHref,
      label: extra.label,
      description: extra.description,
    });
  }

  if (visibleItems.length === 0) {
    return null;
  }

  const resolvedHeading = heading || t('tools.title');
  const resolvedSubtitle = subtitle ?? (variant === 'grid' ? t('tools.subtitle') : '');

  if (variant === 'compact') {
    return (
      <section
        id={id}
        aria-label={resolvedHeading}
        className="w-full p-5 sm:p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] mb-8"
      >
        <div className="mb-4">
          <h2 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] tracking-tight">
            {resolvedHeading}
          </h2>
          {resolvedSubtitle ? (
            <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1 leading-relaxed">
              {resolvedSubtitle}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {visibleItems.map((item) => (
            <Link
              key={item.href}
              href={localizeHref(item.href)}
              className="group min-h-[54px] p-3.5 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] flex items-center justify-between gap-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors truncate">
                  {item.label}
                </div>
                {item.description ? (
                  <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                    {item.description}
                  </div>
                ) : null}
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 transition-colors rtl:rotate-180" />
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div id={id} className="w-full scroll-mt-20">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
          {resolvedHeading}
        </h2>
        {resolvedSubtitle ? (
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            {resolvedSubtitle}
          </p>
        ) : null}
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 ${
          visibleItems.length <= 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        }`}
      >
        {visibleItems.map((item, idx) => (
          <Link
            key={item.href}
            href={localizeHref(item.href)}
            className="group p-4 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors duration-150 flex flex-col justify-between min-h-[144px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <div>
              <span className="inline-block text-[11px] font-mono font-bold text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] tabular-nums mb-2 transition-colors duration-150">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors duration-150 line-clamp-1">
                {item.label}
              </h3>
              {item.description ? (
                <p className="text-xs text-[var(--ink-secondary)] leading-snug line-clamp-2 mt-1.5">
                  {item.description}
                </p>
              ) : null}
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors duration-150">
              <span>{t('tools.openTool')}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] transition-colors duration-150 rtl:rotate-180" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}