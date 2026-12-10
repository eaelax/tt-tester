// File: components/InformationalGuideView.tsx
import Link from 'next/link';
import { ChevronRight, ExternalLink } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdSlot from '@/components/AdSlot';
import {
  getGuideDocument,
  getRelatedGuideDocs,
} from '@/lib/guides-data-b';
import type { GuideSlug } from '@/lib/guides-data-a';
import { getLocaleDictionaries } from '@/lib/i18n/server';
import { localizeHref, type LanguageCode } from '@/lib/i18n/types';
import { getRequestLanguage, SITE_LAST_UPDATED_ISO } from '@/lib/seo/metadata';
import { getCanonicalBaseUrl } from '@/lib/seo/registry';

interface InformationalGuideViewProps {
  slug: GuideSlug;
  lang?: LanguageCode;
}

interface GuideChromeStrings {
  lastUpdated: string;
  causeLabel: string;
  fixLabel: string;
  relatedGuidesHeading: string;
  siteGuideLabel: string;
  aboutServiceLabel: string;
  creatorsDirectoryLabel: string;
}

const GUIDE_CHROME_STRINGS: Record<LanguageCode, GuideChromeStrings> = {
  en: {
    lastUpdated: 'Last updated',
    causeLabel: 'Likely cause',
    fixLabel: 'What to try',
    relatedGuidesHeading: 'More Guides & Explainers',
    siteGuideLabel: 'How to Use Tik Profiles Viewer',
    aboutServiceLabel: 'About Tik Profiles Viewer',
    creatorsDirectoryLabel: 'Top TikTok Creators Directory',
  },
  ar: {
    lastUpdated: 'آخر تحديث',
    causeLabel: 'السبب المحتمل',
    fixLabel: 'ما يمكنك تجربته',
    relatedGuidesHeading: 'أدلة وشروحات أخرى',
    siteGuideLabel: 'طريقة استخدام عارض حسابات تيك توك',
    aboutServiceLabel: 'حول عارض حسابات تيك توك',
    creatorsDirectoryLabel: 'دليل أشهر مبدعي تيك توك',
  },
  fr: {
    lastUpdated: 'Dernière mise à jour',
    causeLabel: 'Cause probable',
    fixLabel: 'Action conseillée',
    relatedGuidesHeading: 'Autres Guides & Explications',
    siteGuideLabel: 'Mode d’emploi de Tik Profiles Viewer',
    aboutServiceLabel: 'À propos de Tik Profiles Viewer',
    creatorsDirectoryLabel: 'Annuaire Top Créateurs TikTok',
  },
  es: {
    lastUpdated: 'Última actualización',
    causeLabel: 'Causa probable',
    fixLabel: 'Qué intentar',
    relatedGuidesHeading: 'Más Guías y Explicaciones',
    siteGuideLabel: 'Cómo Usar Tik Profiles Viewer',
    aboutServiceLabel: 'Sobre Tik Profiles Viewer',
    creatorsDirectoryLabel: 'Directorio Top Creadores TikTok',
  },
  de: {
    lastUpdated: 'Zuletzt aktualisiert',
    causeLabel: 'Mögliche Ursache',
    fixLabel: 'Was Sie testen können',
    relatedGuidesHeading: 'Weitere Leitfäden & Hinweise',
    siteGuideLabel: 'Anleitung für Tik Profiles Viewer',
    aboutServiceLabel: 'Über Tik Profiles Viewer',
    creatorsDirectoryLabel: 'Top TikTok Creator Verzeichnis',
  },
  ru: {
    lastUpdated: 'Последнее обновление',
    causeLabel: 'Вероятная причина',
    fixLabel: 'Что попробовать',
    relatedGuidesHeading: 'Другие руководства и ответы',
    siteGuideLabel: 'Как пользоваться Tik Profiles Viewer',
    aboutServiceLabel: 'О сервисе Tik Profiles Viewer',
    creatorsDirectoryLabel: 'Каталог топ авторов TikTok',
  },
  zh: {
    lastUpdated: '最近更新',
    causeLabel: '可能原因',
    fixLabel: '排查建议',
    relatedGuidesHeading: '更多实用指南与说明',
    siteGuideLabel: '如何使用 Tik Profiles Viewer',
    aboutServiceLabel: '关于 Tik Profiles Viewer',
    creatorsDirectoryLabel: '热门 TikTok 创作者目录',
  },
  pt: {
    lastUpdated: 'Última atualização',
    causeLabel: 'Causa provável',
    fixLabel: 'O que tentar',
    relatedGuidesHeading: 'Mais Guias e Explicações',
    siteGuideLabel: 'Como Usar o Tik Profiles Viewer',
    aboutServiceLabel: 'Sobre o Tik Profiles Viewer',
    creatorsDirectoryLabel: 'Diretório Top Criadores TikTok',
  },
  he: {
    lastUpdated: 'עודכן לאחרונה',
    causeLabel: 'סיבה אפשרית',
    fixLabel: 'מה כדאי לנסות',
    relatedGuidesHeading: 'מדריכים והסברים נוספים',
    siteGuideLabel: 'איך להשתמש ב-Tik Profiles Viewer',
    aboutServiceLabel: 'אודות Tik Profiles Viewer',
    creatorsDirectoryLabel: 'מדריך יוצרי טיקטוק מובילים',
  },
  hi: {
    lastUpdated: 'अंतिम अपडेट',
    causeLabel: 'संभावित कारण',
    fixLabel: 'क्या प्रयास करें',
    relatedGuidesHeading: 'अन्य गाइड और स्पष्टीकरण',
    siteGuideLabel: 'Tik Profiles Viewer का उपयोग कैसे करें',
    aboutServiceLabel: 'Tik Profiles Viewer के बारे में',
    creatorsDirectoryLabel: 'टॉप TikTok क्रिएटर्स डायरेक्टरी',
  },
};

export default async function InformationalGuideView({
  slug,
  lang,
}: InformationalGuideViewProps) {
  const activeLang = lang ?? (await getRequestLanguage());
  const doc = getGuideDocument(slug, activeLang);
  const relatedGuides = getRelatedGuideDocs(slug, activeLang);
  const { uiDict } = getLocaleDictionaries(activeLang);
  const chrome = GUIDE_CHROME_STRINGS[activeLang] || GUIDE_CHROME_STRINGS.en;

  const brandName = uiDict['brand.name'] || 'Tik Profiles Viewer';
  const baseUrl = getCanonicalBaseUrl();
  const routePath = `/${doc.slug}`;
  const canonicalUrl = `${baseUrl}${localizeHref(routePath, activeLang)}`;

  const parsedDate = new Date(doc.lastUpdatedIso || SITE_LAST_UPDATED_ISO);
  const validDate = Number.isNaN(parsedDate.getTime())
    ? new Date(SITE_LAST_UPDATED_ISO)
    : parsedDate;
  const isoDate = validDate.toISOString();

  const formattedDate = new Intl.DateTimeFormat(activeLang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(validDate);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: doc.title,
    description: doc.metaDescription,
    inLanguage: activeLang,
    dateModified: isoDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: brandName,
      url: baseUrl,
    },
  };

  const faqSchema =
    doc.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: activeLang,
          dateModified: isoDate,
          mainEntity: doc.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />

      <main id="main-content" className="flex-1 w-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        {faqSchema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        ) : null}

        {/* Unified Gradient Header Band */}
        <section className="w-full hero-studio-backdrop border-b border-[var(--border-subtle)] -mt-16 pt-22 pb-8 sm:pt-26 sm:pb-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={[{ label: doc.crumb }]} />

            <header className="mt-2 max-w-3xl">
              <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
                {doc.title}
              </h1>

              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2.5 leading-relaxed">
                {doc.subtitle}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--ink-muted)] font-medium">
                <span>
                  {chrome.lastUpdated}:{' '}
                  <time
                    dateTime={isoDate}
                    className="font-semibold text-[var(--ink-primary)]"
                  >
                    {formattedDate}
                  </time>
                </span>
                <span aria-hidden="true">•</span>
                <span>{doc.freshnessNote}</span>
              </div>
            </header>

            {/* Answer-First Quick Summary Callout */}
            <div className="mt-5 p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
              <h2 className="text-xs sm:text-sm font-bold text-[var(--ink-primary)] mb-1.5">
                {doc.quickAnswerHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[75ch]">
                {doc.quickAnswer}
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Primary Informational Article */}
            <article className="lg:col-span-8 bg-[var(--surface-elevated)] p-5 sm:p-8 rounded-xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-8">
              {doc.sections.map((section, secIdx) => (
                <section key={secIdx} className="space-y-3.5">
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[72ch]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 ? (
                    section.ordered ? (
                      <ol className="list-decimal ps-5 space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[72ch]">
                        {section.bullets.map((item, bIdx) => (
                          <li key={bIdx}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="list-disc ps-5 space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[72ch]">
                        {section.bullets.map((item, bIdx) => (
                          <li key={bIdx}>{item}</li>
                        ))}
                      </ul>
                    )
                  ) : null}

                  {section.table ? (
                    <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
                      <table className="w-full text-start border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)] text-[var(--ink-primary)]">
                            {section.table.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="py-3 px-4 font-bold text-start"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-[var(--surface-elevated)] transition-colors"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={
                                    cIdx === 0
                                      ? 'py-3 px-4 font-semibold text-[var(--ink-primary)] align-top'
                                      : 'py-3 px-4 align-top leading-relaxed'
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
                  ) : null}

                  {section.cards && section.cards.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {section.cards.map((card, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-4 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex flex-col gap-2"
                        >
                          <h3 className="text-sm font-bold text-[var(--ink-primary)] leading-snug">
                            {card.title}
                          </h3>
                          {card.cause ? (
                            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                              <strong className="text-[var(--ink-primary)]">
                                {chrome.causeLabel}:{' '}
                              </strong>
                              {card.cause}
                            </p>
                          ) : null}
                          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                            <strong className="text-[var(--accent-cyan-text)]">
                              {chrome.fixLabel}:{' '}
                            </strong>
                            {card.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>
              ))}

              {/* Limitations & Scope Disclosure */}
              <section className="p-4 sm:p-5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] space-y-2.5">
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                  {doc.limitationsHeading}
                </h2>
                <ul className="list-disc ps-5 space-y-1.5 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                  {doc.limitations.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* Official Authoritative References */}
              {doc.sources && doc.sources.length > 0 ? (
                <section className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                  {doc.sourcesHeading ? (
                    <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                      {doc.sourcesHeading}
                    </h2>
                  ) : null}
                  <ul className="flex flex-col gap-1.5 text-xs">
                    {doc.sources.map((src, sIdx) => (
                      <li key={sIdx}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 py-1 text-[var(--accent-cyan-text)] font-semibold hover:underline"
                        >
                          <span>{src.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {/* Visible FAQs */}
              {doc.faqs.length > 0 ? (
                <section className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight">
                    {doc.faqsHeading}
                  </h2>
                  <div className="space-y-3">
                    {doc.faqs.map((faq, fIdx) => (
                      <div
                        key={fIdx}
                        className="p-4 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] space-y-1.5"
                      >
                        <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                          {faq.q}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </article>

            {/* Sticky Contextual Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-20">
              {/* Relevant Tool & Action Links */}
              <div className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  {doc.ctaHeading}
                </h2>
                <nav
                  aria-label={doc.ctaHeading}
                  className="flex flex-col gap-2"
                >
                  {doc.ctaLinks.map((cta) => (
                    <Link
                      key={cta.href}
                      href={localizeHref(cta.href, activeLang)}
                      className="min-h-[48px] p-3 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-2.5 group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors truncate">
                          {cta.label}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                          {cta.description}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Related Informational Guides */}
              <div className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  {chrome.relatedGuidesHeading}
                </h2>
                <nav
                  aria-label={chrome.relatedGuidesHeading}
                  className="flex flex-col space-y-1"
                >
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={localizeHref(`/${guide.slug}`, activeLang)}
                      className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)] flex items-center justify-between gap-2 transition-colors"
                    >
                      <span className="truncate">{guide.navLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
                    </Link>
                  ))}

                  <Link
                    href={localizeHref(
                      '/how-to-use-tiktok-profile-viewer',
                      activeLang
                    )}
                    className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)] flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="truncate">{chrome.siteGuideLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
                  </Link>

                  <Link
                    href={localizeHref('/about-us', activeLang)}
                    className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)] flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="truncate">{chrome.aboutServiceLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
                  </Link>

                  <Link
                    href={localizeHref('/creators', activeLang)}
                    className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)] flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="truncate">
                      {chrome.creatorsDirectoryLabel}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0 rtl:rotate-180" />
                  </Link>
                </nav>
              </div>

              <AdSlot placement="sidebar" className="my-0" />
            </aside>
          </div>

          <AdSlot placement="footer" className="mt-8 mb-0" />
        </div>
      </main>

      <Footer />
    </div>
  );
}