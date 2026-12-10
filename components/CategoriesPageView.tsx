// File: components/CategoriesPageView.tsx
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Search, Users, X } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import { CATEGORIES, getCreatorsByCategory } from '@/lib/creators-data';
import {
  CATEGORY_UI_COPY,
  getLocalizedCategoryBundle,
} from '@/lib/i18n/category-faqs';
import { useI18n } from '@/lib/i18n/context';
import type { LanguageCode } from '@/lib/i18n/types';

const CANONICAL_BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || 'https://tikprofilesviewer.com'
).replace(/\/+$/, '');

const HUB_SEARCH_PLACEHOLDER: Record<LanguageCode, string> = {
  en: 'Filter categories by topic, hashtag, or creator...',
  ar: 'ابحث في التصنيفات بالموضوع أو الوسم أو اسم المبدع...',
  fr: 'Filtrer les catégories par thème, hashtag ou créateur...',
  es: 'Filtrar categorías por tema, etiqueta o creador...',
  de: 'Kategorien nach Thema, Hashtag oder Creator filtern...',
  ru: 'Фильтр категорий по теме, хэштегу или автору...',
  zh: '按主题、标签或创作者筛选分类...',
  pt: 'Filtrar categorias por tema, hashtag ou criador...',
  he: 'סנן קטגוריות לפי נושא, תגית או יוצר...',
  hi: 'विषय, हैशटैग या क्रिएटर से श्रेणियां खोजें...',
};

const HUB_EMPTY_MESSAGE: Record<LanguageCode, string> = {
  en: 'No creator categories match your current filter.',
  ar: 'لا توجد تصنيفات تطابق عبارة البحث الحالية.',
  fr: 'Aucune catégorie ne correspond à votre recherche.',
  es: 'Ninguna categoría coincide con tu filtro actual.',
  de: 'Keine Kategorie passt zu deiner aktuellen Suche.',
  ru: 'Ни одна категория не соответствует вашему запросу.',
  zh: '没有分类符合当前的筛选条件。',
  pt: 'Nenhuma categoria corresponde ao filtro atual.',
  he: 'אין קטגוריות התואמות לסינון הנוכחי.',
  hi: 'वर्तमान फ़िल्टर से कोई श्रेणी मेल नहीं खाती।',
};

export default function CategoriesPageView() {
  const { lang, t, localizeHref } = useI18n();
  const ui = CATEGORY_UI_COPY[lang] || CATEGORY_UI_COPY.en;
  const [query, setQuery] = useState('');

  const categoryEntries = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const bundle = getLocalizedCategoryBundle(cat, lang);
      const creators = [...getCreatorsByCategory(cat.slug)].sort(
        (a, b) => b.followerCount - a.followerCount
      );
      return {
        category: cat,
        bundle,
        creators,
      };
    });
  }, [lang]);

  const filteredEntries = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) return categoryEntries;

    return categoryEntries.filter(({ category, bundle, creators }) => {
      return (
        bundle.name.toLowerCase().includes(cleanQuery) ||
        bundle.description.toLowerCase().includes(cleanQuery) ||
        bundle.contentFormats.some((f) =>
          f.toLowerCase().includes(cleanQuery)
        ) ||
        category.trendingTags.some((tag) =>
          tag.toLowerCase().includes(cleanQuery)
        ) ||
        creators.some(
          (c) =>
            c.displayName.toLowerCase().includes(cleanQuery) ||
            c.username.toLowerCase().includes(cleanQuery)
        )
      );
    });
  }, [categoryEntries, query]);

  const canonicalUrl = `${CANONICAL_BASE_URL}${localizeHref('/categories')}`;

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('page.categories.title'),
    description: t('page.categories.subtitle'),
    url: canonicalUrl,
    inLanguage: lang,
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('page.categories.title'),
    inLanguage: lang,
    numberOfItems: categoryEntries.length,
    itemListElement: categoryEntries.map(({ category, bundle }, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: bundle.name,
      url: `${CANONICAL_BASE_URL}${localizeHref(`/category/${category.slug}`)}`,
    })),
  };

  return (
    <main id="main-content" className="flex-1 w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Unified Gradient Header Band */}
      <section className="w-full hero-studio-backdrop border-b border-[var(--border-subtle)] -mt-16 pt-22 pb-8 sm:pt-26 sm:pb-10">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: t('breadcrumb.categories') }]} />

          <div className="text-center max-w-2xl mx-auto mt-3">
            <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
              {t('page.categories.title')}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2.5 leading-relaxed">
              {t('page.categories.subtitle')}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1040px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <AdSlot placement="header" />

        {/* Hub Search & Directory Cross-Link Bar */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                HUB_SEARCH_PLACEHOLDER[lang] || HUB_SEARCH_PLACEHOLDER.en
              }
              aria-label={
                HUB_SEARCH_PLACEHOLDER[lang] || HUB_SEARCH_PLACEHOLDER.en
              }
              className="w-full h-11 ps-9 pe-9 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-strong)] text-base sm:text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-elevated)] focus:outline-none focus:border-[var(--accent-cyan)] focus:ring-2 focus:ring-[var(--accent-cyan)]/20 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={ui.resetFilters}
                className="w-8 h-8 rounded-lg hover:bg-[var(--surface-sunken)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] flex items-center justify-center absolute end-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <Link
            href={localizeHref('/creators')}
            className="min-h-[44px] px-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)] text-xs font-bold text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.browseCreators}</span>
          </Link>
        </div>

        {/* Categories Grid */}
        {filteredEntries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEntries.map(({ category, bundle, creators }) => {
              const categoryHref = localizeHref(`/category/${category.slug}`);
              return (
                <article
                  key={category.slug}
                  className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors duration-150 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-cyan-soft)] border border-[var(--accent-cyan)] text-[var(--accent-cyan-text)] tabular-nums">
                        {t('page.categories.creatorsBadge', {
                          count: creators.length,
                        })}
                      </span>
                      <div className="flex items-center gap-1 overflow-hidden">
                        {category.trendingTags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            dir="ltr"
                            className="text-[10px] font-mono font-semibold text-[var(--ink-muted)] truncate"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base font-bold text-[var(--ink-primary)] leading-snug">
                        <Link
                          href={categoryHref}
                          className="hover:text-[var(--accent-cyan-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] rounded"
                        >
                          {bundle.name}
                        </Link>
                      </h2>
                      <p className="text-xs text-[var(--ink-secondary)] mt-1.5 line-clamp-2 leading-relaxed">
                        {bundle.description}
                      </p>
                    </div>

                    {/* Featured Creator Links inside this Category */}
                    {creators.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {creators.slice(0, 3).map((creator) => (
                          <Link
                            key={creator.username}
                            href={localizeHref(`/profile/${creator.username}`)}
                            dir="ltr"
                            data-no-translate="true"
                            className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--ink-secondary)] hover:text-[var(--accent-cyan-text)] transition-colors"
                          >
                            @{creator.username}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    href={categoryHref}
                    className="min-h-[44px] pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] rounded"
                  >
                    <span>{t('page.categories.browse', { name: bundle.name })}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180 shrink-0" />
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
            <p className="text-sm font-bold text-[var(--ink-primary)]">
              {HUB_EMPTY_MESSAGE[lang] || HUB_EMPTY_MESSAGE.en}
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-h-[44px] px-5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer transition-colors"
            >
              {ui.resetFilters}
            </button>
          </div>
        )}

        <AdSlot placement="footer" />
      </div>
    </main>
  );
}