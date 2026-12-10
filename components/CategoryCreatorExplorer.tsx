// File: components/CategoryCreatorExplorer.tsx
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Globe, Search, X } from 'lucide-react';
import { CATEGORY_UI_COPY } from '@/lib/i18n/category-faqs';
import { localizeHref, type LanguageCode } from '@/lib/i18n/types';

export interface CategoryCreatorCardItem {
  username: string;
  displayName: string;
  avatar: string;
  verified: boolean;
  country: string;
  countryLabel: string;
  followers: string;
  followerCount: number;
  likes: string;
  heartCount: number;
  knownFor: string;
  postingTopics: string[];
  snapshotDate: string;
}

interface CategoryCreatorExplorerProps {
  creators: CategoryCreatorCardItem[];
  categoryName: string;
  snapshotDateLabel: string;
  lang: LanguageCode;
  verifiedLabel: string;
}

type SortKey = 'followers' | 'likes' | 'name';

const PAGE_SIZE = 12;

export default function CategoryCreatorExplorer({
  creators,
  categoryName,
  snapshotDateLabel,
  lang,
  verifiedLabel,
}: CategoryCreatorExplorerProps) {
  const ui = CATEGORY_UI_COPY[lang] || CATEGORY_UI_COPY.en;

  const [query, setQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [sortBy, setSortBy] = useState<SortKey>('followers');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const countryOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const c of creators) {
      if (c.country && !seen.has(c.country)) {
        seen.set(c.country, c.countryLabel || c.country);
      }
    }
    return Array.from(seen.entries()).map(([value, label]) => ({
      value,
      label,
    }));
  }, [creators]);

  const topicOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of creators) {
      for (const topic of c.postingTopics) {
        counts.set(topic, (counts.get(topic) || 0) + 1);
      }
    }
    return Array.from(counts.keys()).slice(0, 10);
  }, [creators]);

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = creators.filter((creator) => {
      if (selectedCountry !== 'all' && creator.country !== selectedCountry) {
        return false;
      }
      if (
        selectedTopic !== 'all' &&
        !creator.postingTopics.includes(selectedTopic)
      ) {
        return false;
      }
      if (!normalizedQuery) return true;

      return (
        creator.displayName.toLowerCase().includes(normalizedQuery) ||
        creator.username.toLowerCase().includes(normalizedQuery) ||
        creator.knownFor.toLowerCase().includes(normalizedQuery) ||
        creator.countryLabel.toLowerCase().includes(normalizedQuery) ||
        creator.postingTopics.some((t) =>
          t.toLowerCase().includes(normalizedQuery)
        )
      );
    });

    const sorted = [...filtered];
    if (sortBy === 'followers') {
      sorted.sort((a, b) => b.followerCount - a.followerCount);
    } else if (sortBy === 'likes') {
      sorted.sort((a, b) => b.heartCount - a.heartCount);
    } else {
      sorted.sort((a, b) => a.displayName.localeCompare(b.displayName));
    }

    return sorted;
  }, [creators, query, selectedCountry, selectedTopic, sortBy]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCountry !== 'all' ||
    selectedTopic !== 'all';

  const visibleCreators = filteredAndSorted.slice(0, visibleCount);
  const remainingCount = Math.max(
    0,
    filteredAndSorted.length - visibleCreators.length
  );

  const resetAllFilters = () => {
    setQuery('');
    setSelectedCountry('all');
    setSelectedTopic('all');
    setSortBy('followers');
    setVisibleCount(PAGE_SIZE);
  };

  if (creators.length === 0) {
    return (
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] text-center space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
          {ui.emptyCategoryTitle}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] max-w-xl mx-auto leading-relaxed">
          {ui.emptyCategoryDesc}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href={localizeHref('/categories', lang)}
            className="min-h-[44px] px-4 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] text-xs font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {ui.browseCategories}
          </Link>
          <Link
            href={localizeHref('/creators', lang)}
            className="min-h-[44px] px-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)] text-[var(--ink-primary)] text-xs font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {ui.browseCreators}
          </Link>
          <Link
            href={localizeHref('/', lang)}
            className="min-h-[44px] px-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)] text-[var(--ink-primary)] text-xs font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {ui.openViewer}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Snapshot Transparency Note */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
            {ui.directoryHeading(categoryName)}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1 max-w-2xl leading-relaxed">
            {ui.directorySubtitle}
          </p>
        </div>
        <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--ink-primary)] w-fit tabular-nums shrink-0">
          {ui.showingCount(visibleCreators.length, filteredAndSorted.length)}
        </span>
      </div>

      {/* Filter & Sort Workbench */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
              className="w-full h-11 ps-9 pe-9 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-base sm:text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-elevated)] focus:outline-none focus:border-[var(--accent-cyan)] focus:ring-2 focus:ring-[var(--accent-cyan)]/20 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label={ui.resetFilters}
                className="w-8 h-8 rounded-lg hover:bg-[var(--surface-sunken)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center absolute end-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <select
              aria-label={ui.allCountries}
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              disabled={countryOptions.length <= 1}
              className="w-full h-11 px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-base sm:text-xs font-medium text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-cyan)] disabled:opacity-70"
            >
              <option value="all">{ui.allCountries}</option>
              {countryOptions.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label={ui.sortLabel}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full h-11 px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-base sm:text-xs font-medium text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-cyan)]"
            >
              <option value="followers">{ui.sortFollowers}</option>
              <option value="likes">{ui.sortLikes}</option>
              <option value="name">{ui.sortName}</option>
            </select>
          </div>
        </div>

        {/* Topic Filter Pills */}
        {topicOptions.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setSelectedTopic('all');
                setVisibleCount(PAGE_SIZE);
              }}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)] ${
                selectedTopic === 'all'
                  ? 'bg-[var(--accent-cyan)] border-[var(--accent-cyan)] text-[var(--accent-contrast)]'
                  : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--pastel-blue)] hover:border-[var(--accent-cyan)]'
              }`}
            >
              {ui.allTopics}
            </button>

            {topicOptions.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setSelectedTopic(topic === selectedTopic ? 'all' : topic);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)] ${
                  selectedTopic === topic
                    ? 'bg-[var(--accent-cyan)] border-[var(--accent-cyan)] text-[var(--accent-contrast)]'
                    : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--pastel-blue)] hover:border-[var(--accent-cyan)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {topic}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-[36px] px-3 rounded-lg text-xs font-bold shrink-0 text-[var(--accent-primary-text)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer ms-auto"
              >
                {ui.resetFilters}
              </button>
            )}
          </div>
        )}
      </div>

      <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] px-1">
        {ui.snapshotDisclosure(snapshotDateLabel)}
      </p>

      {/* Creator Discovery Cards */}
      {visibleCreators.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCreators.map((creator) => (
            <Link
              key={creator.username}
              href={localizeHref(`/profile/${creator.username}`, lang)}
              className="group p-4 sm:p-5 rounded-2xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors duration-150 flex flex-col justify-between gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[var(--surface-sunken)] shrink-0 border border-[var(--border-subtle)]">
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
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        if (!target.src.includes('/api/avatar')) {
                          target.src = `/api/avatar?username=${encodeURIComponent(
                            creator.username
                          )}`;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3
                        data-no-translate="true"
                        className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors truncate"
                      >
                        {creator.displayName}
                      </h3>
                      {creator.verified && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--pastel-blue)] border border-[var(--pastel-blue-border)] text-[var(--accent-cyan-text)] shrink-0">
                          {verifiedLabel}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-0.5 flex-wrap text-xs text-[var(--ink-muted)]">
                      <span
                        dir="ltr"
                        data-no-translate="true"
                        className="font-mono font-semibold text-[var(--ink-secondary)] truncate"
                      >
                        @{creator.username}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <Globe className="w-3 h-3 shrink-0 text-[var(--accent-cyan-text)]" />
                        <span className="truncate">{creator.countryLabel}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                  {creator.knownFor}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {creator.postingTopics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--surface-canvas)] group-hover:bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-4 tabular-nums min-w-0">
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-[var(--ink-muted)] block truncate">
                      {ui.followersBadge}
                    </span>
                    <strong className="font-mono text-[var(--ink-primary)]">
                      {creator.followers}
                    </strong>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-[var(--ink-muted)] block truncate">
                      {ui.likesBadge}
                    </span>
                    <strong className="font-mono text-[var(--accent-primary-text)]">
                      {creator.likes}
                    </strong>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] shrink-0">
                  <span>{ui.openProfile}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
          <p className="text-sm font-bold text-[var(--ink-primary)]">
            {ui.noFilterMatches}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="min-h-[44px] px-5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer transition-colors"
          >
            {ui.resetFilters}
          </button>
        </div>
      )}

      {/* Scalable Pagination Control */}
      {remainingCount > 0 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="min-h-[44px] px-6 rounded-xl bg-[var(--accent-dark)] hover:bg-[var(--accent-dark-hover)] text-[var(--accent-contrast)] text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
          >
            <span>{ui.showMoreCreators(remainingCount)}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}