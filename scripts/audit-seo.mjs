// File: scripts/audit-seo.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';

const ROOT_DIR = process.cwd();
const require = createRequire(import.meta.url);

const errors = [];
const warnings = [];

function addError(category, message) {
  errors.push(`[ERROR] [${category}] ${message}`);
}

function addWarning(category, message) {
  warnings.push(`[WARN] [${category}] ${message}`);
}

// Lightweight in-memory TypeScript loader for auditing lib/ modules
const tsModuleCache = new Map();

function resolveTsFile(specifier, fromDir) {
  let basePath;
  if (specifier.startsWith('@/')) {
    basePath = path.join(ROOT_DIR, specifier.slice(2));
  } else if (specifier.startsWith('.')) {
    basePath = path.resolve(fromDir, specifier);
  } else {
    return null;
  }

  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.tsx'),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function loadTsModule(filePath) {
  const absPath = path.isAbsolute(filePath)
    ? filePath
    : path.join(ROOT_DIR, filePath);

  if (tsModuleCache.has(absPath)) {
    return tsModuleCache.get(absPath).exports;
  }

  const source = fs.readFileSync(absPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    fileName: absPath,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });

  const mod = { exports: {} };
  tsModuleCache.set(absPath, mod);

  const localRequire = (specifier) => {
    const resolved = resolveTsFile(specifier, path.dirname(absPath));
    if (resolved) {
      return loadTsModule(resolved);
    }
    return require(specifier);
  };

  const wrapped = `(function(exports, require, module, __filename, __dirname) {\n${transpiled.outputText}\n})`;
  const fn = vm.runInThisContext(wrapped, { filename: absPath });
  fn(mod.exports, localRequire, mod, absPath, path.dirname(absPath));
  return mod.exports;
}

function walkFiles(dir, extensions, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === 'node_modules' ||
        entry.name === '.next' ||
        entry.name === '.git'
      ) {
        continue;
      }
      walkFiles(full, extensions, results);
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function extractPlaceholders(str) {
  const matches = str.match(/\{(\w+)\}/g);
  return matches ? [...new Set(matches)].sort() : [];
}

function collectLegalStrings(node, out = []) {
  if (!node) return out;
  if (typeof node === 'string') {
    out.push(node);
  } else if (Array.isArray(node)) {
    for (const item of node) collectLegalStrings(item, out);
  } else if (typeof node === 'object') {
    for (const val of Object.values(node)) collectLegalStrings(val, out);
  }
  return out;
}

function checkCopyHygiene(label, text) {
  if (typeof text !== 'string') return;
  if (text.includes('\u2014')) {
    addError('CopyHygiene', `${label} contains an em dash character.`);
  }
  if (/ \u2013 /.test(text)) {
    addError('CopyHygiene', `${label} contains a spaced en dash.`);
  }
  const bannedPatterns = [
    /\bunlock the power\b/i,
    /\bunleash your\b/i,
    /\belevate your\b/i,
    /\bsupercharge\b/i,
    /\bcutting-edge\b/i,
    /\bin today's fast-paced digital world\b/i,
    /\blook no further\b/i,
    /\bdelve into\b/i,
    /\btapestry\b/i,
  ];
  for (const pattern of bannedPatterns) {
    if (pattern.test(text)) {
      addError('CopyHygiene', `${label} matches banned phrase (${pattern.source}).`);
    }
  }
}

// 1. Load core TypeScript data, SEO registry, quality gate, and i18n modules
const i18nTypes = loadTsModule('lib/i18n/types.ts');
const uiModule = loadTsModule('lib/i18n/dictionaries-ui.ts');
const pagesModule = loadTsModule('lib/i18n/dictionaries-pages.ts');
const legalModule = loadTsModule('lib/i18n/legal-docs.ts');
const categoryFaqModule = loadTsModule('lib/i18n/category-faqs.ts');
const creatorsModule = loadTsModule('lib/creators-data.ts');
const registryModule = loadTsModule('lib/seo/registry.ts');
const qualityModule = loadTsModule('lib/seo/quality.ts');
const sitemapModule = loadTsModule('lib/seo/sitemap.ts');
const settingsDefaults = loadTsModule('lib/settings-defaults.ts');

const SUPPORTED_LANGS = i18nTypes.SUPPORTED_LANGUAGES.map((l) => l.code);
const EXPECTED_LANGS = ['en', 'ar', 'fr', 'es', 'de', 'ru', 'zh', 'pt', 'he', 'hi'];

for (const code of EXPECTED_LANGS) {
  if (!SUPPORTED_LANGS.includes(code)) {
    addError('i18n', `Missing expected language code "${code}" in SUPPORTED_LANGUAGES.`);
  }
}

for (const langInfo of i18nTypes.SUPPORTED_LANGUAGES) {
  if ((langInfo.code === 'ar' || langInfo.code === 'he') && langInfo.dir !== 'rtl') {
    addError('i18n', `Locale "${langInfo.code}" must have dir="rtl".`);
  }
  if (langInfo.code !== 'ar' && langInfo.code !== 'he' && langInfo.dir !== 'ltr') {
    addError('i18n', `Locale "${langInfo.code}" must have dir="ltr".`);
  }
}

// 1b. Validate Creator & Category Dataset Integrity (Milestones 3 & 4)
const datasetValidation = creatorsModule.validateCreatorsDataset();
if (!datasetValidation.valid) {
  for (const err of datasetValidation.errors) {
    addError('CreatorDataset', err);
  }
}

for (const cat of creatorsModule.CATEGORIES) {
  const relatedCats = creatorsModule.getRelatedCategories(cat.slug, 4);
  if (relatedCats.length < 2) {
    addError(
      'InternalLinking',
      `Category "${cat.slug}" has fewer than 2 related categories.`
    );
  }
  for (const relCat of relatedCats) {
    if (relCat.slug === cat.slug) {
      addError(
        'InternalLinking',
        `getRelatedCategories returned self-link for "${cat.slug}".`
      );
    }
  }
}

for (const creator of creatorsModule.CREATORS) {
  const tikTokUrl = creatorsModule.getCreatorTikTokUrl(creator.username);
  if (!tikTokUrl.startsWith('https://www.tiktok.com/@')) {
    addError(
      'CreatorDataset',
      `getCreatorTikTokUrl failed for "@${creator.username}".`
    );
  }

  const related = creatorsModule.getRelatedCreators(
    creator.username,
    creator.categorySlug,
    6
  );
  if (related.length < 4) {
    addError(
      'InternalLinking',
      `Creator "@${creator.username}" has fewer than 4 related category peers (${related.length}).`
    );
  }
  for (const peer of related) {
    if (peer.username === creator.username) {
      addError(
        'InternalLinking',
        `getRelatedCreators returned self-link for "@${creator.username}".`
      );
    }
    if (peer.categorySlug !== creator.categorySlug) {
      addError(
        'InternalLinking',
        `getRelatedCreators for "@${creator.username}" (${creator.categorySlug}) included cross-category filler "@${peer.username}" (${peer.categorySlug}).`
      );
    }
  }
}

if (creatorsModule.getCreatorTikTokUrl('invalid handle!') !== '') {
  addError('CreatorDataset', 'getCreatorTikTokUrl accepted an invalid handle.');
}

// 2. Audit 10-language UI_DICTIONARIES & PAGE_DICTIONARIES completeness
function auditDictionarySet(dictName, dicts) {
  const master = dicts.en || {};
  const masterKeys = Object.keys(master);
  if (masterKeys.length === 0) {
    addError('i18n', `${dictName}.en is empty.`);
    return;
  }

  for (const lang of SUPPORTED_LANGS) {
    const langDict = dicts[lang];
    if (!langDict || typeof langDict !== 'object') {
      addError('i18n', `${dictName} is missing dictionary for locale "${lang}".`);
      continue;
    }

    for (const key of masterKeys) {
      const val = langDict[key];
      if (typeof val !== 'string' || val.trim().length === 0) {
        addError('i18n', `${dictName}.${lang}["${key}"] is missing or empty.`);
        continue;
      }

      const expectedVars = extractPlaceholders(master[key]);
      const actualVars = extractPlaceholders(val);
      for (const ph of expectedVars) {
        if (!actualVars.includes(ph)) {
          addError(
            'i18n',
            `${dictName}.${lang}["${key}"] is missing placeholder ${ph}.`
          );
        }
      }

      checkCopyHygiene(`${dictName}.${lang}["${key}"]`, val);

      if (
        lang !== 'en' &&
        val === master[key] &&
        master[key].length > 35 &&
        !master[key].startsWith('TikProfilesViewer.com')
      ) {
        addWarning(
          'i18n',
          `${dictName}.${lang}["${key}"] appears untranslated (matches English).`
        );
      }
    }
  }
}

auditDictionarySet('UI_DICTIONARIES', uiModule.UI_DICTIONARIES);
auditDictionarySet('PAGE_DICTIONARIES', pagesModule.PAGE_DICTIONARIES);

// 3. Audit Legal Docs across all 10 languages & 12 slugs
const LEGAL_SLUGS = legalModule.LEGAL_SIDEBAR_SLUGS.map((item) => item.href.slice(1));
for (const lang of SUPPORTED_LANGS) {
  const langMap = legalModule.LEGAL_DOCS_BY_LANG[lang];
  if (!langMap) {
    addError('LegalDocs', `Missing LEGAL_DOCS_BY_LANG entry for "${lang}".`);
    continue;
  }

  const seenLegalTitles = new Set();
  const seenLegalDescs = new Set();

  for (const slug of LEGAL_SLUGS) {
    const doc = langMap[slug];
    if (!doc) {
      addError('LegalDocs', `Missing legal document "${slug}" for locale "${lang}".`);
      continue;
    }

    for (const field of ['title', 'metaTitle', 'metaDescription', 'subtitle', 'summary']) {
      if (typeof doc[field] !== 'string' || doc[field].trim().length === 0) {
        addError('LegalDocs', `${lang}/${slug}.${field} is missing or empty.`);
      }
    }

    if (!Array.isArray(doc.sections) || doc.sections.length === 0) {
      addError('LegalDocs', `${lang}/${slug}.sections is empty.`);
    }

    if (seenLegalTitles.has(doc.metaTitle)) {
      addError('SEO', `Duplicate legal metaTitle in "${lang}": "${doc.metaTitle}".`);
    }
    seenLegalTitles.add(doc.metaTitle);

    if (seenLegalDescs.has(doc.metaDescription)) {
      addError('SEO', `Duplicate legal metaDescription in "${lang}": "${doc.metaDescription}".`);
    }
    seenLegalDescs.add(doc.metaDescription);

    if (doc.metaTitle.length > 75) {
      addWarning(
        'SEO',
        `Legal metaTitle in ${lang}/${slug} exceeds 75 chars (${doc.metaTitle.length}).`
      );
    }

    for (const str of collectLegalStrings(doc)) {
      checkCopyHygiene(`LegalDocs.${lang}/${slug}`, str);
    }
  }
}

// 4. Audit Centralized SEO Registry Completeness & Rules
const seenRegistryIds = new Set();
const seenRegistryPaths = new Set();

for (const def of registryModule.SEO_PAGE_REGISTRY) {
  if (!def.id || seenRegistryIds.has(def.id)) {
    addError('Registry', `Duplicate or empty registry id: "${def.id}".`);
  }
  seenRegistryIds.add(def.id);

  if (!def.path || seenRegistryPaths.has(def.path)) {
    addError('Registry', `Duplicate or empty registry path: "${def.path}".`);
  }
  seenRegistryPaths.add(def.path);

  if (!def.primaryTopic || !def.pagePurpose) {
    addError('Registry', `Registry entry "${def.id}" missing primaryTopic or pagePurpose.`);
  }

  if (!Array.isArray(def.supportedLanguages) || def.supportedLanguages.length === 0) {
    addError('Registry', `Registry entry "${def.id}" has no supportedLanguages.`);
  }

  if (def.id === 'admin') {
    if (def.indexationRule !== 'never_index' || def.sitemapEligible !== false) {
      addError('Registry', 'Admin registry entry must have never_index and sitemapEligible=false.');
    }
  }

  if (!def.isDynamicPattern) {
    const appRelPath = def.internalAppRoute || def.path;
    const diskPagePath =
      appRelPath === '/'
        ? path.join(ROOT_DIR, 'app/page.tsx')
        : path.join(ROOT_DIR, 'app', appRelPath.slice(1), 'page.tsx');

    if (!fs.existsSync(diskPagePath)) {
      addError(
        'Registry',
        `Registry static entry "${def.id}" (${def.path}) has no matching file at ${path.relative(ROOT_DIR, diskPagePath)}.`
      );
    }
  }
}

// 5. Audit All Indexable Pages, Categories & Curated Creators for Unique Metadata, Parity & Quality Gates
let creatorLocaleParityGapCount = 0;

for (const lang of SUPPORTED_LANGS) {
  const uiDict = uiModule.UI_DICTIONARIES[lang] || {};
  const pageDict = pagesModule.PAGE_DICTIONARIES[lang] || {};

  const titlePool = new Map();
  const descPool = new Map();

  const registerMeta = (routeLabel, title, desc) => {
    if (!title || !title.trim()) {
      addError('SEO', `Empty title for ${routeLabel} (${lang}).`);
      return;
    }
    if (!desc || !desc.trim()) {
      addError('SEO', `Empty description for ${routeLabel} (${lang}).`);
      return;
    }
    if (titlePool.has(title)) {
      addError(
        'SEO',
        `Duplicate title in "${lang}" between ${titlePool.get(title)} and ${routeLabel}: "${title}".`
      );
    } else {
      titlePool.set(title, routeLabel);
    }

    if (descPool.has(desc)) {
      addError(
        'SEO',
        `Duplicate description in "${lang}" between ${descPool.get(desc)} and ${routeLabel}.`
      );
    } else {
      descPool.set(desc, routeLabel);
    }
  };

  for (const def of registryModule.SEO_PAGE_REGISTRY) {
    if (def.isDynamicPattern || def.indexationRule !== 'always_index') continue;
    const assessment = qualityModule.assessStaticPageQuality(def, lang);
    if (!assessment.indexable) {
      addError(
        'QualityGate',
        `Static page "${def.id}" failed indexation check in "${lang}": ${assessment.reasons.join(', ')}`
      );
    }

    if (def.metadataRequirements.titleKey && def.metadataRequirements.descriptionKey) {
      const rawTitle =
        pageDict[def.metadataRequirements.titleKey] ||
        uiDict[def.metadataRequirements.titleKey];
      const rawDesc =
        pageDict[def.metadataRequirements.descriptionKey] ||
        uiDict[def.metadataRequirements.descriptionKey];
      registerMeta(`registry.${def.id}`, rawTitle, rawDesc);

      if (
        rawTitle &&
        rawTitle.length > def.metadataRequirements.maxTitleLength
      ) {
        addWarning(
          'SEO',
          `Title for "${def.id}" (${lang}) is ${rawTitle.length} chars, above maxTitleLength ${def.metadataRequirements.maxTitleLength}.`
        );
      }
    }
  }

  // Audit CATEGORY_UI_COPY presence and hygiene
  if (!categoryFaqModule.CATEGORY_UI_COPY[lang]) {
    addError('InternationalSEO', `CATEGORY_UI_COPY missing locale "${lang}".`);
  } else {
    for (const val of collectLegalStrings(categoryFaqModule.CATEGORY_UI_COPY[lang])) {
      checkCopyHygiene(`CATEGORY_UI_COPY.${lang}`, val);
    }
  }

  for (const cat of creatorsModule.CATEGORIES) {
    if (!categoryFaqModule.hasLocalizedCategoryContent(cat.slug, lang)) {
      addError(
        'InternationalSEO',
        `Category "${cat.slug}" (${lang}) lacks localized category bundle content.`
      );
    }

    const bundle = categoryFaqModule.getLocalizedCategoryBundle(cat, lang);
    const catQuality = qualityModule.assessCategoryPageQuality(cat.slug, lang);
    if (!catQuality.indexable) {
      addError(
        'QualityGate',
        `Category "${cat.slug}" failed indexation check in "${lang}": ${catQuality.reasons.join(', ')}`
      );
    }
    if (
      !catQuality.sitemapEligible ||
      !catQuality.includeHreflang ||
      !catQuality.includeEntitySchema
    ) {
      addError(
        'QualityGate',
        `Qualified category "${cat.slug}" (${lang}) failed sitemap/hreflang/schema checks.`
      );
    }

    const catMeta = qualityModule.buildCategorySeoMeta(cat, lang);
    registerMeta(`category/${cat.slug}`, catMeta.metaTitle, catMeta.metaDesc);

    checkCopyHygiene(`CategoryMeta.${lang}/${cat.slug}.title`, catMeta.metaTitle);
    checkCopyHygiene(`CategoryMeta.${lang}/${cat.slug}.desc`, catMeta.metaDesc);
    checkCopyHygiene(`CategoryIntro.${lang}/${cat.slug}`, bundle.introduction);
    for (const item of [...bundle.contentFormats, ...bundle.discoveryTips]) {
      checkCopyHygiene(`CategoryFact.${lang}/${cat.slug}`, item);
    }
    for (const faq of bundle.faqs) {
      checkCopyHygiene(`CategoryFAQ.${lang}/${cat.slug}.q`, faq.question);
      checkCopyHygiene(`CategoryFAQ.${lang}/${cat.slug}.a`, faq.answer);
    }

    if (catMeta.metaTitle.length > 68) {
      addError(
        'SEO',
        `Category title for "${cat.slug}" (${lang}) exceeds 68 chars (${catMeta.metaTitle.length}).`
      );
    }
    if (catMeta.metaDesc.length > 160) {
      addError(
        'SEO',
        `Category description for "${cat.slug}" (${lang}) exceeds 160 chars (${catMeta.metaDesc.length}).`
      );
    }
    if (catMeta.metaDesc.endsWith('...')) {
      addError(
        'SEO',
        `Category description for "${cat.slug}" (${lang}) was truncated mid-sentence ("...").`
      );
    }
    if (lang !== 'en') {
      if (
        bundle.metaTitle === cat.title ||
        bundle.metaDesc === cat.seoDescription ||
        bundle.introduction === cat.introduction
      ) {
        addError(
          'InternationalSEO',
          `Category "${cat.slug}" (${lang}) leaked untranslated English metadata or intro.`
        );
      }
    }

    if (!Array.isArray(bundle.faqs) || bundle.faqs.length < 2) {
      addError('SEO', `Category "${cat.slug}" has fewer than 2 FAQs for "${lang}".`);
    }
  }

  for (const creator of creatorsModule.CREATORS) {
    const creatorQuality = qualityModule.assessCreatorProfileQuality(
      creator.username,
      lang
    );
    if (!creatorQuality.indexable) {
      addError(
        'QualityGate',
        `Curated creator "@${creator.username}" failed quality check in "${lang}": ${creatorQuality.reasons.join(', ')}`
      );
    }
    if (!creatorQuality.signals.hasLocaleContentParity) {
      creatorLocaleParityGapCount += 1;
    }

    const localized = categoryFaqModule.getLocalizedCreatorProfile(creator, lang);
    if (lang !== 'en') {
      if (
        localized.bio === creator.bio ||
        localized.knownFor === creator.knownFor ||
        localized.contentStyle === creator.contentStyle
      ) {
        addError(
          'InternationalSEO',
          `Localized creator "${creator.username}" (${lang}) has untranslated English fields.`
        );
      }
    }

    for (const textVal of [
      localized.bio,
      localized.knownFor,
      localized.contentStyle,
      ...localized.postingTopics,
      ...localized.highlights,
    ]) {
      checkCopyHygiene(`CreatorData.${lang}/${creator.username}`, textVal);
    }

    const faqs = categoryFaqModule.getLocalizedCreatorFaqs(creator, lang);
    if (!Array.isArray(faqs) || faqs.length < 3) {
      addError('SEO', `Creator "@${creator.username}" (${lang}) has fewer than 3 FAQs.`);
    } else {
      for (const faq of faqs) {
        checkCopyHygiene(`CreatorFAQ.${lang}/${creator.username}`, faq.q);
        checkCopyHygiene(`CreatorFAQ.${lang}/${creator.username}`, faq.a);
        if (lang !== 'en' && faq.a.includes(creator.knownFor)) {
          addError(
            'InternationalSEO',
            `Creator FAQ for "@${creator.username}" (${lang}) leaked English knownFor string.`
          );
        }
      }
    }

    const meta = qualityModule.buildCreatorSeoMeta(creator, lang);
    registerMeta(`profile/${creator.username}`, meta.title, meta.description);
    checkCopyHygiene(`CreatorMeta.${lang}/${creator.username}.title`, meta.title);
    checkCopyHygiene(`CreatorMeta.${lang}/${creator.username}.desc`, meta.description);

    if (meta.title.length > 65) {
      addError(
        'SEO',
        `Creator title for "@${creator.username}" (${lang}) exceeds 65 chars (${meta.title.length}).`
      );
    }
    if (meta.description.length > 160) {
      addError(
        'SEO',
        `Creator description for "@${creator.username}" (${lang}) exceeds 160 chars (${meta.description.length}).`
      );
    }
    if (meta.description.endsWith('...')) {
      addError(
        'SEO',
        `Creator description for "@${creator.username}" (${lang}) was truncated mid-sentence ("...").`
      );
    }
  }
}

if (creatorLocaleParityGapCount > 0) {
  addError(
    'InternationalSEO',
    `${creatorLocaleParityGapCount} localized creator profile views still lack full localized parity.`
  );
}

// 6. Verify Indexation Safeguards on Unknown, Invalid, Empty, and Thin Entities
const unknownAssessment = qualityModule.assessCreatorProfileQuality(
  'unknown_arbitrary_user_99999',
  'en'
);
if (
  unknownAssessment.indexable ||
  unknownAssessment.sitemapEligible ||
  unknownAssessment.includeHreflang ||
  unknownAssessment.includeEntitySchema
) {
  addError(
    'IndexationGuard',
    'Unknown creator handle must remain noindex, excluded from sitemap, without hreflang or entity schema.'
  );
}

const invalidAssessment = qualityModule.assessCreatorProfileQuality(
  'invalid!handle/test',
  'en'
);
if (invalidAssessment.indexable || invalidAssessment.follow) {
  addError(
    'IndexationGuard',
    'Invalid creator handle syntax must fail quality gate with indexable=false and follow=false.'
  );
}

for (const lang of SUPPORTED_LANGS) {
  const knownAssessment = qualityModule.assessCreatorProfileQuality('khaby.lame', lang);
  if (
    !knownAssessment.indexable ||
    !knownAssessment.sitemapEligible ||
    !knownAssessment.includeHreflang
  ) {
    addError(
      'IndexationGuard',
      `Qualified creator @khaby.lame (${lang}) must pass indexation, sitemap, and hreflang checks.`
    );
  }
}

// Category indexation guard checks: empty (0 creators), limited (1 creator), unknown slug
const sampleComedyCat = creatorsModule.getCategoryBySlug('comedy');
const sampleComedyCreators = creatorsModule.getCreatorsByCategory('comedy');

const emptyCategoryAssessment = qualityModule.assessCategoryRecordQuality(
  sampleComedyCat,
  [],
  'en'
);
if (
  emptyCategoryAssessment.indexable ||
  emptyCategoryAssessment.sitemapEligible ||
  emptyCategoryAssessment.includeHreflang ||
  emptyCategoryAssessment.includeEntitySchema ||
  !emptyCategoryAssessment.follow ||
  !emptyCategoryAssessment.reasons.includes('empty_category')
) {
  addError(
    'IndexationGuard',
    'Empty category (0 creators) must fail indexation with follow=true, no sitemap/hreflang/schema, and reason "empty_category".'
  );
}

const thinCategoryAssessment = qualityModule.assessCategoryRecordQuality(
  sampleComedyCat,
  sampleComedyCreators.slice(0, 1),
  'en'
);
if (
  thinCategoryAssessment.indexable ||
  thinCategoryAssessment.sitemapEligible ||
  thinCategoryAssessment.includeHreflang ||
  thinCategoryAssessment.includeEntitySchema ||
  !thinCategoryAssessment.reasons.includes('insufficient_creator_listings')
) {
  addError(
    'IndexationGuard',
    'Limited-creator thin category (1 creator) must fail indexation and sitemap inclusion.'
  );
}

const unknownCategoryAssessment = qualityModule.assessCategoryPageQuality(
  'nonexistent-category-xyz',
  'en'
);
if (unknownCategoryAssessment.indexable || unknownCategoryAssessment.follow) {
  addError(
    'IndexationGuard',
    'Unknown category slug must return indexable=false and follow=false.'
  );
}

// 7. Audit app/**/page.tsx routes for Registry Registration, Metadata, Canonicals, and <h1>
const appDir = path.join(ROOT_DIR, 'app');
const pageFiles = walkFiles(appDir, ['.tsx']).filter(
  (file) => path.basename(file) === 'page.tsx'
);

function fileOrImportsContainH1(filePath, visited = new Set()) {
  if (visited.has(filePath) || !fs.existsSync(filePath)) return false;
  visited.add(filePath);

  const src = fs.readFileSync(filePath, 'utf8');
  if (/<h1[\s>]/i.test(src)) return true;

  const importRegex = /from\s+['"](@\/[^'"]+|\.[^'"]+)['"]/g;
  let match;
  while ((match = importRegex.exec(src)) !== null) {
    const spec = match[1];
    const resolved = resolveTsFile(spec, path.dirname(filePath));
    if (resolved && (resolved.endsWith('.tsx') || resolved.endsWith('.ts'))) {
      if (fileOrImportsContainH1(resolved, visited)) {
        return true;
      }
    }
  }
  return false;
}

for (const pageFile of pageFiles) {
  const rel = path.relative(ROOT_DIR, pageFile).replace(/\\/g, '/');
  const src = fs.readFileSync(pageFile, 'utf8');

  const routePath =
    rel === 'app/page.tsx' ? '/' : `/${rel.slice('app/'.length, -'/page.tsx'.length)}`;
  if (!registryModule.getSeoPageDefinitionByPath(routePath)) {
    addError(
      'Registry',
      `Route "${rel}" (${routePath}) is missing an entry in lib/seo/registry.ts.`
    );
  }

  if (!fileOrImportsContainH1(pageFile)) {
    addError('Accessibility', `Route "${rel}" does not render an <h1> heading.`);
  }

  if (rel === 'app/admintiktok/page.tsx') {
    const adminLayoutPath = path.join(ROOT_DIR, 'app/admintiktok/layout.tsx');
    if (!fs.existsSync(adminLayoutPath)) {
      addError('SEO', 'Missing app/admintiktok/layout.tsx noindex guard.');
    } else {
      const layoutSrc = fs.readFileSync(adminLayoutPath, 'utf8');
      if (!/index:\s*false/.test(layoutSrc)) {
        addError('SEO', 'app/admintiktok/layout.tsx must set robots.index = false.');
      }
    }
    continue;
  }

  const hasMetadata =
    /export\s+async\s+function\s+generateMetadata/.test(src) ||
    /export\s+const\s+metadata\b/.test(src);
  if (!hasMetadata) {
    addError('SEO', `Public route "${rel}" is missing generateMetadata / metadata.`);
  }

  const hasCanonicalSupport =
    src.includes('buildLocalizedMetadata') ||
    src.includes('buildAlternates') ||
    src.includes('alternates');
  if (!hasCanonicalSupport) {
    addError('SEO', `Public route "${rel}" is missing canonical/hreflang alternates.`);
  }
}

// Verify profile and category routes + components enforce safeguards and internal linking
const profilePageSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'app/profile/[username]/page.tsx'),
  'utf8'
);
for (const token of [
  'safeDecodeRouteParam',
  'notFound()',
  'permanentRedirect(',
  'assessCreatorProfileQuality',
  'buildCreatorSeoMeta',
  'getLocalizedCreatorProfile',
  'getCreatorTikTokUrl',
  "'Organization'",
  "'Thing'",
]) {
  if (!profilePageSrc.includes(token)) {
    addError('DynamicRoutes', `app/profile/[username]/page.tsx missing safeguard "${token}".`);
  }
}

const profileSeoSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'components/ProfileSeoSection.tsx'),
  'utf8'
);
if (profileSeoSrc.includes('Verified Public Value')) {
  addError(
    'DataAccuracy',
    'components/ProfileSeoSection.tsx must not label curated snapshot figures as "Verified Public Value".'
  );
}

const categoryPageSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'app/category/[slug]/page.tsx'),
  'utf8'
);
for (const token of [
  'safeDecodeRouteParam',
  'notFound()',
  'permanentRedirect(',
  'assessCategoryPageQuality',
  'buildCategorySeoMeta',
  'followerCount',
  'CollectionPage',
  'ItemList',
  'FAQPage',
  'category.slug',
]) {
  if (!categoryPageSrc.includes(token)) {
    addError('DynamicRoutes', `app/category/[slug]/page.tsx missing safeguard "${token}".`);
  }
}

const categoryDetailViewSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'components/CategoryDetailView.tsx'),
  'utf8'
);
for (const token of [
  'CategoryCreatorExplorer',
  'getRelatedCategories',
  'CATEGORY_UI_COPY',
  '/categories',
  '/tiktok-profile-viewer',
  '/tiktok-analytics',
  '/view-tiktok-without-account-guide',
]) {
  if (!categoryDetailViewSrc.includes(token)) {
    addError(
      'InternalLinking',
      `components/CategoryDetailView.tsx missing expected integration "${token}".`
    );
  }
}

const categoryExplorerPath = path.join(
  ROOT_DIR,
  'components/CategoryCreatorExplorer.tsx'
);
if (!fs.existsSync(categoryExplorerPath)) {
  addError('Components', 'Missing components/CategoryCreatorExplorer.tsx.');
} else {
  const explorerSrc = fs.readFileSync(categoryExplorerPath, 'utf8');
  for (const token of [
    'creators.length === 0',
    '/profile/',
    '/categories',
    '/creators',
    'emptyCategoryTitle',
    'showMoreCreators',
  ]) {
    if (!explorerSrc.includes(token)) {
      addError(
        'Components',
        `components/CategoryCreatorExplorer.tsx missing expected behavior "${token}".`
      );
    }
  }
}

const categoriesHubSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'components/CategoriesPageView.tsx'),
  'utf8'
);
for (const token of [
  'CollectionPage',
  'ItemList',
  '/category/',
  '/profile/',
  '/creators',
]) {
  if (!categoriesHubSrc.includes(token)) {
    addError(
      'InternalLinking',
      `components/CategoriesPageView.tsx missing expected hub link or schema "${token}".`
    );
  }
}

// 8. Audit Sitemap & robots.ts consistency
if (fs.existsSync(path.join(ROOT_DIR, 'app/sitemap.ts'))) {
  addError(
    'Sitemap',
    'Conflicting legacy app/sitemap.ts exists alongside app/sitemap.xml/route.ts.'
  );
}

for (const requiredRoute of [
  'app/sitemap.xml/route.ts',
  'app/sitemaps/[name]/route.ts',
  'app/robots.ts',
  'app/ads.txt/route.ts',
  'app/llms.txt/route.ts',
  'app/llms-full.txt/route.ts',
]) {
  if (!fs.existsSync(path.join(ROOT_DIR, requiredRoute))) {
    addError('Routes', `Missing required route file: ${requiredRoute}`);
  }
}

const robotsSrc = fs.existsSync(path.join(ROOT_DIR, 'app/robots.ts'))
  ? fs.readFileSync(path.join(ROOT_DIR, 'app/robots.ts'), 'utf8')
  : '';
for (const expectedToken of [
  '/api/',
  '/admintiktok',
  '/api/og',
  '/api/og?*',
  '/_next/image?*',
  '/sitemaps/',
  'sitemap.xml',
]) {
  if (!robotsSrc.includes(expectedToken)) {
    addError('Robots', `app/robots.ts is missing expected directive "${expectedToken}".`);
  }
}

const indexEntries = sitemapModule.getSitemapIndexEntries();
if (indexEntries.length < 3) {
  addError('Sitemap', 'Sitemap index has fewer than 3 sub-sitemaps.');
}

const seenSitemapLocs = new Set();
for (const idxEntry of indexEntries) {
  const name = idxEntry.loc.split('/').pop();
  const xml = sitemapModule.getSubSitemapXml(name);
  if (!xml) {
    addError('Sitemap', `getSubSitemapXml("${name}") returned null.`);
    continue;
  }
  const locMatches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locMatches.length === 0) {
    addError('Sitemap', `Sub-sitemap "${name}" has 0 <loc> URLs.`);
  }
  for (const loc of locMatches) {
    if (seenSitemapLocs.has(loc)) {
      addError('Sitemap', `Duplicate URL in sitemaps: ${loc}`);
    }
    seenSitemapLocs.add(loc);
    if (loc.includes('/admintiktok') || loc.includes('/api/')) {
      addError('Sitemap', `Private route leaked into sitemap: ${loc}`);
    }
  }
}

for (const routeCfg of [
  ...sitemapModule.CORE_AND_TOOL_ROUTES,
  ...sitemapModule.LEGAL_ROUTES,
]) {
  const routePath = routeCfg.path;
  const pageCandidate =
    routePath === '/'
      ? path.join(ROOT_DIR, 'app/page.tsx')
      : path.join(ROOT_DIR, 'app', routePath.slice(1), 'page.tsx');
  const internalAlias = registryModule.INTERNAL_ROUTE_REWRITES[routePath];
  const aliasCandidate = internalAlias
    ? path.join(ROOT_DIR, 'app', internalAlias.slice(1), 'page.tsx')
    : null;

  if (
    !fs.existsSync(pageCandidate) &&
    !(aliasCandidate && fs.existsSync(aliasCandidate))
  ) {
    addError(
      'Sitemap',
      `Sitemap route "${routePath}" has no matching app/**/page.tsx or registry internal rewrite.`
    );
  }
}

// 9. Audit source files for hardcoded em dashes, AdSense policy, zero-proxy & legacy cleanup
const codeFiles = [
  ...walkFiles(path.join(ROOT_DIR, 'app'), ['.ts', '.tsx']),
  ...walkFiles(path.join(ROOT_DIR, 'components'), ['.ts', '.tsx']),
  ...walkFiles(path.join(ROOT_DIR, 'lib'), ['.ts', '.tsx']),
];

for (const file of codeFiles) {
  const rel = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\u2014')) {
    addError('CopyHygiene', `File "${rel}" contains a hardcoded em dash character.`);
  }
}

const modalPath = path.join(ROOT_DIR, 'components/DownloadCounterModal.tsx');
if (fs.existsSync(modalPath)) {
  const modalSrc = fs.readFileSync(modalPath, 'utf8');
  if (modalSrc.includes('AdSlot') || modalSrc.includes('placement="modal"')) {
    addError(
      'AdSensePolicy',
      'components/DownloadCounterModal.tsx must not import or render AdSlot.'
    );
  }
}

if (settingsDefaults.DEFAULT_SETTINGS.ads.some((ad) => ad.placement === 'modal')) {
  addError(
    'AdSensePolicy',
    'DEFAULT_SETTINGS.ads still contains forbidden "modal" placement.'
  );
}

const consentPath = path.join(ROOT_DIR, 'components/ConsentBanner.tsx');
if (!fs.existsSync(consentPath)) {
  addError('AdSensePolicy', 'Missing components/ConsentBanner.tsx.');
} else {
  const consentSrc = fs.readFileSync(consentPath, 'utf8');
  for (const key of [
    'ad_storage',
    'ad_user_data',
    'ad_personalization',
    'analytics_storage',
  ]) {
    if (!consentSrc.includes(key)) {
      addError('AdSensePolicy', `ConsentBanner.tsx missing Consent Mode v2 flag "${key}".`);
    }
  }
}

const clientMediaPath = path.join(ROOT_DIR, 'lib/tiktok-client.ts');
if (fs.existsSync(clientMediaPath)) {
  const clientSrc = fs.readFileSync(clientMediaPath, 'utf8');
  if (/fetch\([^)]*\/api\/proxy/.test(clientSrc)) {
    addError('Architecture', 'lib/tiktok-client.ts must not route media through /api/proxy.');
  }
}

const retiredLegacyPaths = [
  'file-1.txt',
  'app/sitemap.ts',
  'app/globals.cssACTION_',
  'app/layout.tsxACTION_',
  'components/AdSlot.tsxACTION_',
  'components/Breadcrumbs.tsxACTION_',
  'components/DownloadCounterModal.tsxACTION_',
  'components/Footer.tsxACTION_',
  'components/Navbar.tsxACTION_',
  'components/TikTokProfileViewer.tsxACTION_',
  'lib/i18n/legal-phrases.ts',
  'lib/tiktok-session.ts',
  'public/index.html',
];

for (const legacyRel of retiredLegacyPaths) {
  if (fs.existsSync(path.join(ROOT_DIR, legacyRel))) {
    addError('Hygiene', `Retired legacy file still exists: ${legacyRel}`);
  }
}

console.log(
  `SEO & pSEO Audit Summary: ${registryModule.SEO_PAGE_REGISTRY.length} registry routes, ${SUPPORTED_LANGS.length} languages, ${LEGAL_SLUGS.length} legal pages, ${creatorsModule.CATEGORIES.length} categories, ${creatorsModule.CREATORS.length} creators, ${seenSitemapLocs.size} sitemap URLs.`
);

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  ${w}`);
}

if (errors.length > 0) {
  console.error(`\nAudit failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  ${err}`);
  process.exit(1);
}

console.log('\nAudit passed with 0 errors.');