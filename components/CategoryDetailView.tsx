// File: components/CategoryDetailView.tsx
import Link from 'next/link';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import TikTokProfileViewer from '@/components/TikTokProfileViewer';
import CategoryCreatorExplorer, {
  type CategoryCreatorCardItem,
} from '@/components/CategoryCreatorExplorer';
import {
  getCreatorsByCategory,
  getRelatedCategories,
  type CategoryData,
  type CreatorData,
} from '@/lib/creators-data';
import { getLocaleDictionaries } from '@/lib/i18n/server';
import {
  CATEGORY_NICHE_KEY_MAP,
  CATEGORY_UI_COPY,
  getLocalizedCategoryBundle,
  getLocalizedCreatorProfile,
} from '@/lib/i18n/category-faqs';
import {
  interpolateTemplate,
  localizeHref,
  type LanguageCode,
} from '@/lib/i18n/types';
import { SITE_LAST_UPDATED_ISO, getRequestLanguage } from '@/lib/seo/metadata';

interface CategoryDetailViewProps {
  category: CategoryData;
  creators: CreatorData[];
  lang?: LanguageCode;
}

export default async function CategoryDetailView({
  category,
  creators,
  lang,
}: CategoryDetailViewProps) {
  const activeLang = lang ?? (await getRequestLanguage());
  const { uiDict, pageDict } = getLocaleDictionaries(activeLang);

  const t = (key: string, vars?: Record<string, string | number>) =>
    interpolateTemplate(uiDict[key] ?? pageDict[key] ?? key, vars);

  const bundle = getLocalizedCategoryBundle(category, activeLang);
  const ui = CATEGORY_UI_COPY[activeLang] || CATEGORY_UI_COPY.en;

  const sortedCreators = [...creators].sort(
    (a, b) => b.followerCount - a.followerCount
  );

  const explorerItems: CategoryCreatorCardItem[] = sortedCreators.map(
    (creator) => {
      const localized = getLocalizedCreatorProfile(creator, activeLang);
      const countryLabel =
        uiDict[`country.${creator.country}`] || creator.country;
      return {
        username: creator.username,
        displayName: creator.displayName,
        avatar:
          creator.avatar ||
          `/api/avatar?username=${encodeURIComponent(creator.username)}`,
        verified: creator.verified,
        country: creator.country,
        countryLabel,
        followers: creator.followers,
        followerCount: creator.followerCount,
        likes: creator.likes,
        heartCount: creator.heartCount,
        knownFor: localized.knownFor,
        postingTopics: localized.postingTopics,
        snapshotDate: creator.snapshotDate,
      };
    }
  );

  const relatedCategories = getRelatedCategories(category.slug, 4);
  const suggestedHandles = explorerItems.slice(0, 4).map((item) => ({
    username: item.username,
    name: item.displayName,
  }));

  const snapshotIso = category.snapshotDate
    ? `${category.snapshotDate}T00:00:00.000Z`
    : SITE_LAST_UPDATED_ISO;
  const parsedDate = new Date(snapshotIso);
  const validDate = Number.isNaN(parsedDate.getTime())
    ? new Date(SITE_LAST_UPDATED_ISO)
    : parsedDate;
  const formattedUpdatedDate = new Intl.DateTimeFormat(activeLang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(validDate);

  return (
    <main id="main-content" className="flex-1 w-full flex flex-col">
      <TikTokProfileViewer
        initialUsername=""
        autoSearch={false}
        heroVariant="workbench"
        title={bundle.metaTitle}
        subtitle={bundle.introduction}
        suggestedHandles={suggestedHandles}
        alwaysShowChildren={true}
        breadcrumbs={
          <Breadcrumbs
            items={[
              {
                label: t('breadcrumb.categories'),
                href: '/categories',
                translationKey: 'breadcrumb.categories',
              },
              { label: bundle.name },
            ]}
          />
        }
      >
        <div className="w-full flex flex-col">
          {/* Band 1: Interactive Creator Discovery Directory */}
          <section className="w-full bg-[var(--surface-sunken)] border-b border-[var(--border-subtle)] py-10 sm:py-12">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
              <CategoryCreatorExplorer
                creators={explorerItems}
                categoryName={bundle.name}
                snapshotDateLabel={formattedUpdatedDate}
                lang={activeLang}
                verifiedLabel={uiDict['profile.verified'] || 'Verified'}
              />
            </div>
          </section>

          {/* Band 2: Niche Content Formats, Discovery Guidance & Snapshot Table */}
          {explorerItems.length > 0 && (
            <section className="w-full bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] py-10 sm:py-12">
              <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-6">
                <div className="p-5 sm:p-6 rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                    <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight">
                      {ui.formatsHeading(bundle.name)}
                    </h2>
                    <div className="text-xs text-[var(--ink-muted)] font-medium">
                      {ui.lastUpdatedLabel}:{' '}
                      <time
                        dateTime={snapshotIso}
                        className="font-semibold text-[var(--ink-primary)]"
                      >
                        {formattedUpdatedDate}
                      </time>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-6 space-y-4">
                      <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                        {bundle.contentFormats.map((formatItem) => (
                          <li key={formatItem} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{formatItem}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                          {ui.hashtagsHeading}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {category.trendingTags.map((tag) => (
                            <span
                              key={tag}
                              dir="ltr"
                              className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] text-[var(--accent-cyan-text)] border border-[var(--accent-cyan)] shadow-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] space-y-3">
                      <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                        {ui.tipsHeading}
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                        {bundle.discoveryTips.map((tipItem) => (
                          <li key={tipItem} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] mt-2 shrink-0"
                            />
                            <span className="leading-relaxed">{tipItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Structured Snapshot Comparison Table */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-4">
                  <h2 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] tracking-tight">
                    {ui.tableHeading(bundle.name)}
                  </h2>

                  <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
                    <table className="w-full text-start border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)] text-[var(--ink-primary)]">
                          <th className="py-3 px-4 font-bold text-start">{ui.colCreator}</th>
                          <th className="py-3 px-4 font-bold text-start">{ui.colHandle}</th>
                          <th className="py-3 px-4 font-bold text-start">{ui.colSpecialty}</th>
                          <th className="py-3 px-4 font-bold text-start">{ui.colCountry}</th>
                          <th className="py-3 px-4 font-bold text-start">{ui.colFollowers}</th>
                          <th className="py-3 px-4 font-bold text-start">{ui.colLikes}</th>
                          <th className="py-3 px-4 font-bold text-end">{ui.colAction}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
                        {explorerItems.map((creator) => (
                          <tr
                            key={creator.username}
                            className="hover:bg-[var(--surface-canvas)] transition-colors"
                          >
                            <td
                              data-no-translate="true"
                              className="py-2.5 px-4 font-semibold text-[var(--ink-primary)] whitespace-nowrap"
                            >
                              {creator.displayName}
                            </td>
                            <td
                              dir="ltr"
                              data-no-translate="true"
                              className="py-2.5 px-4 font-mono text-[11px] whitespace-nowrap"
                            >
                              @{creator.username}
                            </td>
                            <td className="py-2.5 px-4 min-w-[220px] max-w-[320px]">
                              {creator.knownFor}
                            </td>
                            <td className="py-2.5 px-4 whitespace-nowrap">
                              {creator.countryLabel}
                            </td>
                            <td className="py-2.5 px-4 font-mono font-semibold text-[var(--ink-primary)] tabular-nums whitespace-nowrap">
                              {creator.followers}
                            </td>
                            <td className="py-2.5 px-4 font-mono font-semibold text-[var(--accent-primary-text)] tabular-nums whitespace-nowrap">
                              {creator.likes}
                            </td>
                            <td className="py-2.5 px-4 text-end whitespace-nowrap">
                              <Link
                                href={localizeHref(
                                  `/profile/${creator.username}`,
                                  activeLang
                                )}
                                className="text-[var(--accent-cyan-text)] font-bold hover:underline"
                              >
                                {ui.openProfile}
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Band 3: Localized Category FAQs */}
          {explorerItems.length > 0 && bundle.faqs.length > 0 && (
            <section className="w-full bg-[var(--surface-canvas)] border-b border-[var(--border-subtle)] py-10 sm:py-12">
              <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
                <div className="text-center max-w-xl mx-auto mb-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                    {ui.faqHeading(bundle.name)}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {bundle.faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col gap-1.5"
                    >
                      <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                        {faq.question}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Band 4: Topically Related Categories, Viewer Tools & Footer Ad Slot */}
          <section className="w-full bg-[var(--surface-elevated)] py-10 sm:py-12">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-8">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight">
                    {ui.relatedCategoriesHeading}
                  </h2>
                  <Link
                    href={localizeHref('/categories', activeLang)}
                    className="text-xs font-bold text-[var(--accent-cyan-text)] hover:underline shrink-0"
                  >
                    {ui.viewAllCategories}
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {relatedCategories.map((relCat) => {
                    const cMap = CATEGORY_NICHE_KEY_MAP[relCat.slug];
                    const cName = cMap ? t(cMap.nameKey) : relCat.name;
                    const cDesc = cMap
                      ? t(cMap.descKey)
                      : relCat.shortDescription;
                    const relCreatorCount = getCreatorsByCategory(
                      relCat.slug
                    ).length;

                    return (
                      <Link
                        key={relCat.slug}
                        href={localizeHref(
                          `/category/${relCat.slug}`,
                          activeLang
                        )}
                        className="group p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors duration-150 flex flex-col justify-between gap-2.5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] tabular-nums">
                              {ui.creatorsCountBadge(relCreatorCount)}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
                          </div>
                          <h3 className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors">
                            {cName}
                          </h3>
                          <p className="text-xs text-[var(--ink-secondary)] mt-1 line-clamp-2 leading-relaxed">
                            {cDesc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Contextual Viewer & Research Tools */}
              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <div className="mb-4">
                  <h2 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] tracking-tight">
                    {ui.toolsHeading}
                  </h2>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                    {ui.toolsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Link
                    href={localizeHref('/tiktok-profile-viewer', activeLang)}
                    className="min-h-[68px] p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary-text)] border border-[var(--pastel-pink-border)] flex items-center justify-center shrink-0">
                        <Compass className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                          {ui.toolProfileViewerTitle}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)] truncate">
                          {ui.toolProfileViewerDesc}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
                  </Link>

                  <Link
                    href={localizeHref('/tiktok-analytics', activeLang)}
                    className="min-h-[68px] p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)] border border-[var(--accent-cyan)] flex items-center justify-center shrink-0">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                          {ui.toolAnalyticsTitle}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)] truncate">
                          {ui.toolAnalyticsDesc}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
                  </Link>

                  <Link
                    href={localizeHref(
                      '/view-tiktok-without-account-guide',
                      activeLang
                    )}
                    className="min-h-[68px] p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[var(--surface-elevated)] text-[var(--ink-primary)] border border-[var(--border-strong)] flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                          {ui.toolGuideTitle}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)] truncate">
                          {ui.toolGuideDesc}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
                  </Link>
                </div>
              </div>

              <AdSlot placement="footer" className="mt-8 mb-0" />
            </div>
          </section>
        </div>
      </TikTokProfileViewer>
    </main>
  );
}