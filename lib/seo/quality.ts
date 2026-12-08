// File: lib/seo/quality.ts
import {
  getCategoryBySlug,
  getCreatorByUsername,
  getCreatorsByCategory,
  type CategoryData,
  type CreatorData,
} from '@/lib/creators-data';
import {
  CATEGORY_NICHE_KEY_MAP,
  getLocalizedCategoryBundle,
} from '@/lib/i18n/category-faqs';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import { DEFAULT_LANGUAGE, type LanguageCode } from '@/lib/i18n/types';
import {
  getSeoPageDefinitionById,
  isLanguageSupportedForPage,
  type SeoPageDefinition,
} from './registry';

export interface SeoQualitySignals {
  isVerifiedDatasetEntity: boolean;
  hasDistinctMetadata: boolean;
  hasStructuredFacts: boolean;
  hasTopicRelationships: boolean;
  hasLocaleContentParity: boolean;
}

export interface SeoQualityAssessment {
  eligible: boolean;
  indexable: boolean;
  follow: boolean;
  includeHreflang: boolean;
  includeEntitySchema: boolean;
  sitemapEligible: boolean;
  reasons: string[];
  signals: SeoQualitySignals;
}

export interface GeneratedEntitySeoMeta {
  title: string;
  description: string;
  localizedCategory: string;
  localizedCountry: string;
}

const TIKTOK_HANDLE_REGEX = /^[a-z0-9._]{1,32}$/;

const CREATOR_TITLE_SUFFIXES: Record<
  LanguageCode,
  { full: string; short: string }
> = {
  en: { full: 'TikTok Profile & HD Videos', short: 'TikTok Profile' },
  ar: { full: 'حساب تيك توك وفيديوهات HD', short: 'حساب تيك توك' },
  fr: { full: 'Profil TikTok & Vidéos HD', short: 'Profil TikTok' },
  es: { full: 'Perfil TikTok y Videos HD', short: 'Perfil TikTok' },
  de: { full: 'TikTok-Profil & HD-Videos', short: 'TikTok-Profil' },
  ru: { full: 'Профиль TikTok и HD видео', short: 'Профиль TikTok' },
  zh: { full: 'TikTok 主页与高清视频', short: 'TikTok 主页' },
  pt: { full: 'Perfil TikTok e Vídeos HD', short: 'Perfil TikTok' },
  he: { full: 'פרופיל טיקטוק ווידאו HD', short: 'פרופיל טיקטוק' },
  hi: { full: 'TikTok प्रोफाइल और HD वीडियो', short: 'TikTok प्रोफाइल' },
};

export function safeDecodeRouteParam(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  try {
    return decodeURIComponent(raw);
  } catch {
    return null;
  }
}

export function normalizeProfileHandle(rawDecoded: string): string {
  return rawDecoded.replace(/^@+/, '').trim().toLowerCase();
}

export function isValidTikTokHandle(handle: string): boolean {
  if (!handle || !TIKTOK_HANDLE_REGEX.test(handle)) return false;
  if (handle === '.' || handle === '..' || handle.includes('..')) {
    return false;
  }
  return true;
}

function stripParentheticalAlias(name: string): string {
  const stripped = name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return stripped || name.trim();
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

export function buildCreatorSeoMeta(
  creator: CreatorData,
  lang: LanguageCode,
  maxTitleLength = 65,
  maxDescLength = 160
): GeneratedEntitySeoMeta {
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const catMap = CATEGORY_NICHE_KEY_MAP[creator.categorySlug];
  const localizedCategory = catMap
    ? uiDict[catMap.nameKey] || creator.category
    : creator.category;
  const localizedCountry =
    uiDict[`country.${creator.country}`] || creator.country;

  const suffixes = CREATOR_TITLE_SUFFIXES[lang] || CREATOR_TITLE_SUFFIXES.en;
  const fullName = creator.displayName.trim();
  const compactName = stripParentheticalAlias(fullName);

  const titleCandidates = [
    `${fullName} (@${creator.username}) ${suffixes.full}`,
    `${compactName} (@${creator.username}) ${suffixes.full}`,
    `${fullName} (@${creator.username}) ${suffixes.short}`,
    `${compactName} (@${creator.username}) ${suffixes.short}`,
    `@${creator.username} ${suffixes.full}`,
    `@${creator.username} ${suffixes.short}`,
  ];

  const chosenTitle =
    titleCandidates.find((candidate) => candidate.length <= maxTitleLength) ||
    trimAtWordBoundary(
      titleCandidates[titleCandidates.length - 1],
      maxTitleLength
    );

  let rawDescription = '';
  switch (lang) {
    case 'ar':
      rawDescription = `شاهد ملف ${fullName} (@${creator.username}) في ${localizedCategory} (${localizedCountry}): ${creator.followers} متابع و${creator.likes} إعجاب. تصفح بسريّة ونزّل MP4 HD وMP3 بدون علامة.`;
      break;
    case 'fr':
      rawDescription = `Profil de ${fullName} (@${creator.username}) en ${localizedCategory} (${localizedCountry}) : ${creator.followers} abonnés et ${creator.likes} j’aime. Vidéos MP4 HD sans filigrane et MP3.`;
      break;
    case 'es':
      rawDescription = `Perfil de ${fullName} (@${creator.username}) en ${localizedCategory} (${localizedCountry}): ${creator.followers} seguidores y ${creator.likes} me gusta. Mira MP4 HD sin marca de agua y MP3.`;
      break;
    case 'de':
      rawDescription = `${fullName} (@${creator.username}) in ${localizedCategory} (${localizedCountry}): ${creator.followers} Follower, ${creator.likes} Likes. Profil anonym ansehen und HD-MP4 sowie MP3 laden.`;
      break;
    case 'ru':
      rawDescription = `Профиль ${fullName} (@${creator.username}) в категории «${localizedCategory}» (${localizedCountry}): ${creator.followers} подписчиков, ${creator.likes} лайков. HD MP4 без знака и MP3.`;
      break;
    case 'zh':
      rawDescription = `${fullName} (@${creator.username}) 的 ${localizedCategory} TikTok 主页（${localizedCountry}）：${creator.followers} 粉丝，${creator.likes} 获赞。免登录匿名观看并保存无水印高清 MP4 与 MP3。`;
      break;
    case 'pt':
      rawDescription = `Perfil de ${fullName} (@${creator.username}) em ${localizedCategory} (${localizedCountry}): ${creator.followers} seguidores e ${creator.likes} curtidas. Assista sem login e baixe MP4 HD e MP3.`;
      break;
    case 'he':
      rawDescription = `הפרופיל של ${fullName} (@${creator.username}) בקטגוריית ${localizedCategory} (${localizedCountry}): ${creator.followers} עוקבים ו-${creator.likes} לייקים. צפה באנונימיות והורד MP4 HD ו-MP3.`;
      break;
    case 'hi':
      rawDescription = `${localizedCategory} (${localizedCountry}) में ${fullName} (@${creator.username}): ${creator.followers} फॉलोअर्स और ${creator.likes} लाइक्स। बिना लॉगिन गुमनाम देखें और HD MP4 व MP3 सेव करें।`;
      break;
    case 'en':
    default: {
      const knownForClean = creator.knownFor.replace(/\.+$/, '').trim();
      const fullCandidate = `${fullName} (@${creator.username}) in ${localizedCategory} (${localizedCountry}): ${creator.followers} followers, ${creator.likes} likes. ${knownForClean}. Watch anonymously & save HD MP4.`;
      const compactCandidate = `${compactName} (@${creator.username}), ${localizedCategory} (${localizedCountry}): ${creator.followers} followers, ${creator.likes} likes. ${knownForClean}.`;
      rawDescription =
        fullCandidate.length <= maxDescLength ? fullCandidate : compactCandidate;
      break;
    }
  }

  const chosenDescription =
    rawDescription.length <= maxDescLength
      ? rawDescription
      : `${trimAtWordBoundary(rawDescription, maxDescLength - 3)}...`;

  return {
    title: chosenTitle,
    description: chosenDescription,
    localizedCategory,
    localizedCountry,
  };
}

export function buildCategorySeoMeta(
  category: CategoryData,
  lang: LanguageCode
): {
  name: string;
  description: string;
  metaTitle: string;
  metaDesc: string;
} {
  const bundle = getLocalizedCategoryBundle(category, lang);
  return {
    name: bundle.name,
    description: bundle.description,
    metaTitle: bundle.metaTitle,
    metaDesc: bundle.metaDesc,
  };
}

export function assessCreatorProfileQuality(
  username: string,
  lang: LanguageCode
): SeoQualityAssessment {
  const normalized = normalizeProfileHandle(username);

  if (!isValidTikTokHandle(normalized)) {
    return {
      eligible: false,
      indexable: false,
      follow: false,
      includeHreflang: false,
      includeEntitySchema: false,
      sitemapEligible: false,
      reasons: ['invalid_tiktok_handle'],
      signals: {
        isVerifiedDatasetEntity: false,
        hasDistinctMetadata: false,
        hasStructuredFacts: false,
        hasTopicRelationships: false,
        hasLocaleContentParity: false,
      },
    };
  }

  const creator = getCreatorByUsername(normalized);
  if (!creator) {
    return {
      eligible: false,
      indexable: false,
      follow: true,
      includeHreflang: false,
      includeEntitySchema: false,
      sitemapEligible: false,
      reasons: ['unverified_or_unknown_profile'],
      signals: {
        isVerifiedDatasetEntity: false,
        hasDistinctMetadata: false,
        hasStructuredFacts: false,
        hasTopicRelationships: false,
        hasLocaleContentParity: false,
      },
    };
  }

  const def = getSeoPageDefinitionById('creator-profile');
  const langSupported = def ? isLanguageSupportedForPage(def, lang) : true;
  const maxTitleLen = def?.metadataRequirements.maxTitleLength ?? 65;
  const maxDescLen = def?.metadataRequirements.maxDescriptionLength ?? 160;
  const meta = buildCreatorSeoMeta(creator, lang, maxTitleLen, maxDescLen);

  const hasDistinctMetadata = Boolean(
    meta.title.trim().length >= 12 &&
      meta.description.trim().length >= 50 &&
      meta.title.includes(creator.username)
  );

  const hasStructuredFacts = Boolean(
    creator.displayName.trim() &&
      creator.username.trim() &&
      creator.bio.trim() &&
      creator.followers.trim() &&
      creator.likes.trim() &&
      creator.followerCount > 0 &&
      creator.heartCount > 0 &&
      creator.knownFor.trim() &&
      creator.contentStyle.trim() &&
      creator.postingTopics.length >= 2 &&
      creator.highlights.length >= 2
  );

  const hasTopicRelationships = Boolean(
    getCategoryBySlug(creator.categorySlug)
  );

  // Curated bio/editorial fields in lib/creators-data.ts are currently authored in English.
  // Non-English creator pages render localized UI, summary, table labels, and FAQs.
  const hasLocaleContentParity = lang === DEFAULT_LANGUAGE;

  const reasons: string[] = [];
  if (!langSupported) reasons.push('unsupported_language');
  if (!hasDistinctMetadata) reasons.push('insufficient_metadata');
  if (!hasStructuredFacts) reasons.push('insufficient_entity_facts');
  if (!hasTopicRelationships) reasons.push('missing_category_relationship');
  if (
    def?.contentQualityRequirements.requireLocaleParityForIndexing &&
    !hasLocaleContentParity
  ) {
    reasons.push('missing_locale_content_parity');
  }

  const eligible =
    def?.indexationRule !== 'never_index' &&
    langSupported &&
    hasDistinctMetadata &&
    hasStructuredFacts &&
    hasTopicRelationships &&
    (!def?.contentQualityRequirements.requireLocaleParityForIndexing ||
      hasLocaleContentParity);

  return {
    eligible,
    indexable: eligible,
    follow: true,
    includeHreflang: eligible,
    includeEntitySchema: eligible,
    sitemapEligible: eligible && Boolean(def?.sitemapEligible),
    reasons,
    signals: {
      isVerifiedDatasetEntity: true,
      hasDistinctMetadata,
      hasStructuredFacts,
      hasTopicRelationships,
      hasLocaleContentParity,
    },
  };
}

export function assessCategoryPageQuality(
  slug: string,
  lang: LanguageCode
): SeoQualityAssessment {
  const category = getCategoryBySlug(slug);
  if (!category) {
    return {
      eligible: false,
      indexable: false,
      follow: false,
      includeHreflang: false,
      includeEntitySchema: false,
      sitemapEligible: false,
      reasons: ['unknown_category'],
      signals: {
        isVerifiedDatasetEntity: false,
        hasDistinctMetadata: false,
        hasStructuredFacts: false,
        hasTopicRelationships: false,
        hasLocaleContentParity: false,
      },
    };
  }

  const def = getSeoPageDefinitionById('category-detail');
  const langSupported = def ? isLanguageSupportedForPage(def, lang) : true;
  const bundle = getLocalizedCategoryBundle(category, lang);
  const creatorsInNiche = getCreatorsByCategory(category.slug);

  const hasDistinctMetadata = Boolean(
    bundle.metaTitle.trim().length >= 12 && bundle.metaDesc.trim().length >= 40
  );
  const hasStructuredFacts = Boolean(
    bundle.name.trim() &&
      bundle.description.trim() &&
      bundle.faqs.length >= 2 &&
      category.trendingTags.length >= 2
  );
  const hasTopicRelationships = creatorsInNiche.length >= 1;
  const hasLocaleContentParity = Boolean(
    bundle.name.trim() && bundle.faqs.length >= 2
  );

  const reasons: string[] = [];
  if (!langSupported) reasons.push('unsupported_language');
  if (!hasDistinctMetadata) reasons.push('insufficient_metadata');
  if (!hasStructuredFacts) reasons.push('insufficient_category_facts');
  if (!hasTopicRelationships) reasons.push('empty_category');

  const eligible =
    def?.indexationRule !== 'never_index' &&
    langSupported &&
    hasDistinctMetadata &&
    hasStructuredFacts &&
    hasTopicRelationships;

  return {
    eligible,
    indexable: eligible,
    follow: true,
    includeHreflang: eligible,
    includeEntitySchema: eligible,
    sitemapEligible: eligible && Boolean(def?.sitemapEligible),
    reasons,
    signals: {
      isVerifiedDatasetEntity: true,
      hasDistinctMetadata,
      hasStructuredFacts,
      hasTopicRelationships,
      hasLocaleContentParity,
    },
  };
}

export function assessStaticPageQuality(
  def: SeoPageDefinition,
  lang: LanguageCode
): SeoQualityAssessment {
  const langSupported = isLanguageSupportedForPage(def, lang);
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const enUi = UI_DICTIONARIES.en;
  const enPage = PAGE_DICTIONARIES.en;

  const titleKey = def.metadataRequirements.titleKey;
  const descKey = def.metadataRequirements.descriptionKey;

  const resolvedTitle = titleKey ? pageDict[titleKey] || uiDict[titleKey] || '' : '';
  const resolvedDesc = descKey ? pageDict[descKey] || uiDict[descKey] || '' : '';

  const hasDistinctMetadata =
    (!titleKey || resolvedTitle.trim().length > 0) &&
    (!descKey || resolvedDesc.trim().length > 0);

  let hasLocaleContentParity = true;
  if (lang !== DEFAULT_LANGUAGE && titleKey) {
    const enTitle = enPage[titleKey] || enUi[titleKey] || '';
    if (enTitle.length > 35 && resolvedTitle === enTitle) {
      hasLocaleContentParity = false;
    }
  }

  const reasons: string[] = [];
  if (def.indexationRule === 'never_index') reasons.push('explicit_never_index');
  if (!langSupported) reasons.push('unsupported_language');
  if (!hasDistinctMetadata) reasons.push('missing_registry_metadata_keys');
  if (!hasLocaleContentParity) reasons.push('untranslated_locale_title');

  const indexable =
    def.indexationRule === 'always_index' &&
    langSupported &&
    hasDistinctMetadata &&
    (!def.contentQualityRequirements.requireLocaleParityForIndexing ||
      hasLocaleContentParity);

  return {
    eligible: indexable,
    indexable,
    follow: def.indexationRule !== 'never_index',
    includeHreflang:
      indexable || def.metadataRequirements.allowHreflangWhenNoindex,
    includeEntitySchema: indexable,
    sitemapEligible: indexable && def.sitemapEligible,
    reasons,
    signals: {
      isVerifiedDatasetEntity: true,
      hasDistinctMetadata,
      hasStructuredFacts: true,
      hasTopicRelationships: def.internalLinkGroup !== 'none',
      hasLocaleContentParity,
    },
  };
}