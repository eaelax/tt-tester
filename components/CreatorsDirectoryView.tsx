'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ChevronRight, Compass, BarChart3 } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import { CREATORS, CATEGORIES } from '@/lib/creators-data';
import { useI18n } from '@/lib/i18n/context';

const CANONICAL_BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || 'https://tikprofilesviewer.com'
).replace(/\/+$/, '');

const CATEGORY_TRANSLATION_MAP: Record<string, string> = {
  comedy: 'niches.c1',
  'food-cooking': 'niches.c2',
  'tech-ai': 'niches.c3',
  gaming: 'niches.c4',
  'fitness-sports': 'niches.c5',
  'dance-music': 'niches.c6',
  'beauty-fashion': 'niches.c7',
  'education-science': 'niches.c8',
  'travel-adventure': 'niches.c9',
  'pets-animals': 'niches.c10',
};

export default function CreatorsDirectoryView() {
  const { t, localizeHref } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCreators = CREATORS.filter((c) => {
    const matchesCategory =
      selectedCategory === 'all' || c.categorySlug === selectedCategory;
    const matchesSearch =
      c.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeCategoryObj =
    selectedCategory !== 'all'
      ? CATEGORIES.find((cat) => cat.slug === selectedCategory)
      : undefined;
  const activeCategoryLabel = activeCategoryObj
    ? t(CATEGORY_TRANSLATION_MAP[activeCategoryObj.slug] || activeCategoryObj.name)
    : '';

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('page.creators.title'),
    description: t('page.creators.subtitle'),
    url: `${CANONICAL_BASE_URL}${localizeHref('/creators')}`,
  };

  const translateCountry = (country: string): string => {
    const key = `country.${country}`;
    const localized = t(key);
    return localized !== key ? localized : country;
  };

  return (
    <main id="main-content" className="flex-1 w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Unified Gradient Header Band */}
      <section className="w-full hero-studio-backdrop border-b border-[var(--border-subtle)] -mt-16 pt-22 pb-8 sm:pt-26 sm:pb-10">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              {
                label: t('breadcrumb.topCreators'),
                translationKey: 'breadcrumb.topCreators',
              },
            ]}
          />

          <div className="text-center max-w-2xl mx-auto mt-3">
            <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
              {t('page.creators.title')}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
              {t('page.creators.subtitle')}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[980px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <AdSlot placement="header" />

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-4 bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3 rounded-xl shadow-[var(--shadow-card)]">
          <div className="relative w-full md:max-w-xs">
            <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('page.creators.searchPlaceholder')}
              aria-label={t('page.creators.searchPlaceholder')}
              className="w-full h-9 ps-8 pe-3 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-strong)] text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-elevated)] focus:outline-none focus:border-[var(--accent-cyan)] focus:ring-2 focus:ring-[var(--accent-cyan)]/20 transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`h-8 px-3 rounded-full text-xs font-bold shrink-0 transition-colors cursor-pointer border ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent-cyan)] border-[var(--accent-cyan)] text-[var(--accent-contrast)] shadow-xs'
                  : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--accent-cyan-soft)] hover:border-[var(--accent-cyan)]'
              }`}
            >
              {t('page.creators.allCategories')}
            </button>
            {CATEGORIES.map((cat) => {
              const catKey = CATEGORY_TRANSLATION_MAP[cat.slug];
              const label = catKey ? t(catKey) : cat.name;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`h-8 px-3 rounded-full text-xs font-bold shrink-0 transition-colors cursor-pointer border ${
                    selectedCategory === cat.slug
                      ? 'bg-[var(--accent-cyan)] border-[var(--accent-cyan)] text-[var(--accent-contrast)] shadow-xs'
                      : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--accent-cyan-soft)] hover:border-[var(--accent-cyan)]'
                  }`}
                >
                  {label.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Hub Callout */}
        {activeCategoryObj && (
          <div className="mb-5 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-[var(--ink-secondary)] truncate">
              {activeCategoryLabel}
            </span>
            <Link
              href={localizeHref(`/category/${activeCategoryObj.slug}`)}
              className="inline-flex items-center gap-1 font-bold text-[var(--accent-cyan-text)] hover:underline shrink-0"
            >
              <span>{t('page.categories.browse', { name: activeCategoryLabel })}</span>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        )}

        {/* Compact Creators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-8">
          {filteredCreators.map((creator, index) => (
            <Link
              key={creator.username}
              href={localizeHref(`/profile/${creator.username}`)}
              className="group p-4 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors duration-150 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[var(--surface-sunken)] shrink-0 border border-[var(--border-strong)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        creator.avatar ||
                        `/api/avatar?username=${encodeURIComponent(creator.username)}`
                      }
                      alt={creator.displayName}
                      width={48}
                      height={48}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.src = `/api/avatar?username=${encodeURIComponent(
                          creator.username
                        )}`;
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        dir="ltr"
                        className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--pastel-blue)] text-[var(--accent-cyan-text)] border border-[var(--pastel-blue-border)] tabular-nums"
                      >
                        #{index + 1}
                      </span>
                      <span className="text-[11px] text-[var(--ink-muted)] font-semibold truncate">
                        {translateCountry(creator.country)}
                      </span>
                    </div>
                    <h2
                      data-no-translate="true"
                      className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors truncate mt-1"
                    >
                      {creator.displayName}
                    </h2>
                    <p
                      dir="ltr"
                      data-no-translate="true"
                      className="text-[11px] font-mono font-semibold text-[var(--ink-muted)] truncate w-fit"
                    >
                      @{creator.username}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-secondary)] mt-2.5 line-clamp-2 leading-relaxed">
                  {creator.bio}
                </p>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[var(--ink-muted)] block text-[10px] font-semibold">
                      {t('page.creators.followers')}
                    </span>
                    <strong className="text-[var(--ink-primary)] font-mono tabular-nums">
                      {creator.followers}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)] block text-[10px] font-semibold">
                      {t('page.creators.likes')}
                    </span>
                    <strong className="text-[var(--ink-primary)] font-mono tabular-nums">
                      {creator.likes}
                    </strong>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] font-bold transition-colors">
                  <span>{t('page.creators.view')}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCreators.length === 0 && (
          <div className="py-10 px-4 text-center text-[var(--ink-secondary)] bg-[var(--surface-elevated)] rounded-xl border border-[var(--border-subtle)] mb-8">
            <p className="text-sm font-bold text-[var(--ink-primary)]">
              {t('page.creators.emptyTitle', { query: searchQuery })}
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              {t('page.creators.emptySubtitle')}
            </p>
          </div>
        )}

        {/* Crawlable Category Hubs & Profile Lookup Tools */}
        <section className="p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-5 mb-8">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
            <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
              {t('niches.title')}
            </h2>
            <Link
              href={localizeHref('/categories')}
              className="text-xs font-bold text-[var(--accent-cyan-text)] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>{t('niches.allCategories')}</span>
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {CATEGORIES.map((cat) => {
              const catKey = CATEGORY_TRANSLATION_MAP[cat.slug];
              const label = catKey ? t(catKey) : cat.name;
              return (
                <Link
                  key={cat.slug}
                  href={localizeHref(`/category/${cat.slug}`)}
                  className="p-3 rounded-lg bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex flex-col justify-between gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span className="text-xs font-bold text-[var(--ink-primary)] line-clamp-1">
                    {label}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--ink-muted)] tabular-nums">
                    {t('niches.creatorsCount', { count: cat.creatorUsernames.length })}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <Link
              href={localizeHref('/tiktok-profile-viewer')}
              className="min-h-[54px] p-3.5 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] flex items-center justify-between gap-2.5 transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Compass className="w-4 h-4 text-[var(--accent-primary-text)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    {t('nav.tool.viewer.label')}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    {t('nav.tool.viewer.desc')}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
            </Link>

            <Link
              href={localizeHref('/tiktok-username-search')}
              className="min-h-[54px] p-3.5 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] flex items-center justify-between gap-2.5 transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Search className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    {t('page.usernameSearch.crumb')}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    {t('page.usernameSearch.bandSubtitle')}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
            </Link>

            <Link
              href={localizeHref('/tiktok-analytics')}
              className="min-h-[54px] p-3.5 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] flex items-center justify-between gap-2.5 transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <BarChart3 className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    {t('nav.tool.analytics.label')}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    {t('nav.tool.analytics.desc')}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
            </Link>
          </div>
        </section>

        <AdSlot placement="footer" />
      </div>
    </main>
  );
}