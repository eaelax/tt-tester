// File: lib/seo/quality.ts
import {
  CATEGORIES,
  getCategoryBySlug,
  getCreatorByUsername,
  getCreatorsByCategory,
  getRelatedCategories,
  isValidCreatorHandleFormat,
  type CategoryData,
  type CreatorData,
} from '@/lib/creators-data';
import {
  getLocalizedCategoryBundle,
  getLocalizedCreatorProfile,
  hasLocalizedCategoryContent,
  hasLocalizedCreatorContent,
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

const CREATOR_TITLE_SUFFIXES: Record<
  LanguageCode,
  { full: string; short: string }
> = {
  en: { full: 'TikTok Profile', short: 'TikTok' },
  ar: { full: 'حساب تيك توك', short: 'تيك توك' },
  fr: { full: 'Profil TikTok', short: 'TikTok' },
  es: { full: 'Perfil TikTok', short: 'TikTok' },
  de: { full: 'TikTok-Profil', short: 'TikTok' },
  ru: { full: 'Профиль TikTok', short: 'TikTok' },
  zh: { full: 'TikTok 主页', short: 'TikTok' },
  pt: { full: 'Perfil TikTok', short: 'TikTok' },
  he: { full: 'פרופיל טיקטוק', short: 'טיקטוק' },
  hi: { full: 'TikTok प्रोफाइल', short: 'TikTok' },
};

const SHORT_CATEGORY_LABELS: Record<LanguageCode, Record<string, string>> = {
  en: {
    comedy: 'Comedy',
    'food-cooking': 'Food',
    'tech-ai': 'Tech',
    gaming: 'Gaming',
    'fitness-sports': 'Fitness',
    'dance-music': 'Dance',
    'beauty-fashion': 'Beauty',
    'education-science': 'Science',
    'travel-adventure': 'Travel',
    'pets-animals': 'Pets',
  },
  ar: {
    comedy: 'كوميديا',
    'food-cooking': 'طبخ',
    'tech-ai': 'تقنية',
    gaming: 'ألعاب',
    'fitness-sports': 'لياقة',
    'dance-music': 'موسيقى',
    'beauty-fashion': 'جمال',
    'education-science': 'علوم',
    'travel-adventure': 'سفر',
    'pets-animals': 'حيوانات',
  },
  fr: {
    comedy: 'Humour',
    'food-cooking': 'Cuisine',
    'tech-ai': 'Tech',
    gaming: 'Gaming',
    'fitness-sports': 'Fitness',
    'dance-music': 'Danse',
    'beauty-fashion': 'Beauté',
    'education-science': 'Science',
    'travel-adventure': 'Voyage',
    'pets-animals': 'Animaux',
  },
  es: {
    comedy: 'Comedia',
    'food-cooking': 'Cocina',
    'tech-ai': 'Tech',
    gaming: 'Gaming',
    'fitness-sports': 'Fitness',
    'dance-music': 'Baile',
    'beauty-fashion': 'Belleza',
    'education-science': 'Ciencia',
    'travel-adventure': 'Viajes',
    'pets-animals': 'Mascotas',
  },
  de: {
    comedy: 'Comedy',
    'food-cooking': 'Kochen',
    'tech-ai': 'Technik',
    gaming: 'Gaming',
    'fitness-sports': 'Fitness',
    'dance-music': 'Tanz',
    'beauty-fashion': 'Beauty',
    'education-science': 'Wissen',
    'travel-adventure': 'Reisen',
    'pets-animals': 'Tiere',
  },
  ru: {
    comedy: 'Юмор',
    'food-cooking': 'Еда',
    'tech-ai': 'Техника',
    gaming: 'Игры',
    'fitness-sports': 'Фитнес',
    'dance-music': 'Танцы',
    'beauty-fashion': 'Красота',
    'education-science': 'Наука',
    'travel-adventure': 'Путешествия',
    'pets-animals': 'Питомцы',
  },
  zh: {
    comedy: '喜剧',
    'food-cooking': '美食',
    'tech-ai': '科技',
    gaming: '游戏',
    'fitness-sports': '健身',
    'dance-music': '舞蹈',
    'beauty-fashion': '美妆',
    'education-science': '科普',
    'travel-adventure': '旅行',
    'pets-animals': '萌宠',
  },
  pt: {
    comedy: 'Comédia',
    'food-cooking': 'Culinária',
    'tech-ai': 'Tech',
    gaming: 'Games',
    'fitness-sports': 'Fitness',
    'dance-music': 'Dança',
    'beauty-fashion': 'Beleza',
    'education-science': 'Ciência',
    'travel-adventure': 'Viagens',
    'pets-animals': 'Pets',
  },
  he: {
    comedy: 'קומדיה',
    'food-cooking': 'אוכל',
    'tech-ai': 'טכנולוגיה',
    gaming: 'גיימינג',
    'fitness-sports': 'כושר',
    'dance-music': 'ריקוד',
    'beauty-fashion': 'יופי',
    'education-science': 'מדע',
    'travel-adventure': 'טיולים',
    'pets-animals': 'חיות',
  },
  hi: {
    comedy: 'कॉमेडी',
    'food-cooking': 'कुकिंग',
    'tech-ai': 'टेक',
    gaming: 'गेमिंग',
    'fitness-sports': 'फिटनेस',
    'dance-music': 'डांस',
    'beauty-fashion': 'ब्यूटी',
    'education-science': 'विज्ञान',
    'travel-adventure': 'ट्रैवल',
    'pets-animals': 'पेट्स',
  },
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
  return isValidCreatorHandleFormat(handle);
}

function stripParentheticalAlias(name: string): string {
  const stripped = name
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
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

function buildDescriptionCandidates(
  lang: LanguageCode,
  name: string,
  handle: string,
  shortCat: string,
  knownFor: string,
  topicsText: string
): string[] {
  const cleanKnown = knownFor.replace(/[.。।]+$/, '').trim();

  switch (lang) {
    case 'ar':
      return [
        `استعرض ملف ${name} (@${handle}) على تيك توك: ${cleanKnown}. تصفح حساب ${shortCat} ومقاطعه العامة بدون تسجيل دخول.`,
        `ملف ${name} (@${handle}) على تيك توك: ${cleanKnown}. عرض المعلومات العامة والمقاطع بدون حساب.`,
        `استكشف حساب ${name} (@${handle}) في تصنيف ${shortCat}: ${topicsText}. تصفح الملف والمشاركات العامة بدون حساب.`,
        `شاهد حساب ${name} (@${handle}) العام على تيك توك في تصنيف ${shortCat} مباشرة بدون تسجيل دخول.`,
      ];
    case 'fr':
      return [
        `Consultez le profil de ${name} (@${handle}) sur TikTok : ${cleanKnown}. Explorez ses publications ${shortCat} publiques sans compte.`,
        `Profil de ${name} (@${handle}) sur TikTok : ${cleanKnown}. Accès au profil public sans connexion.`,
        `Découvrez ${name} (@${handle}) en ${shortCat} : ${topicsText}. Bio et vidéos publiques sans compte.`,
        `Consultez le profil public de ${name} (@${handle}) en ${shortCat} directement dans votre navigateur.`,
      ];
    case 'es':
      return [
        `Explora el perfil de ${name} (@${handle}) en TikTok: ${cleanKnown}. Consulta publicaciones de ${shortCat} y detalles públicos sin cuenta.`,
        `Perfil de ${name} (@${handle}) en TikTok: ${cleanKnown}. Mira su perfil público sin iniciar sesión.`,
        `Descubre a ${name} (@${handle}) en ${shortCat}: ${topicsText}. Revisa su perfil público sin cuenta.`,
        `Consulta el perfil público de ${name} (@${handle}) en ${shortCat} en tu navegador sin registro.`,
      ];
    case 'de':
      return [
        `Sieh dir das TikTok-Profil von ${name} (@${handle}) an: ${cleanKnown}. Entdecke öffentliche ${shortCat}-Beiträge ohne Konto.`,
        `TikTok-Profil von ${name} (@${handle}): ${cleanKnown}. Öffentliche Profildaten ohne Anmeldung ansehen.`,
        `Entdecke ${name} (@${handle}) im Bereich ${shortCat}: ${topicsText}. Öffentliche Infos ohne Login.`,
        `Öffentliches TikTok-Profil von ${name} (@${handle}) aus ${shortCat} direkt im Browser ohne Konto ansehen.`,
      ];
    case 'ru':
      return [
        `Изучите профиль ${name} (@${handle}) в TikTok: ${cleanKnown}. Смотрите публикации в разделе «${shortCat}» без аккаунта.`,
        `Профиль ${name} (@${handle}) в TikTok: ${cleanKnown}. Открытые данные и видео без входа.`,
        `Откройте ${name} (@${handle}) в категории «${shortCat}»: ${topicsText}. Просмотр без регистрации.`,
        `Смотрите публичный профиль ${name} (@${handle}) в категории «${shortCat}» в браузере без входа.`,
      ];
    case 'zh':
      return [
        `查看 ${name} (@${handle}) 的 TikTok 主页：${cleanKnown}。免登录浏览 ${shortCat} 公开资料与作品。`,
        `查看 ${name} (@${handle}) 的 TikTok 主页：${cleanKnown}。免登录查看公开主页详情。`,
        `探索 ${shortCat} 创作者 ${name} (@${handle})：${topicsText}。免账号浏览公开主页与视频。`,
        `免登录在浏览器查看 ${shortCat} 创作者 ${name} (@${handle}) 的公开 TikTok 主页。`,
      ];
    case 'pt':
      return [
        `Veja o perfil de ${name} (@${handle}) no TikTok: ${cleanKnown}. Explore publicações de ${shortCat} e dados públicos sem conta.`,
        `Perfil de ${name} (@${handle}) no TikTok: ${cleanKnown}. Veja detalhes públicos sem fazer login.`,
        `Conheça ${name} (@${handle}) em ${shortCat}: ${topicsText}. Consulte o perfil público sem conta.`,
        `Veja o perfil público de ${name} (@${handle}) em ${shortCat} no navegador sem precisar de login.`,
      ];
    case 'he':
      return [
        `צפה בפרופיל הטיקטוק של ${name} (@${handle}): ${cleanKnown}. גלה פוסטים של ${shortCat} ופרטים ציבוריים ללא חשבון.`,
        `הפרופיל של ${name} (@${handle}) בטיקטוק: ${cleanKnown}. צפייה בפרטים ציבוריים ללא התחברות.`,
        `גלה את ${name} (@${handle}) בקטגוריית ${shortCat}: ${topicsText}. צפייה בפרופיל ללא חשבון.`,
        `צפה בפרופיל הציבורי של ${name} (@${handle}) בתחום ${shortCat} ישירות בדפדפן ללא חשבון.`,
      ];
    case 'hi':
      return [
        `TikTok पर ${name} (@${handle}) की प्रोफाइल देखें: ${cleanKnown}। बिना अकाउंट के ${shortCat} पोस्ट और पब्लिक विवरण देखें।`,
        `TikTok पर ${name} (@${handle}) की प्रोफाइल: ${cleanKnown}। बिना लॉगिन पब्लिक जानकारी देखें।`,
        `${shortCat} में ${name} (@${handle}) को देखें: ${topicsText}। बिना अकाउंट के पब्लिक प्रोफाइल खोलें।`,
        `बिना अकाउंट के ब्राउज़र में ${name} (@${handle}) की पब्लिक ${shortCat} TikTok प्रोफाइल देखें।`,
      ];
    case 'en':
    default:
      return [
        `View ${name} (@${handle}) on TikTok: ${cleanKnown}. Explore ${shortCat} posts and public profile details without an account.`,
        `View ${name} (@${handle}) on TikTok: ${cleanKnown}. Inspect public profile details with no login.`,
        `Explore ${name} (@${handle}) in ${shortCat} on TikTok: ${topicsText}. View bio and public videos without an account.`,
        `View ${name} (@${handle}) public ${shortCat} TikTok profile, bio, and recent posts in your browser with no account.`,
      ];
  }
}

export function buildCreatorSeoMeta(
  creator: CreatorData,
  lang: LanguageCode,
  maxTitleLength = 65,
  maxDescLength = 160
): GeneratedEntitySeoMeta {
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const localized = getLocalizedCreatorProfile(creator, lang);
  const localizedCategory = localized.category;
  const localizedCountry =
    uiDict[`country.${creator.country}`] || creator.country;

  const suffixes = CREATOR_TITLE_SUFFIXES[lang] || CREATOR_TITLE_SUFFIXES.en;
  const shortCat =
    SHORT_CATEGORY_LABELS[lang]?.[creator.categorySlug] || localizedCategory;
  const fullName = creator.displayName.trim();
  const compactName = stripParentheticalAlias(fullName);

  const titleCandidates = [
    `${fullName} (@${creator.username}) ${suffixes.full} | ${shortCat}`,
    `${compactName} (@${creator.username}) ${suffixes.full} | ${shortCat}`,
    `${fullName} (@${creator.username}) ${suffixes.full}`,
    `${compactName} (@${creator.username}) ${suffixes.full}`,
    `${compactName} (@${creator.username}) ${suffixes.short} | ${shortCat}`,
    `${compactName} (@${creator.username}) ${suffixes.short}`,
    `@${creator.username} ${suffixes.full} | ${shortCat}`,
    `@${creator.username} ${suffixes.full}`,
  ];

  const chosenTitle =
    titleCandidates.find((candidate) => candidate.length <= maxTitleLength) ||
    trimAtWordBoundary(
      titleCandidates[titleCandidates.length - 1],
      maxTitleLength
    );

  const topicsShort = localized.postingTopics.slice(0, 2).join(', ');
  const descCandidates = [
    ...buildDescriptionCandidates(
      lang,
      fullName,
      creator.username,
      shortCat,
      localized.knownFor,
      topicsShort
    ),
    ...(compactName !== fullName
      ? buildDescriptionCandidates(
          lang,
          compactName,
          creator.username,
          shortCat,
          localized.knownFor,
          topicsShort
        )
      : []),
  ];

  const chosenDescription =
    descCandidates.find((candidate) => candidate.length <= maxDescLength) ||
    `${trimAtWordBoundary(descCandidates[descCandidates.length - 1], maxDescLength - 3)}...`;

  return {
    title: chosenTitle,
    description: chosenDescription,
    localizedCategory,
    localizedCountry,
  };
}

export function buildCategorySeoMeta(
  category: CategoryData,
  lang: LanguageCode,
  maxTitleLength = 68,
  maxDescLength = 160
): {
  name: string;
  description: string;
  metaTitle: string;
  metaDesc: string;
} {
  const bundle = getLocalizedCategoryBundle(category, lang);
  const cleanTitle = bundle.metaTitle.replace(/\s+/g, ' ').trim();
  const cleanDesc = bundle.metaDesc.replace(/\s+/g, ' ').trim();

  const metaTitle =
    cleanTitle.length <= maxTitleLength
      ? cleanTitle
      : trimAtWordBoundary(cleanTitle, maxTitleLength);

  const metaDesc =
    cleanDesc.length <= maxDescLength
      ? cleanDesc
      : `${trimAtWordBoundary(cleanDesc, maxDescLength - 3)}...`;

  return {
    name: bundle.name,
    description: bundle.description,
    metaTitle,
    metaDesc,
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
  const localized = getLocalizedCreatorProfile(creator, lang);

  const hasDistinctMetadata = Boolean(
    meta.title.trim().length >= 12 &&
      meta.description.trim().length >= 50 &&
      meta.title.includes(creator.username)
  );

  const category = getCategoryBySlug(creator.categorySlug);
  const categoryMatches = Boolean(
    category &&
      creator.category === category.name &&
      category.creatorUsernames.includes(creator.username)
  );

  const hasStructuredFacts = Boolean(
    creator.displayName.trim() &&
      creator.username.trim() &&
      (creator.entityType === 'person' ||
        creator.entityType === 'organization' ||
        creator.entityType === 'pet') &&
      /^\d{4}-\d{2}-\d{2}$/.test(creator.snapshotDate) &&
      localized.bio.trim() &&
      creator.followers.trim() &&
      creator.likes.trim() &&
      creator.followerCount > 0 &&
      creator.heartCount > 0 &&
      localized.knownFor.trim() &&
      localized.contentStyle.trim() &&
      localized.postingTopics.length >= 2 &&
      localized.highlights.length >= 2
  );

  const hasTopicRelationships = Boolean(
    categoryMatches && CATEGORIES.some((c) => c.slug === creator.categorySlug)
  );

  const hasLocaleContentParity =
    lang === DEFAULT_LANGUAGE ||
    hasLocalizedCreatorContent(creator.username, lang);

  const reasons: string[] = [];
  if (!langSupported) reasons.push('unsupported_language');
  if (!hasDistinctMetadata) reasons.push('insufficient_metadata');
  if (!hasStructuredFacts) reasons.push('insufficient_entity_facts');
  if (!hasTopicRelationships) reasons.push('missing_category_relationship');
  if (!hasLocaleContentParity) reasons.push('missing_locale_content_parity');

  const eligible =
    def?.indexationRule !== 'never_index' &&
    langSupported &&
    hasDistinctMetadata &&
    hasStructuredFacts &&
    hasTopicRelationships &&
    hasLocaleContentParity;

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

export function assessCategoryRecordQuality(
  category: CategoryData | undefined,
  creatorsInNiche: CreatorData[],
  lang: LanguageCode
): SeoQualityAssessment {
  if (!category || !category.slug.trim()) {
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
  const maxTitleLen = def?.metadataRequirements.maxTitleLength ?? 68;
  const maxDescLen = def?.metadataRequirements.maxDescriptionLength ?? 160;
  const bundle = getLocalizedCategoryBundle(category, lang);
  const meta = buildCategorySeoMeta(category, lang, maxTitleLen, maxDescLen);

  const validCreators = creatorsInNiche.filter(
    (c) =>
      c.categorySlug === category.slug &&
      Boolean(c.displayName.trim()) &&
      Boolean(c.username.trim()) &&
      Boolean(c.bio.trim()) &&
      Boolean(c.knownFor.trim()) &&
      c.followerCount > 0 &&
      c.heartCount > 0
  );

  const hasDistinctMetadata = Boolean(
    meta.metaTitle.trim().length >= 15 &&
      meta.metaDesc.trim().length >= 60 &&
      meta.metaTitle.trim() !== bundle.name.trim()
  );

  const hasStructuredFacts = Boolean(
    bundle.name.trim() &&
      bundle.description.trim().length >= 20 &&
      bundle.introduction.trim().length >= 60 &&
      bundle.contentFormats.length >= 3 &&
      bundle.discoveryTips.length >= 2 &&
      bundle.faqs.length >= 2 &&
      category.trendingTags.length >= 2 &&
      /^\d{4}-\d{2}-\d{2}$/.test(category.snapshotDate)
  );

  const relatedCategories = getRelatedCategories(category.slug, 2);
  const hasTopicRelationships = Boolean(
    validCreators.length >= 2 && relatedCategories.length >= 2
  );

  const hasLocaleContentParity = Boolean(
    bundle.isLocalized &&
      (lang === DEFAULT_LANGUAGE ||
        (hasLocalizedCategoryContent(category.slug, lang) &&
          bundle.metaTitle !== category.title &&
          bundle.metaDesc !== category.seoDescription))
  );

  const reasons: string[] = [];
  if (!langSupported) reasons.push('unsupported_language');
  if (!hasDistinctMetadata) reasons.push('insufficient_metadata');
  if (!hasStructuredFacts) reasons.push('insufficient_category_facts');
  if (validCreators.length === 0) {
    reasons.push('empty_category');
  } else if (validCreators.length < 2) {
    reasons.push('insufficient_creator_listings');
  }
  if (relatedCategories.length < 2) reasons.push('missing_related_categories');
  if (!hasLocaleContentParity) reasons.push('missing_locale_content_parity');

  const eligible =
    def?.indexationRule !== 'never_index' &&
    langSupported &&
    hasDistinctMetadata &&
    hasStructuredFacts &&
    validCreators.length >= 2 &&
    hasTopicRelationships &&
    hasLocaleContentParity;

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
  const creatorsInNiche = category ? getCreatorsByCategory(category.slug) : [];
  return assessCategoryRecordQuality(category, creatorsInNiche, lang);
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