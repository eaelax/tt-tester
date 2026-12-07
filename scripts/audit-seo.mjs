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

// Lightweight in-memory TypeScript loader for auditing lib/ modules with zero extra packages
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

// 1. Load core TypeScript data & i18n modules
const i18nTypes = loadTsModule('lib/i18n/types.ts');
const uiModule = loadTsModule('lib/i18n/dictionaries-ui.ts');
const pagesModule = loadTsModule('lib/i18n/dictionaries-pages.ts');
const legalModule = loadTsModule('lib/i18n/legal-docs.ts');
const categoryFaqModule = loadTsModule('lib/i18n/category-faqs.ts');
const creatorsModule = loadTsModule('lib/creators-data.ts');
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

// 4. Audit Categories & Duplicate Titles/Descriptions per Locale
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

  registerMeta('home', uiDict['hero.homeTitle'], uiDict['hero.homeSubtitle']);

  const pageMetaGroups = [
    'about',
    'howto',
    'creators',
    'categories',
    'videoDl',
    'mp3Dl',
    'viewer',
    'storyDl',
    'photoDl',
    'watermark',
    'analytics',
    'moneyCalc',
    'engageCalc',
    'captionGen',
  ];

  for (const key of pageMetaGroups) {
    registerMeta(
      `page.${key}`,
      pageDict[`page.${key}.title`],
      pageDict[`page.${key}.subtitle`]
    );
  }

  for (const cat of creatorsModule.CATEGORIES) {
    const bundle = categoryFaqModule.getLocalizedCategoryBundle(cat, lang);
    registerMeta(`category/${cat.slug}`, bundle.metaTitle, bundle.metaDesc);
    if (!Array.isArray(bundle.faqs) || bundle.faqs.length < 2) {
      addError('SEO', `Category "${cat.slug}" has fewer than 2 FAQs for "${lang}".`);
    }
  }
}

// 5. Audit app/**/page.tsx routes for Metadata/Canonicals and <h1>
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

// 6. Audit Sitemap & robots.ts consistency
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
for (const expectedToken of ['/api/', '/admintiktok', '/api/og', '/sitemaps/', 'sitemap.xml']) {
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

// Verify every core, tool, and legal route in sitemap.ts exists in app/ or middleware aliases
const middlewareSrc = fs.existsSync(path.join(ROOT_DIR, 'middleware.ts'))
  ? fs.readFileSync(path.join(ROOT_DIR, 'middleware.ts'), 'utf8')
  : '';

for (const routeCfg of [
  ...sitemapModule.CORE_AND_TOOL_ROUTES,
  ...sitemapModule.LEGAL_ROUTES,
]) {
  const routePath = routeCfg.path;
  const pageCandidate =
    routePath === '/'
      ? path.join(ROOT_DIR, 'app/page.tsx')
      : path.join(ROOT_DIR, 'app', routePath.slice(1), 'page.tsx');
  const hasAlias = middlewareSrc.includes(`'${routePath}':`);
  if (!fs.existsSync(pageCandidate) && !hasAlias) {
    addError(
      'Sitemap',
      `Sitemap route "${routePath}" has no matching app/**/page.tsx or middleware alias.`
    );
  }
}

// 7. Audit source files for hardcoded em dashes, AdSense policy, zero-proxy & legacy cleanup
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

// Summary Output
console.log(
  `SEO & i18n Audit Summary: ${SUPPORTED_LANGS.length} languages, ${LEGAL_SLUGS.length} legal pages, ${creatorsModule.CATEGORIES.length} categories, ${creatorsModule.CREATORS.length} creators, ${seenSitemapLocs.size} sitemap URLs.`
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