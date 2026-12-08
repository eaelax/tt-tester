// File: lib/seo/metadata.ts
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import {
  DEFAULT_LANGUAGE,
  LanguageCode,
  SUPPORTED_LANGUAGES,
  interpolateTemplate,
  isSupportedLanguage,
  localizeHref,
  type TemplateVars,
} from '@/lib/i18n/types';
import {
  ALL_LANGUAGE_CODES,
  LEGAL_CONTENT_LASTMOD,
  SITE_CONTENT_LASTMOD,
  getCanonicalBaseUrl,
  getSeoPageDefinitionById,
  getSeoPageDefinitionByPath,
  resolveSupportedLanguagesForPath,
} from '@/lib/seo/registry';

export { interpolateTemplate, type TemplateVars };

export const SITE_LAST_UPDATED_ISO = SITE_CONTENT_LASTMOD;
export const LEGAL_LAST_UPDATED_ISO = LEGAL_CONTENT_LASTMOD;

interface BuildLocalizedMetadataOptions {
  pageId?: string;
  path: string;
  canonicalPathOverride?: string;
  titleKey?: string;
  descriptionKey?: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
  rawTitle?: string;
  rawDescription?: string;
  ogTitle?: string;
  vars?: TemplateVars;
  type?: 'website' | 'article' | 'profile';
  images?: { url: string; width?: number; height?: number; alt?: string }[];
  appendBrand?: boolean;
  maxTitleLength?: number;
  maxDescriptionLength?: number;
  ogBadge?: string;
  supportedLanguages?: readonly LanguageCode[];
  includeHreflang?: boolean;
  robots?: Metadata['robots'];
  datePublished?: string;
  dateModified?: string;
}

interface BuildAlternatesOptions {
  supportedLanguages?: readonly LanguageCode[];
  includeHreflang?: boolean;
  canonicalPathOverride?: string;
}

function trimAtWordBoundary(text: string, maxLength: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;

  const sliced = cleaned.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut =
    lastSpace > Math.floor(maxLength * 0.55)
      ? sliced.slice(0, lastSpace)
      : sliced;
  return cut.replace(/[\s,.:;\-|/]+$/, '').trim();
}

export function formatSeoTitle(
  rawTitle: string,
  brandName: string,
  appendBrand = true,
  maxLength = 65
): string {
  const cleaned = rawTitle.replace(/\s+/g, ' ').trim();
  if (!cleaned) return brandName;

  if (
    appendBrand &&
    brandName &&
    !cleaned.toLowerCase().includes(brandName.toLowerCase())
  ) {
    const combined = `${cleaned} - ${brandName}`;
    if (combined.length <= maxLength) {
      return combined;
    }
  }

  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  const dashIdx = cleaned.lastIndexOf(' - ');
  if (dashIdx >= 24 && dashIdx <= maxLength) {
    return cleaned.slice(0, dashIdx).trim();
  }

  return trimAtWordBoundary(cleaned, maxLength);
}

export function formatSeoDescription(
  rawDescription: string,
  maxLength = 160
): string {
  const cleaned = rawDescription.replace(/\s+/g, ' ').trim();
  if (!cleaned || cleaned.length <= maxLength) return cleaned;
  return `${trimAtWordBoundary(cleaned, maxLength - 3)}...`;
}

export function buildOgImageUrl(options: {
  title: string;
  subtitle?: string;
  badge?: string;
  lang?: LanguageCode;
}): string {
  const baseUrl = getCanonicalBaseUrl();
  const params = new URLSearchParams();
  params.set('title', trimAtWordBoundary(options.title, 105));

  if (options.subtitle) {
    params.set('subtitle', trimAtWordBoundary(options.subtitle, 150));
  }
  if (options.badge) {
    params.set('badge', trimAtWordBoundary(options.badge, 44));
  }
  params.set('lang', options.lang || DEFAULT_LANGUAGE);

  return `${baseUrl}/api/og?${params.toString()}`;
}

export async function getRequestLanguage(): Promise<LanguageCode> {
  const reqHeaders = await headers();
  const headerLang = reqHeaders.get('x-tpv-lang') || DEFAULT_LANGUAGE;
  return isSupportedLanguage(headerLang) ? headerLang : DEFAULT_LANGUAGE;
}

export function buildAlternates(
  path: string,
  lang: LanguageCode,
  options?: BuildAlternatesOptions
): {
  canonical: string;
  languages?: Record<string, string>;
} {
  const baseUrl = getCanonicalBaseUrl();
  const targetPath = options?.canonicalPathOverride ?? path;
  const canonical = `${baseUrl}${localizeHref(targetPath, lang)}`;

  if (options?.includeHreflang === false) {
    return { canonical };
  }

  const allowedLanguages = resolveSupportedLanguagesForPath(
    targetPath,
    options?.supportedLanguages
  );

  const languages: Record<string, string> = {};
  for (const item of SUPPORTED_LANGUAGES) {
    if (allowedLanguages.includes(item.code)) {
      languages[item.code] = `${baseUrl}${localizeHref(targetPath, item.code)}`;
    }
  }

  const xDefaultLang = allowedLanguages.includes(DEFAULT_LANGUAGE)
    ? DEFAULT_LANGUAGE
    : allowedLanguages[0] || DEFAULT_LANGUAGE;
  languages['x-default'] = `${baseUrl}${localizeHref(targetPath, xDefaultLang)}`;

  return {
    canonical,
    languages,
  };
}

function isRobotsIndexable(robots: Metadata['robots']): boolean {
  if (!robots || typeof robots !== 'object') return true;
  if ('index' in robots && robots.index === false) return false;
  return true;
}

export async function buildLocalizedMetadata({
  pageId,
  path,
  canonicalPathOverride,
  titleKey,
  descriptionKey,
  fallbackTitle,
  fallbackDescription,
  rawTitle,
  rawDescription,
  ogTitle,
  vars,
  type = 'website',
  images,
  appendBrand,
  maxTitleLength,
  maxDescriptionLength,
  ogBadge,
  supportedLanguages,
  includeHreflang,
  robots,
  datePublished,
  dateModified,
}: BuildLocalizedMetadataOptions): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const brandName = uiDict['brand.name'] || 'Tik Profiles Viewer';

  const registryDef =
    (pageId ? getSeoPageDefinitionById(pageId) : undefined) ??
    getSeoPageDefinitionByPath(path);

  const effectiveCanonicalPath =
    canonicalPathOverride ??
    (registryDef?.canonicalRule === 'alias_target' && registryDef.canonicalTarget
      ? registryDef.canonicalTarget
      : path);

  const effectiveMaxTitle =
    maxTitleLength ?? registryDef?.metadataRequirements.maxTitleLength ?? 68;
  const effectiveMaxDesc =
    maxDescriptionLength ??
    registryDef?.metadataRequirements.maxDescriptionLength ??
    160;
  const effectiveAppendBrand =
    appendBrand ?? registryDef?.metadataRequirements.appendBrand ?? true;

  const effectiveTitleKey =
    titleKey ?? registryDef?.metadataRequirements.titleKey;
  const effectiveDescKey =
    descriptionKey ?? registryDef?.metadataRequirements.descriptionKey;

  const titleTemplate =
    rawTitle ??
    (effectiveTitleKey
      ? pageDict[effectiveTitleKey] || uiDict[effectiveTitleKey]
      : undefined) ??
    fallbackTitle ??
    brandName;

  const resolvedTitle = interpolateTemplate(titleTemplate, vars);
  const pageTitle = formatSeoTitle(
    resolvedTitle,
    brandName,
    effectiveAppendBrand,
    effectiveMaxTitle
  );

  const descTemplate =
    rawDescription ??
    (effectiveDescKey
      ? pageDict[effectiveDescKey] || uiDict[effectiveDescKey]
      : undefined) ??
    fallbackDescription ??
    uiDict['hero.homeSubtitle'];

  const resolvedDesc = interpolateTemplate(descTemplate, vars);
  const pageDesc = formatSeoDescription(resolvedDesc, effectiveMaxDesc);

  const effectiveRobots: Metadata['robots'] =
    robots ??
    (registryDef?.indexationRule === 'never_index'
      ? { index: false, follow: false }
      : { index: true, follow: true });

  const indexable = isRobotsIndexable(effectiveRobots);
  const effectiveSupportedLanguages =
    supportedLanguages ?? registryDef?.supportedLanguages ?? ALL_LANGUAGE_CODES;

  const effectiveIncludeHreflang =
    includeHreflang ??
    (indexable ||
      Boolean(registryDef?.metadataRequirements.allowHreflangWhenNoindex));

  const alternates =
    registryDef?.canonicalRule === 'none'
      ? undefined
      : buildAlternates(effectiveCanonicalPath, lang, {
          supportedLanguages: effectiveSupportedLanguages,
          includeHreflang: effectiveIncludeHreflang,
        });

  const baseUrl = getCanonicalBaseUrl();
  const canonicalUrl =
    alternates?.canonical ??
    `${baseUrl}${localizeHref(effectiveCanonicalPath, lang)}`;

  const defaultOgUrl = buildOgImageUrl({
    title: ogTitle || resolvedTitle,
    subtitle: pageDesc,
    badge: ogBadge || brandName,
    lang,
  });

  const ogImages =
    images && images.length > 0
      ? images
      : [
          {
            url: defaultOgUrl,
            width: 1200,
            height: 630,
            alt: pageTitle,
          },
        ];

  const effectivePublished =
    datePublished || (type === 'article' ? LEGAL_LAST_UPDATED_ISO : undefined);
  const effectiveModified =
    dateModified ||
    (type === 'article' ? LEGAL_LAST_UPDATED_ISO : SITE_LAST_UPDATED_ISO);

  const alternateLocales = effectiveIncludeHreflang
    ? effectiveSupportedLanguages.filter((code) => code !== lang)
    : [];

  const openGraphBase = {
    title: pageTitle,
    description: pageDesc,
    url: canonicalUrl,
    siteName: brandName,
    locale: lang,
    alternateLocale: alternateLocales,
    images: ogImages,
  };

  return {
    title: pageTitle,
    description: pageDesc,
    openGraph:
      type === 'article'
        ? {
            ...openGraphBase,
            type: 'article',
            publishedTime: effectivePublished,
            modifiedTime: effectiveModified,
          }
        : {
            ...openGraphBase,
            type,
          },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: ogImages.map((img) => img.url),
    },
    ...(alternates ? { alternates } : {}),
    robots: effectiveRobots,
    other: {
      'og:updated_time': effectiveModified,
    },
  };
}