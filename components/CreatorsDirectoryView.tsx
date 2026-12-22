'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ChevronRight } from 'lucide-react';
import SubpageHeader from '@/components/SubpageHeader';
import { CREATORS, CATEGORIES } from '@/lib/creators-data';
import { useI18n } from '@/lib/i18n/context';
import { getLocalizedCreatorMeta } from '@/lib/i18n/creators-localized';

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

interface CreatorsDirectoryViewProps {
  baseUrl?: string;
}

export default function CreatorsDirectoryView({ baseUrl }: CreatorsDirectoryViewProps) {
  const { lang, t, localizeHref } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const queryLower = searchQuery.toLowerCase();
  const filteredCreators = CREATORS.filter((c) => {
    const matchesCategory =
      selectedCategory === 'all' || c.categorySlug === selectedCategory;
    const localizedMeta = getLocalizedCreatorMeta(c, lang);
    const matchesSearch =
      !queryLower ||
      c.displayName.toLowerCase().includes(queryLower) ||
      c.username.toLowerCase().includes(queryLower) ||
      c.bio.toLowerCase().includes(queryLower) ||
      localizedMeta.bio.toLowerCase().includes(queryLower) ||
      localizedMeta.country.toLowerCase().includes(queryLower);
    return matchesCategory && matchesSearch;
  });

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('page.creators.title'),
    description: t('page.creators.subtitle'),
    inLanguage: lang,
    url: `https://tikprofilesviewer.com${localizeHref('/creators')}`,
  };

  return (
    <main className="flex-1 w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <SubpageHeader
        title={t('page.creators.title')}
        subtitle={t('page.creators.subtitle')}
        baseUrl={baseUrl}
        breadcrumbs={[
          {
            label: t('breadcrumb.topCreators'),
            translationKey: 'breadcrumb.topCreators',
          },
        ]}
        primaryCta={{
          label: t('page.about.ctaPrimary'),
          href: '/',
        }}
        secondaryCta={{
          label: t('nav.categories'),
          href: '/categories',
        }}
        keywords={[
          { label: t('niches.c1'), href: '/category/comedy' },
          { label: t('niches.c2'), href: '/category/food-cooking' },
          { label: t('niches.c3'), href: '/category/tech-ai' },
          { label: t('niches.c6'), href: '/category/dance-music' },
        ]}
      />

      <div className="max-w-[980px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-6 bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3 rounded-xl shadow-[var(--shadow-card)]">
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
                  className={`h-8 px-3 rounded-full text-xs font-bold shrink-0 whitespace-nowrap transition-colors cursor-pointer border ${
                    selectedCategory === cat.slug
                      ? 'bg-[var(--accent-cyan)] border-[var(--accent-cyan)] text-[var(--accent-contrast)] shadow-xs'
                      : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--accent-cyan-soft)] hover:border-[var(--accent-cyan)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Creators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-10">
          {filteredCreators.map((creator, index) => {
            const { country: localizedCountry, bio: localizedBio } =
              getLocalizedCreatorMeta(creator, lang);

            return (
              <Link
                key={creator.username}
                href={localizeHref(`/profile/${creator.username}`)}
                className="group p-4 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors duration-150 flex flex-col justify-between"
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
                          {localizedCountry}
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
                    {localizedBio}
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
            );
          })}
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
      </div>
    </main>
  );
}