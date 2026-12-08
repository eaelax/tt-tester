// File: lib/seo/sitemap.ts
import { CATEGORIES, CREATORS } from '@/lib/creators-data';
import {
  DEFAULT_LANGUAGE,
  LanguageCode,
  SUPPORTED_LANGUAGES,
  localizeHref,
} from '@/lib/i18n/types';
import {
  assessCategoryPageQuality,
  assessCreatorProfileQuality,
  assessStaticPageQuality,
} from '@/lib/seo/quality';
import {
  ALL_LANGUAGE_CODES,
  SITE_CONTENT_LASTMOD,
  getCanonicalBaseUrl,
  getSeoPageDefinitionById,
  getSitemapStaticRoutesByType,
  type SeoPageDefinition,
  type SitemapChangeFreq,
} from '@/lib/seo/registry';

export type { SitemapChangeFreq };

export interface SitemapRouteConfig {
  path: string;
  changefreq: SitemapChangeFreq;
  priority: number;
  lastmod?: string;
}

export interface SitemapAlternate {
  hreflang: string;
  href: string;
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: SitemapChangeFreq;
  priority: number;
  alternates: SitemapAlternate[];
}

export interface SitemapIndexEntry {
  loc: string;
  lastmod: string;
}

export const CREATORS_PER_SITEMAP = 1000;

function getStableContentLastmod(): string {
  const envDate = (process.env.SITE_CONTENT_LASTMOD || '').trim();
  if (envDate && !Number.isNaN(Date.parse(envDate))) {
    return new Date(envDate).toISOString();
  }
  return SITE_CONTENT_LASTMOD;
}

function definitionToRouteConfig(def: SeoPageDefinition): SitemapRouteConfig {
  return {
    path: def.canonicalTarget || def.path,
    changefreq: def.changefreq || 'weekly',
    priority: def.priority ?? 0.7,
    lastmod: def.lastmod,
  };
}

const staticRegistryBuckets = getSitemapStaticRoutesByType();

export const CORE_AND_TOOL_ROUTES: SitemapRouteConfig[] =
  staticRegistryBuckets.coreAndTools.map(definitionToRouteConfig);

export const LEGAL_ROUTES: SitemapRouteConfig[] =
  staticRegistryBuckets.legal.map(definitionToRouteConfig);

export function getBaseUrl(): string {
  return getCanonicalBaseUrl();
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildLocalizedAlternates(
  baseUrl: string,
  canonicalPath: string,
  allowedLanguages: readonly LanguageCode[]
): SitemapAlternate[] {
  const ordered = SUPPORTED_LANGUAGES.filter((lang) =>
    allowedLanguages.includes(lang.code)
  );
  if (ordered.length === 0) return [];

  const alternates: SitemapAlternate[] = ordered.map((lang) => ({
    hreflang: lang.code,
    href: `${baseUrl}${localizeHref(canonicalPath, lang.code)}`,
  }));

  const xDefaultLang = allowedLanguages.includes(DEFAULT_LANGUAGE)
    ? DEFAULT_LANGUAGE
    : ordered[0].code;

  alternates.push({
    hreflang: 'x-default',
    href: `${baseUrl}${localizeHref(canonicalPath, xDefaultLang)}`,
  });

  return alternates;
}

function expandStaticDefinitions(
  definitions: readonly SeoPageDefinition[],
  baseUrl: string,
  fallbackLastmod: string
): SitemapUrlEntry[] {
  const entries: SitemapUrlEntry[] = [];

  for (const def of definitions) {
    const canonicalPath = def.canonicalTarget || def.path;
    const routeLastmod = def.lastmod || fallbackLastmod;
    const eligibleLangs = ALL_LANGUAGE_CODES.filter(
      (lang) => assessStaticPageQuality(def, lang).sitemapEligible
    );

    if (eligibleLangs.length === 0) continue;

    const alternates = buildLocalizedAlternates(
      baseUrl,
      canonicalPath,
      eligibleLangs
    );

    for (const lang of eligibleLangs) {
      entries.push({
        loc: `${baseUrl}${localizeHref(canonicalPath, lang)}`,
        lastmod: routeLastmod,
        changefreq: def.changefreq || 'weekly',
        priority: def.priority ?? 0.7,
        alternates,
      });
    }
  }

  return entries;
}

function getQualifiedCreatorsForSitemap() {
  return CREATORS.filter((creator) =>
    ALL_LANGUAGE_CODES.some(
      (lang) =>
        assessCreatorProfileQuality(creator.username, lang).sitemapEligible
    )
  );
}

export function getCreatorChunkCount(): number {
  const qualified = getQualifiedCreatorsForSitemap();
  return Math.max(1, Math.ceil(qualified.length / CREATORS_PER_SITEMAP));
}

export function getSitemapIndexEntries(): SitemapIndexEntry[] {
  const baseUrl = getBaseUrl();
  const lastmod = getStableContentLastmod();
  const entries: SitemapIndexEntry[] = [
    { loc: `${baseUrl}/sitemaps/pages.xml`, lastmod },
    { loc: `${baseUrl}/sitemaps/categories.xml`, lastmod },
  ];

  const chunkCount = getCreatorChunkCount();
  for (let chunk = 1; chunk <= chunkCount; chunk++) {
    entries.push({
      loc: `${baseUrl}/sitemaps/creators-${chunk}.xml`,
      lastmod,
    });
  }

  return entries;
}

export function buildSitemapIndexXml(): string {
  const entries = getSitemapIndexEntries();
  const items = entries
    .map(
      (entry) =>
        `  <sitemap>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export function buildUrlSetXml(entries: SitemapUrlEntry[]): string {
  const items = entries
    .map((entry) => {
      const alternateLines = entry.alternates
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
        )
        .join('\n');

      return [
        '  <url>',
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        alternateLines,
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority.toFixed(2)}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${items}\n</urlset>\n`;
}

export function getSubSitemapXml(name: string): string | null {
  const baseUrl = getBaseUrl();
  const contentLastmod = getStableContentLastmod();

  if (name === 'pages.xml') {
    const staticDefs = getSitemapStaticRoutesByType();
    const entries = expandStaticDefinitions(
      [...staticDefs.coreAndTools, ...staticDefs.legal],
      baseUrl,
      contentLastmod
    );
    return buildUrlSetXml(entries);
  }

  if (name === 'categories.xml') {
    const categoryDef = getSeoPageDefinitionById('category-detail');
    if (!categoryDef || !categoryDef.sitemapEligible) {
      return buildUrlSetXml([]);
    }

    const entries: SitemapUrlEntry[] = [];
    for (const cat of CATEGORIES) {
      const routePath = `/category/${encodeURIComponent(cat.slug)}`;
      const eligibleLangs = ALL_LANGUAGE_CODES.filter(
        (lang) => assessCategoryPageQuality(cat.slug, lang).sitemapEligible
      );
      if (eligibleLangs.length === 0) continue;

      const alternates = buildLocalizedAlternates(
        baseUrl,
        routePath,
        eligibleLangs
      );
      for (const lang of eligibleLangs) {
        entries.push({
          loc: `${baseUrl}${localizeHref(routePath, lang)}`,
          lastmod: categoryDef.lastmod || contentLastmod,
          changefreq: categoryDef.changefreq || 'weekly',
          priority: categoryDef.priority ?? 0.8,
          alternates,
        });
      }
    }

    return buildUrlSetXml(entries);
  }

  const creatorMatch = name.match(/^creators-(\d+)\.xml$/);
  if (creatorMatch) {
    const creatorDef = getSeoPageDefinitionById('creator-profile');
    if (!creatorDef || !creatorDef.sitemapEligible) {
      return buildUrlSetXml([]);
    }

    const chunkNumber = Number(creatorMatch[1]);
    const qualifiedCreators = getQualifiedCreatorsForSitemap();
    const totalChunks = Math.max(
      1,
      Math.ceil(qualifiedCreators.length / CREATORS_PER_SITEMAP)
    );
    if (
      !Number.isInteger(chunkNumber) ||
      chunkNumber < 1 ||
      chunkNumber > totalChunks
    ) {
      return null;
    }

    const start = (chunkNumber - 1) * CREATORS_PER_SITEMAP;
    const slice = qualifiedCreators.slice(start, start + CREATORS_PER_SITEMAP);

    const entries: SitemapUrlEntry[] = [];
    for (const creator of slice) {
      const routePath = `/profile/${encodeURIComponent(creator.username)}`;
      const eligibleLangs = ALL_LANGUAGE_CODES.filter(
        (lang) =>
          assessCreatorProfileQuality(creator.username, lang).sitemapEligible
      );
      if (eligibleLangs.length === 0) continue;

      const alternates = buildLocalizedAlternates(
        baseUrl,
        routePath,
        eligibleLangs
      );
      for (const lang of eligibleLangs) {
        entries.push({
          loc: `${baseUrl}${localizeHref(routePath, lang)}`,
          lastmod: creatorDef.lastmod || contentLastmod,
          changefreq: creatorDef.changefreq || 'daily',
          priority: creatorDef.priority ?? 0.85,
          alternates,
        });
      }
    }

    return buildUrlSetXml(entries);
  }

  return null;
}