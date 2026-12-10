// File: lib/seo/registry.ts
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  stripLangPrefix,
  type LanguageCode,
} from '@/lib/i18n/types';

export type SitemapChangeFreq =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export type SeoPageType =
  | 'home'
  | 'tool_landing'
  | 'utility_tool'
  | 'directory_hub'
  | 'category_hub'
  | 'creator_profile'
  | 'guide'
  | 'qa_privacy'
  | 'explainer'
  | 'troubleshooting'
  | 'legal_trust'
  | 'comparison'
  | 'admin';

export type SearchIntentType =
  | 'navigational_tool'
  | 'transactional_tool'
  | 'informational_guide'
  | 'commercial_discovery'
  | 'entity_profile'
  | 'trust_legal'
  | 'comparison_research'
  | 'private_admin';

export type CanonicalRule = 'self' | 'lowercase_slug' | 'alias_target' | 'none';

export type IndexationRule = 'always_index' | 'qualified_only' | 'never_index';

export type SitemapGroup = 'pages' | 'categories' | 'creators';

export type InternalLinkGroup =
  | 'core'
  | 'downloader_tools'
  | 'creator_tools'
  | 'directories'
  | 'legal'
  | 'none';

export interface SeoMetadataRequirements {
  titleKey?: string;
  descriptionKey?: string;
  maxTitleLength: number;
  maxDescriptionLength: number;
  appendBrand: boolean;
  requireUniqueTitle: boolean;
  requireUniqueDescription: boolean;
  allowHreflangWhenNoindex: boolean;
}

export interface SeoContentQualityRequirements {
  minFactSignals: number;
  requireDistinctIntent: boolean;
  requireInternalLinks: boolean;
  requireStructuredData: boolean;
  requireLocaleParityForIndexing: boolean;
}

export interface SeoPageDefinition {
  id: string;
  path: string;
  isDynamicPattern: boolean;
  pageType: SeoPageType;
  pagePurpose: string;
  searchIntent: SearchIntentType;
  primaryTopic: string;
  canonicalRule: CanonicalRule;
  canonicalTarget?: string;
  aliases?: readonly string[];
  internalAppRoute?: string;
  indexationRule: IndexationRule;
  sitemapEligible: boolean;
  sitemapGroup?: SitemapGroup;
  changefreq?: SitemapChangeFreq;
  priority?: number;
  lastmod?: string;
  supportedLanguages: readonly LanguageCode[];
  metadataRequirements: SeoMetadataRequirements;
  contentQualityRequirements: SeoContentQualityRequirements;
  internalLinkGroup: InternalLinkGroup;
}

export const SITE_CONTENT_LASTMOD = '2026-11-28T00:00:00.000Z';
export const LEGAL_CONTENT_LASTMOD = '2026-11-06T00:00:00.000Z';

export const ALL_LANGUAGE_CODES: readonly LanguageCode[] =
  SUPPORTED_LANGUAGES.map((lang) => lang.code);

const STANDARD_CONTENT_QUALITY: SeoContentQualityRequirements = {
  minFactSignals: 2,
  requireDistinctIntent: true,
  requireInternalLinks: true,
  requireStructuredData: true,
  requireLocaleParityForIndexing: false,
};

const TOOL_METADATA_DEFAULTS: SeoMetadataRequirements = {
  maxTitleLength: 68,
  maxDescriptionLength: 160,
  appendBrand: true,
  requireUniqueTitle: true,
  requireUniqueDescription: true,
  allowHreflangWhenNoindex: false,
};

const GUIDE_METADATA_DEFAULTS: SeoMetadataRequirements = {
  maxTitleLength: 65,
  maxDescriptionLength: 160,
  appendBrand: false,
  requireUniqueTitle: true,
  requireUniqueDescription: true,
  allowHreflangWhenNoindex: false,
};

export const SEO_PAGE_REGISTRY: readonly SeoPageDefinition[] = [
  {
    id: 'home',
    path: '/',
    isDynamicPattern: false,
    pageType: 'home',
    pagePurpose:
      'Primary anonymous TikTok profile lookup and media viewer workbench.',
    searchIntent: 'navigational_tool',
    primaryTopic: 'tiktok profile viewer anonymous',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'daily',
    priority: 1.0,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      titleKey: 'hero.homeTitle',
      descriptionKey: 'hero.homeSubtitle',
      maxTitleLength: 65,
      maxDescriptionLength: 160,
      appendBrand: false,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'video-downloader',
    path: '/tiktok-video-downloader',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose: 'Download public TikTok videos in HD MP4 without watermark.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok video downloader without watermark',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.95,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.videoDl.title',
      descriptionKey: 'page.videoDl.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'video-viewer',
    path: '/tiktok-video-viewer',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose:
      'Watch public TikTok videos and shared short links in-browser without an account or app.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok video viewer without account or app',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.videoViewer.title',
      descriptionKey: 'page.videoViewer.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'username-search',
    path: '/tiktok-username-search',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose:
      'Search public TikTok users by username and inspect public profile details without logging in.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok username search and public profile lookup',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.usernameSearch.title',
      descriptionKey: 'page.usernameSearch.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'mp3-downloader',
    path: '/tiktok-mp3-downloader',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose: 'Extract and save clean MP3 audio from public TikTok videos.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok mp3 audio downloader',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.mp3Dl.title',
      descriptionKey: 'page.mp3Dl.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'profile-viewer',
    path: '/tiktok-profile-viewer',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose:
      'Dedicated landing page for viewing public TikTok profiles without login.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'anonymous tiktok profile viewer no account',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.viewer.title',
      descriptionKey: 'page.viewer.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'story-downloader',
    path: '/tiktok-story-downloader',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose: 'View and save public 24-hour TikTok stories anonymously.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok story viewer and downloader',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.storyDl.title',
      descriptionKey: 'page.storyDl.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'photo-downloader',
    path: '/tiktok-photo-downloader',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose:
      'Download individual HD images from public TikTok photo slideshows.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok photo slideshow downloader',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.photoDl.title',
      descriptionKey: 'page.photoDl.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'watermark-remover',
    path: '/tiktok-watermark-remover',
    isDynamicPattern: false,
    pageType: 'tool_landing',
    pagePurpose: 'Fetch clean source MP4 streams without TikTok logo overlays.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok watermark remover',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.watermark.title',
      descriptionKey: 'page.watermark.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'downloader_tools',
  },
  {
    id: 'analytics',
    path: '/tiktok-analytics',
    isDynamicPattern: false,
    pageType: 'utility_tool',
    pagePurpose:
      'Inspect live engagement rate, average views, and sponsor value estimates.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok profile analytics checker',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.analytics.title',
      descriptionKey: 'page.analytics.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'creator_tools',
  },
  {
    id: 'money-calculator',
    path: '/tiktok-money-calculator',
    isDynamicPattern: false,
    pageType: 'utility_tool',
    pagePurpose: 'Estimate monthly creator revenue across sponsorships and views.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok money calculator',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.moneyCalc.title',
      descriptionKey: 'page.moneyCalc.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'creator_tools',
  },
  {
    id: 'engagement-calculator',
    path: '/tiktok-engagement-calculator',
    isDynamicPattern: false,
    pageType: 'utility_tool',
    pagePurpose: 'Calculate engagement rate by video views or follower totals.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok engagement rate calculator',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.engageCalc.title',
      descriptionKey: 'page.engageCalc.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'creator_tools',
  },
  {
    id: 'caption-generator',
    path: '/tiktok-caption-generator',
    isDynamicPattern: false,
    pageType: 'utility_tool',
    pagePurpose: 'Generate short hooks and focused hashtags by content niche.',
    searchIntent: 'transactional_tool',
    primaryTopic: 'tiktok caption and hashtag generator',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      titleKey: 'page.captionGen.title',
      descriptionKey: 'page.captionGen.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'creator_tools',
  },
  {
    id: 'creators',
    path: '/creators',
    isDynamicPattern: false,
    pageType: 'directory_hub',
    pagePurpose: 'Browse curated public TikTok creators with filterable stats.',
    searchIntent: 'commercial_discovery',
    primaryTopic: 'top tiktok creators directory',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'daily',
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 70,
      titleKey: 'page.creators.title',
      descriptionKey: 'page.creators.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'directories',
  },
  {
    id: 'categories',
    path: '/categories',
    isDynamicPattern: false,
    pageType: 'directory_hub',
    pagePurpose:
      'Browse curated TikTok creator categories by niche and discover verified public profiles.',
    searchIntent: 'commercial_discovery',
    primaryTopic: 'tiktok creator categories directory by niche',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 70,
      titleKey: 'page.categories.title',
      descriptionKey: 'page.categories.subtitle',
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'directories',
  },
  {
    id: 'category-detail',
    path: '/category/[slug]',
    isDynamicPattern: true,
    pageType: 'category_hub',
    pagePurpose:
      'Niche creator discovery hub showcasing qualified public TikTok creators, content formats, snapshot comparison data, and niche FAQs.',
    searchIntent: 'commercial_discovery',
    primaryTopic: 'tiktok niche creators directory without account',
    canonicalRule: 'lowercase_slug',
    indexationRule: 'qualified_only',
    sitemapEligible: true,
    sitemapGroup: 'categories',
    changefreq: 'weekly',
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      maxTitleLength: 68,
      maxDescriptionLength: 160,
      appendBrand: false,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: {
      minFactSignals: 4,
      requireDistinctIntent: true,
      requireInternalLinks: true,
      requireStructuredData: true,
      requireLocaleParityForIndexing: true,
    },
    internalLinkGroup: 'directories',
  },
  {
    id: 'creator-profile',
    path: '/profile/[username]',
    isDynamicPattern: true,
    pageType: 'creator_profile',
    pagePurpose:
      'Public TikTok creator viewer page with indexation gated to qualified entities.',
    searchIntent: 'entity_profile',
    primaryTopic: 'tiktok creator profile viewer entity',
    canonicalRule: 'lowercase_slug',
    indexationRule: 'qualified_only',
    sitemapEligible: true,
    sitemapGroup: 'creators',
    changefreq: 'daily',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      maxTitleLength: 65,
      maxDescriptionLength: 160,
      appendBrand: false,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: {
      minFactSignals: 4,
      requireDistinctIntent: true,
      requireInternalLinks: true,
      requireStructuredData: true,
      requireLocaleParityForIndexing: false,
    },
    internalLinkGroup: 'directories',
  },
  {
    id: 'about-us',
    path: '/about-us',
    isDynamicPattern: false,
    pageType: 'guide',
    pagePurpose: 'Explain platform mission, privacy design, and core features.',
    searchIntent: 'informational_guide',
    primaryTopic: 'about tik profiles viewer',
    canonicalRule: 'alias_target',
    canonicalTarget: '/about-us',
    aliases: ['/about-tiktok-profile-viewer'],
    internalAppRoute: '/about-tiktok-profile-viewer',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      titleKey: 'page.about.title',
      descriptionKey: 'page.about.subtitle',
      maxTitleLength: 72,
      maxDescriptionLength: 160,
      appendBrand: true,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'how-to-use',
    path: '/how-to-use-tiktok-profile-viewer',
    isDynamicPattern: false,
    pageType: 'guide',
    pagePurpose:
      'Step-by-step instructions to view profiles and download HD media.',
    searchIntent: 'informational_guide',
    primaryTopic: 'how to use tiktok profile viewer anonymously',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      titleKey: 'page.howto.title',
      descriptionKey: 'page.howto.subtitle',
      maxTitleLength: 75,
      maxDescriptionLength: 160,
      appendBrand: true,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'no-account-viewing-guide',
    path: '/view-tiktok-without-account-guide',
    isDynamicPattern: false,
    pageType: 'guide',
    pagePurpose:
      'Explain how public TikTok viewing without an account works, guest mode rules, and browser access options.',
    searchIntent: 'informational_guide',
    primaryTopic: 'how to view tiktok without an account',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      titleKey: 'page.noAccountGuide.title',
      descriptionKey: 'page.noAccountGuide.subtitle',
      maxTitleLength: 70,
      maxDescriptionLength: 160,
      appendBrand: false,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'profile-view-notifications-qa',
    path: '/can-someone-see-tiktok-profile-views',
    isDynamicPattern: false,
    pageType: 'qa_privacy',
    pagePurpose:
      'Answer whether TikTok shows profile, post, or Story views and explain signed-out web viewing privacy boundaries.',
    searchIntent: 'informational_guide',
    primaryTopic: 'can someone see if you view their tiktok profile',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.85,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: GUIDE_METADATA_DEFAULTS,
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'public-vs-private-accounts-explainer',
    path: '/public-vs-private-tiktok-accounts',
    isDynamicPattern: false,
    pageType: 'explainer',
    pagePurpose:
      'Explain public vs private TikTok account visibility, per-post audience controls, and why private viewers cannot bypass locks.',
    searchIntent: 'informational_guide',
    primaryTopic: 'public vs private tiktok accounts visibility',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: GUIDE_METADATA_DEFAULTS,
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'profile-loading-troubleshooting',
    path: '/tiktok-profile-not-loading-troubleshooting',
    isDynamicPattern: false,
    pageType: 'troubleshooting',
    pagePurpose:
      'Diagnose why a TikTok profile, username search, or public video fails to load and provide practical browser fixes.',
    searchIntent: 'informational_guide',
    primaryTopic: 'why tiktok profile or video is not loading',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: GUIDE_METADATA_DEFAULTS,
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'viewer-vs-app-comparison',
    path: '/tiktok-viewer-vs-tiktok-app',
    isDynamicPattern: false,
    pageType: 'comparison',
    pagePurpose:
      'Compare web profile viewers, signed-out TikTok web access, and the official TikTok mobile app across features and limits.',
    searchIntent: 'comparison_research',
    primaryTopic: 'tiktok profile viewer vs tiktok app',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: GUIDE_METADATA_DEFAULTS,
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'core',
  },
  {
    id: 'html-sitemap',
    path: '/sitemap',
    isDynamicPattern: false,
    pageType: 'directory_hub',
    pagePurpose: 'Human-readable HTML index of all site sections and creators.',
    searchIntent: 'navigational_tool',
    primaryTopic: 'site directory index',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: SITE_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      maxTitleLength: 65,
      maxDescriptionLength: 160,
      appendBrand: true,
      requireUniqueTitle: true,
      requireUniqueDescription: true,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: {
      ...STANDARD_CONTENT_QUALITY,
      minFactSignals: 1,
    },
    internalLinkGroup: 'core',
  },
  {
    id: 'terms-of-service',
    path: '/terms-of-service',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Binding terms and permitted personal use conditions.',
    searchIntent: 'trust_legal',
    primaryTopic: 'terms of service',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'privacy-policy',
    path: '/privacy-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Explain privacy practices, logs, and AdSense disclosures.',
    searchIntent: 'trust_legal',
    primaryTopic: 'privacy policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'cookie-policy',
    path: '/cookie-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Detail cookies, local storage, and user opt-out controls.',
    searchIntent: 'trust_legal',
    primaryTopic: 'cookie policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'disclaimer',
    path: '/disclaimer',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Informational accuracy disclaimer and liability limits.',
    searchIntent: 'trust_legal',
    primaryTopic: 'general disclaimer',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'legal-notice',
    path: '/legal-notice',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Operator disclosures, hosting overview, and contact channels.',
    searchIntent: 'trust_legal',
    primaryTopic: 'legal notice impressum',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'copyright-policy',
    path: '/copyright-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'DMCA notice submission instructions and copyright policy.',
    searchIntent: 'trust_legal',
    primaryTopic: 'copyright and dmca policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'tiktok-independence-disclaimer',
    path: '/tiktok-independence-disclaimer',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Non-affiliation disclosure regarding TikTok and ByteDance.',
    searchIntent: 'trust_legal',
    primaryTopic: 'tiktok independence disclaimer',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'public-content-policy',
    path: '/public-content-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Explain strict boundary limiting access to public accounts.',
    searchIntent: 'trust_legal',
    primaryTopic: 'public content policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'content-removal-policy',
    path: '/content-removal-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Procedure for creators to request profile search exclusion.',
    searchIntent: 'trust_legal',
    primaryTopic: 'content removal policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'acceptable-use-policy',
    path: '/acceptable-use-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Prohibit automated scraping, abuse, DDoS, and ad fraud.',
    searchIntent: 'trust_legal',
    primaryTopic: 'acceptable use policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'security-policy',
    path: '/security-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Document TLS encryption, edge headers, and disclosure rules.',
    searchIntent: 'trust_legal',
    primaryTopic: 'security policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'service-availability-policy',
    path: '/service-availability-policy',
    isDynamicPattern: false,
    pageType: 'legal_trust',
    pagePurpose: 'Disclose uptime goals and third-party upstream dependencies.',
    searchIntent: 'trust_legal',
    primaryTopic: 'service availability policy',
    canonicalRule: 'self',
    indexationRule: 'always_index',
    sitemapEligible: true,
    sitemapGroup: 'pages',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: LEGAL_CONTENT_LASTMOD,
    supportedLanguages: ALL_LANGUAGE_CODES,
    metadataRequirements: {
      ...TOOL_METADATA_DEFAULTS,
      maxTitleLength: 75,
    },
    contentQualityRequirements: STANDARD_CONTENT_QUALITY,
    internalLinkGroup: 'legal',
  },
  {
    id: 'admin',
    path: '/admintiktok',
    isDynamicPattern: false,
    pageType: 'admin',
    pagePurpose: 'Private owner administration console (always noindex).',
    searchIntent: 'private_admin',
    primaryTopic: 'private admin console',
    canonicalRule: 'none',
    indexationRule: 'never_index',
    sitemapEligible: false,
    supportedLanguages: [DEFAULT_LANGUAGE],
    metadataRequirements: {
      maxTitleLength: 65,
      maxDescriptionLength: 160,
      appendBrand: true,
      requireUniqueTitle: false,
      requireUniqueDescription: false,
      allowHreflangWhenNoindex: false,
    },
    contentQualityRequirements: {
      minFactSignals: 0,
      requireDistinctIntent: false,
      requireInternalLinks: false,
      requireStructuredData: false,
      requireLocaleParityForIndexing: false,
    },
    internalLinkGroup: 'none',
  },
];

const REGISTRY_BY_ID = new Map<string, SeoPageDefinition>();
const REGISTRY_BY_PATH = new Map<string, SeoPageDefinition>();

for (const def of SEO_PAGE_REGISTRY) {
  REGISTRY_BY_ID.set(def.id, def);
  REGISTRY_BY_PATH.set(def.path, def);
  if (def.aliases) {
    for (const alias of def.aliases) {
      REGISTRY_BY_PATH.set(alias, def);
    }
  }
}

export const CANONICAL_PATH_REDIRECTS: Record<string, string> = (() => {
  const redirects: Record<string, string> = {};
  for (const def of SEO_PAGE_REGISTRY) {
    if (def.aliases && def.canonicalTarget) {
      for (const alias of def.aliases) {
        redirects[alias] = def.canonicalTarget;
      }
    }
  }
  return redirects;
})();

export const INTERNAL_ROUTE_REWRITES: Record<string, string> = (() => {
  const rewrites: Record<string, string> = {};
  for (const def of SEO_PAGE_REGISTRY) {
    if (def.internalAppRoute && def.internalAppRoute !== def.path) {
      rewrites[def.path] = def.internalAppRoute;
    }
  }
  return rewrites;
})();

export function getCanonicalBaseUrl(): string {
  const raw =
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    'https://tikprofilesviewer.com';
  return raw.replace(/\/+$/, '');
}

export function getSeoPageDefinitionById(
  id: string
): SeoPageDefinition | undefined {
  return REGISTRY_BY_ID.get(id);
}

export function getSeoPageDefinitionByPath(
  rawPath: string
): SeoPageDefinition | undefined {
  if (!rawPath) return undefined;
  const clean = stripLangPrefix(rawPath.split('?')[0].split('#')[0]);
  const direct = REGISTRY_BY_PATH.get(clean);
  if (direct) return direct;

  if (clean.startsWith('/profile/')) {
    return REGISTRY_BY_ID.get('creator-profile');
  }
  if (clean.startsWith('/category/')) {
    return REGISTRY_BY_ID.get('category-detail');
  }
  if (clean === '/admintiktok' || clean.startsWith('/admintiktok/')) {
    return REGISTRY_BY_ID.get('admin');
  }

  return undefined;
}

export function getIndexableStaticRegistryRoutes(): SeoPageDefinition[] {
  return SEO_PAGE_REGISTRY.filter(
    (def) =>
      !def.isDynamicPattern &&
      def.sitemapEligible &&
      def.indexationRule === 'always_index'
  );
}

export function getSitemapStaticRoutesByType(): {
  coreAndTools: SeoPageDefinition[];
  legal: SeoPageDefinition[];
} {
  const staticIndexable = getIndexableStaticRegistryRoutes();
  return {
    coreAndTools: staticIndexable.filter(
      (def) => def.pageType !== 'legal_trust'
    ),
    legal: staticIndexable.filter((def) => def.pageType === 'legal_trust'),
  };
}

export function isLanguageSupportedForPage(
  def: SeoPageDefinition,
  lang: LanguageCode
): boolean {
  return def.supportedLanguages.includes(lang);
}

export function resolveSupportedLanguagesForPath(
  rawPath: string,
  explicitLanguages?: readonly LanguageCode[]
): readonly LanguageCode[] {
  if (explicitLanguages && explicitLanguages.length > 0) {
    return explicitLanguages;
  }
  const def = getSeoPageDefinitionByPath(rawPath);
  return def ? def.supportedLanguages : ALL_LANGUAGE_CODES;
}