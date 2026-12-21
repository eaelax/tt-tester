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
import { getBaseUrl } from '@/lib/seo/sitemap';

export { interpolateTemplate, type TemplateVars };

export const DEFAULT_OG_IMAGE_PATH = '/tik-profiles-showcase.png';

interface OgImageEntry {
  url: string;
  alt?: string;
}

interface BuildLocalizedMetadataOptions {
  path: string;
  titleKey?: string;
  descriptionKey?: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
  rawTitle?: string;
  rawDescription?: string;
  vars?: TemplateVars;
  type?: 'website' | 'article' | 'profile';
  images?: OgImageEntry[];
  appendBrand?: boolean;
  robots?: Metadata['robots'];
}

export function truncateDescription(text: string, maxLength = 160): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  const sliceLimit = Math.max(20, maxLength - 1);
  const sliced = normalized.slice(0, sliceLimit);
  const lastSpace = sliced.lastIndexOf(' ');
  const cutoff =
    lastSpace > Math.floor(sliceLimit * 0.6) ? sliced.slice(0, lastSpace) : sliced;

  return `${cutoff.replace(/[,.;:!?-]+$/, '').trim()}…`;
}

export function resolveRasterOgImageUrl(candidate?: string): string {
  const baseUrl = getBaseUrl();
  const fallbackUrl = `${baseUrl}${DEFAULT_OG_IMAGE_PATH}`;

  if (!candidate) {
    return fallbackUrl;
  }

  const trimmed = candidate.trim();
  if (
    !trimmed ||
    trimmed.startsWith('/api/avatar') ||
    trimmed.toLowerCase().endsWith('.svg')
  ) {
    return fallbackUrl;
  }

  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }

  if (trimmed.startsWith('/')) {
    return `${baseUrl}${trimmed}`;
  }

  return fallbackUrl;
}

export function getDefaultOgImages(alt?: string): OgImageEntry[] {
  return [
    {
      url: `${getBaseUrl()}${DEFAULT_OG_IMAGE_PATH}`,
      alt: alt || 'Tik Profiles Viewer',
    },
  ];
}

export async function getRequestLanguage(): Promise<LanguageCode> {
  const reqHeaders = await headers();
  const headerLang = reqHeaders.get('x-tpv-lang') || DEFAULT_LANGUAGE;
  return isSupportedLanguage(headerLang) ? headerLang : DEFAULT_LANGUAGE;
}

export function buildAlternates(
  path: string,
  lang: LanguageCode
): {
  canonical: string;
  languages: Record<string, string>;
} {
  const baseUrl = getBaseUrl();
  const canonical = `${baseUrl}${localizeHref(path, lang)}`;

  const languages: Record<string, string> = {};
  for (const item of SUPPORTED_LANGUAGES) {
    languages[item.code] = `${baseUrl}${localizeHref(path, item.code)}`;
  }
  languages['x-default'] = `${baseUrl}${localizeHref(path, DEFAULT_LANGUAGE)}`;

  return {
    canonical,
    languages,
  };
}

export async function buildLocalizedMetadata({
  path,
  titleKey,
  descriptionKey,
  fallbackTitle,
  fallbackDescription,
  rawTitle,
  rawDescription,
  vars,
  type = 'website',
  images,
  appendBrand = true,
  robots,
}: BuildLocalizedMetadataOptions): Promise<Metadata> {
  const lang = await getRequestLanguage();
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;

  const titleTemplate =
    rawTitle ??
    (titleKey ? pageDict[titleKey] || uiDict[titleKey] : undefined) ??
    fallbackTitle ??
    uiDict['brand.name'];

  const resolvedTitle = interpolateTemplate(titleTemplate, vars);
  const pageTitle = appendBrand
    ? `${resolvedTitle} - ${uiDict['brand.name']}`
    : resolvedTitle;

  const descTemplate =
    rawDescription ??
    (descriptionKey ? pageDict[descriptionKey] || uiDict[descriptionKey] : undefined) ??
    fallbackDescription ??
    uiDict['hero.homeSubtitle'];

  const pageDesc = truncateDescription(interpolateTemplate(descTemplate, vars));
  const alternates = buildAlternates(path, lang);

  const resolvedImages =
    images && images.length > 0
      ? images.map((img) => ({
          url: resolveRasterOgImageUrl(img.url),
          alt: img.alt || uiDict['brand.name'],
        }))
      : getDefaultOgImages(uiDict['brand.name']);

  return {
    title: pageTitle,
    description: pageDesc,
    ...(robots ? { robots } : {}),
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: alternates.canonical,
      siteName: uiDict['brand.name'],
      locale: lang,
      alternateLocale: SUPPORTED_LANGUAGES.filter((item) => item.code !== lang).map(
        (item) => item.code
      ),
      type,
      images: resolvedImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: resolvedImages.map((img) => img.url),
    },
    alternates,
  };
}