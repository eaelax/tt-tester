import type { CategoryData, CreatorData } from '@/lib/creators-data';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import type { LanguageCode } from '@/lib/i18n/types';
import {
  AR_CREATORS,
  ES_CREATORS,
  FR_CREATORS,
  type LocalizedCreatorEntry,
  type LocalizedCreatorsByUsername,
} from '@/lib/i18n/creators-ar-fr-es';
import {
  DE_CREATORS,
  RU_CREATORS,
  ZH_CREATORS,
} from '@/lib/i18n/creators-de-ru-zh';
import {
  HE_CREATORS,
  HI_CREATORS,
  PT_CREATORS,
} from '@/lib/i18n/creators-pt-he-hi';

export interface CategoryFaqItem {
  question: string;
  answer: string;
}

export interface CreatorFaqItem {
  q: string;
  a: string;
}

export interface LocalizedCategoryBundle {
  name: string;
  description: string;
  metaTitle: string;
  metaDesc: string;
  introduction: string;
  contentFormats: string[];
  discoveryTips: string[];
  faqs: CategoryFaqItem[];
  isLocalized: boolean;
}

export interface LocalizedCreatorProfile extends CreatorData {
  isLocalized: boolean;
}

export interface CategoryUiCopy {
  directoryHeading: (name: string) => string;
  directorySubtitle: string;
  snapshotDisclosure: (date: string) => string;
  lastUpdatedLabel: string;
  searchPlaceholder: string;
  allCountries: string;
  allTopics: string;
  sortLabel: string;
  sortFollowers: string;
  sortLikes: string;
  sortName: string;
  showingCount: (shown: number, total: number) => string;
  resetFilters: string;
  noFilterMatches: string;
  emptyCategoryTitle: string;
  emptyCategoryDesc: string;
  browseCategories: string;
  browseCreators: string;
  openViewer: string;
  openProfile: string;
  showMoreCreators: (remaining: number) => string;
  followersBadge: string;
  likesBadge: string;
  creatorsCountBadge: (count: number) => string;
  formatsHeading: (name: string) => string;
  tipsHeading: string;
  hashtagsHeading: string;
  tableHeading: (name: string) => string;
  colCreator: string;
  colHandle: string;
  colSpecialty: string;
  colCountry: string;
  colFollowers: string;
  colLikes: string;
  colAction: string;
  faqHeading: (name: string) => string;
  relatedCategoriesHeading: string;
  viewAllCategories: string;
  toolsHeading: string;
  toolsSubtitle: string;
  toolProfileViewerTitle: string;
  toolProfileViewerDesc: string;
  toolAnalyticsTitle: string;
  toolAnalyticsDesc: string;
  toolGuideTitle: string;
  toolGuideDesc: string;
}

interface LocalizedCategoryEntry {
  metaTitle: string;
  metaDesc: string;
  introduction: string;
  contentFormats: string[];
  discoveryTips: string[];
  faqs: CategoryFaqItem[];
}

type CategorySlug =
  | 'comedy'
  | 'food-cooking'
  | 'tech-ai'
  | 'gaming'
  | 'fitness-sports'
  | 'dance-music'
  | 'beauty-fashion'
  | 'education-science'
  | 'travel-adventure'
  | 'pets-animals';

const CREATOR_LOCALE_MAPS: Partial<
  Record<LanguageCode, LocalizedCreatorsByUsername>
> = {
  ar: AR_CREATORS,
  fr: FR_CREATORS,
  es: ES_CREATORS,
  de: DE_CREATORS,
  ru: RU_CREATORS,
  zh: ZH_CREATORS,
  pt: PT_CREATORS,
  he: HE_CREATORS,
  hi: HI_CREATORS,
};

export const CATEGORY_NICHE_KEY_MAP: Record<
  string,
  { nameKey: string; descKey: string }
> = {
  comedy: { nameKey: 'niches.c1', descKey: 'niches.c1Desc' },
  'food-cooking': { nameKey: 'niches.c2', descKey: 'niches.c2Desc' },
  'tech-ai': { nameKey: 'niches.c3', descKey: 'niches.c3Desc' },
  gaming: { nameKey: 'niches.c4', descKey: 'niches.c4Desc' },
  'fitness-sports': { nameKey: 'niches.c5', descKey: 'niches.c5Desc' },
  'dance-music': { nameKey: 'niches.c6', descKey: 'niches.c6Desc' },
  'beauty-fashion': { nameKey: 'niches.c7', descKey: 'niches.c7Desc' },
  'education-science': { nameKey: 'niches.c8', descKey: 'niches.c8Desc' },
  'travel-adventure': { nameKey: 'niches.c9', descKey: 'niches.c9Desc' },
  'pets-animals': { nameKey: 'niches.c10', descKey: 'niches.c10Desc' },
};

export const CATEGORY_UI_COPY: Record<LanguageCode, CategoryUiCopy> = {
  en: {
    directoryHeading: (name) => `${name} Public Profiles`,
    directorySubtitle:
      'Filter curated accounts by keyword, country, or content topic, or open any profile to load live public videos without an account.',
    snapshotDisclosure: (date) =>
      `Directory metrics reflect a reference snapshot from ${date}. Open any profile to check live public counts and recent posts.`,
    lastUpdatedLabel: 'Last Updated',
    searchPlaceholder: 'Filter by name, @handle, or topic...',
    allCountries: 'All Countries',
    allTopics: 'All Topics',
    sortLabel: 'Sort by',
    sortFollowers: 'Snapshot Followers',
    sortLikes: 'Snapshot Likes',
    sortName: 'Name (A-Z)',
    showingCount: (shown, total) => `Showing ${shown} of ${total} creators`,
    resetFilters: 'Reset filters',
    noFilterMatches: 'No creators in this category match your active filters.',
    emptyCategoryTitle: 'No public creators are listed in this category yet',
    emptyCategoryDesc:
      'Explore other creator categories, browse the full creator directory, or look up any public TikTok @username directly.',
    browseCategories: 'Browse Categories',
    browseCreators: 'All Creators',
    openViewer: 'Open Viewer',
    openProfile: 'Open Profile',
    showMoreCreators: (remaining) => `Show More Creators (${remaining} left)`,
    followersBadge: 'Followers (Ref.)',
    likesBadge: 'Likes (Ref.)',
    creatorsCountBadge: (count) => `${count} creators`,
    formatsHeading: (name) => `Common Content Formats in ${name}`,
    tipsHeading: 'How to Explore This Category',
    hashtagsHeading: 'Common Niche Hashtags',
    tableHeading: (name) => `${name} Snapshot Comparison`,
    colCreator: 'Creator',
    colHandle: 'Handle',
    colSpecialty: 'Known For',
    colCountry: 'Country',
    colFollowers: 'Followers (Ref.)',
    colLikes: 'Likes (Ref.)',
    colAction: 'Profile',
    faqHeading: (name) => `Questions About ${name} Profiles`,
    relatedCategoriesHeading: 'Related Creator Categories',
    viewAllCategories: 'All Categories',
    toolsHeading: 'Profile Lookup & Analysis Tools',
    toolsSubtitle: 'Inspect live public feeds, engagement stats, and viewer guides.',
    toolProfileViewerTitle: 'Anonymous Profile Viewer',
    toolProfileViewerDesc: 'Look up any public @username without login',
    toolAnalyticsTitle: 'Profile Analytics',
    toolAnalyticsDesc: 'Inspect live engagement rates and average views',
    toolGuideTitle: 'View Without Account Guide',
    toolGuideDesc: 'How public lookups and profile views work',
  },
  ar: {
    directoryHeading: (name) => `حسابات ${name} العامة`,
    directorySubtitle:
      'صفِّ الحسابات المنسقة حسب الاسم أو الدولة أو الموضوع، أو افتح أي ملف لعرض المنشورات العامة مباشرة بدون حساب.',
    snapshotDisclosure: (date) =>
      `تعكس أرقام الدليل لقطة مرجعية بتاريخ ${date}. افتح أي حساب لمطالعة الإحصائيات الحالية وآخر المنشورات.`,
    lastUpdatedLabel: 'آخر تحديث',
    searchPlaceholder: 'ابحث بالاسم أو المعرف أو الموضوع...',
    allCountries: 'كل الدول',
    allTopics: 'كل المواضيع',
    sortLabel: 'الترتيب حسب',
    sortFollowers: 'المتابعون (مرجع)',
    sortLikes: 'الإعجابات (مرجع)',
    sortName: 'الاسم (أ-ي)',
    showingCount: (shown, total) => `عرض ${shown} من أصل ${total} مبدع`,
    resetFilters: 'إعادة ضبط الفلاتر',
    noFilterMatches: 'لا توجد حسابات في هذا التصنيف تطابق الفلاتر المحددة.',
    emptyCategoryTitle: 'لا توجد حسابات عامة مدرجة في هذا التصنيف حالياً',
    emptyCategoryDesc:
      'استكشف التصنيفات الأخرى أو الدليل الكامل للمبدعين أو ابحث عن أي معرف @username عام مباشرة.',
    browseCategories: 'تصفح التصنيفات',
    browseCreators: 'كل المبدعين',
    openViewer: 'فتح العارض',
    openProfile: 'فتح الملف',
    showMoreCreators: (remaining) => `عرض المزيد (${remaining} متبقي)`,
    followersBadge: 'المتابعون (مرجع)',
    likesBadge: 'الإعجابات (مرجع)',
    creatorsCountBadge: (count) => `${count} مبدع`,
    formatsHeading: (name) => `أنماط المحتوى الشائعة في ${name}`,
    tipsHeading: 'إرشادات استكشاف هذا التصنيف',
    hashtagsHeading: 'الوسوم المتكررة في هذا المجال',
    tableHeading: (name) => `جدول مقارنة حسابات ${name}`,
    colCreator: 'المبدع',
    colHandle: 'المعرف',
    colSpecialty: 'التخصص',
    colCountry: 'الدولة',
    colFollowers: 'المتابعون',
    colLikes: 'الإعجابات',
    colAction: 'الملف',
    faqHeading: (name) => `أسئلة حول حسابات ${name}`,
    relatedCategoriesHeading: 'تصنيفات ذات صلة',
    viewAllCategories: 'كل التصنيفات',
    toolsHeading: 'أدوات فحص وتحليل الحسابات',
    toolsSubtitle: 'افحص الحسابات العامة ومعدلات التفاعل وأدلة التصفح بدون تسجيل.',
    toolProfileViewerTitle: 'عارض الملفات السري',
    toolProfileViewerDesc: 'فحص أي معرف @username عام بدون تسجيل دخول',
    toolAnalyticsTitle: 'إحصائيات الحساب',
    toolAnalyticsDesc: 'فحص معدل التفاعل ومتوسط المشاهدات مباشرة',
    toolGuideTitle: 'دليل تصفح تيك توك بدون حساب',
    toolGuideDesc: 'كيف يعمل فحص الحسابات العامة وسجل المشاهدات',
  },
  fr: {
    directoryHeading: (name) => `Profils Publics : ${name}`,
    directorySubtitle:
      'Filtrez les comptes sélectionnés par mot-clé, pays ou thème, ou ouvrez un profil pour consulter ses publications publiques sans compte.',
    snapshotDisclosure: (date) =>
      `Les chiffres reflètent un instantané de référence du ${date}. Ouvrez chaque profil pour vérifier les données actuelles.`,
    lastUpdatedLabel: 'Dernière mise à jour',
    searchPlaceholder: 'Filtrer par nom, @pseudo ou thème...',
    allCountries: 'Tous les pays',
    allTopics: 'Tous les thèmes',
    sortLabel: 'Trier par',
    sortFollowers: 'Abonnés (réf.)',
    sortLikes: 'J’aime (réf.)',
    sortName: 'Nom (A-Z)',
    showingCount: (shown, total) => `${shown} sur ${total} créateurs affichés`,
    resetFilters: 'Réinitialiser',
    noFilterMatches: 'Aucun créateur de cette catégorie ne correspond aux filtres actifs.',
    emptyCategoryTitle: 'Aucun créateur public répertorié ici pour le moment',
    emptyCategoryDesc:
      'Parcourez les autres catégories, l’annuaire complet des créateurs ou recherchez directement un @pseudo public.',
    browseCategories: 'Toutes les catégories',
    browseCreators: 'Tous les créateurs',
    openViewer: 'Ouvrir le lecteur',
    openProfile: 'Ouvrir le profil',
    showMoreCreators: (remaining) => `Afficher plus (${remaining} restants)`,
    followersBadge: 'Abonnés (réf.)',
    likesBadge: 'J’aime (réf.)',
    creatorsCountBadge: (count) => `${count} créateurs`,
    formatsHeading: (name) => `Formats fréquents en ${name}`,
    tipsHeading: 'Conseils pour explorer cette rubrique',
    hashtagsHeading: 'Hashtags courants de la niche',
    tableHeading: (name) => `Comparatif de référence : ${name}`,
    colCreator: 'Créateur',
    colHandle: 'Pseudo',
    colSpecialty: 'Spécialité',
    colCountry: 'Pays',
    colFollowers: 'Abonnés',
    colLikes: 'J’aime',
    colAction: 'Profil',
    faqHeading: (name) => `Questions sur la catégorie ${name}`,
    relatedCategoriesHeading: 'Catégories associées',
    viewAllCategories: 'Toutes les catégories',
    toolsHeading: 'Outils de Consultation & d’Analyse',
    toolsSubtitle: 'Consultez les profils publics, les statistiques d’engagement et les guides.',
    toolProfileViewerTitle: 'Visionneuse de Profil',
    toolProfileViewerDesc: 'Rechercher un @pseudo public sans connexion',
    toolAnalyticsTitle: 'Analytique de Profil',
    toolAnalyticsDesc: 'Vérifier taux d’engagement et vues moyennes',
    toolGuideTitle: 'Voir TikTok sans compte',
    toolGuideDesc: 'Fonctionnement des profils publics et dépannage',
  },
  es: {
    directoryHeading: (name) => `Perfiles Públicos de ${name}`,
    directorySubtitle:
      'Filtra cuentas curadas por palabra clave, país o tema, o abre cualquier perfil para ver publicaciones públicas sin cuenta.',
    snapshotDisclosure: (date) =>
      `Las cifras corresponden a una captura de referencia del ${date}. Abre cada perfil para consultar conteos actuales.`,
    lastUpdatedLabel: 'Última actualización',
    searchPlaceholder: 'Filtrar por nombre, @usuario o tema...',
    allCountries: 'Todos los países',
    allTopics: 'Todos los temas',
    sortLabel: 'Ordenar por',
    sortFollowers: 'Seguidores (ref.)',
    sortLikes: 'Me gusta (ref.)',
    sortName: 'Nombre (A-Z)',
    showingCount: (shown, total) => `Mostrando ${shown} de ${total} creadores`,
    resetFilters: 'Limpiar filtros',
    noFilterMatches: 'Ningún creador de esta categoría coincide con los filtros actuales.',
    emptyCategoryTitle: 'Aún no hay creadores públicos listados en esta categoría',
    emptyCategoryDesc:
      'Explora otras categorías, el directorio completo de creadores o busca directamente cualquier @usuario público.',
    browseCategories: 'Ver Categorías',
    browseCreators: 'Todos los Creadores',
    openViewer: 'Abrir Visor',
    openProfile: 'Abrir Perfil',
    showMoreCreators: (remaining) => `Mostrar más (${remaining} restantes)`,
    followersBadge: 'Seguidores (ref.)',
    likesBadge: 'Me gusta (ref.)',
    creatorsCountBadge: (count) => `${count} creadores`,
    formatsHeading: (name) => `Formatos habituales en ${name}`,
    tipsHeading: 'Cómo explorar esta categoría',
    hashtagsHeading: 'Etiquetas comunes del nicho',
    tableHeading: (name) => `Tabla comparativa de ${name}`,
    colCreator: 'Creador',
    colHandle: 'Usuario',
    colSpecialty: 'Enfoque',
    colCountry: 'País',
    colFollowers: 'Seguidores',
    colLikes: 'Me gusta',
    colAction: 'Perfil',
    faqHeading: (name) => `Preguntas sobre ${name}`,
    relatedCategoriesHeading: 'Categorías relacionadas',
    viewAllCategories: 'Todas las categorías',
    toolsHeading: 'Herramientas de Consulta y Análisis',
    toolsSubtitle: 'Revisa perfiles públicos, métricas de interacción y guías de uso.',
    toolProfileViewerTitle: 'Visor Anónimo de Perfiles',
    toolProfileViewerDesc: 'Consulta cualquier @usuario público sin registro',
    toolAnalyticsTitle: 'Analítica de Perfiles',
    toolAnalyticsDesc: 'Revisa tasas de interacción y vistas promedio',
    toolGuideTitle: 'Ver TikTok sin cuenta',
    toolGuideDesc: 'Cómo funciona la consulta pública y soluciones',
  },
  de: {
    directoryHeading: (name) => `Öffentliche Profile: ${name}`,
    directorySubtitle:
      'Filtere kuratierte Konten nach Stichwort, Land oder Thema oder öffne ein Profil ohne Anmeldung im Browser.',
    snapshotDisclosure: (date) =>
      `Die Kennzahlen stammen aus einem Referenzstand vom ${date}. Öffne ein Profil für aktuelle Live-Zahlen.`,
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    searchPlaceholder: 'Nach Name, @Handle oder Thema filtern...',
    allCountries: 'Alle Länder',
    allTopics: 'Alle Themen',
    sortLabel: 'Sortieren',
    sortFollowers: 'Follower (Ref.)',
    sortLikes: 'Likes (Ref.)',
    sortName: 'Name (A-Z)',
    showingCount: (shown, total) => `${shown} von ${total} Creatorn angezeigt`,
    resetFilters: 'Filter zurücksetzen',
    noFilterMatches: 'Kein Creator in dieser Kategorie passt zu den aktiven Filtern.',
    emptyCategoryTitle: 'In dieser Kategorie sind noch keine Profile gelistet',
    emptyCategoryDesc:
      'Entdecke weitere Kategorien, das gesamte Verzeichnis oder suche direkt nach einem öffentlichen @Benutzernamen.',
    browseCategories: 'Alle Kategorien',
    browseCreators: 'Alle Creator',
    openViewer: 'Viewer öffnen',
    openProfile: 'Profil öffnen',
    showMoreCreators: (remaining) => `Mehr anzeigen (${remaining} offen)`,
    followersBadge: 'Follower (Ref.)',
    likesBadge: 'Likes (Ref.)',
    creatorsCountBadge: (count) => `${count} Creator`,
    formatsHeading: (name) => `Typische Formate in ${name}`,
    tipsHeading: 'Tipps zum Entdecken dieser Nische',
    hashtagsHeading: 'Bekannte Nischen-Hashtags',
    tableHeading: (name) => `${name} im Überblick`,
    colCreator: 'Creator',
    colHandle: 'Name',
    colSpecialty: 'Schwerpunkt',
    colCountry: 'Land',
    colFollowers: 'Follower',
    colLikes: 'Likes',
    colAction: 'Profil',
    faqHeading: (name) => `Fragen zu ${name}`,
    relatedCategoriesHeading: 'Verwandte Kategorien',
    viewAllCategories: 'Alle Kategorien',
    toolsHeading: 'Tools zur Profilprüfung & Analyse',
    toolsSubtitle: 'Prüfe öffentliche Feeds, Engagement-Werte und Leitfäden.',
    toolProfileViewerTitle: 'Anonymer Profil-Viewer',
    toolProfileViewerDesc: 'Jedes öffentliche @Handle ohne Login prüfen',
    toolAnalyticsTitle: 'Profil-Analytik',
    toolAnalyticsDesc: 'Engagement-Rate und Aufrufe direkt auswerten',
    toolGuideTitle: 'TikTok ohne Konto ansehen',
    toolGuideDesc: 'Regeln öffentlicher Abfragen und Fehlerhilfe',
  },
  ru: {
    directoryHeading: (name) => `Публичные профили: ${name}`,
    directorySubtitle:
      'Фильтруйте профили по имени, стране или теме либо откройте любой аккаунт без регистрации для загрузки свежих видео.',
    snapshotDisclosure: (date) =>
      `Показатели на карточках приведены по снимку каталога от ${date}. Откройте профиль для проверки текущих данных.`,
    lastUpdatedLabel: 'Последнее обновление',
    searchPlaceholder: 'Фильтр по имени, @нику или теме...',
    allCountries: 'Все страны',
    allTopics: 'Все темы',
    sortLabel: 'Сортировка',
    sortFollowers: 'Подписчики (справ.)',
    sortLikes: 'Лайки (справ.)',
    sortName: 'Имя (А-Я)',
    showingCount: (shown, total) => `Показано ${shown} из ${total} авторов`,
    resetFilters: 'Сбросить фильтры',
    noFilterMatches: 'В этой категории нет авторов, подходящих под выбранные фильтры.',
    emptyCategoryTitle: 'В этой категории пока нет публичных авторов',
    emptyCategoryDesc:
      'Перейдите в другие категории, общий каталог авторов или найдите любой публичный @ник вручную.',
    browseCategories: 'Все категории',
    browseCreators: 'Все авторы',
    openViewer: 'Открыть поиск',
    openProfile: 'Открыть',
    showMoreCreators: (remaining) => `Показать еще (${remaining})`,
    followersBadge: 'Подписчики (справ.)',
    likesBadge: 'Лайки (справ.)',
    creatorsCountBadge: (count) => `Авторов: ${count}`,
    formatsHeading: (name) => `Популярные форматы в разделе «${name}»`,
    tipsHeading: 'Как ориентироваться в категории',
    hashtagsHeading: 'Характерные хэштеги темы',
    tableHeading: (name) => `Сравнительная таблица: ${name}`,
    colCreator: 'Автор',
    colHandle: 'Ник',
    colSpecialty: 'Специализация',
    colCountry: 'Страна',
    colFollowers: 'Подписчики',
    colLikes: 'Лайки',
    colAction: 'Профиль',
    faqHeading: (name) => `Вопросы о категории «${name}»`,
    relatedCategoriesHeading: 'Похожие категории',
    viewAllCategories: 'Все категории',
    toolsHeading: 'Инструменты просмотра и анализа',
    toolsSubtitle: 'Изучайте открытые профили, статистику вовлеченности и руководства.',
    toolProfileViewerTitle: 'Анонимный просмотр профиля',
    toolProfileViewerDesc: 'Проверить любой публичный @ник без входа',
    toolAnalyticsTitle: 'Аналитика профиля',
    toolAnalyticsDesc: 'Оценка вовлеченности и средних просмотров',
    toolGuideTitle: 'Как смотреть TikTok без аккаунта',
    toolGuideDesc: 'Правила публичного доступа и устранение ошибок',
  },
  zh: {
    directoryHeading: (name) => `${name} 公开创作者目录`,
    directorySubtitle:
      '按关键词、国家或主题筛选收录账号，或免登录打开任意主页加载实时公开视频。',
    snapshotDisclosure: (date) =>
      `列表数据为 ${date} 目录参考快照；打开单个主页即可查询最新公开粉丝数与近期视频。`,
    lastUpdatedLabel: '最近更新',
    searchPlaceholder: '按名称、@账号或主题筛选...',
    allCountries: '全部国家',
    allTopics: '全部主题',
    sortLabel: '排序方式',
    sortFollowers: '参考粉丝数',
    sortLikes: '参考获赞数',
    sortName: '名称 (A-Z)',
    showingCount: (shown, total) => `已显示 ${shown} / ${total} 位创作者`,
    resetFilters: '重置筛选',
    noFilterMatches: '当前筛选条件下没有匹配的创作者。',
    emptyCategoryTitle: '该分类暂未收录公开创作者',
    emptyCategoryDesc:
      '您可以浏览其他创作者分类、查看完整目录，或直接在上方查询任意公开 @用户名。',
    browseCategories: '全部分类',
    browseCreators: '全部创作者',
    openViewer: '打开查看器',
    openProfile: '打开主页',
    showMoreCreators: (remaining) => `加载更多创作者（剩余 ${remaining} 位）`,
    followersBadge: '参考粉丝',
    likesBadge: '参考获赞',
    creatorsCountBadge: (count) => `${count} 位创作者`,
    formatsHeading: (name) => `${name} 常见内容形式`,
    tipsHeading: '如何高效浏览本分类',
    hashtagsHeading: '常见领域标签',
    tableHeading: (name) => `${name} 目录参考对比表`,
    colCreator: '创作者',
    colHandle: '账号',
    colSpecialty: '内容特色',
    colCountry: '国家',
    colFollowers: '参考粉丝',
    colLikes: '参考获赞',
    colAction: '主页',
    faqHeading: (name) => `关于 ${name} 分类的常见问题`,
    relatedCategoriesHeading: '相关创作者分类',
    viewAllCategories: '查看全部分类',
    toolsHeading: '主页查询与数据分析工具',
    toolsSubtitle: '免登录查看实时公开主页、估算互动率与浏览使用指南。',
    toolProfileViewerTitle: '匿名主页查看器',
    toolProfileViewerDesc: '免登录查询任意公开 @用户名',
    toolAnalyticsTitle: '主页数据分析',
    toolAnalyticsDesc: '查看实时互动率与平均播放量',
    toolGuideTitle: '免账号浏览指南',
    toolGuideDesc: '了解公开查询规则与故障排查',
  },
  pt: {
    directoryHeading: (name) => `Perfis Públicos de ${name}`,
    directorySubtitle:
      'Filtre contas por nome, país ou tema, ou abra qualquer perfil no navegador para conferir postagens públicas sem conta.',
    snapshotDisclosure: (date) =>
      `Os dados dos cartões seguem um registro de referência de ${date}. Abra um perfil para consultar contagens atuais.`,
    lastUpdatedLabel: 'Última atualização',
    searchPlaceholder: 'Filtrar por nome, @usuário ou tema...',
    allCountries: 'Todos os países',
    allTopics: 'Todos os temas',
    sortLabel: 'Ordenar por',
    sortFollowers: 'Seguidores (ref.)',
    sortLikes: 'Curtidas (ref.)',
    sortName: 'Nome (A-Z)',
    showingCount: (shown, total) => `Exibindo ${shown} de ${total} criadores`,
    resetFilters: 'Limpar filtros',
    noFilterMatches: 'Nenhum criador nesta categoria corresponde aos filtros ativos.',
    emptyCategoryTitle: 'Ainda não há criadores públicos listados aqui',
    emptyCategoryDesc:
      'Explore outras categorias, acesse o diretório completo ou pesquise diretamente qualquer @usuário público.',
    browseCategories: 'Ver Categorias',
    browseCreators: 'Todos os Criadores',
    openViewer: 'Abrir Leitor',
    openProfile: 'Abrir Perfil',
    showMoreCreators: (remaining) => `Mostrar mais (${remaining} restantes)`,
    followersBadge: 'Seguidores (ref.)',
    likesBadge: 'Curtidas (ref.)',
    creatorsCountBadge: (count) => `${count} criadores`,
    formatsHeading: (name) => `Formatos comuns em ${name}`,
    tipsHeading: 'Dicas para explorar esta categoria',
    hashtagsHeading: 'Hashtags frequentes do nicho',
    tableHeading: (name) => `Comparativo de referência: ${name}`,
    colCreator: 'Criador',
    colHandle: 'Usuário',
    colSpecialty: 'Especialidade',
    colCountry: 'País',
    colFollowers: 'Seguidores',
    colLikes: 'Curtidas',
    colAction: 'Perfil',
    faqHeading: (name) => `Dúvidas sobre ${name}`,
    relatedCategoriesHeading: 'Categorias relacionadas',
    viewAllCategories: 'Todas as categorias',
    toolsHeading: 'Ferramentas de Consulta e Análise',
    toolsSubtitle: 'Confira perfis públicos, taxas de engajamento e guias práticos.',
    toolProfileViewerTitle: 'Visualizador de Perfis',
    toolProfileViewerDesc: 'Consultar qualquer @usuário público sem login',
    toolAnalyticsTitle: 'Analítica de Perfil',
    toolAnalyticsDesc: 'Medir taxa de engajamento e média de views',
    toolGuideTitle: 'Ver TikTok sem conta',
    toolGuideDesc: 'Regras da busca pública e soluções rápidas',
  },
  he: {
    directoryHeading: (name) => `פרופילים ציבוריים: ${name}`,
    directorySubtitle:
      'סננו חשבונות לפי שם, מדינה או נושא, או פתחו כל פרופיל בדפדפן לצפייה בפרסומים ציבוריים ללא חשבון.',
    snapshotDisclosure: (date) =>
      `הנתונים בכרטיסים משקפים תמונת מצב מתאריך ${date}. פתחו כל פרופיל לבדיקת נתונים חיים.`,
    lastUpdatedLabel: 'עודכן לאחרונה',
    searchPlaceholder: 'סנן לפי שם, @כינוי או נושא...',
    allCountries: 'כל המדינות',
    allTopics: 'כל הנושאים',
    sortLabel: 'מיון לפי',
    sortFollowers: 'עוקבים (מדריך)',
    sortLikes: 'לייקים (מדריך)',
    sortName: 'שם (A-Z)',
    showingCount: (shown, total) => `מציג ${shown} מתוך ${total} יוצרים`,
    resetFilters: 'איפוס מסננים',
    noFilterMatches: 'אין יוצרים בקטגוריה זו התואמים למסננים שנבחרו.',
    emptyCategoryTitle: 'עדיין לא רשומים יוצרים ציבוריים בקטגוריה זו',
    emptyCategoryDesc:
      'עברו לקטגוריות אחרות, למדריך היוצרים המלא או חפשו ישירות כל @username ציבורי.',
    browseCategories: 'כל הקטגוריות',
    browseCreators: 'כל היוצרים',
    openViewer: 'פתח מציג',
    openProfile: 'פתח פרופיל',
    showMoreCreators: (remaining) => `הצג עוד (${remaining} נותרו)`,
    followersBadge: 'עוקבים (מדריך)',
    likesBadge: 'לייקים (מדריך)',
    creatorsCountBadge: (count) => `${count} יוצרים`,
    formatsHeading: (name) => `פורמטים נפוצים ב-${name}`,
    tipsHeading: 'איך לחקור את הקטגוריה',
    hashtagsHeading: 'תגיות נפוצות בתחום',
    tableHeading: (name) => `השוואת פרופילים ב-${name}`,
    colCreator: 'יוצר',
    colHandle: 'כינוי',
    colSpecialty: 'התמחות',
    colCountry: 'מדינה',
    colFollowers: 'עוקבים',
    colLikes: 'לייקים',
    colAction: 'פרופיל',
    faqHeading: (name) => `שאלות על קטגוריית ${name}`,
    relatedCategoriesHeading: 'קטגוריות קשורות',
    viewAllCategories: 'כל הקטגוריות',
    toolsHeading: 'כלי צפייה וניתוח פרופילים',
    toolsSubtitle: 'בדקו פידים ציבוריים, מדדי מעורבות ומדריכי צפייה ללא חשבון.',
    toolProfileViewerTitle: 'מציג פרופילים אנונימי',
    toolProfileViewerDesc: 'חיפוש כל @username ציבורי ללא התחברות',
    toolAnalyticsTitle: 'אנליטיקת פרופיל',
    toolAnalyticsDesc: 'בדיקת מעורבות וממוצע צפיות חי',
    toolGuideTitle: 'צפייה בטיקטוק ללא חשבון',
    toolGuideDesc: 'כללים לצפייה ציבורית ופתרון תקלות',
  },
  hi: {
    directoryHeading: (name) => `${name} पब्लिक प्रोफाइल`,
    directorySubtitle:
      'नाम, देश या विषय के अनुसार प्रोफाइल फ़िल्टर करें, या बिना अकाउंट के लाइव पब्लिक वीडियो देखने के लिए कोई भी प्रोफाइल खोलें।',
    snapshotDisclosure: (date) =>
      `कार्ड में दिखाए आंकड़े ${date} के संदर्भ स्नैपशॉट हैं। वर्तमान संख्या देखने के लिए किसी भी प्रोफाइल को खोलें।`,
    lastUpdatedLabel: 'अंतिम अपडेट',
    searchPlaceholder: 'नाम, @हैंडल या विषय से खोजें...',
    allCountries: 'सभी देश',
    allTopics: 'सभी विषय',
    sortLabel: 'क्रम',
    sortFollowers: 'फॉलोअर्स (संदर्भ)',
    sortLikes: 'लाइक्स (संदर्भ)',
    sortName: 'नाम (A-Z)',
    showingCount: (shown, total) => `${total} में से ${shown} क्रिएटर्स दिख रहे हैं`,
    resetFilters: 'फ़िल्टर रीसेट करें',
    noFilterMatches: 'इस श्रेणी में चुने गए फ़िल्टर से कोई क्रिएटर मेल नहीं खाता।',
    emptyCategoryTitle: 'इस श्रेणी में अभी कोई पब्लिक क्रिएटर सूचीबद्ध नहीं है',
    emptyCategoryDesc:
      'अन्य श्रेणियां देखें, पूरी क्रिएटर डायरेक्टरी खोलें, या ऊपर सीधे कोई भी पब्लिक @username खोजें।',
    browseCategories: 'सभी श्रेणियां',
    browseCreators: 'सभी क्रिएटर्स',
    openViewer: 'व्यूअर खोलें',
    openProfile: 'प्रोफाइल खोलें',
    showMoreCreators: (remaining) => `और दिखाएं (${remaining} शेष)`,
    followersBadge: 'फॉलोअर्स (संदर्भ)',
    likesBadge: 'लाइक्स (संदर्भ)',
    creatorsCountBadge: (count) => `${count} क्रिएटर्स`,
    formatsHeading: (name) => `${name} में सामान्य वीडियो शैलियां`,
    tipsHeading: 'इस श्रेणी को एक्सप्लोर करने के सुझाव',
    hashtagsHeading: 'प्रचलित विषय हैशटैग',
    tableHeading: (name) => `${name} संदर्भ तुलना तालिका`,
    colCreator: 'क्रिएटर',
    colHandle: 'हैंडल',
    colSpecialty: 'मुख्य पहचान',
    colCountry: 'देश',
    colFollowers: 'फॉलोअर्स',
    colLikes: 'लाइक्स',
    colAction: 'प्रोफाइल',
    faqHeading: (name) => `${name} श्रेणी से जुड़े प्रश्न`,
    relatedCategoriesHeading: 'संबंधित श्रेणियां',
    viewAllCategories: 'सभी श्रेणियां',
    toolsHeading: 'प्रोफाइल जांच और विश्लेषण टूल्स',
    toolsSubtitle: 'पब्लिक फ़ीड, एंगेजमेंट दर और बिना लॉगिन देखने की गाइड देखें।',
    toolProfileViewerTitle: 'गुमनाम प्रोफाइल व्यूअर',
    toolProfileViewerDesc: 'बिना लॉगिन कोई भी पब्लिक @हैंडल खोजें',
    toolAnalyticsTitle: 'प्रोफाइल एनालिटिक्स',
    toolAnalyticsDesc: 'लाइव एंगेजमेंट दर और औसत व्यूज देखें',
    toolGuideTitle: 'बिना अकाउंट TikTok गाइड',
    toolGuideDesc: 'पब्लिक प्रोफाइल देखने के नियम और समाधान',
  },
};

const LOCALIZED_CATEGORY_DATA: Record<
  Exclude<LanguageCode, 'en'>,
  Record<CategorySlug, LocalizedCategoryEntry>
> = {
  ar: {
    comedy: {
      metaTitle: 'مبدعو الكوميديا والترفيه على تيك توك: حسابات عامة',
      metaDesc:
        'استكشف حسابات الكوميديا العامة على تيك توك من ردود الفعل الصامتة والخدع البصرية والتمثيل والبيتبوكس بدون تسجيل دخول.',
      introduction:
        'يجمع دليل الكوميديا والترفيه حسابات تيك توك العامة المتخصصة في ردود الفعل الصامتة، وخدع المونتاج البصرية، والمشاهد التمثيلية متعددة الشخصيات، وعروض البيتبوكس. يمكنك التصفية حسب الموضوع أو الدولة ومراجعة الإحصائيات المرجعية وفتح أي ملف مباشرة بدون حساب.',
      contentFormats: [
        'مقاطع ردود فعل صامتة تقارن الحيل المعقدة بحلول يومية بسيطة',
        'خدع بصرية تعتمد على المونتاج الدقيق والمنظور في لقطة متواصلة',
        'حوارات كوميدية عائلية يؤدي فيها الممثل نفسه عدة شخصيات',
        'مقطوعات بيتبوكس صوتية وإيقاعات كوميدية في الاستوديو',
      ],
      discoveryTips: [
        'استخدم وسوم المواضيع للتمييز بين الكوميديا البصرية الصامتة والمشاهد الحوارية.',
        'افتح صفحة أي مبدع لاستعراض أحدث منشوراته العامة ومعلوماته المباشرة بدون تسجيل دخول.',
      ],
      faqs: [
        {
          question: 'ما أنماط الكوميديا المتوفرة في هذا التصنيف؟',
          answer:
            'يضم التصنيف ردود الفعل الصامتة (@khaby.lame)، والخدع البصرية (@zachking)، والتمثيل متعدد الشخصيات (@kallmekris)، والبيتبوكس (@spencerx)، والتحديات الكبرى (@mrbeast)، والكوميديا الموسيقية (@jasonderulo).',
        },
        {
          question: 'كيف تُرتب الحسابات داخل دليل الكوميديا؟',
          answer:
            'تُرتب الحسابات افتراضياً تنازلياً حسب عدد المتابعين المرجعي بتاريخ 28 نوفمبر 2026، ويمكنك تبديل الترتيب إلى الإعجابات أو الاسم الأبجدي.',
        },
        {
          question: 'هل يمكنني تصفح حسابات الكوميديا بدون حساب تيك توك؟',
          answer:
            'نعم، الضغط على أي بطاقة يفتح صفحة الملف العام في متصفحك مباشرة بدون تسجيل الدخول أو تثبيت التطبيق.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'مبدعو الطعام والطبخ على تيك توك: طهاة ووصفات',
      metaDesc:
        'تصفح حسابات الطبخ والطهاة العامة على تيك توك من وصفات ASMR السريعة والمعكرونة الإيطالية وأطباق الأفلام بدون حساب.',
      introduction:
        'يضم دليل الطعام والطبخ حسابات طهاة ومؤلفي وصفات عامين يقدمون مقاطع ASMR السريعة، والمعكرونة الإيطالية، والشواء التركي على النار، وإعادة ابتكار وجبات الأفلام. استخدم الفلاتر للعثور على أسلوب الطهي المناسب لك.',
      contentFormats: [
        'مقاطع طهي ASMR قريبة تبرز صوت القرمشة بدون تعليق منطوق',
        'مراجعات ثنائية من طهاة محترفين لوصفات منزلية مبتكرة',
        'إعادة تحضير وجبات شهيرة من الأفلام والمسلسلات بمونتاج سريع',
        'وصفات العجين والمعكرونة الطازجة وتطوير الوجبات السريعة في المنزل',
      ],
      discoveryTips: [
        'اختر مواضيع مثل طبخ ASMR إذا كنت تفضل الخطوات البصرية السريعة بدون كلام.',
        'صفِّ حسب الدولة لاستكشاف المطابخ الإيطالية واليابانية والتركية والأمريكية.',
      ],
      faqs: [
        {
          question: 'ما أساليب الطهي الموجودة في تصنيف الطعام والطبخ؟',
          answer:
            'يشمل الدليل الشواء المفتوح (@cznburak)، ومقاطع ASMR السريعة (@bayashi.tiktok)، ونقد الطهاة (@gordonramsayofficial)، وصفات الأفلام (@albert_cancook)، والمعكرونة الإيطالية (@the_pastaqueen)، والوصفات المطورة (@joshuaweissman).',
        },
        {
          question: 'هل أعداد المتابعين في بطاقات الطهاة محدثة لحظياً؟',
          answer:
            'تعرض البطاقات لقطة مرجعية بتاريخ 28 نوفمبر 2026 للمقارنة العادلة، وعند فتح أي حساب يمكنك فحص الأعداد والمنشورات الحالية.',
        },
        {
          question: 'هل أحتاج لتثبيت تطبيق تيك توك لتصفح حسابات الطهاة؟',
          answer:
            'لا، يفتح كل حساب مباشرة في متصفح الهاتف أو الكمبيوتر بدون حساب.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'مبدعو التقنية والذكاء الاصطناعي على تيك توك',
      metaDesc:
        'استعرض حسابات التقنية العامة على تيك توك لمراجعات الهواتف ومقارنات الكاميرات وتجميع الحواسيب بدون تسجيل دخول.',
      introduction:
        'يجمع دليل التقنية والذكاء الاصطناعي مراجعين وبناة عتاد ينشرون اختبارات كاميرات الهواتف، ومقارنات البطاريات، وتجميعات الحواسيب المخصصة، وجولات مكاتب التصوير. قارن الحسابات حسب البلد أو الموضوع قبل فتح ملفاتها العامة.',
      contentFormats: [
        'مقارنات عمياء لكاميرات الهواتف في الإضاءة المنخفضة والتصوير الليلي',
        'اختبارات عمر البطارية وسطوع الشاشات وأداء المعالجات الحديثة',
        'تجميعات حواسيب بتبريد مائي وتجارب الخوادم وفحص القطع',
        'فتح صناديق أجهزة أبل وجولات تنظيم مكاتب المونتاج',
      ],
      discoveryTips: [
        'استخدم الفلاتر للتمييز بين مراجعات الهواتف وتجميعات الحواسيب الشخصية.',
        'تحقق من شارة التوثيق والمعرف الدقيق قبل مشاركة أي حساب تقني.',
      ],
      faqs: [
        {
          question: 'ما نوع الحسابات المدرجة في تصنيف التقنية؟',
          answer:
            'يشمل الدليل مراجعات الهواتف والسيارات الكهربائية (@mkbhd)، ومقارنات التصوير (@supersaf)، والأجهزة الغريبة (@mrwhosetheboss)، وتجهيزات الاستوديو (@ijustine)، وعتاد الحواسيب (@linustech).',
        },
        {
          question: 'كيف أتحقق من هوية حساب تقني قبل الاعتماد عليه؟',
          answer:
            'تحقق من شارة التوثيق والتهجئة الدقيقة لاسم المستخدم، ثم افتح صفحة الملف لمراجعة المنشورات الحية.',
        },
        {
          question: 'هل يمكن قياس تفاعل حساب تقني من المنشورات العامة؟',
          answer:
            'نعم، يمكنك إدخال أي معرف في أداة إحصائيات الحساب لحساب متوسط المشاهدات والتفاعل.',
        },
      ],
    },
    gaming: {
      metaTitle: 'مبدعو الألعاب والرياضات الإلكترونية على تيك توك',
      metaDesc:
        'تصفح حسابات الألعاب العامة على تيك توك للقطات الباتل رويال وشروحات الخرائط والبثوث المتنوعة بدون حساب.',
      introduction:
        'يضم دليل الألعاب والرياضات الإلكترونية حسابات لاعبين ومقدمي بث عامين ينشرون لقطات المباريات التنافسية، وشروحات الخرائط، وتحديات السرعة، ومواقف الفرق الجماعية. صفِّ حسب الموضوع للفصل بين الخطط التكتيكية واللقطات الترفيهية.',
      contentFormats: [
        'لقطات حاسمة في نهاية مباريات الباتل رويال من البث المباشر',
        'تحليلات خرائط فورتنايت وتحديثات الأسلحة والمواسم الجديدة',
        'تفاعلات كاميرا اللاعب أثناء اللعب التعاوني والفرق الطريفة',
        'تحديات السرعة ومهارات التصويب عالية الدقة',
      ],
      discoveryTips: [
        'اختر وسوم مثل خطط فورتنايت أو ألعاب متنوعة حسب اهتمامك.',
        'افتح أي ملف لمشاهدة المقاطع العامة مباشرة دون الحاجة لحساب منصة بث.',
      ],
      faqs: [
        {
          question: 'من هم صناع المحتوى المدرجون في تصنيف الألعاب؟',
          answer:
            'يغطي الدليل لاعبي الباتل رويال (@ninja، @tfue)، وتحليلات الخرائط (@sypherpk)، وفكاهة ألعاب التصويب (@timthetatman)، والبث المتنوع (@pokimane).',
        },
        {
          question: 'هل يتطلب تصفح حسابات اللاعبين تسجيل الدخول؟',
          answer:
            'لا، تفتح كل ملفات الألعاب العامة في المتصفح مجاناً بدون حساب تيك توك.',
        },
        {
          question: 'لماذا تستخدم البطاقات تاريخ لقطة مرجعية ثابتاً؟',
          answer:
            'تتيح اللقطة المؤرخة في 28 نوفمبر 2026 ترتيب ومقارنة الحسابات بوضوح، مع إمكانية جلب الأعداد الحية داخل صفحة كل حساب.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'مبدعو اللياقة والرياضة على تيك توك: تمارين وقوة',
      metaDesc:
        'استكشف حسابات المدربين والرياضيين العامة على تيك توك لتمارين وزن الجسم وبناء العضلات والمرونة بدون حساب.',
      introduction:
        'يجمع دليل اللياقة والرياضة مدربين ورياضيين عامين يشاركون تدرجات تمارين المبتدئين بوزن الجسم، ومهارات الكاليسثينكس، وتدريبات القوة في النادي، والحركات البهلوانية الخارجية. صفِّ حسب التخصص للوصول إلى التمارين المناسبة لمستواك.',
      contentFormats: [
        'تدرجات مبسطة بوزن الجسم تبدأ من تمارين الحائط للمبتدئين',
        'جداول كاليسثينكس خارجية مع مؤقتات عد وشرح واضح للوضعيات',
        'تمارين القوة في النادي الرياضي ممزوجة بفكاهة يومية لطيفة',
        'تحديات كروس فيت والحركات البهلوانية في الهواء الطلق وكمال الأجسام',
      ],
      discoveryTips: [
        'ابحث عن وسم لياقة المبتدئين للوصول إلى تمارين منزلية بدون معدات.',
        'قارن بين أسلوب التدريب الهادئ والتحديات الرياضية الحماسية عبر نبذة كل مدرب.',
      ],
      faqs: [
        {
          question: 'هل يضم التصنيف مدربين مناسبين للمبتدئين؟',
          answer:
            'نعم، يركز @hybridcalisthenics على التدرجات السهلة للمبتدئين، بينما يغطي آخرون الكاليسثينكس (@chris_heria)، والكروس فيت (@demibagby)، وتدريب القوة (@leanbeefpatty)، وكمال الأجسام (@cbum).',
        },
        {
          question: 'كيف أشاهد تمارين أي مدرب لياقة بدون حساب؟',
          answer:
            'اضغط على بطاقة المدرب لفتح ملفه العام في متصفحك واستعراض المقاطع المتاحة.',
        },
        {
          question: 'هل يعرف المدرب أنني تصفحت حسابه؟',
          answer:
            'لا، لا يتم تسجيل أي زيارات شخصية عند تصفح الملفات العامة عبر الموقع.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'مبدعو الرقص والموسيقى على تيك توك: عروض وغناء',
      metaDesc:
        'تصفح حسابات الرقص والموسيقى العامة على تيك توك من مصممي الرقصات وعروض الشارع ومقاطع الغناء بدون تسجيل.',
      introduction:
        'يضم دليل الرقص والموسيقى مصممي رقصات، ومغني بوب، وفرق رقص جماعي متزامن. استعرض التخصصات، وقارن بيانات اللقطة المرجعية، وافتح أي ملف عام لمشاهدة أحدث العروض أو جلسات الاستوديو.',
      contentFormats: [
        'تصميمات رقص فردية متزامنة مع إيقاعات البوب والهيب هوب',
        'عروض مزامنة قريبة ومعاينات أغاني البوب الجديدة',
        'رقصات جماعية متواصلة في الأماكن العامة بتتبع كاميرا سلس',
        'مقاطع غناء صوتية من كواليس الاستوديو وبروفات الحفلات',
      ],
      discoveryTips: [
        'صفِّ حسب ترندات الرقص أو أغاني البوب للفصل بين الراقصين والمغنين.',
        'استكشف تصنيف الكوميديا والترفيه لمتابعة فناني البيتبوكس والعروض الموسيقية الساخرة.',
      ],
      faqs: [
        {
          question: 'ما نوع الحسابات في تصنيف الرقص والموسيقى؟',
          answer:
            'يضم الدليل مصممي الرقص والراقصين (@charlidamelio، @michael.le، @addisonre) ومغني البوب وصناع العروض الإيقاعية (@bellapoarch، @dixiedamelio).',
        },
        {
          question: 'هل أحتاج لتطبيق تيك توك لمشاهدة مقاطع الرقص؟',
          answer:
            'لا، يفتح كل ملف عام مباشرة في متصفح الهاتف أو الحاسوب.',
        },
        {
          question: 'لماذا تظهر أرقام المتابعين كأرقام مرجعية؟',
          answer:
            'تُستخدم أرقام لقطة 28 نوفمبر 2026 لترتيب الدليل بشكل موحد، بينما يعرض الملف الشخصي الأرقام الحالية عند الفتح.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'مبدعو الجمال والأزياء على تيك توك: مكياج وبشرة',
      metaDesc:
        'استعرض حسابات التجميل والأزياء العامة على تيك توك لتجارب المكياج ومكونات البشرة وتنسيق الملابس بدون حساب.',
      introduction:
        'يعرض دليل الجمال والأزياء خبراء مكياج، ومتخصصي عناية بالبشرة، وفناني رسم الخداع البصري، ومنسقي أزياء. استخدم الفلاتر للوصول إلى مراجعات مستحضرات التجميل أو شروحات المكونات أو تحديات الأزياء.',
      contentFormats: [
        'اختبارات ثبات كريم الأساس ومقارنة المستحضرات الاقتصادية والفاخرة',
        'شرح مبسط لقوائم مكونات العناية بالبشرة والوقاية اليومية من الشمس',
        'رسم ثلاثي الأبعاد بالخداع البصري على الوجه بتقنية تسريع الزمن',
        'تحديات تنسيق الأزياء الراقية المستوحاة من الألوان والشخصيات',
      ],
      discoveryTips: [
        'اختر وسوم مثل مكونات البشرة إذا كنت تبحث عن محتوى تعليمي للعناية اليومية.',
        'راجع تصنيف السفر وأسلوب الحياة لاكتشاف يوميات الموضة حول العالم.',
      ],
      faqs: [
        {
          question: 'ما التخصصات الموجودة داخل الجمال والأزياء؟',
          answer:
            'يشمل التصنيف اختبارات المكياج (@mikaylanogueira)، والظلال الفنية (@jamescharles)، ومكونات البشرة (@hyram)، والرسم الوهمي (@abbyroberts)، وتنسيق الأزياء (@wisdomkaye).',
        },
        {
          question: 'هل يمكن مراجعة حسابات التجميل بسرية وبدون حساب؟',
          answer:
            'نعم، يمكنك فتح أي ملف عام ومراجعة منشوراته في متصفحك بدون تسجيل دخول.',
        },
        {
          question: 'كيف أميز الحساب الرسمي لخبير تجميل؟',
          answer:
            'تحقق من المعرف الدقيق @username وشارة التوثيق والدولة داخل بطاقة التعريف.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'مبدعو التعليم والعلوم على تيك توك: تجارب وفضاء',
      metaDesc:
        'اكتشف حسابات العلوم والتعليم العامة على تيك توك في الأحياء والكيمياء وتلسكوبات الفضاء وتجارب الفيزياء بدون تسجيل.',
      introduction:
        'يسلط دليل التعليم والعلوم الضوء على مبسطي العلوم والمهندسين والكيميائيين الذين يشرحون اكتشافات الفضاء وأسئلة الأحياء وتجارب الفيزياء والمختبر في مقاطع قصيرة واضحة. صفِّ حسب التخصص العلمي للوصول إلى المجال المطلوب.',
      contentFormats: [
        'شروحات الأحياء والفلك التفاعلية للإجابة عن أسئلة المشاهدين',
        'جولات مبسطة عبر صور تلسكوبات الفضاء والكواكب البعيدة',
        'تفاعلات كيمياء مخبرية بالزجاجيات مع إرشادات السلامة',
        'نماذج هندسية وتجارب فيزيائية بطيئة الحركة ووسائل إيضاح تعليمية',
      ],
      discoveryTips: [
        'استخدم وسوم المواضيع للتمييز بين تجارب الكيمياء وعلوم الفضاء والهندسة.',
        'تصفح قسم التقنية والذكاء الاصطناعي للاطلاع على مشاريع العتاد والمختبرات.',
      ],
      faqs: [
        {
          question: 'ما المجالات العلمية المغطاة في التعليم والعلوم؟',
          answer:
            'يضم القسم الأحياء والفلك (@hankgreen)، والهندسة والفيزياء (@markrober)، وتجارب الكيمياء (@nilered)، وعلوم الفضاء (@astro_alexandra)، والتجارب التعليمية (@billnye).',
        },
        {
          question: 'هل يمكن للطلاب تصفح هذه الحسابات بدون حساب تيك توك؟',
          answer:
            'نعم، تفتح جميع الصفحات العامة مباشرة في المتصفح دون الحاجة لإنشاء حساب.',
        },
        {
          question: 'هل الحسابات المدرجة في الدليل موثقة؟',
          answer:
            'نعم، تم التحقق من معرفات الدليل وربطها بملفاتها العامة الرسمية.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'مبدعو السفر وأسلوب الحياة على تيك توك: رحلات',
      metaDesc:
        'تصفح حسابات السفر العامة على تيك توك للقصص الثقافية وتجارب طعام الشارع وتصوير الدرون والسفر الفردي بدون حساب.',
      introduction:
        'يجمع دليل السفر وأسلوب الحياة رحالة ومخرجي أفلام سفر يوثقون الأسواق المحلية، وقصص الثقافات في دقيقة واحدة، ولقطات الطائرات المسيرة، ونصائح السفر الفردي الآمن.',
      contentFormats: [
        'قصص وثائقية من دقيقة واحدة حول الثقافات والمبتكرين حول العالم',
        'يوميات السفر إلى مختلف الدول وجولات الأسواق وطعام الشوارع',
        'تصوير سينمائي بالطائرات المسيرة وانتقالات طبيعية سلسة',
        'أدلة تخطيط السفر الفردي وتنظيم الحقائب والميزانية',
      ],
      discoveryTips: [
        'استخدم وسم السفر الفردي أو تصوير الدرون حسب حاجتك للتخطيط أو الإلهام البصري.',
        'تصفح قسم الطعام والطبخ لمتابعة مبدعي المأكولات الشعبية العالمية.',
      ],
      faqs: [
        {
          question: 'ما نوع محتوى السفر المتاح في هذا التصنيف؟',
          answer:
            'يشمل الدليل قصص الدقيقة الواحدة (@nasdaily)، ويوميات الدول (@drewbinsky)، وأفلام الدرون (@samkolder)، ومغامرات التعارف الإنساني (@yes_theory)، ونصائح السفر الفردي (@lexie.limitless).',
        },
        {
          question: 'هل يمكن تصفية مبدعي السفر حسب الدولة أو الموضوع؟',
          answer:
            'نعم، توفر أداة الاستكشاف بحثاً نصياً وفلاتر للدولة والموضوع والترتيب.',
        },
        {
          question: 'هل يتطلب فتح ملفات الرحالة تسجيل الدخول؟',
          answer:
            'لا، يمكنك معاينة النبذة والمنشورات العامة في المتصفح مباشرة بدون حساب.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'حسابات الحيوانات الأليفة على تيك توك: قطط وكلاب',
      metaDesc:
        'استعرض حسابات الحيوانات الأليفة العامة على تيك توك التي تضم مقاطع القطط والكلاب والإنقاذ اللطيفة بدون تسجيل دخول.',
      introduction:
        'يعرض دليل الحيوانات الأليفة حسابات كلاب وقطط عامة تشتهر بالمحتوى العائلي المبهج، بما في ذلك وصفات المطبخ المصغر للقطط، وتجارب تذوق الكلاب، والحركات الرشيقة، وقصص تبني الحيوانات المنقذة.',
      contentFormats: [
        'حيل ومشاهد مطبخ مصغر يقوم بها قط معبر بأدوات طهي صغيرة',
        'تجارب تذوق آمنة للكلاب مصحوبة بتعليقات فكاهية على الشاشة',
        'حركات توازن وأزياء موسمية لطيفة ومشاهد عائلية مبهجة',
        'قصص يومية تدعم تبني القطط المنقذة والعناية المسؤولة بالحيوانات',
      ],
      discoveryTips: [
        'استخدم وسوم المواضيع للوصول السريع إلى حسابات القطط أو الكلاب أو التبني.',
        'تفتح جميع الحسابات العائلية في المتصفح مباشرة بدون إعلانات تطبيق أو تسجيل.',
      ],
      faqs: [
        {
          question: 'ما أبرز حسابات الحيوانات المدرجة في الدليل؟',
          answer:
            'يضم الدليل حسابات @thatlittlepuff و@tuckerbudzyn و@jiffpom و@itsdougthepug وقطة الإنقاذ @nala_cat.',
        },
        {
          question: 'هل تستطيع العائلة مشاهدة مقاطع الحيوانات بدون حساب تيك توك؟',
          answer:
            'نعم، تفتح الملفات العامة والمقاطع مباشرة في المتصفح دون تسجيل دخول.',
        },
        {
          question: 'كيف تُرتب حسابات الحيوانات الأليفة هنا؟',
          answer:
            'تُرتب افتراضياً تنازلياً حسب عدد المتابعين المرجعي بتاريخ 28 نوفمبر 2026 مع خيارات للفرز حسب الإعجابات أو الاسم.',
        },
      ],
    },
  },
  fr: {
    comedy: {
      metaTitle: 'Créateurs Comédie & Humour sur TikTok : Profils Publics',
      metaDesc:
        'Découvrez des profils TikTok publics de comédie : sketchs muets, illusions optiques, beatbox et personnages sans connexion.',
      introduction:
        'Cette rubrique réunit des créateurs TikTok publics spécialisés dans les réactions silencieuses, illusions de montage, sketchs à personnages multiples et beatbox vocal. Filtrez par thème ou pays et ouvrez chaque profil sans compte.',
      contentFormats: [
        'Réactions muettes démontant des astuces virales trop complexes',
        'Illusions d’optique et raccords invisibles filmés en un plan continu',
        'Sketchs familiaux multi-rôles interprétés par une seule actrice',
        'Performances de beatbox vocal et parodies rythmées en studio',
      ],
      discoveryTips: [
        'Utilisez les thèmes pour distinguer l’humour visuel silencieux des sketchs dialogués.',
        'Ouvrez une fiche pour charger les publications récentes directement dans votre navigateur.',
      ],
      faqs: [
        {
          question: 'Quels styles d’humour sont représentés dans cette catégorie ?',
          answer:
            'On y retrouve les réactions muettes (@khaby.lame), les illusions visuelles (@zachking), les sketchs multi-personnages (@kallmekris), le beatbox (@spencerx), les grands défis (@mrbeast) et la comédie musicale (@jasonderulo).',
        },
        {
          question: 'Comment sont triés les créateurs dans ce répertoire ?',
          answer:
            'Par défaut selon le nombre d’abonnés de l’instantané du 28 novembre 2026, avec option de tri par j’aime ou par nom.',
        },
        {
          question: 'Puis-je consulter ces profils comédie sans compte TikTok ?',
          answer:
            'Oui, chaque carte ouvre une vue publique directement dans le navigateur sans connexion.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'Créateurs Cuisine & Recettes sur TikTok : Chefs & ASMR',
      metaDesc:
        'Parcourez les profils publics cuisine et gastronomie sur TikTok : recettes ASMR, pâtes italiennes, grillades et plats de films.',
      introduction:
        'L’annuaire Cuisine & Gastronomie regroupe des chefs et créateurs culinaires publics publiant des recettes ASMR croustillantes, des pâtes italiennes maison, des grillades turques au feu de bois et des plats inspirés du cinéma.',
      contentFormats: [
        'Plans serrés ASMR mettant en avant les textures croustillantes sans voix off',
        'Duos critiques en écran partagé commentant des recettes maison',
        'Recréations rythmées de plats célèbres de films d’animation et séries',
        'Pâtes artisanales, fermentation de pains et classiques revisités maison',
      ],
      discoveryTips: [
        'Choisissez Cuisine ASMR si vous préférez suivre des recettes visuelles sans paroles.',
        'Filtrez par pays pour comparer traditions italiennes, japonaises, turques et britanniques.',
      ],
      faqs: [
        {
          question: 'Quels formats culinaires dominent cette catégorie ?',
          answer:
            'Le répertoire couvre les grillades au feu (@cznburak), l’ASMR culinaire (@bayashi.tiktok), les critiques de chef (@gordonramsayofficial), les recettes de films (@albert_cancook), les pâtes (@the_pastaqueen) et les versions maison (@joshuaweissman).',
        },
        {
          question: 'Les compteurs affichés sur les cartes sont-ils en direct ?',
          answer:
            'Les cartes utilisent l’instantané de référence du 28 novembre 2026 ; ouvrez chaque fiche pour interroger les chiffres publics actuels.',
        },
        {
          question: 'Faut-il l’application mobile pour voir ces profils cuisine ?',
          answer:
            'Non, chaque créateur s’ouvre directement dans votre navigateur sans installer d’application.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'Créateurs Tech & IA sur TikTok : Tests & Matériel PC',
      metaDesc:
        'Explorez des profils tech publics sur TikTok : tests photo de smartphones, montages PC sur mesure et découvertes gadgets sans compte.',
      introduction:
        'La catégorie Tech & IA rassemble des testeurs matériels et passionnés d’électronique couvrant comparatifs photo à l’aveugle, autonomie de smartphones, montages PC refroidis par eau et bureaux de création.',
      contentFormats: [
        'Comparatifs photo côte à côte testant basse lumière et fidélité des couleurs',
        'Mesures d’autonomie, luminosité d’écran et performances mobiles',
        'Montages PC sur mesure, expérimentations serveurs et démontages',
        'Prises en main d’appareils Apple et visites de postes de montage',
      ],
      discoveryTips: [
        'Filtrez par thème entre comparatifs photo mobiles et assemblage PC.',
        'Vérifiez le badge vérifié et le @pseudo exact avant de partager un compte.',
      ],
      faqs: [
        {
          question: 'Quels profils tech figurent dans ce répertoire ?',
          answer:
            'On y trouve les tests studio (@mkbhd), face-à-face photo (@supersaf), gadgets originaux (@mrwhosetheboss), écosystème Apple (@ijustine) et matériel PC (@linustech).',
        },
        {
          question: 'Comment vérifier l’authenticité d’un compte tech ?',
          answer:
            'Vérifiez le badge vérifié, l’orthographe exacte du @pseudo et les vidéos récentes sur la page profil.',
        },
        {
          question: 'Puis-je analyser l’engagement d’un créateur tech ?',
          answer:
            'Oui, saisissez son @pseudo dans l’outil Analytique de Profil pour examiner les statistiques publiques récentes.',
        },
      ],
    },
    gaming: {
      metaTitle: 'Créateurs Gaming & Esports sur TikTok : Streamers',
      metaDesc:
        'Consultez des profils gaming publics sur TikTok : temps forts battle royale, stratégies de cartes, FPS et streams variés sans compte.',
      introduction:
        'La catégorie Gaming & Esports recense des streamers et joueurs compétitifs publiant des fins de parties battle royale en 60 ips, des analyses tactiques de cartes, des speedruns et des moments comiques en escouade.',
      contentFormats: [
        'Éliminations décisives et constructions rapides tirées de diffusions en direct',
        'Ralentis commentés décryptant mises à jour de cartes et armes',
        'Réactions webcam lors de parties coopératives et scènes d’escouade',
        'Démonstrations de précision et tentatives de speedrun compétitif',
      ],
      discoveryTips: [
        'Triez ou filtrez par thème entre stratégie Fortnite et streaming variété.',
        'Ouvrez n’importe quel profil pour regarder les clips publics dans le navigateur.',
      ],
      faqs: [
        {
          question: 'Quels types de créateurs gaming sont répertoriés ici ?',
          answer:
            'Streamers battle royale (@ninja, @tfue), analystes de cartes (@sypherpk), humour FPS (@timthetatman) et streaming variété (@pokimane).',
        },
        {
          question: 'Faut-il un compte pour consulter ces profils de joueurs ?',
          answer:
            'Non, toutes les fiches publiques sont accessibles gratuitement sans inscription.',
        },
        {
          question: 'Pourquoi les chiffres mentionnent-ils une date de référence ?',
          answer:
            'L’instantané du 28 novembre 2026 permet un tri cohérent ; chaque page profil permet ensuite une requête en direct.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'Créateurs Fitness & Sport sur TikTok : Musculation',
      metaDesc:
        'Découvrez des profils publics fitness sur TikTok : callisthénie progressive, technique de force, mobilité et acrobaties sans login.',
      introduction:
        'La section Fitness & Sport regroupe des coachs et athlètes publics partageant variantes progressives au poids du corps, figures de street-workout, technique en salle de musculation et conditionnement physique.',
      contentFormats: [
        'Progressions accessibles débutant par des variantes douces sans matériel',
        'Tutoriels de callisthénie en extérieur avec minuteurs et ralentis',
        'Démonstrations techniques de musculation mêlées d’humour de salle',
        'Séquences acrobatiques en plein air et séances de bodybuilding',
      ],
      discoveryTips: [
        'Repérez le thème Sport débutant pour des exercices progressifs réalisables chez soi.',
        'Comparez les approches pédagogiques depuis les fiches individuelles.',
      ],
      faqs: [
        {
          question: 'Y a-t-il des coachs adaptés aux débutants dans cette catégorie ?',
          answer:
            'Oui, @hybridcalisthenics propose des variantes douces pour débutants, aux côtés de @chris_heria, @demibagby, @leanbeefpatty et @cbum.',
        },
        {
          question: 'Puis-je consulter les séances sans application mobile ?',
          answer:
            'Oui, cliquez sur un créateur pour ouvrir son profil public directement dans le navigateur.',
        },
        {
          question: 'La visite est-elle visible par le créateur ?',
          answer:
            'Non, aucune connexion TikTok n’étant utilisée, votre passage ne laisse aucune trace.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'Créateurs Danse & Musique sur TikTok : Chorégraphies',
      metaDesc:
        'Explorez les profils publics danse et musique sur TikTok : chorégraphies rythmées, clips pop et sessions studio sans compte.',
      introduction:
        'L’annuaire Danse & Musique réunit chorégraphes, danseurs synchronisés et artistes pop. Parcourez les bios publiques, filtrez par spécialité et accédez aux publications récentes sans connexion.',
      contentFormats: [
        'Chorégraphies solo fluides calées sur les rythmes pop et hip-hop',
        'Performances faciales stabilisées en gros plan et teasers de singles',
        'Danse urbaine en groupe filmée en une prise continue en public',
        'Séances acoustiques en cabine d’enregistrement et coulisses de tournée',
      ],
      discoveryTips: [
        'Filtrez entre tendances danse et chant pop pour trouver chorégraphes ou chanteurs.',
        'Consultez Comédie & Divertissement pour découvrir également des artistes de beatbox.',
      ],
      faqs: [
        {
          question: 'Quels créateurs figurent en Danse & Musique ?',
          answer:
            'Danseurs et chorégraphes (@charlidamelio, @michael.le, @addisonre) ainsi que chanteuses pop (@bellapoarch, @dixiedamelio).',
        },
        {
          question: 'Comment voir les chorégraphies sans compte TikTok ?',
          answer:
            'Ouvrez n’importe quelle carte pour lire les vidéos publiques dans votre navigateur.',
        },
        {
          question: 'Quelle est la base de tri de cette liste ?',
          answer:
            'Les créateurs sont triés par défaut selon les abonnés de l’instantané du 28 novembre 2026.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'Créateurs Beauté & Mode sur TikTok : Maquillage & Soins',
      metaDesc:
        'Parcourez des profils publics beauté et mode sur TikTok : tests de tenue, analyse d’ingrédients skincare, SFX et stylisme.',
      introduction:
        'La rubrique Beauté & Mode rassemble maquilleurs, spécialistes des soins de la peau, artistes d’illusions faciales et stylistes. Filtrez par thème entre essais cosmétiques, décryptage d’actifs ou stylisme éditorial.',
      contentFormats: [
        'Tests longue durée de fonds de teint sous éclairage neutre en gros plan',
        'Explications accessibles d’actifs cosmétiques et routines quotidiennes douces',
        'Peintures faciales 3D en illusion d’optique filmées en accéléré',
        'Défis de stylisme haute couture axés sur coupes et superpositions',
      ],
      discoveryTips: [
        'Choisissez Ingrédients skincare pour cibler les explications scientifiques de soins.',
        'Vérifiez le pays et le @pseudo avant d’ouvrir les profils publics.',
      ],
      faqs: [
        {
          question: 'Quels domaines sont représentés en Beauté & Mode ?',
          answer:
            'Tests maquillage (@mikaylanogueira), art éditorial (@jamescharles), soins de la peau (@hyram), illusions 3D (@abbyroberts) et stylisme (@wisdomkaye).',
        },
        {
          question: 'Puis-je parcourir ces profils sans laisser de trace ?',
          answer:
            'Oui, l’accès public via le navigateur fonctionne sans compte TikTok.',
        },
        {
          question: 'Comment comparer les créateurs de la catégorie ?',
          answer:
            'Utilisez les filtres par thème ou le tableau récapitulatif basé sur l’instantané du 28 novembre 2026.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'Créateurs Éducation & Science sur TikTok : Espace & Labo',
      metaDesc:
        'Découvrez des vulgarisateurs scientifiques et STEM publics sur TikTok : biologie, chimie, télescopes spatiaux et physique sans compte.',
      introduction:
        'La catégorie Éducation & Science met en avant des vulgarisateurs, ingénieurs et chimistes qui expliquent la biologie, les découvertes spatiales, les réactions de laboratoire et les principes physiques en formats courts clairs.',
      contentFormats: [
        'Réponses sur fond vert à des questions scientifiques du public',
        'Visites commentées de clichés récents de télescopes spatiaux',
        'Réactions de chimie en verrerie de laboratoire filmées en macro',
        'Prototypes d’ingénierie filmés au ralenti et expériences de table',
      ],
      discoveryTips: [
        'Filtrez par thème entre télescopes spatiaux, chimie et ingénierie.',
        'Explorez aussi Tech & IA pour les tests matériels et démonstrations techniques.',
      ],
      faqs: [
        {
          question: 'Quelles disciplines STEM apparaissent ici ?',
          answer:
            'Biologie et astronomie (@hankgreen), ingénierie (@markrober), chimie de labo (@nilered), astrophysique (@astro_alexandra) et physique/climat (@billnye).',
        },
        {
          question: 'Les élèves peuvent-ils consulter ces fiches sans compte ?',
          answer:
            'Oui, chaque profil public s’affiche directement dans le navigateur sans inscription.',
        },
        {
          question: 'Comment vérifier l’identité officielle d’un vulgarisateur ?',
          answer:
            'Chaque fiche affiche le @pseudo exact, le statut vérifié et le lien vers le profil public.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'Créateurs Voyage & Lifestyle sur TikTok : Guides & Drone',
      metaDesc:
        'Explorez des profils voyage publics sur TikTok : récits culturels d’une minute, street food, plans drone et conseils voyage solo.',
      introduction:
        'La rubrique Voyage & Lifestyle réunit explorateurs, réalisateurs aériens et voyageurs documentant cultures locales, marchés de street food, survols drone et conseils pratiques pour voyager en solo.',
      contentFormats: [
        'Mini-documentaires de 60 secondes sur les cultures et artisans mondiaux',
        'Carnets de voyage par pays centrés sur les marchés et la cuisine de rue',
        'Transitions cinématographiques en drone FPV au-dessus de paysages naturels',
        'Guides pratiques de sécurité, bagages légers et itinéraires en solo',
      ],
      discoveryTips: [
        'Choisissez Voyage solo pour les conseils pratiques ou Cinéma drone pour l’inspiration visuelle.',
        'Consultez Cuisine & Gastronomie pour trouver davantage de créateurs de street food.',
      ],
      faqs: [
        {
          question: 'Quels formats de voyage sont représentés ici ?',
          answer:
            'Récits d’une minute (@nasdaily), carnets de pays (@drewbinsky), cinéma drone (@samkolder), rencontres spontanées (@yes_theory) et voyage solo (@lexie.limitless).',
        },
        {
          question: 'Puis-je filtrer les créateurs voyage par sujet ?',
          answer:
            'Oui, utilisez le sélecteur de thèmes ou la recherche textuelle ci-dessous.',
        },
        {
          question: 'Faut-il un compte pour consulter ces carnets de voyage ?',
          answer:
            'Non, chaque profil public s’ouvre directement dans votre navigateur sans connexion.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'Comptes Animaux & Compagnie sur TikTok : Chiens & Chats',
      metaDesc:
        'Parcourez les profils publics animaux sur TikTok : chat cuisinier miniature, dégustations de Golden Retriever, tours canins et sauvetages.',
      introduction:
        'La catégorie Animaux & Compagnie présente des comptes publics familiaux mettant en scène un chat dans une cuisine miniature, des tests de friandises de Golden Retriever, des tours d’agilité et des histoires d’adoption.',
      contentFormats: [
        'Recettes et bricolages en cuisine miniature joués par un chat expressif',
        'Dégustations sûres de chien commentées par des sous-titres humoristiques',
        'Numéros d’agilité canins, déguisements et parodies douillettes',
        'Témoignages quotidiens célébrant l’adoption responsable en refuge',
      ],
      discoveryTips: [
        'Filtrez par thème pour distinguer rapidement comptes de chats et de chiens.',
        'Tous les profils s’ouvrent sans application ni connexion dans un cadre familial.',
      ],
      faqs: [
        {
          question: 'Quels comptes d’animaux figurent dans cet annuaire ?',
          answer:
            'La sélection comprend @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug et @nala_cat.',
        },
        {
          question: 'Les familles peuvent-elles regarder ces clips sans inscription ?',
          answer:
            'Oui, chaque profil public se charge directement dans le navigateur sans compte.',
        },
        {
          question: 'Comment la liste est-elle ordonnée ?',
          answer:
            'Par défaut selon l’instantané du 28 novembre 2026 en abonnés décroissants, avec tri alternatif par j’aime ou nom.',
        },
      ],
    },
  },
  es: {
    comedy: {
      metaTitle: 'Creadores de Comedia en TikTok: Perfiles Públicos',
      metaDesc:
        'Explora perfiles públicos de comedia en TikTok: humor mudo, ilusiones visuales, beatbox y personajes sin iniciar sesión.',
      introduction:
        'Este directorio reúne creadores públicos de TikTok dedicados a reacciones mudas, ilusiones visuales de edición, comedia multipersonaje y percusión vocal. Filtra por tema o país y abre cualquier perfil sin cuenta.',
      contentFormats: [
        'Reacciones silenciosas comparando trucos complicados con soluciones simples',
        'Cortos de ilusiones ópticas y cortes exactos en toma continua',
        'Diálogos familiares interpretados con varios personajes por una sola actriz',
        'Rutinas de beatbox en estudio y parodias musicales con ritmo',
      ],
      discoveryTips: [
        'Usa las etiquetas de tema para separar humor visual silencioso de comedia hablada.',
        'Abre cualquier perfil para consultar publicaciones públicas recientes sin registro.',
      ],
      faqs: [
        {
          question: '¿Qué estilos de comedia aparecen en esta categoría?',
          answer:
            'Incluye humor mudo (@khaby.lame), ilusiones ópticas (@zachking), multipersonajes (@kallmekris), beatbox (@spencerx), grandes retos (@mrbeast) y comedia musical (@jasonderulo).',
        },
        {
          question: '¿Cómo se ordenan los creadores de comedia aquí?',
          answer:
            'Por defecto de mayor a menor según seguidores de referencia del 28 de noviembre de 2026, con opción de ordenar por me gusta o nombre.',
        },
        {
          question: '¿Puedo ver estos perfiles de humor sin cuenta de TikTok?',
          answer:
            'Sí, cada tarjeta abre la ficha pública en tu navegador sin necesidad de iniciar sesión.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'Creadores de Cocina en TikTok: Chefs y Recetas',
      metaDesc:
        'Explora cuentas públicas de comida y cocina en TikTok: recetas ASMR, pasta italiana, parrilladas y platos de cine sin cuenta.',
      introduction:
        'El directorio de Comida y Cocina agrupa chefs y creadores culinarios públicos con recetas rápidas ASMR, pasta fresca italiana, cocina turca a la brasa y platos recreados del cine. Filtra por país o técnica para encontrar recetas claras.',
      contentFormats: [
        'Planos cenitales ASMR enfocados en frituras crujientes sin narración',
        'Dúos de chefs profesionales evaluando recetas caseras virales',
        'Recreaciones rápidas de platos famosos de películas y series animadas',
        'Pasta artesanal paso a paso y versiones caseras de comida rápida',
      ],
      discoveryTips: [
        'Elige Cocina ASMR si prefieres preparaciones visuales directas sin diálogo.',
        'Usa el filtro de país para explorar estilos culinarios de Italia, Japón, Turquía o EE. UU.',
      ],
      faqs: [
        {
          question: '¿Qué formatos culinarios reúne esta categoría?',
          answer:
            'Abarca parrilladas abiertas (@cznburak), ASMR crujiente (@bayashi.tiktok), críticas de chef (@gordonramsayofficial), recetas de cine (@albert_cancook), pasta italiana (@the_pastaqueen) y cocina mejorada en casa (@joshuaweissman).',
        },
        {
          question: '¿Los datos de las tarjetas culinarias son en tiempo real?',
          answer:
            'Las tarjetas muestran la captura de referencia del 28 de noviembre de 2026; al abrir un perfil puedes consultar cifras actuales en vivo.',
        },
        {
          question: '¿Necesito instalar la app para ver perfiles de cocina?',
          answer:
            'No, todos los perfiles públicos se cargan directamente en el navegador.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'Creadores de Tecnología e IA en TikTok: Reseñas y PC',
      metaDesc:
        'Descubre perfiles públicos de tecnología en TikTok: pruebas de cámaras móviles, montajes de PC, gadgets y estudios sin cuenta.',
      introduction:
        'Esta sección agrupa analistas tecnológicos y constructores de hardware que publican comparativas ciegas de cámara móvil, pruebas de batería, montajes de PC personalizados y recorridos por estudios de edición.',
      contentFormats: [
        'Comparativas lado a lado de fotografía móvil, color y modo nocturno',
        'Pruebas prácticas de autonomía, brillo de pantalla y procesadores',
        'Montajes de PC con refrigeración líquida y análisis de componentes',
        'Desempaquetados de Apple y organización de escritorios para creadores',
      ],
      discoveryTips: [
        'Filtra por temas como Comparativas cámara o Montaje de PC según tu interés.',
        'Comprueba el distintivo verificado y el @usuario exacto antes de compartir.',
      ],
      faqs: [
        {
          question: '¿Qué creadores tecnológicos figuran en este directorio?',
          answer:
            'Reúne reseñas de estudio (@mkbhd), duelos de cámara (@supersaf), gadgets curiosos (@mrwhosetheboss), ecosistema Apple (@ijustine) y hardware PC (@linustech).',
        },
        {
          question: '¿Cómo verifico que un perfil tecnológico es oficial?',
          answer:
            'Revisa la insignia de verificación, la ortografía del @usuario y abre su perfil para ver sus publicaciones públicas.',
        },
        {
          question: '¿Puedo revisar la tasa de interacción de un creador tech?',
          answer:
            'Sí, introduce su @usuario en nuestra herramienta de Analítica de Perfiles.',
        },
      ],
    },
    gaming: {
      metaTitle: 'Creadores de Gaming y Esports en TikTok: Streamers',
      metaDesc:
        'Explora perfiles públicos de gaming en TikTok: jugadas battle royale, guías de mapas, humor FPS y directos variados sin registro.',
      introduction:
        'Gaming y Esports reúne streamers y jugadores competitivos que publican cierres de partidas a 60 fps, análisis tácticos de mapas, speedruns y momentos divertidos en escuadrón.',
      contentFormats: [
        'Jugadas decisivas de battle royale capturadas de transmisiones en vivo',
        'Repeticiones anotadas explicando cambios de mapa y armas de temporada',
        'Reacciones de webcam con subtítulos en partidas cooperativas',
        'Demostraciones de puntería precisa y retos de velocidad',
      ],
      discoveryTips: [
        'Usa los filtros para separar guías tácticas de momentos humorísticos en directo.',
        'Abre cualquier perfil para ver clips públicos sin iniciar sesión en plataformas de streaming.',
      ],
      faqs: [
        {
          question: '¿Qué cuentas de videojuegos incluye esta categoría?',
          answer:
            'Streamers de battle royale (@ninja, @tfue), estrategia de mapas (@sypherpk), humor de escuadrón FPS (@timthetatman) y variedad (@pokimane).',
        },
        {
          question: '¿Se requiere cuenta para ver estos perfiles gamer?',
          answer:
            'No, cada ficha pública abre directamente en tu navegador sin registro.',
        },
        {
          question: '¿Qué fecha tienen los conteos mostrados en la lista?',
          answer:
            'Corresponden al registro de referencia del 28 de noviembre de 2026; cada ficha individual consulta datos públicos actuales.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'Creadores de Fitness en TikTok: Calistenia y Gimnasio',
      metaDesc:
        'Descubre perfiles públicos de fitness en TikTok: calistenia por niveles, fuerza en gimnasio, movilidad y acrobacias sin cuenta.',
      introduction:
        'La categoría Fitness y Deportes reúne entrenadores y atletas públicos con progresiones accesibles con peso corporal, calistenia en parque, técnica de gimnasio con humor y preparación de culturismo.',
      contentFormats: [
        'Progresiones suaves desde flexiones en pared pensadas para principiantes',
        'Circuitos de calistenia con temporizador y cámara lenta técnica',
        'Demostraciones de fuerza en sala de pesas con humor cotidiano',
        'Acrobacias al aire libre y rutinas clásicas de hipertrofia',
      ],
      discoveryTips: [
        'Busca la etiqueta Fitness inicial si prefieres entrenar en casa sin máquinas.',
        'Compara distintos estilos de entrenamiento antes de abrir el perfil completo.',
      ],
      faqs: [
        {
          question: '¿Hay entrenadores para principiantes en esta categoría?',
          answer:
            'Sí, @hybridcalisthenics enseña progresiones adaptables desde cero, junto a @chris_heria, @demibagby, @leanbeefpatty y @cbum.',
        },
        {
          question: '¿Puedo ver rutinas públicas sin descargar la app?',
          answer:
            'Sí, cada perfil se abre directamente en el navegador móvil o de escritorio.',
        },
        {
          question: '¿Queda registro de mi visita al perfil?',
          answer:
            'No, al consultar perfiles públicos sin cuenta no se envía aviso al creador.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'Creadores de Baile y Música en TikTok: Coreografías',
      metaDesc:
        'Explora perfiles públicos de baile y música en TikTok: coreografías sincronizadas, adelantos pop y sesiones vocales sin login.',
      introduction:
        'Baile y Música agrupa coreógrafos, bailarines urbanos y cantantes pop. Compara fichas públicas, filtra por especialidad y accede directamente a rutinas y adelantos de estudio sin cuenta.',
      contentFormats: [
        'Coreografías individuales nítidas al ritmo de éxitos pop y urbanos',
        'Sincronizaciones faciales estabilizadas y adelantos de sencillos pop',
        'Bailes grupales en una sola toma con seguimiento fluido de cámara',
        'Sesiones acústicas en cabina de estudio y ensayos de gira',
      ],
      discoveryTips: [
        'Filtra entre Tendencias de baile y Sencillos pop según lo que busques.',
        'Visita Comedia y Entretenimiento para descubrir artistas de beatbox vocal.',
      ],
      faqs: [
        {
          question: '¿Quiénes integran el directorio de Baile y Música?',
          answer:
            'Bailarines y coreógrafos (@charlidamelio, @michael.le, @addisonre) junto a intérpretes pop (@bellapoarch, @dixiedamelio).',
        },
        {
          question: '¿Se pueden ver los bailes sin tener cuenta en TikTok?',
          answer:
            'Sí, abre cualquier perfil para ver sus publicaciones públicas en el navegador.',
        },
        {
          question: '¿Cómo se ordena la lista de baile y música?',
          answer:
            'De forma predeterminada por seguidores de la captura del 28 de noviembre de 2026.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'Creadores de Belleza y Moda en TikTok: Maquillaje y Piel',
      metaDesc:
        'Explora perfiles públicos de belleza y moda en TikTok: pruebas de bases, ingredientes faciales, ilusiones 3D y estilismo.',
      introduction:
        'Belleza y Moda presenta maquilladores, divulgadores de cuidado facial, artistas de pintura ilusoria y estilistas de pasarela. Filtra entre reseñas detalladas de cosméticos, ingredientes activos o retos de vestuario.',
      contentFormats: [
        'Pruebas de duración de bases con aro de luz mostrando textura real',
        'Explicaciones claras de ingredientes como niacinamida y ácido salicílico',
        'Pintura facial con ilusiones ópticas 3D en cámara rápida',
        'Retos de estilismo editorial centrados en siluetas y proporciones',
      ],
      discoveryTips: [
        'Usa el filtro Ingredientes piel para encontrar educación cosmética práctica.',
        'Revisa país y verificación oficial antes de abrir cada perfil.',
      ],
      faqs: [
        {
          question: '¿Qué temas cubre la categoría Belleza y Moda?',
          answer:
            'Pruebas de duración (@mikaylanogueira), sombras artísticas (@jamescharles), cuidado facial (@hyram), pintura ilusoria 3D (@abbyroberts) y moda (@wisdomkaye).',
        },
        {
          question: '¿Es anónimo consultar estos perfiles de belleza?',
          answer:
            'Sí, el acceso web público funciona sin cuenta y sin avisos de visita.',
        },
        {
          question: '¿Puedo ordenar las cuentas por nombre o seguidores?',
          answer:
            'Sí, utiliza el selector de orden sobre las tarjetas de creadores.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'Creadores de Educación y Ciencia en TikTok: STEM',
      metaDesc:
        'Descubre perfiles públicos de ciencia y educación en TikTok: biología, química de laboratorio, astronomía y física sin registro.',
      introduction:
        'Educación y Ciencia destaca divulgadores STEM, ingenieros y químicos que explican astronomía, preguntas de biología, experimentos de física de mesa y reacciones químicas en cápsulas breves y claras.',
      contentFormats: [
        'Respuestas con pantalla verde sobre biología, fauna y astronomía',
        'Recorridos guiados por nuevas imágenes de telescopios espaciales',
        'Reacciones químicas en laboratorio con enfoque en seguridad',
        'Construcciones de ingeniería en cámara lenta y física práctica',
      ],
      discoveryTips: [
        'Filtra por etiquetas como Telescopios espaciales o Experimentos química.',
        'Combina esta categoría con Tecnología e IA para ver pruebas de hardware.',
      ],
      faqs: [
        {
          question: '¿Qué áreas científicas se incluyen en este directorio?',
          answer:
            'Biología y curiosidad (@hankgreen), ingeniería mecánica (@markrober), química de laboratorio (@nilered), astrofísica (@astro_alexandra) y física/clima (@billnye).',
        },
        {
          question: '¿Pueden estudiantes consultar estos perfiles sin cuenta?',
          answer:
            'Sí, cualquier perfil público carga directamente en navegadores escolares o domésticos sin iniciar sesión.',
        },
        {
          question: '¿Los perfiles listados corresponden a cuentas verificadas?',
          answer:
            'Sí, cada entrada incluye el @usuario exacto, estado de verificación y ficha pública.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'Creadores de Viajes en TikTok: Guías, Rutas y Drones',
      metaDesc:
        'Explora perfiles públicos de viajes en TikTok: historias globales de un minuto, comida callejera, drones y rutas en solitario.',
      introduction:
        'Viajes y Estilo de Vida reúne viajeros, cineastas con dron y documentalistas que comparten recorridos por mercados locales, historias culturales de un minuto y consejos prácticos para viajar en solitario.',
      contentFormats: [
        'Minidocumentales de 60 segundos sobre tradiciones e innovadores locales',
        'Diarios país por país con mercados populares y comida callejera',
        'Planos cinematográficos verticales con drones FPV y paisajes naturales',
        'Guías de planificación, seguridad y equipaje ligero para viajar solo',
      ],
      discoveryTips: [
        'Filtra entre Viaje en solitario para consejos logísticos o Drones para cine de paisaje.',
        'Explora Comida y Cocina para descubrir más guías gastronómicas.',
      ],
      faqs: [
        {
          question: '¿Qué enfoques de viaje se muestran aquí?',
          answer:
            'Historias globales (@nasdaily), diarios por país (@drewbinsky), cine con dron (@samkolder), aventuras humanas (@yes_theory) y guías en solitario (@lexie.limitless).',
        },
        {
          question: '¿Puedo buscar creadores de viajes por tema?',
          answer:
            'Sí, utiliza la barra de filtro o las etiquetas de temas en el explorador.',
        },
        {
          question: '¿Necesito cuenta de TikTok para ver estas guías?',
          answer:
            'No, cada ficha pública se abre directamente en tu navegador.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'Cuentas de Mascotas en TikTok: Perros, Gatos y Rescates',
      metaDesc:
        'Explora cuentas públicas de mascotas en TikTok: gato cocinero en miniatura, pruebas de sabor caninas, trucos y adopción.',
      introduction:
        'Mascotas y Animales reúne cuentas familiares de perros y gatos populares por sus escenas de cocina en miniatura, pruebas de premios con subtítulos cómicos, trucos de agilidad e historias de adopción responsable.',
      contentFormats: [
        'Recetas en cocina miniatura protagonizadas por un gato expresivo',
        'Pruebas de sabor seguras de Golden Retriever con pensamientos subtitulados',
        'Trucos ágiles de pomerania, disfraces y parodias tranquilas',
        'Momentos cotidianos que apoyan la adopción en refugios',
      ],
      discoveryTips: [
        'Usa las etiquetas para separar rápidamente contenido de gatos, perros o rescate.',
        'Todos los perfiles públicos se ven en el navegador sin registro.',
      ],
      faqs: [
        {
          question: '¿Qué cuentas de animales forman parte de este directorio?',
          answer:
            'Incluye a @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug y @nala_cat.',
        },
        {
          question: '¿Es seguro y sin registro ver estos clips familiares?',
          answer:
            'Sí, los perfiles públicos cargan directamente en el navegador sin pedir cuenta.',
        },
        {
          question: '¿Cómo se ordenan las cuentas de mascotas?',
          answer:
            'Por defecto según seguidores de la captura del 28 de noviembre de 2026, con opción de ordenar por me gusta o nombre.',
        },
      ],
    },
  },
  de: {
    comedy: {
      metaTitle: 'Comedy- & Unterhaltungs-Creator auf TikTok im Überblick',
      metaDesc:
        'Entdecke öffentliche Comedy-Profile auf TikTok: stumme Reaktionen, optische Illusionen, Beatboxing und Mehrrollen-Sketche ohne Konto.',
      introduction:
        'Diese Kategorie bündelt öffentliche TikTok-Creator aus den Bereichen stumme Reaktions-Sketche, Match-Cut-Illusionen, Mehrrollen-Comedy und Vocal-Beatboxing. Filtere nach Land oder Thema und öffne jedes Profil ohne Login.',
      contentFormats: [
        'Wortlose Reaktions-Stitches zu überkomplizierten Internet-Lifehacks',
        'Nahtlose Perspektiv- und Schnitt-Illusionen in einer durchgehenden Einstellung',
        'Sketche einer Darstellerin mit schnellen Wechseln zwischen mehreren Figuren',
        'Beatbox-Studiosessions und musikalische Comedy-Clips',
      ],
      discoveryTips: [
        'Nutze die Themen-Filter, um wortlose visuelle Comedy von Dialog-Sketchen zu trennen.',
        'Öffne jedes Profil direkt im Browser für aktuelle Beiträge ohne Anmeldung.',
      ],
      faqs: [
        {
          question: 'Welche Comedy-Formate sind in diesem Verzeichnis vertreten?',
          answer:
            'Vertreten sind stumme Reaktionen (@khaby.lame), optische Illusionen (@zachking), Figuren-Comedy (@kallmekris), Beatboxing (@spencerx), Challenge-Clips (@mrbeast) und Musik-Sketche (@jasonderulo).',
        },
        {
          question: 'Wonach sind die Comedy-Profile sortiert?',
          answer:
            'Standardmäßig absteigend nach Referenz-Followerzahl vom 28. November 2026; alternativ nach Likes oder Name.',
        },
        {
          question: 'Kann ich diese Comedy-Profile ohne TikTok-Konto ansehen?',
          answer:
            'Ja, jeder Link öffnet die öffentliche Profilansicht direkt im Browser ohne Anmeldung.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'Food- & Koch-Creator auf TikTok: Rezepte & Köche',
      metaDesc:
        'Durchsuche öffentliche Food-Profile auf TikTok: ASMR-Kochen, italienische Pasta, Filmrezepte und offenes Feuer ohne Konto.',
      introduction:
        'Das Food- & Kochen-Verzeichnis listet öffentliche Köche und Rezept-Creator aus den Bereichen ASMR-Küche, handgemachte italienische Pasta, türkische Großgerichte und Filmrezepte. Filtere nach Land oder Kochstil.',
      contentFormats: [
        'Nahe ASMR-Küchenaufnahmen mit knusprigen Bratgeräuschen ohne Sprache',
        'Split-Screen-Kritiken von Profiköchen zu kreativen Hobbyrezepten',
        'Schnell geschnittene Nachbauten berühmter Gerichte aus Filmen',
        'Frische Pasta-Technik und hausgemachte Varianten bekannter Snacks',
      ],
      discoveryTips: [
        'Wähle ASMR-Kochen für rein visuelle Zubereitung ohne Kommentarton.',
        'Nutze den Länderfilter für italienische, japanische, türkische oder US-Küche.',
      ],
      faqs: [
        {
          question: 'Welche Kochstile deckt diese Kategorie ab?',
          answer:
            'Großes Grillen (@cznburak), schnelles ASMR (@bayashi.tiktok), Chef-Duette (@gordonramsayofficial), Filmrezepte (@albert_cancook), Pasta (@the_pastaqueen) und Hausmannskost-Upgrades (@joshuaweissman).',
        },
        {
          question: 'Sind die Zahlen auf den Karten Live-Werte?',
          answer:
            'Die Karten zeigen den Referenzstand vom 28. November 2026; die Profilseite lädt aktuelle öffentliche Werte.',
        },
        {
          question: 'Brauche ich die TikTok-App für diese Kochprofile?',
          answer:
            'Nein, alle öffentlichen Profile lassen sich direkt im Browser öffnen.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'Tech- & KI-Creator auf TikTok: Hardware & Kameras',
      metaDesc:
        'Entdecke öffentliche Tech-Profile auf TikTok: Smartphone-Kameratests, PC-Builds, Studiotechnik und Gadget-Checks ohne Login.',
      introduction:
        'Der Bereich Technik & KI vereint Hardware-Tester und PC-Bastler mit blinden Smartphone-Kameravergleichen, Akkutests, wassergekühlten PC-Systemen und Einblicken in Arbeitsplätze.',
      contentFormats: [
        'Direkte Kameravergleiche zu Nachtaufnahmen, Zoom und Farbtreue',
        'Laufzeit-, Displayhelligkeits- und Leistungs-Tests aktueller Smartphones',
        'Maßgeschneiderte PC-Builds, Serverprojekte und Hardware-Teardowns',
        'Apple-Unboxings und Rundgänge durch Mehrkamera-Schreibtische',
      ],
      discoveryTips: [
        'Filtere nach Kameravergleichen oder PC-Bau je nach Interessengebiet.',
        'Prüfe Verifizierungsabzeichen und exaktes @Handle vor dem Teilen.',
      ],
      faqs: [
        {
          question: 'Welche Tech-Kanäle sind in diesem Bereich gelistet?',
          answer:
            'Studio-Reviews (@mkbhd), Kamera-Duelle (@supersaf), kuriose Gadgets (@mrwhosetheboss), Apple-Technik (@ijustine) und PC-Hardware (@linustech).',
        },
        {
          question: 'Wie erkenne ich echte Tech-Accounts?',
          answer:
            'Achte auf die exakte Schreibweise des @Handles, den Verifizierungsstatus und aktuelle Clips auf der Profilseite.',
        },
        {
          question: 'Kann ich Engagement-Werte eines Tech-Creators prüfen?',
          answer:
            'Ja, über unser Tool Profil-Analytik lassen sich öffentliche Durchschnittswerte berechnen.',
        },
      ],
    },
    gaming: {
      metaTitle: 'Gaming- & Esports-Creator auf TikTok: Streamer & Clips',
      metaDesc:
        'Durchsuche öffentliche Gaming-Profile auf TikTok: Battle-Royale-Szenen, Karten-Guides, FPS-Humor und Variety-Streams ohne Konto.',
      introduction:
        'Gaming & Esports bündelt öffentliche Streamer und Wettkampfspieler mit flüssigen 60fps-Spielhighlights, taktischen Kartenanalysen, Speedruns und unterhaltsamen Team-Szenen.',
      contentFormats: [
        'Entscheidende Endspiel-Momente aus Live-Übertragungen',
        'Kommentierte Replays zu Saison-Karten und Waffenänderungen',
        'Facecam-Reaktionen mit Untertiteln aus Koop-Runden',
        'Präzise Shooter-Mechanik und schnelle Speedruns',
      ],
      discoveryTips: [
        'Trenne über die Themen-Tags Taktik-Analysen von lockerem Team-Humor.',
        'Öffne jedes Profil direkt im Browser ohne Login bei einer Streaming-Plattform.',
      ],
      faqs: [
        {
          question: 'Welche Gaming-Profile gehören zu dieser Kategorie?',
          answer:
            'Battle-Royale-Streamer (@ninja, @tfue), Taktik-Guides (@sypherpk), FPS-Humor (@timthetatman) und Variety-Gaming (@pokimane).',
        },
        {
          question: 'Ist zum Ansehen der Gamer-Profile ein Konto erforderlich?',
          answer:
            'Nein, jedes öffentliche Profil öffnet frei im Browser.',
        },
        {
          question: 'Wie aktuell sind die Kennzahlen im Verzeichnis?',
          answer:
            'Sie entsprechen dem Referenzstand vom 28. November 2026; Live-Werte ruft die jeweilige Profilseite ab.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'Fitness- & Sport-Creator auf TikTok: Calisthenics & Gym',
      metaDesc:
        'Entdecke öffentliche Fitness-Profile auf TikTok: Anfänger-Calisthenics, Krafttechnik, Mobilität und Akrobatik ohne Anmeldung.',
      introduction:
        'Fitness & Sport versammelt öffentliche Trainer und Athleten mit stufenweisen Eigengewichtsübungen für Einsteiger, Street-Workout-Tutorials, Kraftübungen mit Gym-Humor und Bodybuilding-Splits.',
      contentFormats: [
        'Sanfte Eigengewichts-Regressionen von Wandliegestützen bis zur vollen Übung',
        'Outdoor-Calisthenics mit eingeblendeten Timern und Zeitlupen',
        'Saubere Technik-Demos im Fitnessstudio kombiniert mit trockenem Humor',
        'Akrobatische Outdoor-Stunts und klassische Bodybuilding-Vorbereitung',
      ],
      discoveryTips: [
        'Achte auf Anfänger-Fitness für gerätefreie Übungen zu Hause.',
        'Vergleiche ruhige Coaching-Erklärungen mit schnellen Workout-Clips.',
      ],
      faqs: [
        {
          question: 'Gibt es anfängerfreundliche Fitness-Creator in dieser Liste?',
          answer:
            'Ja, @hybridcalisthenics richtet sich gezielt an Einsteiger, ergänzt durch @chris_heria, @demibagby, @leanbeefpatty und @cbum.',
        },
        {
          question: 'Kann ich Trainingsprofile ohne App ansehen?',
          answer:
            'Ja, alle öffentlichen Profile laden direkt im Smartphone- oder Desktop-Browser.',
        },
        {
          question: 'Erhalten Trainer eine Meldung über meinen Besuch?',
          answer:
            'Nein, beim öffentlichen Ansehen ohne Anmeldung wird kein Besucherprofil übermittelt.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'Tanz- & Musik-Creator auf TikTok: Choreo & Gesang',
      metaDesc:
        'Erkunde öffentliche Tanz- und Musikprofile auf TikTok: synchrone Choreografien, Gesangsclips und Gruppen-Tänze ohne Konto.',
      introduction:
        'Tanz & Musik verbindet Choreografen, Tanzgruppen und Popsänger. Vergleiche Profilbeschreibungen, filtere nach Stilrichtung und öffne jedes öffentliche Profil ohne Login.',
      contentFormats: [
        'Rhythmische Solo-Choreografien zu aktuellen Pop- und Hip-Hop-Tracks',
        'Stabilisiert gefilmte Lip-Sync-Clips und Single-Vorschauen',
        'Ein-Take-Gruppentänze im öffentlichen Raum mit flüssiger Kameraführung',
        'Gesangsproben im Tonstudio und Tour-Einblicke',
      ],
      discoveryTips: [
        'Filtere nach Tanztrends oder Pop-Singles je nach Schwerpunkt.',
        'Sieh auch bei Comedy & Unterhaltung für Beatbox-Künstler vorbei.',
      ],
      faqs: [
        {
          question: 'Welche Creator sind in Tanz & Musik gelistet?',
          answer:
            'Choreografen und Tänzer (@charlidamelio, @michael.le, @addisonre) sowie Popsängerinnen (@bellapoarch, @dixiedamelio).',
        },
        {
          question: 'Brauche ich ein TikTok-Konto zum Ansehen der Tänze?',
          answer:
            'Nein, jede Profilkarte führt direkt zur öffentlichen Browser-Ansicht.',
        },
        {
          question: 'Worauf basiert die Standardsortierung?',
          answer:
            'Auf der absteigenden Followerzahl aus dem Referenzstand vom 28. November 2026.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'Beauty- & Mode-Creator auf TikTok: Make-up & Pflege',
      metaDesc:
        'Durchsuche öffentliche Beauty- und Modeprofile auf TikTok: Foundation-Tests, Wirkstoff-Checks, 3D-Facepaint und Styling.',
      introduction:
        'Beauty & Mode präsentiert Make-up-Artists, Hautpflege-Spezialisten, 3D-Illusionskünstler und Fashion-Stylisten. Filtere gezielt nach Produkttests, Inhaltsstoff-Wissen oder Laufsteg-Styling.',
      contentFormats: [
        'Tragetests von Foundations im Ringlicht mit Fokus auf reale Hauttextur',
        'Verständliche Checks kosmetischer Wirkstoffe und günstiger Routinen',
        'Zeitraffer-Gesichtsbemalung mit dreidimensionalen optischen Täuschungen',
        'High-Fashion-Outfit-Challenges zu Themen und Farbpaletten',
      ],
      discoveryTips: [
        'Nutze Inhaltsstoffe als Filter für sachliche Hautpflege-Erklärungen.',
        'Prüfe Land und Verifizierung direkt auf den Übersichts-Karten.',
      ],
      faqs: [
        {
          question: 'Welche Themen deckt Beauty & Mode ab?',
          answer:
            'Make-up-Tests (@mikaylanogueira), Editorial-Augen-Make-up (@jamescharles), Hautpflege (@hyram), 3D-Illusionen (@abbyroberts) und Styling (@wisdomkaye).',
        },
        {
          question: 'Kann ich Beauty-Profile anonym ansehen?',
          answer:
            'Ja, das Ansehen öffentlicher Profile erfordert keinen Login.',
        },
        {
          question: 'Lassen sich die Einträge nach Namen oder Likes sortieren?',
          answer:
            'Ja, über das Sortiermenü oberhalb der Profilkarten.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'Bildungs- & Wissenschafts-Creator auf TikTok: MINT',
      metaDesc:
        'Entdecke öffentliche MINT- und Wissensprofile auf TikTok: Biologie-Q&A, Laborchemie, Weltraumteleskope und Physik ohne Login.',
      introduction:
        'Bildung & Wissenschaft zeigt Wissenschaftskommunikatoren, Ingenieure und Chemiker, die Astronomie, Biologie-Fragen, Laborreaktionen und Physik-Versuche kurz und verständlich aufbereiten.',
      contentFormats: [
        'Greenscreen-Erklärungen zu neugierigen Alltagsfragen und Studien',
        'Geführte Rundgänge durch neue Aufnahmen von Weltraumteleskopen',
        'Makroaufnahmen chemischer Reaktionen im Labor mit Sicherheitshinweisen',
        'Zeitlupen-Ingenieurprojekte und anschauliche Tisch-Physik',
      ],
      discoveryTips: [
        'Filtere nach Weltraumteleskopen, Chemie-Experimenten oder Ingenieurbau.',
        'Ergänzend lohnt sich ein Blick in Technik & KI für Hardware-Analysen.',
      ],
      faqs: [
        {
          question: 'Welche Fachgebiete sind hier vertreten?',
          answer:
            'Biologie & All (@hankgreen), Ingenieurbau (@markrober), Laborchemie (@nilered), Astrophysik (@astro_alexandra) und Physik/Klima (@billnye).',
        },
        {
          question: 'Können Lernende diese Konten ohne Anmeldung öffnen?',
          answer:
            'Ja, alle verlinkten öffentlichen Profile öffnen im Browser ohne Registrierung.',
        },
        {
          question: 'Sind die aufgeführten Wissenschafts-Accounts verifiziert?',
          answer:
            'Ja, alle fünf kuratierten Profile tragen verifizierte Handles im Datensatz.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'Reise- & Lifestyle-Creator auf TikTok: Guides & Drohne',
      metaDesc:
        'Erkunde öffentliche Reiseprofile auf TikTok: 60-Sekunden-Kulturberichte, Streetfood-Tagebücher, Drohnenflüge und Soloreisen.',
      introduction:
        'Reise & Lifestyle versammelt Weltreisende und Filmemacher mit 60-Sekunden-Reportagen, lokalen Marktbesuchen, kinoreifen FPV-Drohnenübergängen und praktischen Tipps für sicheres Alleinreisen.',
      contentFormats: [
        'Ein-Minuten-Reportagen über lokale Kulturen und Initiativen',
        'Ländertagebücher mit Straßenmärkten und Begegnungen vor Ort',
        'Vertikale Drohnen-Kinematografie über Bergen, Küsten und Städten',
        'Praxisnahe Checklisten für Soloreisende zu Transit und leichtem Gepäck',
      ],
      discoveryTips: [
        'Wähle Soloreisen für Planungstipps oder Drohnenaufnahmen für visuelle Reiseclips.',
        'Kombiniere die Suche mit Essen & Kochen für internationale Streetfood-Creators.',
      ],
      faqs: [
        {
          question: 'Welche Reiseformate finden sich in dieser Kategorie?',
          answer:
            'Ein-Minuten-Stories (@nasdaily), Länderberichte (@drewbinsky), Drohnenfilme (@samkolder), spontane Begegnungen (@yes_theory) und Soloreisen (@lexie.limitless).',
        },
        {
          question: 'Kann ich innerhalb der Reisekategorie filtern?',
          answer:
            'Ja, nach Suchbegriff, Land oder Themen-Tag.',
        },
        {
          question: 'Brauche ich zum Durchstöbern ein TikTok-Konto?',
          answer:
            'Nein, jedes öffentliche Profil lässt sich direkt im Browser öffnen.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'Haustier- & Tier-Accounts auf TikTok: Hunde & Katzen',
      metaDesc:
        'Durchsuche öffentliche Haustier-Accounts auf TikTok: Miniatur-Katzenküche, Golden-Retriever-Tests, Tricks und Tierrettung.',
      introduction:
        'Tiere & Haustiere zeigt familienfreundliche Hunde- und Katzenprofile, darunter eine Katze in einer Miniaturküche, Geschmackstests mit humorvollen Untertiteln, kleine Agilitätstricks und Tierschutzgeschichten.',
      contentFormats: [
        'Miniatur-Kochsketche mit einer ruhigen Katze und winzigem Geschirr',
        'Geschmackstests eines Golden Retrievers mit witzigen Gedanken-Texten',
        'Kleine Hundetricks, Kostüme und gemütliche Alltags-Parodien',
        'Alltagseinblicke geretteter Katzen zur Förderung von Tierheim-Adoptionen',
      ],
      discoveryTips: [
        'Filtere über die Themen-Tags gezielt nach Katzen- oder Hundeprofilen.',
        'Alle Konten öffnen familienfreundlich direkt im Browser ohne App-Zwang.',
      ],
      faqs: [
        {
          question: 'Welche bekannten Tier-Accounts gehören hierher?',
          answer:
            'Im Verzeichnis stehen @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug und @nala_cat.',
        },
        {
          question: 'Können Familien diese Tierprofile ohne Login öffnen?',
          answer:
            'Ja, alle öffentlichen Tierprofile laden direkt im Webbrowser.',
        },
        {
          question: 'Nach welchem Kriterium sind die Tier-Accounts geordnet?',
          answer:
            'Standardmäßig nach dem Referenz-Followerstand vom 28. November 2026.',
        },
      ],
    },
  },
  ru: {
    comedy: {
      metaTitle: 'Авторы юмора и развлечений в TikTok: профили',
      metaDesc:
        'Открывайте публичные профили юмора в TikTok: немые реакции, оптические иллюзии, битбокс и многоролевые скетчи без входа.',
      introduction:
        'Раздел «Юмор и развлечения» объединяет публичных авторов TikTok с немыми реакциями на лайфхаки, иллюзиями монтажа, семейными скетчами с несколькими ролями и битбоксом. Фильтруйте по стране или теме и открывайте профили без аккаунта.',
      contentFormats: [
        'Немое сравнение запутанных интернет-лайфхаков и простых решений',
        'Оптические иллюзии и бесшовные монтажные склейки в одном дубле',
        'Сюжетные скетчи, где одна актриса играет всю семью',
        'Вокальный битбокс у студийного микрофона и музыкальные пародии',
      ],
      discoveryTips: [
        'Выбирайте тематические теги, чтобы отделить визуальную немую комедию от разговорных скетчей.',
        'Откройте страницу автора для проверки свежих открытых роликов без регистрации.',
      ],
      faqs: [
        {
          question: 'Какие направления юмора представлены в этой категории?',
          answer:
            'Немая комедия (@khaby.lame), видеофокусы (@zachking), комедия персонажей (@kallmekris), битбокс (@spencerx), челленджи (@mrbeast) и музыкальный юмор (@jasonderulo).',
        },
        {
          question: 'По какому принципу отсортированы авторы юмора?',
          answer:
            'По умолчанию по убыванию числа подписчиков на снимке от 28 ноября 2026 года, с возможностью сортировки по лайкам или имени.',
        },
        {
          question: 'Можно ли смотреть профили комиков без аккаунта TikTok?',
          answer:
            'Да, каждая карточка открывает публичный профиль в браузере без входа.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'Авторы еды и кулинарии в TikTok: шефы и рецепты',
      metaDesc:
        'Изучайте публичные кулинарные профили в TikTok: ASMR-готовка, итальянская паста, блюда из фильмов и открытый огонь без входа.',
      introduction:
        'Каталог «Еда и кулинария» собирает открытые профили шеф-поваров и авторов рецептов: от быстрой ASMR-готовки и турецких блюд на огне до домашней пасты и воссоздания еды из фильмов.',
      contentFormats: [
        'Крупные ASMR-планы сверху со звуком хрустящей корочки без речи',
        'Разделенный экран с оценкой домашних рецептов от известных шефов',
        'Быстрое приготовление культовых блюд из кино и мультфильмов',
        'Лепка свежей пасты и домашние версии популярного фастфуда',
      ],
      discoveryTips: [
        'Выберите тему ASMR готовка, если предпочитаете визуальные рецепты без слов.',
        'Фильтруйте по стране, чтобы сравнить кухни Италии, Японии, Турции и США.',
      ],
      faqs: [
        {
          question: 'Какие форматы готовки охватывает этот раздел?',
          answer:
            'Блюда на костре (@cznburak), ASMR-закуски (@bayashi.tiktok), дуэты шефа (@gordonramsayofficial), рецепты из кино (@albert_cancook), паста (@the_pastaqueen) и домашний фастфуд (@joshuaweissman).',
        },
        {
          question: 'Насколько актуальны цифры на карточках поваров?',
          answer:
            'Карточки отображают единый срез от 28 ноября 2026 года; актуальные цифры загружаются при открытии страницы профиля.',
        },
        {
          question: 'Нужно ли приложение TikTok для просмотра рецептов?',
          answer:
            'Нет, все публичные профили открываются прямо в браузере.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'Техно-авторы и обзоры в TikTok: смартфоны и ПК',
      metaDesc:
        'Публичные техно-профили TikTok: слепые тесты камер смартфонов, кастомные сборки ПК, гаджеты и рабочие места без аккаунта.',
      introduction:
        'В разделе «Технологии и ИИ» собраны обозреватели смартфонов и сборщики ПК, публикующие слепые сравнения камер, тесты автономности, обзоры редких гаджетов и разборы железа.',
      contentFormats: [
        'Слепые сравнения камер смартфонов по цвету и ночной съемке',
        'Тесты времени работы батареи, яркости дисплеев и скорости чипов',
        'Кастомные ПК с водяным охлаждением и лабораторные замеры',
        'Распаковки техники Apple и туры по монтажным столам',
      ],
      discoveryTips: [
        'Переключайте темы между тестами смартфонов и сборкой ПК.',
        'Сверяйте статус верификации и точное написание @ника перед переходом.',
      ],
      faqs: [
        {
          question: 'Какие техно-авторы есть в каталоге?',
          answer:
            'Студийные обзоры (@mkbhd), сравнения камер (@supersaf), необычные гаджеты (@mrwhosetheboss), экосистема Apple (@ijustine) и железо ПК (@linustech).',
        },
        {
          question: 'Как отличить официальный техно-аккаунт?',
          answer:
            'Проверьте галочку верификации, точный @ник и свежие публикации на странице профиля.',
        },
        {
          question: 'Можно ли оценить вовлеченность техно-блогера?',
          answer:
            'Да, укажите его @ник в инструменте Аналитика профиля.',
        },
      ],
    },
    gaming: {
      metaTitle: 'Игровые авторы и киберспорт в TikTok: стримеры',
      metaDesc:
        'Открытые игровые профили TikTok: моменты battle royale, разборы карт, командный FPS-юмор и стримы без регистрации.',
      introduction:
        'Раздел «Игры и киберспорт» представляет стримеров и соревновательных игроков, делящихся финалами матчей в 60 fps, тактическими разборами карт, спидранами и веселыми командными моментами.',
      contentFormats: [
        'Решающие столкновения в королевской битве из прямых эфиров',
        'Разборы сезонных обновлений карт, тайников и оружия',
        'Живые реакции с веб-камерой и субтитрами в кооперативных играх',
        'Точная стрельба и скоростные попытки спидранов',
      ],
      discoveryTips: [
        'Фильтруйте по темам, чтобы отделить тактические разборы от развлекательных нарезок.',
        'Открывайте профили без регистрации в игровых платформах.',
      ],
      faqs: [
        {
          question: 'Какие игровые профили включены в раздел?',
          answer:
            'Стримеры battle royale (@ninja, @tfue), разборы карт (@sypherpk), командный юмор FPS (@timthetatman) и разные игры (@pokimane).',
        },
        {
          question: 'Требуется ли вход для просмотра профилей игроков?',
          answer:
            'Нет, все публичные страницы открываются свободно в браузере.',
        },
        {
          question: 'Какая дата указана для статистики в списке?',
          answer:
            'Статистика соответствует снимку от 28 ноября 2026 года, а живые данные обновляются на странице профиля.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'Авторы фитнеса и спорта в TikTok: воркаут и зал',
      metaDesc:
        'Публичные фитнес-профили в TikTok: калистеника для начинающих, техника силовых тренировок, акробатика и бодибилдинг без входа.',
      introduction:
        'Категория «Фитнес и спорт» объединяет тренеров и атлетов, публикующих пошаговые упрощенные упражнения с весом тела, уличный воркаут, силовую технику с юмором и классический бодибилдинг.',
      contentFormats: [
        'Доступные шаги для новичков начиная с отжиманий от стены',
        'Уличный воркаут на площадках с таймерами и замедлением',
        'Силовые упражнения в зале в сочетании с легким юмором',
        'Пляжная акробатика и сплиты бодибилдинга',
      ],
      discoveryTips: [
        'Ищите тег Фитнес с нуля для домашних тренировок без оборудования.',
        'Сравнивайте подачу тренеров на страницах их профилей.',
      ],
      faqs: [
        {
          question: 'Есть ли в категории тренеры для начинающих?',
          answer:
            'Да, @hybridcalisthenics специализируется на плавных прогрессиях для новичков, наряду с @chris_heria, @demibagby, @leanbeefpatty и @cbum.',
        },
        {
          question: 'Можно ли смотреть видео тренировок без приложения?',
          answer:
            'Да, публичные ролики воспроизводятся прямо в браузере телефона или ПК.',
        },
        {
          question: 'Узнает ли автор о просмотре его профиля?',
          answer:
            'Нет, просмотр без авторизации не оставляет записей посетителей.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'Авторы танцев и музыки в TikTok: хореография',
      metaDesc:
        'Публичные профили танцев и музыки в TikTok: синхронная хореография, поп-тизеры и студийный вокал без аккаунта.',
      introduction:
        'Раздел «Танцы и музыка» объединяет хореографов, танцевальные команды и поп-исполнителей. Изучайте описания, сортируйте профили по снимку и открывайте публичные ленты без регистрации.',
      contentFormats: [
        'Четкие сольные связки под популярные поп- и хип-хоп-треки',
        'Стабилизированные крупные планы липсинка и анонсы песен',
        'Уличная командная хореография одним дублем в общественных местах',
        'Записи вокала в студии и закулисье концертных туров',
      ],
      discoveryTips: [
        'Фильтруйте по темам, чтобы найти танцоров или поп-вокалистов.',
        'Загляните в раздел «Юмор и развлечения», чтобы увидеть исполнителей битбокса.',
      ],
      faqs: [
        {
          question: 'Кто представлен в разделе танцев и музыки?',
          answer:
            'Танцоры и хореографы (@charlidamelio, @michael.le, @addisonre) и поп-исполнители (@bellapoarch, @dixiedamelio).',
        },
        {
          question: 'Нужен ли аккаунт TikTok для просмотра танцев?',
          answer:
            'Нет, каждая карточка ведет к открытой веб-странице профиля.',
        },
        {
          question: 'Как упорядочен список авторов?',
          answer:
            'По убыванию подписчиков на снимке от 28 ноября 2026 года.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'Авторы красоты и моды в TikTok: макияж и уход',
      metaDesc:
        'Публичные бьюти- и фэшн-профили в TikTok: тесты стойкости тона, разбор составов ухода за кожей и 3D-грим без входа.',
      introduction:
        'Раздел «Красота и мода» представляет визажистов, специалистов по составам косметики, мастеров 3D-иллюзий и стилистов. Фильтруйте по темам между обзорами тональных средств, уходом и образами.',
      contentFormats: [
        'Тесты стойкости косметики у кольцевой лампы без скрытия текстуры кожи',
        'Разборы активных компонентов средств и бюджетного ухода с SPF',
        'Ускоренные видео 3D-иллюзий на лице и художественного грима',
        'Модные челленджи по подбору комплектов высокой моды',
      ],
      discoveryTips: [
        'Выберите тему Составы косметики для обучающих разборов ухода.',
        'Сверяйте страну и галочку верификации на карточке перед открытием.',
      ],
      faqs: [
        {
          question: 'Какие направления есть в разделе красоты и моды?',
          answer:
            'Обзоры макияжа (@mikaylanogueira), арт-макияж (@jamescharles), составы ухода (@hyram), 3D-грим (@abbyroberts) и стилизация образов (@wisdomkaye).',
        },
        {
          question: 'Анонимен ли просмотр профилей визажистов?',
          answer:
            'Да, публичные страницы открываются без входа в аккаунт TikTok.',
        },
        {
          question: 'Можно ли сортировать список по имени или лайкам?',
          answer:
            'Да, используйте меню сортировки над карточками авторов.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'Авторы науки и образования в TikTok: физика и космос',
      metaDesc:
        'Публичные научные и образовательные профили TikTok: вопросы биологии, химические опыты, телескопы и физика без аккаунта.',
      introduction:
        'Категория «Образование и наука» знакомит с популяризаторами науки, инженерами и химиками, объясняющими биологию, снимки телескопов, лабораторные реакции и механику в коротких наглядных видео.',
      contentFormats: [
        'Ответы на вопросы зрителей по биологии и астрономии на зеленом фоне',
        'Экскурсии по новым фотографиям космических телескопов',
        'Макросъемка химических реакций в лаборатории с разбором техники безопасности',
        'Инженерные проекты в замедленной съемке и простые опыты по физике',
      ],
      discoveryTips: [
        'Фильтруйте по темам между космосом, химией и инженерными разработками.',
        'Смотрите также раздел «Технологии и ИИ» для обзоров электроники.',
      ],
      faqs: [
        {
          question: 'Какие научные области охвачены в разделе?',
          answer:
            'Биология и космос (@hankgreen), инженерия (@markrober), лабораторная химия (@nilered), астрофизика (@astro_alexandra) и наглядная физика (@billnye).',
        },
        {
          question: 'Могут ли школьники и студенты смотреть профили без аккаунта?',
          answer:
            'Да, все открытые профили работают прямо в браузере без регистрации.',
        },
        {
          question: 'Подтверждены ли аккаунты ученых в каталоге?',
          answer:
            'Да, все пять профилей имеют подтвержденный статус в справочнике.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'Авторы путешествий в TikTok: гиды и аэросъемка',
      metaDesc:
        'Открытые профили о путешествиях в TikTok: минутные истории стран, уличная еда, полеты на FPV-дронах и советы для соло-поездок.',
      introduction:
        'Раздел «Путешествия и стиль» собирает путешественников и режиссеров, публикующих минутные истории о странах, обзоры уличных рынков, кинематографичные кадры с дронов и советы для самостоятельных поездок.',
      contentFormats: [
        'Минутные мини-фильмы о локальных традициях и новаторах мира',
        'Путевые заметки по странам с акцентом на рынки и местную кухню',
        'Аэросъемка гор и побережий на FPV-дроны с плавными переходами',
        'Практические памятки для соло-туристов о бюджете и транспорте',
      ],
      discoveryTips: [
        'Выбирайте Соло-путешествия для советов или Аэросъемка для видовых роликов.',
        'Откройте раздел «Еда и кулинария», чтобы найти больше гастрономических блогов.',
      ],
      faqs: [
        {
          question: 'Какие форматы путешествий представлены здесь?',
          answer:
            'Минутные истории (@nasdaily), дневники стран (@drewbinsky), съемка с дрона (@samkolder), спонтанные поездки (@yes_theory) и соло-туризм (@lexie.limitless).',
        },
        {
          question: 'Работает ли поиск по темам внутри категории?',
          answer:
            'Да, над списком есть поиск и фильтры по странам и темам.',
        },
        {
          question: 'Нужен ли аккаунт TikTok для просмотра гидов?',
          answer:
            'Нет, каждый открытый профиль доступен сразу в браузере.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'Профили питомцев в TikTok: собаки, коты и спасение',
      metaDesc:
        'Публичные аккаунты животных в TikTok: кот на мини-кухне, дегустации ретривера, трюки шпица и истории из приюта.',
      introduction:
        'Категория «Питомцы и животные» представляет семейные аккаунты кошек и собак, известные миниатюрной кухней для кота, дегустациями с шутливыми субтитрами, трюками шпица и историями спасения из приюта.',
      contentFormats: [
        'Мини-рецепты и сценки со спокойным котом и крошечной посудой',
        'Дегустации безопасных лакомств собакой с шутливыми подписями',
        'Ловкие трюки на двух лапках, сезонные наряды и уютные пародии',
        'Повседневные кадры спасенных кошек в поддержку приютов',
      ],
      discoveryTips: [
        'Используйте теги, чтобы быстро выбрать ролики с котами или собаками.',
        'Семейные профили открываются прямо в браузере без рекламы приложений.',
      ],
      faqs: [
        {
          question: 'Какие аккаунты животных есть в каталоге?',
          answer:
            'В разделе собраны @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug и @nala_cat.',
        },
        {
          question: 'Можно ли смотреть профили животных всей семьей без регистрации?',
          answer:
            'Да, все публичные страницы открываются без создания аккаунта TikTok.',
        },
        {
          question: 'Как сортируются аккаунты питомцев?',
          answer:
            'По умолчанию по подписчикам из снимка от 28 ноября 2026 года, либо по лайкам и имени.',
        },
      ],
    },
  },
  zh: {
    comedy: {
      metaTitle: 'TikTok 喜剧与娱乐公开创作者目录',
      metaDesc:
        '免登录浏览 TikTok 喜剧与娱乐公开主页，涵盖无声吐槽、视觉错觉魔术、多角色短剧和人声口技。',
      introduction:
        '喜剧与娱乐目录汇集了主打无声反应吐槽、无缝剪辑错觉魔术、一人分饰多角短剧及纯人声口技表演的公开 TikTok 创作者。您可以按主题或国家筛选，并直接免账号在浏览器查看主页。',
      contentFormats: [
        '用无声表情和摊手动作拆解复杂网红窍门的吐槽合拍',
        '通过精确卡点与透视角度实现一镜到底的视觉错觉短片',
        '一人切换多套造型演绎的家庭与职场搞笑对话短剧',
        '录音棚纯人声节奏口技与轻松幽默的音乐改编表演',
      ],
      discoveryTips: [
        '点击主题标签即可区分无声视觉喜剧与台词向情景短剧。',
        '打开任意创作者主页即可免登录加载其近期公开视频与实时信息。',
      ],
      faqs: [
        {
          question: '喜剧与娱乐分类收录了哪些类型的创作者？',
          answer:
            '本目录涵盖无声吐槽 (@khaby.lame)、视觉魔术 (@zachking)、多角色表演 (@kallmekris)、人声口技 (@spencerx)、大型挑战 (@mrbeast) 与音乐喜剧 (@jasonderulo)。',
        },
        {
          question: '目录中的喜剧创作者是如何排序的？',
          answer:
            '默认按 2026 年 11 月 28 日目录快照粉丝数降序排列，您也可以切换为按参考获赞数或名称字母排序。',
        },
        {
          question: '没有 TikTok 账号也能查看这些喜剧主页吗？',
          answer:
            '可以。点击任意卡片即可免登录在浏览器打开公开主页详情。',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'TikTok 美食与烹饪公开创作者目录：大厨与食谱',
      metaDesc:
        '浏览公开 TikTok 美食大厨与食谱主页，涵盖 ASMR 油炸料理、意式手工意面、明火烤肉与影视名菜复刻。',
      introduction:
        '美食与烹饪目录收录了专注 ASMR 烹饪音效、传统手工意面、户外明火烤肉以及复刻影视名菜的公开美食创作者。按烹饪风格或国家筛选，快速找到符合口味的主页。',
      contentFormats: [
        '无旁白俯拍特写，突出金黄炸衣与酥脆声音的 ASMR 烹饪',
        '星级名厨分屏合拍点评网友创意或翻车家常菜',
        '快节奏转场剪辑在家还原电影与动画名菜',
        '手工意面塑形、面包发酵与自制升级版快餐教程',
      ],
      discoveryTips: [
        '喜欢无声沉浸式备菜可优先选择 ASMR 烹饪标签。',
        '使用国家筛选可探索意大利、日本、土耳其、英国及美国美食风格。',
      ],
      faqs: [
        {
          question: '美食与烹饪分类主要包含哪些内容形式？',
          answer:
            '包括户外明火大菜 (@cznburak)、快节奏 ASMR (@bayashi.tiktok)、名厨点评 (@gordonramsayofficial)、电影复刻菜 (@albert_cancook)、手工意面 (@the_pastaqueen) 与自制汉堡 (@joshuaweissman)。',
        },
        {
          question: '卡片上的粉丝与获赞数据是实时统计吗？',
          answer:
            '卡片展示 2026 年 11 月 28 日统一快照数据以便横向对比；进入单个创作者页面后可查看实时公开数据。',
        },
        {
          question: '需要下载 TikTok 应用才能浏览厨师主页吗？',
          answer:
            '不需要，所有公开食谱创作者主页均可直接在网页浏览器中打开。',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'TikTok 科技与 AI 公开创作者目录：数码与装机',
      metaDesc:
        '探索公开 TikTok 科技评测主页，了解手机拍照盲测、续航实测、定制水冷电脑与摄影棚桌面装备。',
      introduction:
        '科技与 AI 目录汇聚了制作智能手机拍照盲测、续航与屏幕测试、新奇数码盘点以及定制水冷装机拆解的公开创作者，方便在查看实时视频前对比各国评测频道。',
      contentFormats: [
        '同框对比弱光夜景、人像肤色与光学变焦的相机实测',
        '手机电池续航、屏幕亮度与芯片性能压测对比',
        '分体水冷主机装机、服务器折腾与硬件拆解实验室视频',
        '苹果新品开箱上手与多机位剪辑桌面导览',
      ],
      discoveryTips: [
        '通过主题标签区分手机拍照对比与 DIY 电脑硬件装机。',
        '查看认证徽章与精确 @账号拼写，确认官方评测主页。',
      ],
      faqs: [
        {
          question: '科技与 AI 目录收录了哪些创作者？',
          answer:
            '包括数码棚拍评测 (@mkbhd)、相机对决 (@supersaf)、新奇硬件 (@mrwhosetheboss)、苹果生态 (@ijustine) 与电脑装机 (@linustech)。',
        },
        {
          question: '如何确认科技创作者的官方账号？',
          answer:
            '对比卡片上的认证状态、准确 @用户名与所在国家，并打开详情页核对近期投稿。',
        },
        {
          question: '可以进一步分析科技博主的互动表现吗？',
          answer:
            '可以，将任意 @用户名输入主页数据分析工具即可查看近期平均播放与互动率。',
        },
      ],
    },
    gaming: {
      metaTitle: 'TikTok 游戏与电竞公开创作者目录：主播与攻略',
      metaDesc:
        '免登录浏览公开 TikTok 游戏主播主页，涵盖战术竞技高光、地图攻略解析、FPS 开黑趣事与速通挑战。',
      introduction:
        '游戏与电竞目录收录了分享 60 帧高光击杀、赛季地图机制拆解、游戏速通以及轻松开黑互动的公开主播账号，使用下方筛选可区分攻略解析与娱乐集锦。',
      contentFormats: [
        '取自直播实况的决赛圈操作与快速搭建集锦',
        '标注界面重点的赛季地图变化、金库与武器解析',
        '多人联机合作期间表情丰富的主播反应切片',
        '高精度射击技巧展示与极限速通尝试',
      ],
      discoveryTips: [
        '利用标签将战术教学账号与综合娱乐主播区分开来。',
        '无需登录直播平台账号即可在浏览器直接打开游戏主页。',
      ],
      faqs: [
        {
          question: '游戏与电竞分类包含哪些主播类型？',
          answer:
            '涵盖战术竞技主播 (@ninja、@tfue)、地图战术分析 (@sypherpk)、FPS 团队幽默 (@timthetatman) 与综合游戏主播 (@pokimane)。',
        },
        {
          question: '查看这些游戏主页需要注册账号吗？',
          answer:
            '不需要，所有收录的公开主页均可在浏览器免登录打开。',
        },
        {
          question: '为什么列表数据标注了快照日期？',
          answer:
            '2026 年 11 月 28 日参考快照用于保证目录排序一致，进入个人页面即可实时查询公开数值。',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'TikTok 健身与运动公开创作者目录：街健与力量',
      metaDesc:
        '免登录发现公开 TikTok 健身教练与运动员主页，涵盖零基础徒手训练、街头健身、力量动作与健美分化计划。',
      introduction:
        '健身与运动目录汇集了分享零基础降阶动作、街头倒立与双力臂教学、健身房动作示范以及古典健美备赛训练的公开教练与运动员主页。',
      contentFormats: [
        '从扶墙俯卧撑起步、适合各年龄段的徒手降阶教学',
        '带计时与慢动作分解的户外公园街头健身跟练',
        '结合健身房冷幽默与标准发力提示的力量动作演示',
        '户外空翻特技挑战与古典健美分化训练实录',
      ],
      discoveryTips: [
        '寻找居家无器械训练时可优先筛选零基础健身标签。',
        '通过简介对比温和教学型教练与高强度挑战型运动员。',
      ],
      faqs: [
        {
          question: '本分类中有适合零基础新手的健身教练吗？',
          answer:
            '有的，@hybridcalisthenics 专注入门级自重降阶动作，同时分类也包含 @chris_heria、@demibagby、@leanbeefpatty 与 @cbum。',
        },
        {
          question: '不安装手机应用也能查看健身主页吗？',
          answer:
            '可以，点击任意卡片即可直接在浏览器查看公开主页与训练视频。',
        },
        {
          question: '浏览健身创作者主页会被对方看到记录吗？',
          answer:
            '不会，免登录查看公开资料不会向创作者发送访客记录。',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'TikTok 舞蹈与音乐公开创作者目录：编舞与演唱',
      metaDesc:
        '探索公开 TikTok 舞蹈与音乐主页，涵盖潮流编舞、表情卡点、多人街头齐舞与录音室人声片段。',
      introduction:
        '舞蹈与音乐目录聚集了编舞师、街舞团队与流行歌手。您可以快速对比主页介绍、按领域筛选并免登录打开任意公开创作者主页。',
      contentFormats: [
        '紧贴流行与嘻哈节拍的清爽单人编舞短片',
        '居中防抖的表情卡点表演与流行单曲预告',
        '公共空间一镜到底跟拍的多人同步街舞',
        '录音室清唱和声练习与巡演彩排幕后片段',
      ],
      discoveryTips: [
        '按热门舞蹈与流行单曲筛选，快速定位编舞或歌手主页。',
        '还可前往喜剧与娱乐分类查看纯人声节奏口技创作者。',
      ],
      faqs: [
        {
          question: '舞蹈与音乐目录收录了哪些创作者？',
          answer:
            '包括编舞与舞者 (@charlidamelio、@michael.le、@addisonre) 以及流行歌手 (@bellapoarch、@dixiedamelio)。',
        },
        {
          question: '不登录 TikTok 能看公开舞蹈主页吗？',
          answer:
            '可以，点击卡片即可在浏览器直接加载公开主页作品。',
        },
        {
          question: '列表默认按什么顺序排列？',
          answer:
            '默认按 2026 年 11 月 28 日目录参考粉丝数从高到低排序。',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'TikTok 美妆与时尚公开创作者目录：测评与护肤',
      metaDesc:
        '浏览公开 TikTok 美妆与时尚主页，了解粉底持妆实测、护肤成分拆解、3D 面部彩绘与高定穿搭灵感。',
      introduction:
        '美妆与时尚目录展示了彩妆师、护肤成分科普者、光学错觉彩绘艺术家以及时装造型师。使用筛选器即可快速区分产品测评、成分科普或造型穿搭主页。',
      contentFormats: [
        '环形灯高清近景实测底妆遮瑕、融合度与持妆表现',
        '通俗拆解烟酰胺、水杨酸与日常防晒成分表',
        '延时摄影呈现手绘三维视觉错觉面部彩绘',
        '围绕角色或色盘灵感展开的高级时装搭配挑战',
      ],
      discoveryTips: [
        '需要学习成分知识时可选择护肤成分标签。',
        '点击主页前可先在卡片核对国家与官方认证状态。',
      ],
      faqs: [
        {
          question: '美妆与时尚分类涵盖哪些细分主题？',
          answer:
            '包括底妆测评 (@mikaylanogueira)、创意眼妆 (@jamescharles)、护肤成分 (@hyram)、3D 彩绘 (@abbyroberts) 与高定造型 (@wisdomkaye)。',
        },
        {
          question: '查看这些美妆主页会暴露个人身份吗？',
          answer:
            '不会，通过浏览器公开查看无需登录个人 TikTok 账号。',
        },
        {
          question: '是否支持按名称或获赞数重新排序？',
          answer:
            '支持，在卡片列表上方选择对应排序方式即可。',
        },
      ],
    },
    'education-science': {
      metaTitle: 'TikTok 教育与科学公开创作者目录：实验与天文',
      metaDesc:
        '发现公开 TikTok 科普与 STEM 主页，涵盖生物天文问答、化学实验反应、太空望远镜影像与工程装置。',
      introduction:
        '教育与科学目录聚焦擅长把生物学、深空望远镜发现、化学实验与物理工程转化为清晰短视频的公开科普创作者与工程师，支持按学科快速筛选。',
      contentFormats: [
        '基于绿幕图表与网友提问展开的生物与天文科普问答',
        '结合宇宙尺度对比讲解最新太空望远镜深空图像',
        '玻璃器皿化学反应微距实拍与安全操作讲解',
        '高速慢动作记录的机械工程制作与桌面物理实验',
      ],
      discoveryTips: [
        '通过主题标签可快速区分太空科学、化学实验与工程制作。',
        '可搭配科技与 AI 目录查看更多硬件原理与测试内容。',
      ],
      faqs: [
        {
          question: '教育与科学分类涉及哪些学科？',
          answer:
            '涵盖生物与天文 (@hankgreen)、机械工程 (@markrober)、实验室化学 (@nilered)、天体物理 (@astro_alexandra) 与基础物理气候 (@billnye)。',
        },
        {
          question: '学生和老师可以免账号浏览这些主页吗？',
          answer:
            '可以，所有公开创作者主页均可在桌面或手机浏览器直接打开。',
        },
        {
          question: '目录中的科普账号是否经过核验？',
          answer:
            '是的，收录的五位科学传播者均为数据集中核验过的官方公开账号。',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'TikTok 旅行与生活公开创作者目录：攻略与航拍',
      metaDesc:
        '浏览公开 TikTok 旅行主页，发现一分钟全球人文故事、各国街头美食日记、无人机航拍与独自旅行攻略。',
      introduction:
        '旅行与生活目录汇聚了用镜头记录世界文化的环球旅行者与航拍导演，内容涵盖各国市集与街头小吃探访、60 秒人文短片、FPV 无人机转场与独自旅行安全指南。',
      contentFormats: [
        '60 秒实地拍摄的各国文化习俗与创新者微纪录片',
        '走进当地市集与街区的环游旅行日记与美食探索',
        '高山海岸之间流畅衔接的电影级垂直无人机航拍',
        '面向独自出行者的机场交通、轻装打包与安全规划建议',
      ],
      discoveryTips: [
        '准备出行可筛选独自旅行标签，寻找灵感可选择无人机航拍。',
        '还可前往美食与烹饪分类查看更多街头美食创作者。',
      ],
      faqs: [
        {
          question: '旅行与生活分类主要有哪些旅行内容？',
          answer:
            '包含一分钟全球故事 (@nasdaily)、国家旅行日记 (@drewbinsky)、无人机航拍 (@samkolder)、人文探索 (@yes_theory) 与独自旅行攻略 (@lexie.limitless)。',
        },
        {
          question: '可以在分类内部按关键词或主题筛选吗？',
          answer:
            '可以，使用下方筛选栏即可按关键词、国家或主题即时过滤。',
        },
        {
          question: '观看旅行主页需要登录账号吗？',
          answer:
            '不需要，所有公开主页均支持浏览器直接免登录查看。',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'TikTok 萌宠与动物公开账号目录：猫狗与救助',
      metaDesc:
        '浏览公开 TikTok 萌宠账号，包含迷你厨房猫咪、金毛试吃日常、博美才艺表演与救助猫咪故事。',
      introduction:
        '萌宠与动物目录收录了温馨治愈、适合全家浏览的猫狗公开账号，包括迷你厨房创意猫咪、配有幽默内心字幕的金毛试吃、博美才艺展示以及提倡领养的救助猫咪日常。',
      contentFormats: [
        '猫咪配合迷你厨具与色彩道具演出的趣味桌面料理短剧',
        '金毛犬试吃安全蔬果并搭配搞笑内心独白字幕',
        '小型犬平衡才艺、节日造型穿搭与轻松居家短片',
        '展示收容所领养生活与日常护理的温暖猫咪记录',
      ],
      discoveryTips: [
        '使用主题标签快速筛选猫咪厨艺、金毛日常或领养救助内容。',
        '所有合家欢萌宠主页均可在浏览器直接打开，无需安装客户端。',
      ],
      faqs: [
        {
          question: '萌宠与动物目录收录了哪些账号？',
          answer:
            '收录了 @thatlittlepuff、@tuckerbudzyn、@jiffpom、@itsdougthepug 与救助猫咪 @nala_cat。',
        },
        {
          question: '家长和孩子可以免账号浏览这些萌宠主页吗？',
          answer:
            '可以，点击任意卡片即可免登录在浏览器查看公开宠物作品。',
        },
        {
          question: '宠物目录中的排序依据是什么？',
          answer:
            '默认按 2026 年 11 月 28 日目录参考粉丝数降序排列，也可切换为按获赞数或名称排序。',
        },
      ],
    },
  },
  pt: {
    comedy: {
      metaTitle: 'Criadores de Comédia no TikTok: Perfis Públicos',
      metaDesc:
        'Descubra perfis públicos de comédia no TikTok: reações mudas, ilusões visuais, beatbox e esquetes de personagens sem login.',
      introduction:
        'Este diretório reúne criadores públicos do TikTok focados em humor mudo, ilusões de edição, esquetes com vários personagens e beatbox vocal. Filtre por tema ou país e abra qualquer perfil sem conta.',
      contentFormats: [
        'Reações silenciosas comparando truques complicados com soluções simples',
        'Ilusões de ótica e cortes exatos em tomada contínua',
        'Diálogos familiares com múltiplos personagens feitos por uma só atriz',
        'Rotinas vocais de beatbox e esquetes musicais leves',
      ],
      discoveryTips: [
        'Use os temas para separar humor visual silencioso de esquetes faladas.',
        'Abra um perfil para conferir postagens públicas recentes direto no navegador.',
      ],
      faqs: [
        {
          question: 'Quais estilos de comédia estão incluídos aqui?',
          answer:
            'Humor mudo (@khaby.lame), ilusões visuais (@zachking), vários personagens (@kallmekris), beatbox (@spencerx), grandes desafios (@mrbeast) e comédia musical (@jasonderulo).',
        },
        {
          question: 'Como os criadores de comédia são ordenados?',
          answer:
            'Por padrão, em ordem decrescente pelos seguidores do registro de 28 de novembro de 2026.',
        },
        {
          question: 'Posso ver esses perfis sem conta no TikTok?',
          answer:
            'Sim, cada cartão abre a página pública no navegador sem login.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'Criadores de Culinária no TikTok: Chefs e Receitas',
      metaDesc:
        'Explore perfis públicos de comida no TikTok: culinária ASMR, massa italiana artesanal, churrasco e receitas de filmes sem login.',
      introduction:
        'O diretório de Comida e Culinária reúne chefs e criadores públicos com receitas rápidas em ASMR, massa fresca italiana, pratos turcos no fogo e recriações de pratos famosos do cinema.',
      contentFormats: [
        'Cenas aproximadas em ASMR destacando textura crocante sem narração',
        'Duetos de chefs avaliando receitas caseiras criativas',
        'Recriações rápidas de comidas famosas de animações e filmes',
        'Massas feitas à mão e versões caseiras de lanches clássicos',
      ],
      discoveryTips: [
        'Escolha Culinária ASMR se preferir preparo visual sem falas.',
        'Use o filtro de país para explorar receitas da Itália, Japão, Turquia e EUA.',
      ],
      faqs: [
        {
          question: 'Quais formatos aparecem em Comida e Culinária?',
          answer:
            'Churrasco em fogo aberto (@cznburak), ASMR crocante (@bayashi.tiktok), críticas de chef (@gordonramsayofficial), receitas de filmes (@albert_cancook), massa (@the_pastaqueen) e lanches caseiros (@joshuaweissman).',
        },
        {
          question: 'Os números nos cartões são ao vivo?',
          answer:
            'Eles refletem o registro de 28 de novembro de 2026; abra um perfil para buscar contagens atuais.',
        },
        {
          question: 'Preciso do aplicativo para abrir perfis de culinária?',
          answer:
            'Não, todos os perfis públicos carregam direto no navegador.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'Criadores de Tecnologia e IA no TikTok: Reviews e PC',
      metaDesc:
        'Explore perfis públicos de tecnologia no TikTok: testes de câmera, montagens de PC personalizadas, gadgets e estúdios sem login.',
      introduction:
        'Tecnologia e IA reúne avaliadores de hardware e montadores de PC que publicam testes cegos de câmeras de celular, comparativos de bateria, PCs com refrigeração líquida e mesas de edição.',
      contentFormats: [
        'Comparativos paralelos de fotos noturnas, zoom e fidelidade de cor',
        'Testes de duração de bateria, brilho de tela e velocidade',
        'Montagens de PC personalizadas, servidores e desmontagem de peças',
        'Unboxings da Apple e bastidores de mesas com várias câmeras',
      ],
      discoveryTips: [
        'Filtre entre comparativos de câmera móvel e montagem de PCs.',
        'Confira o selo verificado e a grafia exata do @usuário antes de compartilhar.',
      ],
      faqs: [
        {
          question: 'Quais perfis de tecnologia estão listados?',
          answer:
            'Reviews de estúdio (@mkbhd), duelos de câmera (@supersaf), gadgets incomuns (@mrwhosetheboss), ecossistema Apple (@ijustine) e hardware PC (@linustech).',
        },
        {
          question: 'Como confirmar se uma conta de tecnologia é oficial?',
          answer:
            'Verifique o selo de verificação, o @usuário exato e os vídeos recentes na página do perfil.',
        },
        {
          question: 'Posso analisar o engajamento de um criador tech?',
          answer:
            'Sim, use a ferramenta Analítica de Perfil com qualquer @usuário público.',
        },
      ],
    },
    gaming: {
      metaTitle: 'Criadores de Games e Esports no TikTok: Streamers',
      metaDesc:
        'Consulte perfis públicos de games no TikTok: jogadas battle royale, guias de mapa, humor FPS e lives variadas sem conta.',
      introduction:
        'Games e Esports reúne streamers e jogadores competitivos com cortes de partidas a 60 fps, análises táticas de mapas, speedruns e momentos engraçados em esquadrão.',
      contentFormats: [
        'Finais decisivos em battle royale capturados de transmissões ao vivo',
        'Replays comentados sobre mudanças de mapa e armas da temporada',
        'Reações em webcam com legendas em partidas cooperativas',
        'Demonstrações de mira precisa e desafios de speedrun',
      ],
      discoveryTips: [
        'Separe guias táticos de momentos leves em live pelos temas.',
        'Abra os perfis públicos sem precisar de login em plataformas de jogos.',
      ],
      faqs: [
        {
          question: 'Que contas de games aparecem nesta categoria?',
          answer:
            'Streamers battle royale (@ninja, @tfue), análise de mapa (@sypherpk), humor FPS (@timthetatman) e jogos variados (@pokimane).',
        },
        {
          question: 'Preciso criar conta para ver esses perfis?',
          answer:
            'Não, todos os perfis públicos abrem livremente no navegador.',
        },
        {
          question: 'Qual a data dos dados exibidos na lista?',
          answer:
            'Seguem o registro de 28 de novembro de 2026; cada perfil individual permite consulta ao vivo.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'Criadores de Fitness no TikTok: Calistenia e Treino',
      metaDesc:
        'Descubra perfis públicos de fitness no TikTok: calistenia para iniciantes, força, mobilidade e acrobacias sem conta.',
      introduction:
        'Fitness e Esportes reúne treinadores e atletas públicos com progressões acessíveis usando o peso corporal, habilidades de calistenia, técnica na academia com humor e rotinas de fisiculturismo.',
      contentFormats: [
        'Variações leves a partir de flexões na parede para iniciantes',
        'Treinos de calistenia ao ar livre com cronômetro e câmera lenta',
        'Demonstrações de postura na academia combinadas com humor',
        'Acrobacias ao ar livre e preparação de fisiculturismo clássico',
      ],
      discoveryTips: [
        'Busque Fitness iniciante para séries sem equipamentos em casa.',
        'Compare estilos de orientação antes de abrir o perfil completo.',
      ],
      faqs: [
        {
          question: 'Há treinadores para iniciantes nesta lista?',
          answer:
            'Sim, @hybridcalisthenics foca em adaptações para iniciantes, junto a @chris_heria, @demibagby, @leanbeefpatty e @cbum.',
        },
        {
          question: 'Posso ver treinos sem instalar o app?',
          answer:
            'Sim, cada cartão abre o perfil público direto no navegador.',
        },
        {
          question: 'Minha visita aparece para o criador?',
          answer:
            'Não, o acesso público sem conta não registra visitantes.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'Criadores de Dança e Música no TikTok: Coreografias',
      metaDesc:
        'Explore perfis públicos de dança e música no TikTok: coreografias sincronizadas, prévias pop e vocais de estúdio sem login.',
      introduction:
        'Dança e Música reúne coreógrafos, dançarinos de rua e cantores pop. Compare descrições, filtre por tema e abra qualquer perfil público sem entrar em uma conta.',
      contentFormats: [
        'Rotinas individuais sincronizadas com sucessos pop e hip-hop',
        'Sincronizações em close estabilizado e prévias de singles pop',
        'Coreografias em grupo filmadas em plano sequência em locais públicos',
        'Sessões acústicas na cabine de estúdio e bastidores de turnê',
      ],
      discoveryTips: [
        'Filtre entre Tendências de dança e Singles pop conforme sua busca.',
        'Confira Comédia e Entretenimento para conhecer criadores de beatbox.',
      ],
      faqs: [
        {
          question: 'Quem está listado em Dança e Música?',
          answer:
            'Dançarinos e coreógrafos (@charlidamelio, @michael.le, @addisonre) e cantoras pop (@bellapoarch, @dixiedamelio).',
        },
        {
          question: 'Consigo ver coreografias sem conta no TikTok?',
          answer:
            'Sim, clique em qualquer perfil para abrir os vídeos públicos no navegador.',
        },
        {
          question: 'Como a lista é ordenada por padrão?',
          answer:
            'Pelos seguidores do registro de referência de 28 de novembro de 2026.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'Criadores de Beleza e Moda no TikTok: Make e Skincare',
      metaDesc:
        'Explore perfis públicos de beleza e moda no TikTok: testes de base, ingredientes de skincare, pintura 3D e looks sem conta.',
      introduction:
        'Beleza e Moda reúne maquiadores, especialistas em cuidados com a pele, artistas de ilusão 3D e estilistas. Filtre entre resenhas de duração, ingredientes cosméticos ou desafios de moda.',
      contentFormats: [
        'Testes de duração de bases sob aro de luz mostrando textura real',
        'Explicações simples de ativos como niacinamida e proteção solar',
        'Pintura facial com ilusão de ótica 3D em time-lapse',
        'Desafios de styling de alta moda focados em corte e proporção',
      ],
      discoveryTips: [
        'Selecione Ingredientes de pele para conteúdo educativo de cuidados.',
        'Confira país e selo verificado antes de abrir cada conta.',
      ],
      faqs: [
        {
          question: 'Quais temas aparecem em Beleza e Moda?',
          answer:
            'Testes de make (@mikaylanogueira), olhos editoriais (@jamescharles), skincare (@hyram), pintura ilusória (@abbyroberts) e moda (@wisdomkaye).',
        },
        {
          question: 'É anônimo ver perfis de beleza por aqui?',
          answer:
            'Sim, não há login nem notificação ao perfil visitado.',
        },
        {
          question: 'Posso ordenar por nome ou curtidas?',
          answer:
            'Sim, use o seletor de ordenação acima dos cartões.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'Criadores de Ciência e Educação no TikTok: STEM',
      metaDesc:
        'Descubra perfis públicos de ciência e educação no TikTok: biologia, química de laboratório, telescópios e física sem conta.',
      introduction:
        'Educação e Ciência destaca comunicadores STEM, engenheiros e químicos que explicam astronomia, perguntas de biologia, reações de laboratório e física prática em vídeos curtos objetivos.',
      contentFormats: [
        'Respostas em tela verde sobre biologia e curiosidades científicas',
        'Visitas guiadas por novas imagens de telescópios espaciais',
        'Experimentos químicos em laboratório com foco em segurança',
        'Projetos de engenharia em câmera lenta e demos de física',
      ],
      discoveryTips: [
        'Filtre entre Telescópios espaciais, Química e Engenharia.',
        'Explore Tecnologia e IA para acompanhar testes de hardware.',
      ],
      faqs: [
        {
          question: 'Quais áreas científicas estão nesta categoria?',
          answer:
            'Biologia e astronomia (@hankgreen), engenharia (@markrober), química (@nilered), astrofísica (@astro_alexandra) e física/clima (@billnye).',
        },
        {
          question: 'Estudantes podem abrir essas contas sem login?',
          answer:
            'Sim, todos os perfis públicos funcionam diretamente no navegador.',
        },
        {
          question: 'Os perfis científicos listados são verificados?',
          answer:
            'Sim, todos os cinco criadores têm contas oficiais verificadas na base.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'Criadores de Viagens no TikTok: Roteiros e Drones',
      metaDesc:
        'Explore perfis públicos de viagens no TikTok: histórias culturais de um minuto, comida de rua, drones e roteiros solo.',
      introduction:
        'Viagens e Estilo de Vida reúne viajantes e cineastas aéreos compartilhando mercados locais, minidocumentários de um minuto, transições de drone FPV e dicas práticas de segurança para viajar sozinho.',
      contentFormats: [
        'Histórias de 60 segundos sobre culturas e projetos locais',
        'Diários de viagem por país focados em mercados e comida de rua',
        'Cenas verticais cinematográficas gravadas com drones FPV',
        'Guias objetivos de segurança, bagagem leve e roteiros solo',
      ],
      discoveryTips: [
        'Filtre por Viagem solo para planejamento ou Drones para inspiração visual.',
        'Combine com Comida e Culinária para descobrir mais criadores gastronômicos.',
      ],
      faqs: [
        {
          question: 'Quais formatos de viagem aparecem aqui?',
          answer:
            'Histórias de um minuto (@nasdaily), diários por país (@drewbinsky), filmes de drone (@samkolder), encontros espontâneos (@yes_theory) e viagem solo (@lexie.limitless).',
        },
        {
          question: 'Posso filtrar criadores de viagem por tema?',
          answer:
            'Sim, use a barra de busca ou os botões de tema acima da lista.',
        },
        {
          question: 'Preciso de login para ver esses perfis de viagem?',
          answer:
            'Não, o acesso aos perfis públicos ocorre diretamente no navegador.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'Perfis de Pets e Animais no TikTok: Cães e Gatos',
      metaDesc:
        'Explore perfis públicos de pets no TikTok: gato em cozinha miniatura, testes de sabor caninos, truques e resgates sem login.',
      introduction:
        'Pets e Animais destaca contas públicas familiares de cães e gatos conhecidas por receitas em cozinha miniatura, testes de petiscos com legendas cômicas, truques ágeis e histórias de adoção.',
      contentFormats: [
        'Receitas e artesanatos em cozinha miniatura estrelados por um gato',
        'Testes de sabor seguros com Golden Retriever e legendas engraçadas',
        'Truques ágeis de spitz, fantasias e paródias tranquilas',
        'Relatos diários apoiando adoção em abrigos e cuidados responsáveis',
      ],
      discoveryTips: [
        'Filtre pelos temas para encontrar rápido perfis de gatos, cães ou resgate.',
        'Todas as contas familiares abrem direto no navegador sem cadastro.',
      ],
      faqs: [
        {
          question: 'Quais perfis de animais estão no diretório?',
          answer:
            'O diretório lista @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug e @nala_cat.',
        },
        {
          question: 'Famílias podem assistir sem criar conta no TikTok?',
          answer:
            'Sim, todos os perfis públicos carregam diretamente no navegador.',
        },
        {
          question: 'Qual é o critério de ordenação padrão?',
          answer:
            'Ordem decrescente por seguidores no registro de 28 de novembro de 2026.',
        },
      ],
    },
  },
  he: {
    comedy: {
      metaTitle: 'יוצרי קומדיה ובידור בטיקטוק: פרופילים ציבוריים',
      metaDesc:
        'גלו פרופילי קומדיה ציבוריים בטיקטוק: תגובות שקטות, אשליות אופטיות, ביטבוקס ומערכוני דמויות ללא חשבון.',
      introduction:
        'קטגוריית קומדיה ובידור מרכזת יוצרים ציבוריים המתמחים בתגובות שקטות, אשליות עריכה אופטיות, מערכונים מרובי דמויות וביטבוקס קולי. סננו לפי נושא או מדינה ופתחו כל פרופיל בדפדפן ללא חשבון.',
      contentFormats: [
        'סרטוני תגובה ללא מילים המפרקים טריקים מסובכים לפתרונות פשוטים',
        'אשליות פרספקטיבה ומעברי חיתוך מדויקים בטייק רציף',
        'מערכונים משפחתיים שבהם שחקנית אחת מגלמת כמה דמויות',
        'ביצועי ביטבוקס באולפן ופרודיות מוזיקליות קצביות',
      ],
      discoveryTips: [
        'השתמשו בתגיות הנושא להפרדה בין הומור חזותי שקט למערכונים מדוברים.',
        'פתחו כל פרופיל כדי לצפות בפרסומים ציבוריים עדכניים ללא התחברות.',
      ],
      faqs: [
        {
          question: 'אילו סגנונות קומדיה מופיעים בקטגוריה זו?',
          answer:
            'קומדיה שקטה (@khaby.lame), אשליות אופטיות (@zachking), ריבוי דמויות (@kallmekris), ביטבוקס (@spencerx), אתגרים (@mrbeast) וקומדיה מוזיקלית (@jasonderulo).',
        },
        {
          question: 'לפי מה מסודרים יוצרי הקומדיה ברשימה?',
          answer:
            'כברירת מחדל בסדר יורד לפי עוקבים מתמונת המצב ב-28 בנובמבר 2026, עם אפשרות למיון לפי לייקים או שם.',
        },
        {
          question: 'האם ניתן לצפות בפרופילים ללא חשבון טיקטוק?',
          answer:
            'כן, כל כרטיס פותח תצוגה ציבורית בדפדפן ללא צורך בהתחברות.',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'יוצרי אוכל ובישול בטיקטוק: שפים ומתכונים',
      metaDesc:
        'עיינו בפרופילי אוכל ובישול ציבוריים בטיקטוק: בישול ASMR, פסטה טרייה, מנות שף ושחזור מנות מסרטים ללא חשבון.',
      introduction:
        'מדריך אוכל ובישול מאגד שפים ומחברי מתכונים ציבוריים המשתפים בישול ASMR פריך, פסטה איטלקית בעבודת יד, גריל טורקי פתוח ושחזור מנות מסרטים.',
      contentFormats: [
        'תקריבי על בסגנון ASMR המדגישים פריכות ללא קריינות',
        'דואטים של שפים הבוחנים מתכונים ביתיים יצירתיים',
        'שחזור מהיר של מנות מפורסמות מסרטי אנימציה וקולנוע',
        'הכנת פסטה טרייה ושדרוגים ביתיים למנות מוכרות',
      ],
      discoveryTips: [
        'בחרו בישול ASMR אם אתם מעדיפים שלבים חזותיים ללא דיבור.',
        'סננו לפי מדינה לגילוי מטבחים מאיטליה, יפן, טורקיה ובריטניה.',
      ],
      faqs: [
        {
          question: 'אילו פורמטים קולינריים נכללים כאן?',
          answer:
            'גריל באש פתוחה (@cznburak), בישול ASMR (@bayashi.tiktok), ביקורות שף (@gordonramsayofficial), מתכונים מסרטים (@albert_cancook), פסטה (@the_pastaqueen) וגרסאות ביתיות (@joshuaweissman).',
        },
        {
          question: 'האם הנתונים בכרטיסי השפים חיים?',
          answer:
            'הכרטיסים מציגים נתוני מדריך מ-28 בנובמבר 2026; פתיחת פרופיל טוענת מדדים ציבוריים עדכניים.',
        },
        {
          question: 'צריך אפליקציה כדי לצפות בפרופילים?',
          answer:
            'לא, כל הפרופילים הציבוריים נפתחים ישירות בדפדפן.',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'יוצרי טכנולוגיה ו-AI בטיקטוק: סקירות וחומרה',
      metaDesc:
        'גלו פרופילי טכנולוגיה ציבוריים בטיקטוק: מבחני מצלמה עיוורים, הרכבות מחשב, סקירות גאדג׳טים ועמדות עריכה ללא התחברות.',
      introduction:
        'קטגוריית טכנולוגיה ו-AI מרכזת סוקרי חומרה ובוני מחשבים המפרסמים השוואות מצלמות בסמארטפונים, מבחני סוללה, מחשבים בקירור מים וסיורי ציוד אולפן.',
      contentFormats: [
        'השוואות צד-בצד של צילום לילה, זום ודיוק צבעים בטלפונים',
        'בדיקות סוללה, בהירות מסך וביצועי מעבדים',
        'הרכבות PC מותאמות אישית, שרתים ופירוק חומרה',
        'פתיחות קופסה של אפל וסיורים בחדרי עריכה',
      ],
      discoveryTips: [
        'השתמשו בסינון נושאים בין השוואות מצלמה להרכבת מחשבים.',
        'בדקו תג אימות וכינוי מדויק לפני שיתוף חשבון.',
      ],
      faqs: [
        {
          question: 'אילו יוצרי טכנולוגיה מופיעים במדריך?',
          answer:
            'סקירות אולפן (@mkbhd), השוואות צילום (@supersaf), גאדג׳טים (@mrwhosetheboss), מוצרי אפל (@ijustine) וחומרת מחשבים (@linustech).',
        },
        {
          question: 'כיצד מוודאים שחשבון טכנולוגיה הוא רשמי?',
          answer:
            'בדקו את איות ה-@username, תג האימות והפוסטים האחרונים בדף הפרופיל.',
        },
        {
          question: 'אפשר לבדוק מעורבות של ערוץ טכנולוגיה?',
          answer:
            'כן, הזינו כל כינוי ציבורי בכלי אנליטיקת הפרופיל שלנו.',
        },
      ],
    },
    gaming: {
      metaTitle: 'יוצרי גיימינג ואספורטס בטיקטוק: סטרימרים',
      metaDesc:
        'עיינו בפרופילי גיימינג ציבוריים בטיקטוק: רגעי שיא בבאטל רויאל, מדריכי מפה, הומור FPS ושידורים מגוונים ללא חשבון.',
      introduction:
        'גיימינג ואספורטס מרכז סטרימרים ושחקנים תחרותיים המשתפים מהלכי סיום ב-60fps, ניתוחי מפה טקטיים, ספידראנים ורגעים מצחיקים במשחק צוותי.',
      contentFormats: [
        'מהלכים מכריעים בבאטל רויאל מתוך שידורים חיים',
        'הילוכים חוזרים מוסברים על שינויי מפה ונשקים בעונה',
        'תגובות מצלמה עם כתוביות ממשחקי צוות משותפים',
        'ירי מדויק ואתגרי ספידראן תחרותיים',
      ],
      discoveryTips: [
        'סננו לפי נושא להפרדה בין אסטרטגיה לבין רגעי בידור משידורים.',
        'פתחו פרופילים ציבוריים ישירות ללא צורך בחשבון משחקים.',
      ],
      faqs: [
        {
          question: 'אילו פרופילי גיימינג כלולים כאן?',
          answer:
            'סטרימרי באטל רויאל (@ninja, @tfue), אסטרטגיית מפות (@sypherpk), הומור צוותי (@timthetatman) וגיימינג מגוון (@pokimane).',
        },
        {
          question: 'נדרשת התחברות לצפייה בפרופילים?',
          answer:
            'לא, כל הדפים הציבוריים נפתחים בדפדפן בחינם.',
        },
        {
          question: 'למתי מעודכנים הנתונים ברשימה?',
          answer:
            'לתמונת המצב מ-28 בנובמבר 2026; כל פרופיל אישי תומך בבדיקה חיה.',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'יוצרי כושר וספורט בטיקטוק: קליסטניקס וכוח',
      metaDesc:
        'גלו פרופילי כושר ציבוריים בטיקטוק: אימוני מתחילים במשקל גוף, קליסטניקס, טכניקת כוח ואקרובטיקה ללא התחברות.',
      introduction:
        'מדריך כושר וספורט אוסף מאמנים ואתלטים המשתפים תרגילי משקל גוף מדורגים למתחילים, קליסטניקס בפארק, טכניקה בחדר כושר עם הומור ואימוני פיתוח גוף.',
      contentFormats: [
        'התקדמות הדרגתית עדינה החל משכיבות סמיכה על הקיר',
        'שגרות קליסטניקס עם טיימרים והילוך איטי',
        'הדגמות תרגילי כוח במכון בשילוב הומור קליל',
        'אקרובטיקה בחוץ וחלוקות אימון קלאסיות',
      ],
      discoveryTips: [
        'חפשו את התגית כושר למתחילים לתרגול ביתי ללא ציוד.',
        'השוו גישות אימון שונות לפני כניסה לפרופיל המלא.',
      ],
      faqs: [
        {
          question: 'האם יש כאן מאמנים המתאימים למתחילים?',
          answer:
            'כן, @hybridcalisthenics מתמקד בגרסאות קלות למתחילים, לצד @chris_heria, @demibagby, @leanbeefpatty ו-@cbum.',
        },
        {
          question: 'אפשר לצפות בסרטוני אימון בלי האפליקציה?',
          answer:
            'כן, כל הפרופילים הציבוריים נטענים ישירות בדפדפן.',
        },
        {
          question: 'האם המאמן רואה שביקרתי בפרופיל?',
          answer:
            'לא, גלישה ציבורית ללא התחברות אינה מתעדת ביקורים.',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'יוצרי ריקוד ומוזיקה בטיקטוק: כוריאוגרפיה ושירה',
      metaDesc:
        'עיינו בפרופילי ריקוד ומוזיקה ציבוריים בטיקטוק: כוריאוגרפיות מסונכרנות, הצצות פופ וסשני אולפן ללא חשבון.',
      introduction:
        'קטגוריית ריקוד ומוזיקה מחברת כוריאוגרפים, להקות ריקוד רחוב וזמרי פופ. השוו תיאורים, סננו לפי תחום ופתחו כל פרופיל ציבורי ללא התחברות.',
      contentFormats: [
        'ריקודי סולו מדויקים ללהיטי פופ והיפ-הופ',
        'ליפסינק מיוצב בתקריב והצצות לסינגלים חדשים',
        'כוריאוגרפיה קבוצתית בטייק אחד במרחב הציבורי',
        'חזרות קוליות באולפן והכנות לסיבובי הופעות',
      ],
      discoveryTips: [
        'סננו בין טרנדים בריקוד לשירת פופ כדי למצוא רקדנים או זמרים.',
        'בדקו גם את קטגוריית קומדיה ובידור עבור אמני ביטבוקס.',
      ],
      faqs: [
        {
          question: 'אילו יוצרים רשומים בריקוד ומוזיקה?',
          answer:
            'רקדנים וכוריאוגרפים (@charlidamelio, @michael.le, @addisonre) לצד זמרות פופ (@bellapoarch, @dixiedamelio).',
        },
        {
          question: 'האם נדרש חשבון כדי לראות את הכוריאוגרפיות?',
          answer:
            'לא, כל פרופיל ציבורי נפתח ישירות בדפדפן.',
        },
        {
          question: 'לפי מה ממוינת הרשימה כברירת מחדל?',
          answer:
            'לפי מספר העוקבים מתמונת המצב ב-28 בנובמבר 2026.',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'יוצרי יופי ואופנה בטיקטוק: איפור וטיפוח עור',
      metaDesc:
        'עיינו בפרופילי יופי ואופנה ציבוריים בטיקטוק: מבחני עמידות איפור, רכיבי טיפוח, ציורי פנים 3D וסטיילינג.',
      introduction:
        'יופי ואופנה מציג מאפרים, מומחי רכיבי טיפוח, אמני ציור פנים באשליה אופטית וסטייליסטים. סננו בין מבחני מוצרים, הסברי רכיבים או אתגרי לבוש.',
      contentFormats: [
        'מבחני עמידות למייקאפ בתאורת רינג מול מרקם עור טבעי',
        'הסברים בהירים לרכיבי טיפוח כמו ניאצינאמיד והגנה משמש',
        'ציורי פנים תלת-ממדיים באשליה אופטית בהילוך מהיר',
        'אתגרי סטיילינג באופנה עילית המתמקדים בגזרה ושכבות',
      ],
      discoveryTips: [
        'בחרו רכיבי טיפוח לתוכן לימודי על שגרת עור.',
        'ודאו מדינה ואימות על הכרטיס לפני פתיחת פרופיל.',
      ],
      faqs: [
        {
          question: 'אילו תתי-נושאים מופיעים ביופי ואופנה?',
          answer:
            'מבחני איפור (@mikaylanogueira), עיצובי עיניים (@jamescharles), רכיבי טיפוח (@hyram), אשליות 3D (@abbyroberts) ואופנה (@wisdomkaye).',
        },
        {
          question: 'האם הצפייה בפרופילים אנונימית?',
          answer:
            'כן, הפרופילים הציבוריים נפתחים ללא התחברות.',
        },
        {
          question: 'אפשר למיין לפי שם או לייקים?',
          answer:
            'כן, באמצעות תפריט המיון שמעל הכרטיסים.',
        },
      ],
    },
    'education-science': {
      metaTitle: 'יוצרי חינוך ומדע בטיקטוק: ניסויים וחלל',
      metaDesc:
        'גלו פרופילי מדע וחינוך ציבוריים בטיקטוק: ביולוגיה, כימיה במעבדה, טלסקופי חלל והדגמות פיזיקה ללא חשבון.',
      introduction:
        'חינוך ומדע מבליט מסבירני מדע, מהנדסים וכימאים המנגישים אסטרונומיה, שאלות ביולוגיה, תגובות כימיות והדגמות פיזיקה קצרות. סננו לפי תחום מדעי.',
      contentFormats: [
        'תשובות מסך ירוק לשאלות צופים בביולוגיה ומדעי החלל',
        'סיורים מודרכים בצילומי טלסקופי חלל חדשים',
        'ניסויי מעבדה מצולמים במקרו עם דגש על בטיחות',
        'בניית פרויקטים הנדסיים בהילוך איטי וניסויי פיזיקה שולחניים',
      ],
      discoveryTips: [
        'סננו בין טלסקופי חלל, ניסויי כימיה ובנייה הנדסית.',
        'בדקו גם את קטגוריית טכנולוגיה ו-AI להדגמות חומרה.',
      ],
      faqs: [
        {
          question: 'אילו תחומי מדע נכללים כאן?',
          answer:
            'ביולוגיה ואסטרונומיה (@hankgreen), הנדסה (@markrober), כימיה (@nilered), אסטרופיזיקה (@astro_alexandra) ופיזיקה/אקלים (@billnye).',
        },
        {
          question: 'תלמידים יכולים לפתוח את הדפים ללא חשבון?',
          answer:
            'כן, כל פרופיל ציבורי נטען בדפדפן ללא הרשמה.',
        },
        {
          question: 'האם חשבונות המדענים במדריך מאומתים?',
          answer:
            'כן, חמשת הפרופילים הם חשבונות ציבוריים מאומתים.',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'יוצרי טיולים וסגנון חיים בטיקטוק: מדריכים ורחפן',
      metaDesc:
        'עיינו בפרופילי טיולים ציבוריים בטיקטוק: סיפורי דקה בעולם, אוכל רחוב, צילומי רחפן ומסלולי סולו ללא חשבון.',
      introduction:
        'טיולים וסגנון חיים מחבר מטיילים ובמאי טבע המשתפים שווקים מקומיים, סיפורים בני דקה על תרבויות, צילומי רחפן קולנועיים והמלצות לבטיחות בטיולי סולו.',
      contentFormats: [
        'מיני-דוקומנטריים בני 60 שניות על תרבויות וחדשנות בעולם',
        'יומני מסע לפי מדינות המתמקדים בשווקים ואוכל מקומי',
        'צילומי רחפן FPV אנכיים עם מעברים חלקים בנופים',
        'מדריכי תכנון, אריזה קלה ובטיחות למטיילי סולו',
      ],
      discoveryTips: [
        'בחרו טיולי סולו לטיפים לוגיסטיים או צילומי רחפן להשראה חזותית.',
        'שלבו עם אוכל ובישול למציאת עוד יוצרי אוכל רחוב.',
      ],
      faqs: [
        {
          question: 'אילו סגנונות טיול מופיעים בקטגוריה?',
          answer:
            'סיפורי דקה (@nasdaily), יומני מדינות (@drewbinsky), סרטי רחפן (@samkolder), הרפתקאות אנושיות (@yes_theory) וטיולי סולו (@lexie.limitless).',
        },
        {
          question: 'אפשר לסנן יוצרי טיולים לפי נושא?',
          answer:
            'כן, באמצעות תיבת החיפוש וכפתורי הנושא מעל הרשימה.',
        },
        {
          question: 'צריך חשבון טיקטוק לצפייה במדריכי הטיולים?',
          answer:
            'לא, כל פרופיל ציבורי נפתח ישירות בדפדפן.',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'חשבונות חיות מחמד בטיקטוק: כלבים, חתולים והצלה',
      metaDesc:
        'עיינו בחשבונות חיות מחמד ציבוריים בטיקטוק: חתול שף במטבח זעיר, טעימות גולדן רטריבר, טריקים ואימוץ.',
      introduction:
        'חיות מחמד ובעלי חיים מציג חשבונות משפחתיים של כלבים וחתולים המפורסמים במטבח מיניאטורי לחתול, מבחני טעימה עם כתוביות מצחיקות, טריקים זריזים וסיפורי אימוץ והצלה.',
      contentFormats: [
        'מיני-מתכונים וכלי בישול זעירים בכיכובו של חתול רגוע',
        'טעימות בטוחות של גולדן רטריבר עם כתוביות משעשעות',
        'טריקים של פומרניאן, תלבושות קלילות ופרודיות ביתיות',
        'רגעי יומיום המעודדים אימוץ חיות ממקלטים',
      ],
      discoveryTips: [
        'השתמשו בתגיות הנושא להפרדה מהירה בין חתולים לכלבים.',
        'כל החשבונות נפתחים ישירות בדפדפן בצורה ידידותית למשפחה.',
      ],
      faqs: [
        {
          question: 'אילו חשבונות בעלי חיים נכללים במדריך?',
          answer:
            'הרשימה כוללת את @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug ו-@nala_cat.',
        },
        {
          question: 'האם משפחות יכולות לצפות ללא חשבון טיקטוק?',
          answer:
            'כן, כל פרופיל ציבורי נטען ישירות בדפדפן ללא התחברות.',
        },
        {
          question: 'כיצד מסודרת רשימת חיות המחמד?',
          answer:
            'כברירת מחדל לפי עוקבים מתמונת המצב של 28 בנובמבר 2026.',
        },
      ],
    },
  },
  hi: {
    comedy: {
      metaTitle: 'TikTok कॉमेडी और मनोरंजन क्रिएटर्स डायरेक्टरी',
      metaDesc:
        'बिना अकाउंट के पब्लिक TikTok कॉमेडी प्रोफाइल देखें: साइलेंट रिएक्शन स्किट, विज़ुअल इल्यूज़न, बीटबॉक्स और कैरेक्टर कॉमेडी।',
      introduction:
        'कॉमेडी और मनोरंजन डायरेक्टरी में मूक प्रतिक्रिया वीडियो, मैच-कट ऑप्टिकल इल्यूज़न, मल्टी-कैरेक्टर पारिवारिक स्किट और बीटबॉक्स करने वाले पब्लिक TikTok क्रिएटर्स शामिल हैं। विषय या देश के अनुसार फ़िल्टर करें और बिना लॉगिन किसी भी प्रोफाइल को खोलें।',
      contentFormats: [
        'जटिल लाइफ हैक्स की तुलना सरल उपायों से करने वाले साइलेंट रिएक्शन',
        'लगातार एक टेक में फिल्माए गए ऑप्टिकल इल्यूज़न और मैच-कट शॉर्ट्स',
        'एक ही कलाकार द्वारा निभाए गए कई किरदारों वाले पारिवारिक स्किट',
        'स्टूडियो माइक्रोफोन बीटबॉक्स और लयबद्ध म्यूजिकल कॉमेडी क्लिप्स',
      ],
      discoveryTips: [
        'मूक विज़ुअल कॉमेडी और संवाद वाले स्किट अलग करने के लिए विषय टैग चुनें।',
        'बिना लॉगिन हाल के पब्लिक वीडियो देखने के लिए किसी भी प्रोफाइल कार्ड को खोलें।',
      ],
      faqs: [
        {
          question: 'इस श्रेणी में किस तरह के कॉमेडी क्रिएटर्स शामिल हैं?',
          answer:
            'इसमें साइलेंट कॉमेडी (@khaby.lame), विज़ुअल इल्यूज़न (@zachking), मल्टी-कैरेक्टर अभिनय (@kallmekris), बीटबॉक्स (@spencerx), बड़े चैलेंज (@mrbeast) और म्यूजिकल कॉमेडी (@jasonderulo) शामिल हैं।',
        },
        {
          question: 'कॉमेडी क्रिएटर्स को किस क्रम में दिखाया गया है?',
          answer:
            'डिफ़ॉल्ट रूप से 28 नवंबर 2026 के संदर्भ फॉलोअर्स के अनुसार घटते क्रम में; आप लाइक्स या नाम से भी क्रम बदल सकते हैं।',
        },
        {
          question: 'क्या बिना TikTok अकाउंट के कॉमेडी प्रोफाइल देखे जा सकते हैं?',
          answer:
            'हाँ, किसी भी कार्ड पर क्लिक करने से बिना लॉगिन सीधे ब्राउज़र में पब्लिक प्रोफाइल खुलती है।',
        },
      ],
    },
    'food-cooking': {
      metaTitle: 'TikTok फूड और कुकिंग क्रिएटर्स: शेफ और रेसिपी',
      metaDesc:
        'पब्लिक TikTok कुकिंग और फूड क्रिएटर्स देखें: ASMR कुकिंग, इतालवी पास्ता, फिल्मों के व्यंजन और ओपन-फायर ग्रिलिंग।',
      introduction:
        'फूड और कुकिंग डायरेक्टरी में पब्लिक शेफ और रेसिपी क्रिएटर्स शामिल हैं जो तेज़ ASMR कुकिंग, ताज़ा इतालवी पास्ता, तुर्की ओपन-फायर ग्रिलिंग और फिल्मों से प्रेरित व्यंजन बनाते हैं।',
      contentFormats: [
        'बिना बातचीत के कुरकुरी आवाज़ वाले नज़दीकी ASMR कुकिंग शॉट्स',
        'मशहूर शेफ द्वारा घरेलू रेसिपी पर स्प्लिट-स्क्रीन समीक्षा डुएट्स',
        'तेज़ कट्स में फिल्मों और एनीमेशन के मशहूर व्यंजनों की घर में तैयारी',
        'हाथ से बने पास्ता के आकार और घर पर बने बेहतर फास्ट फूड',
      ],
      discoveryTips: [
        'बिना वॉइसओवर के विज़ुअल रेसिपी स्टेप्स के लिए ASMR कुकिंग टैग चुनें।',
        'इटली, जापान, तुर्की और अमेरिका की पाक शैलियों के लिए देश फ़िल्टर आज़माएं।',
      ],
      faqs: [
        {
          question: 'फूड और कुकिंग श्रेणी में कौन सी शैलियां शामिल हैं?',
          answer:
            'इसमें ओपन-फायर ग्रिल (@cznburak), ASMR स्नैक्स (@bayashi.tiktok), शेफ डुएट्स (@gordonramsayofficial), फिल्मी रेसिपी (@albert_cancook), पास्ता (@the_pastaqueen) और होममेड क्लासिक्स (@joshuaweissman) हैं।',
        },
        {
          question: 'क्या कार्ड पर दिख रहे आंकड़े लाइव हैं?',
          answer:
            'कार्ड 28 नवंबर 2026 का संदर्भ स्नैपशॉट दिखाते हैं; लाइव पब्लिक गिनती देखने के लिए किसी प्रोफाइल पेज को खोलें।',
        },
        {
          question: 'क्या रेसिपी प्रोफाइल देखने के लिए TikTok ऐप चाहिए?',
          answer:
            'नहीं, सभी पब्लिक क्रिएटर प्रोफाइल सीधे आपके ब्राउज़र में खुलती हैं।',
        },
      ],
    },
    'tech-ai': {
      metaTitle: 'TikTok टेक और AI क्रिएटर्स: रिव्यू और हार्डवेयर',
      metaDesc:
        'पब्लिक TikTok टेक प्रोफाइल देखें: स्मार्टफोन कैमरा तुलना, कस्टम PC बिल्ड, अनोखे गैजेट और स्टूडियो डेस्क बिना लॉगिन।',
      introduction:
        'टेक और AI डायरेक्टरी में हार्डवेयर समीक्षक और PC निर्माता शामिल हैं जो स्मार्टफोन कैमरा ब्लाइंड टेस्ट, बैटरी परीक्षण, अनोखे गैजेट्स और कस्टम PC बिल्ड साझा करते हैं।',
      contentFormats: [
        'कम रोशनी, ज़ूम और रंग सटीकता की स्मार्टफोन कैमरा तुलना',
        'बैटरी ड्रेन, स्क्रीन ब्राइटनेस और प्रोसेसर गति परीक्षण',
        'कस्टम वॉटर-कूल्ड PC बिल्ड, सर्वर लैब और पुर्जों का विश्लेषण',
        'Apple अनबॉक्सिंग और मल्टी-कैमरा एडिटिंग डेस्क टूर',
      ],
      discoveryTips: [
        'मोबाइल कैमरा तुलना और PC हार्डवेयर बिल्ड अलग करने के लिए विषय टैग इस्तेमाल करें।',
        'आधिकारिक चैनल की पुष्टि के लिए सत्यापन बैज और @हैंडल वर्तनी जांचें।',
      ],
      faqs: [
        {
          question: 'इस टेक डायरेक्टरी में किस तरह के क्रिएटर्स हैं?',
          answer:
            'स्टूडियो रिव्यू (@mkbhd), कैमरा फेस-ऑफ (@supersaf), गैजेट राउंडअप (@mrwhosetheboss), Apple गियर (@ijustine) और PC हार्डवेयर (@linustech)।',
        },
        {
          question: 'आधिकारिक टेक क्रिएटर की पहचान कैसे करें?',
          answer:
            'कार्ड पर सत्यापित स्थिति और सटीक @username मिलाएं और प्रोफाइल पेज पर हालिया वीडियो देखें।',
        },
        {
          question: 'क्या टेक क्रिएटर की एंगेजमेंट दर जांची जा सकती है?',
          answer:
            'हाँ, किसी भी @username को हमारे प्रोफाइल एनालिटिक्स टूल में डालकर जांचें।',
        },
      ],
    },
    gaming: {
      metaTitle: 'TikTok गेमिंग और ईस्पोर्ट्स क्रिएटर्स: स्ट्रीमर्स',
      metaDesc:
        'पब्लिक TikTok गेमिंग अकाउंट्स देखें: बैटल रॉयल हाइलाइट्स, मैप रणनीति, FPS स्क्वाड ह्यूमर और वैरायटी स्ट्रीम्स बिना लॉगिन।',
      introduction:
        'गेमिंग और ईस्पोर्ट्स डायरेक्टरी में लाइव स्ट्रीमर्स और प्रतिस्पर्धी खिलाड़ी शामिल हैं जो 60fps बैटल रॉयल क्लच, मैप रणनीति, स्पीडरन और टीम ह्यूमर साझा करते हैं।',
      contentFormats: [
        'लाइव स्ट्रीम से लिए गए निर्णायक बैटल रॉयल एंड-गेम क्लिप्स',
        'सीज़न मैप बदलावों और हथियार अपडेट की व्याख्या करने वाले रीप्ले',
        'मल्टीप्लेयर को-ऑप मैचों के मज़ेदार वेबकैम रिएक्शन',
        'सटीक शूटर मैकेनिक्स और तेज़ स्पीडरन प्रयास',
      ],
      discoveryTips: [
        'रणनीति गाइड और मनोरंजन स्ट्रीम क्लिप अलग देखने के लिए विषय टैग चुनें।',
        'बिना स्ट्रीमिंग प्लेटफॉर्म लॉगिन सीधे ब्राउज़र में पब्लिक प्रोफाइल खोलें।',
      ],
      faqs: [
        {
          question: 'गेमिंग और ईस्पोर्ट्स में कौन से अकाउंट शामिल हैं?',
          answer:
            'बैटल रॉयल स्ट्रीमर्स (@ninja, @tfue), मैप रणनीति (@sypherpk), FPS स्क्वाड कॉमेडी (@timthetatman) और वैरायटी गेमिंग (@pokimane)।',
        },
        {
          question: 'क्या गेमिंग प्रोफाइल देखने के लिए अकाउंट चाहिए?',
          answer:
            'नहीं, हर पब्लिक प्रोफाइल ब्राउज़र में बिना लॉगिन खुलता है।',
        },
        {
          question: 'सूची में दिख रहे आंकड़े कब के हैं?',
          answer:
            'यह 28 नवंबर 2026 के संदर्भ स्नैपशॉट हैं; किसी भी प्रोफाइल पेज पर लाइव आंकड़े लोड होते हैं।',
        },
      ],
    },
    'fitness-sports': {
      metaTitle: 'TikTok फिटनेस और स्पोर्ट्स क्रिएटर्स: कैलिसथेनिक्स',
      metaDesc:
        'पब्लिक TikTok फिटनेस प्रोफाइल खोजें: शुरुआती बॉडीवेट अभ्यास, स्ट्रीट कैलिसथेनिक्स, जिम फॉर्म और स्टंट्स बिना अकाउंट।',
      introduction:
        'फिटनेस और स्पोर्ट्स डायरेक्टरी में कोच और एथलीट शामिल हैं जो शुरुआती स्तर के बॉडीवेट अभ्यास, कैलिसथेनिक्स कौशल, जिम स्ट्रेंथ फॉर्म और आउटडोर स्टंट्स साझा करते हैं।',
      contentFormats: [
        'दीवार पुशअप्स से शुरू होने वाले सरल बॉडीवेट अभ्यास विकल्प',
        'टाइमर और स्लो-मोशन के साथ आउटडोर कैलिसथेनिक्स ट्यूटोरियल',
        'जिम में सही फॉर्म के साथ हल्का-फुल्का वर्कआउट ह्यूमर',
        'खुले मैदान में एक्रोबैटिक स्टंट्स और बॉडीबिल्डिंग स्प्लिट्स',
      ],
      discoveryTips: [
        'घर पर बिना उपकरण व्यायाम के लिए शुरुआती फिटनेस टैग देखें।',
        'पूरी प्रोफाइल खोलने से पहले कोचिंग शैली की तुलना करें।',
      ],
      faqs: [
        {
          question: 'क्या इस श्रेणी में शुरुआती लोगों के लिए फिटनेस कोच हैं?',
          answer:
            'हाँ, @hybridcalisthenics शुरुआती स्तर के अभ्यासों पर ध्यान देते हैं, साथ में @chris_heria, @demibagby, @leanbeefpatty और @cbum भी शामिल हैं।',
        },
        {
          question: 'क्या बिना मोबाइल ऐप के वर्कआउट वीडियो देखे जा सकते हैं?',
          answer:
            'हाँ, किसी भी कार्ड पर क्लिक करने से सीधे ब्राउज़र में पब्लिक प्रोफाइल खुलती है।',
        },
        {
          question: 'क्या प्रोफाइल देखने से क्रिएटर को पता चलता है?',
          answer:
            'नहीं, बिना लॉगिन पब्लिक व्यू से कोई विज़िटर रिकॉर्ड नहीं बनता।',
        },
      ],
    },
    'dance-music': {
      metaTitle: 'TikTok डांस और म्यूजिक क्रिएटर्स: कोरियोग्राफी',
      metaDesc:
        'पब्लिक TikTok डांस और म्यूजिक प्रोफाइल देखें: सिंक्रोनाइज़्ड कोरियोग्राफी, बीट-सिंक क्लिप और स्टूडियो वोकल बिना लॉगिन।',
      introduction:
        'डांस और म्यूजिक डायरेक्टरी कोरियोग्राफर, स्ट्रीट-डांस क्रू और पॉप गायकों को एक साथ लाती है। बायो की तुलना करें, विषय फ़िल्टर करें और बिना लॉगिन पब्लिक प्रोफाइल खोलें।',
      contentFormats: [
        'पॉप और हिप-हॉप धुनों पर सटीक सोलो डांस रूटीन',
        'सेंटर फ्रेम में बीट-सिंक प्रदर्शन और पॉप सिंगल टीज़र',
        'सार्वजनिक स्थानों पर वन-टेक ग्रुप स्ट्रीट डांस',
        'स्टूडियो रिकॉर्डिंग सत्र और कॉन्सर्ट रिहर्सल झलकियां',
      ],
      discoveryTips: [
        'डांसर या गायक चुनने के लिए डांस ट्रेंड्स बनाम पॉप सिंगल्स फ़िल्टर करें।',
        'बीटबॉक्स कलाकारों के लिए कॉमेडी और मनोरंजन श्रेणी भी देखें।',
      ],
      faqs: [
        {
          question: 'डांस और म्यूजिक में कौन से क्रिएटर्स शामिल हैं?',
          answer:
            'कोरियोग्राफर व डांसर (@charlidamelio, @michael.le, @addisonre) और पॉप गायिकाएं (@bellapoarch, @dixiedamelio)।',
        },
        {
          question: 'क्या बिना TikTok अकाउंट के डांस वीडियो देख सकते हैं?',
          answer:
            'हाँ, कोई भी पब्लिक प्रोफाइल सीधे ब्राउज़र में खुलता है।',
        },
        {
          question: 'लिस्टिंग किस आधार पर क्रमबद्ध है?',
          answer:
            'डिफ़ॉल्ट रूप से 28 नवंबर 2026 के संदर्भ फॉलोअर्स के अनुसार घटते क्रम में।',
        },
      ],
    },
    'beauty-fashion': {
      metaTitle: 'TikTok ब्यूटी और फैशन क्रिएटर्स: मेकअप व स्किनकेयर',
      metaDesc:
        'पब्लिक TikTok ब्यूटी व फैशन प्रोफाइल देखें: फाउंडेशन वियर टेस्ट, स्किनकेयर सामग्री विश्लेषण, 3D फेस पेंट और स्टाइलिंग।',
      introduction:
        'ब्यूटी और फैशन डायरेक्टरी मेकअप कलाकारों, स्किनकेयर विशेषज्ञों, 3D इल्यूज़न फेस पेंटर्स और फैशन स्टाइलिस्ट को दिखाती है। कॉस्मेटिक समीक्षा, सामग्री शिक्षा या आउटफिट स्टाइलिंग के अनुसार फ़िल्टर करें।',
      contentFormats: [
        'रिंग-लाइट में वास्तविक त्वचा टेक्सचर के साथ फाउंडेशन वियर टेस्ट',
        'नियासिनामाइड और SPF जैसी सामग्री की आसान व्याख्या',
        'टाइम-लैप्स 3D ऑप्टिकल इल्यूज़न फेस पेंटिंग',
        'थीम और रंग पैलेट पर आधारित हाई-फैशन आउटफिट चैलेंज',
      ],
      discoveryTips: [
        'शैक्षिक स्किनकेयर जानकारी के लिए स्किनकेयर सामग्री टैग चुनें।',
        'प्रोफाइल खोलने से पहले देश और सत्यापन बैज जांचें।',
      ],
      faqs: [
        {
          question: 'ब्यूटी और फैशन श्रेणी में कौन से विषय शामिल हैं?',
          answer:
            'मेकअप टेस्ट (@mikaylanogueira), एडिटोरियल आई लुक (@jamescharles), स्किनकेयर (@hyram), 3D फेस पेंट (@abbyroberts) और फैशन स्टाइलिंग (@wisdomkaye)।',
        },
        {
          question: 'क्या ब्यूटी प्रोफाइल गुमनाम रूप से देखे जा सकते हैं?',
          answer:
            'हाँ, बिना लॉगिन और बिना किसी विज़िट रिकॉर्ड के पब्लिक प्रोफाइल खुलते हैं।',
        },
        {
          question: 'क्या नाम या लाइक्स के अनुसार क्रिएटर्स को क्रमबद्ध कर सकते हैं?',
          answer:
            'हाँ, कार्ड के ऊपर मौजूद सॉर्ट विकल्प का उपयोग करें।',
        },
      ],
    },
    'education-science': {
      metaTitle: 'TikTok शिक्षा और विज्ञान क्रिएटर्स: STEM और अंतरिक्ष',
      metaDesc:
        'पब्लिक TikTok विज्ञान और STEM प्रोफाइल खोजें: जीव विज्ञान Q&A, लैब केमिस्ट्री, स्पेस टेलीस्कोप और फिजिक्स डेमो बिना लॉगिन।',
      introduction:
        'शिक्षा और विज्ञान डायरेक्टरी उन विज्ञान संचारकों, इंजीनियरों और रसायनज्ञों को प्रमुखता देती है जो अंतरिक्ष खोजों, जीव विज्ञान प्रश्नों, लैब प्रयोगों और फिजिक्स को सरल वीडियो में समझाते हैं।',
      contentFormats: [
        'दर्शकों के सवालों पर आधारित ग्रीन-स्क्रीन जीव विज्ञान व अंतरिक्ष व्याख्या',
        'नए स्पेस टेलीस्कोप चित्रों और ग्रहों का निर्देशित परिचय',
        'सुरक्षा निर्देशों के साथ लैब कांच के उपकरणों में केमिस्ट्री अभिक्रियाएं',
        'स्लो-मोशन इंजीनियरिंग बिल्ड और टेबलटॉप फिजिक्स प्रयोग',
      ],
      discoveryTips: [
        'स्पेस टेलीस्कोप, केमिस्ट्री प्रयोग या इंजीनियरिंग चुनने के लिए टैग फ़िल्टर आज़माएं।',
        'हार्डवेयर परीक्षण के लिए टेक और AI श्रेणी भी देखें।',
      ],
      faqs: [
        {
          question: 'इस श्रेणी में कौन से STEM विषय शामिल हैं?',
          answer:
            'जीव विज्ञान व अंतरिक्ष (@hankgreen), इंजीनियरिंग (@markrober), लैब केमिस्ट्री (@nilered), खगोल भौतिकी (@astro_alexandra) और फिजिक्स/जलवायु (@billnye)।',
        },
        {
          question: 'क्या छात्र बिना अकाउंट के ये प्रोफाइल खोल सकते हैं?',
          answer:
            'हाँ, सभी पब्लिक प्रोफाइल स्कूल या घर के ब्राउज़र में बिना साइन-इन खुलते हैं।',
        },
        {
          question: 'क्या डायरेक्टरी में सूचीबद्ध वैज्ञानिक अकाउंट सत्यापित हैं?',
          answer:
            'हाँ, सभी पांच क्रिएटर हमारे डेटासेट में सत्यापित पब्लिक हैंडल हैं।',
        },
      ],
    },
    'travel-adventure': {
      metaTitle: 'TikTok ट्रैवल क्रिएटर्स: गाइड और ड्रोन व्लॉग्स',
      metaDesc:
        'पब्लिक TikTok ट्रैवल प्रोफाइल देखें: एक मिनट की सांस्कृतिक कहानियां, स्ट्रीट फूड डायरी, ड्रोन सिनेमा और सोलो यात्रा गाइड।',
      introduction:
        'ट्रैवल और लाइफस्टाइल डायरेक्टरी में विश्व यात्री, ड्रोन फिल्ममेकर और सांस्कृतिक दस्तावेज़कार शामिल हैं जो स्थानीय बाजार, 60-सेकंड वैश्विक कहानियां, ड्रोन दृश्य और सोलो ट्रैवल टिप्स साझा करते हैं।',
      contentFormats: [
        'विश्व भर की परंपराओं और नवप्रवर्तकों पर 60-सेकंड की मिनी-डॉक्यूमेंट्री',
        'स्थानीय बाजारों और स्ट्रीट फूड को दिखाती देश-दर-देश यात्रा डायरी',
        'प्रकृति और शहरों के ऊपर FPV ड्रोन से बने सिनेमैटिक ट्रांज़िशन',
        'सोलो यात्रियों के लिए सुरक्षा, पैकिंग और बजट गाइड',
      ],
      discoveryTips: [
        'यात्रा योजना के लिए सोलो ट्रैवल या सुंदर दृश्यों के लिए ड्रोन टैग चुनें।',
        'अधिक स्ट्रीट फूड क्रिएटर्स के लिए फूड और कुकिंग श्रेणी देखें।',
      ],
      faqs: [
        {
          question: 'ट्रैवल और लाइफस्टाइल में किस तरह की यात्रा सामग्री मिलती है?',
          answer:
            'एक मिनट की कहानियां (@nasdaily), देश डायरी (@drewbinsky), ड्रोन फिल्में (@samkolder), मानवीय यात्राएं (@yes_theory) और सोलो यात्रा (@lexie.limitless)।',
        },
        {
          question: 'क्या विषय या देश से ट्रैवल क्रिएटर खोज सकते हैं?',
          answer:
            'हाँ, ऊपर दिए सर्च बॉक्स और फ़िल्टर का उपयोग करें।',
        },
        {
          question: 'क्या ट्रैवल प्रोफाइल देखने के लिए लॉगिन ज़रूरी है?',
          answer:
            'नहीं, हर पब्लिक प्रोफाइल सीधे ब्राउज़र में खुलता है।',
        },
      ],
    },
    'pets-animals': {
      metaTitle: 'TikTok पालतू जानवर और पेट अकाउंट्स: डॉग्स व कैट्स',
      metaDesc:
        'पब्लिक TikTok पेट अकाउंट देखें: मिनिएचर किचन बिल्ली, गोल्डन रिट्रीवर स्वाद परीक्षण, कुत्तों के करतब और रेस्क्यू कहानियां।',
      introduction:
        'पालतू जानवर और जीव डायरेक्टरी परिवार के अनुकूल पब्लिक कुत्ते व बिल्ली अकाउंट्स दिखाती है, जिनमें मिनिएचर किचन वाली बिल्ली, गोल्डन रिट्रीवर टेस्ट, पोमेरेनियन करतब और रेस्क्यू बिल्ली की कहानियां शामिल हैं।',
      contentFormats: [
        'बर्तनों के छोटे सेट के साथ शांत बिल्ली के मिनिएचर कुकिंग स्किट',
        'गोल्डन रिट्रीवर के मज़ेदार स्वाद परीक्षण और हास्य कैप्शन',
        'चपल डॉग करतब, मौसमी पोशाक और आरामदेह पैरोडी',
        'शेल्टर से गोद लेने और जिम्मेदार देखभाल को दर्शाते दैनिक पल',
      ],
      discoveryTips: [
        'बिल्लियों, कुत्तों या रेस्क्यू कहानियों के बीच चुनने के लिए टैग फ़िल्टर दबाएं।',
        'सभी पारिवारिक अकाउंट बिना ऐप इंस्टॉल किए सीधे ब्राउज़र में खुलते हैं।',
      ],
      faqs: [
        {
          question: 'इस डायरेक्टरी में कौन से पेट अकाउंट सूचीबद्ध हैं?',
          answer:
            'इसमें @thatlittlepuff, @tuckerbudzyn, @jiffpom, @itsdougthepug और @nala_cat शामिल हैं।',
        },
        {
          question: 'क्या परिवार बिना TikTok अकाउंट बनाए ये वीडियो देख सकते हैं?',
          answer:
            'हाँ, सभी पब्लिक प्रोफाइल बिना लॉगिन सीधे ब्राउज़र में खुलते हैं।',
        },
        {
          question: 'पालतू जानवरों की सूची किस क्रम में है?',
          answer:
            'डिफ़ॉल्ट रूप से 28 नवंबर 2026 के संदर्भ फॉलोअर्स के अनुसार घटते क्रम में।',
        },
      ],
    },
  },
};

function isValidLocalizedEntry(entry: LocalizedCreatorEntry | undefined): boolean {
  if (!entry) return false;
  return Boolean(
    entry.bio.trim() &&
      entry.knownFor.trim() &&
      entry.contentStyle.trim() &&
      Array.isArray(entry.postingTopics) &&
      entry.postingTopics.length >= 2 &&
      Array.isArray(entry.highlights) &&
      entry.highlights.length >= 2
  );
}

function isValidLocalizedCategoryEntry(
  entry: LocalizedCategoryEntry | undefined
): boolean {
  if (!entry) return false;
  return Boolean(
    entry.metaTitle.trim() &&
      entry.metaDesc.trim() &&
      entry.introduction.trim().length >= 40 &&
      Array.isArray(entry.contentFormats) &&
      entry.contentFormats.length >= 3 &&
      Array.isArray(entry.discoveryTips) &&
      entry.discoveryTips.length >= 2 &&
      Array.isArray(entry.faqs) &&
      entry.faqs.length >= 2
  );
}

export function hasLocalizedCreatorContent(
  username: string,
  lang: LanguageCode
): boolean {
  const clean = username.toLowerCase().replace(/^@+/, '').trim();
  if (!clean) return false;
  if (lang === 'en') return true;
  const map = CREATOR_LOCALE_MAPS[lang];
  return isValidLocalizedEntry(map?.[clean]);
}

export function hasLocalizedCategoryContent(
  slug: string,
  lang: LanguageCode
): boolean {
  const cleanSlug = slug.toLowerCase().trim() as CategorySlug;
  if (!cleanSlug) return false;
  if (lang === 'en') return true;
  const langMap = LOCALIZED_CATEGORY_DATA[lang];
  return isValidLocalizedCategoryEntry(langMap?.[cleanSlug]);
}

export function getLocalizedCreatorProfile(
  creator: CreatorData,
  lang: LanguageCode
): LocalizedCreatorProfile {
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const catMap = CATEGORY_NICHE_KEY_MAP[creator.categorySlug];
  const localizedCategory = catMap
    ? uiDict[catMap.nameKey] || creator.category
    : creator.category;

  if (lang === 'en') {
    return {
      ...creator,
      category: localizedCategory,
      isLocalized: true,
    };
  }

  const clean = creator.username.toLowerCase().replace(/^@+/, '').trim();
  const localized = CREATOR_LOCALE_MAPS[lang]?.[clean];

  if (!isValidLocalizedEntry(localized) || !localized) {
    return {
      ...creator,
      category: localizedCategory,
      isLocalized: false,
    };
  }

  return {
    ...creator,
    category: localizedCategory,
    bio: localized.bio,
    knownFor: localized.knownFor,
    contentStyle: localized.contentStyle,
    postingTopics: localized.postingTopics,
    highlights: localized.highlights,
    isLocalized: true,
  };
}

export function getLocalizedCategoryBundle(
  category: CategoryData,
  lang: LanguageCode
): LocalizedCategoryBundle {
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const keyMap = CATEGORY_NICHE_KEY_MAP[category.slug];

  const localizedName = keyMap
    ? uiDict[keyMap.nameKey] || category.name
    : category.name;
  const localizedDesc = keyMap
    ? uiDict[keyMap.descKey] || category.shortDescription
    : category.shortDescription;

  if (lang === 'en') {
    return {
      name: localizedName,
      description: localizedDesc,
      metaTitle: category.title,
      metaDesc: category.seoDescription,
      introduction: category.introduction,
      contentFormats: category.contentFormats,
      discoveryTips: category.discoveryTips,
      faqs: category.faqs,
      isLocalized: true,
    };
  }

  const slugKey = category.slug.toLowerCase() as CategorySlug;
  const localizedEntry = LOCALIZED_CATEGORY_DATA[lang]?.[slugKey];

  if (!isValidLocalizedCategoryEntry(localizedEntry) || !localizedEntry) {
    return {
      name: localizedName,
      description: localizedDesc,
      metaTitle: category.title,
      metaDesc: category.seoDescription,
      introduction: category.introduction,
      contentFormats: category.contentFormats,
      discoveryTips: category.discoveryTips,
      faqs: category.faqs,
      isLocalized: false,
    };
  }

  return {
    name: localizedName,
    description: localizedDesc,
    metaTitle: localizedEntry.metaTitle,
    metaDesc: localizedEntry.metaDesc,
    introduction: localizedEntry.introduction,
    contentFormats: localizedEntry.contentFormats,
    discoveryTips: localizedEntry.discoveryTips,
    faqs: localizedEntry.faqs,
    isLocalized: true,
  };
}

export function getLocalizedCreatorFaqs(
  creator: CreatorData,
  lang: LanguageCode
): CreatorFaqItem[] {
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const localized = getLocalizedCreatorProfile(creator, lang);
  const localizedCountry =
    uiDict[`country.${creator.country}`] || creator.country;
  const topicsText = localized.postingTopics.join(', ');
  const firstHighlight = localized.highlights[0] || localized.knownFor;

  switch (lang) {
    case 'ar':
      return [
        {
          q: `ما نوع المحتوى الذي ينشره ${localized.displayName} (@${localized.username}) على تيك توك؟`,
          a: `ينتمي ${localized.displayName} (@${localized.username}) إلى تصنيف ${localized.category} من ${localizedCountry}، ويشتهر بـ: ${localized.knownFor}. تشمل أبرز المواضيع في هذا الحساب: ${topicsText}.`,
        },
        {
          q: `ما الذي يميز أسلوب الفيديو لدى ${localized.displayName}؟`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `كيف أتحقق من بيانات @${localized.username} الحالية أو أشاهد منشوراته العامة بدون حساب؟`,
          a: `يعرض القسم التفاعلي في أعلى الصفحة بيانات الحساب العامة المتاحة ومقاطع الفيديو مباشرة في المتصفح بدون تسجيل دخول. تمثل أرقام الدليل في الملخص لقطة مرجعية بتاريخ ${localized.snapshotDate}، وقد تختلف الإحصائيات المباشرة داخل التطبيق.`,
        },
      ];
    case 'fr':
      return [
        {
          q: `Quel type de contenu publie ${localized.displayName} (@${localized.username}) sur TikTok ?`,
          a: `${localized.displayName} (@${localized.username}) publie dans la catégorie ${localized.category} (${localizedCountry}) et se fait connaître pour : ${localized.knownFor}. Thèmes fréquents : ${topicsText}.`,
        },
        {
          q: `Qu’est-ce qui caractérise le style vidéo de ${localized.displayName} ?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `Comment consulter le profil public @${localized.username} sans compte et à quand datent les chiffres ?`,
          a: `La visionneuse en haut de page interroge le profil public et les vidéos récentes directement dans votre navigateur sans connexion. Les compteurs du tableau récapitulatif reflètent un instantané éditorial daté du ${localized.snapshotDate}.`,
        },
      ];
    case 'es':
      return [
        {
          q: `¿Qué tipo de contenido publica ${localized.displayName} (@${localized.username}) en TikTok?`,
          a: `${localized.displayName} (@${localized.username}) publica en la categoría ${localized.category} (${localizedCountry}) y destaca por: ${localized.knownFor}. Temas habituales: ${topicsText}.`,
        },
        {
          q: `¿Qué define el estilo y formato de video de ${localized.displayName}?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `¿Cómo ver el perfil público de @${localized.username} sin cuenta y de cuándo son las cifras?`,
          a: `El visor superior carga los datos públicos y videos recientes directamente en tu navegador sin iniciar sesión. Las cifras de referencia en la ficha corresponden a la actualización del directorio del ${localized.snapshotDate}.`,
        },
      ];
    case 'de':
      return [
        {
          q: `Welche Inhalte veröffentlicht ${localized.displayName} (@${localized.username}) auf TikTok?`,
          a: `${localized.displayName} (@${localized.username}) gehört zur Kategorie ${localized.category} (${localizedCountry}) und ist bekannt für: ${localized.knownFor}. Häufige Themen: ${topicsText}.`,
        },
        {
          q: `Was zeichnet den Videostil von ${localized.displayName} aus?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `Kann ich das öffentliche Profil @${localized.username} ohne Konto ansehen und wie aktuell sind die Zahlen?`,
          a: `Der Profil-Viewer oben lädt verfügbare öffentliche Profildaten und aktuelle Videos direkt im Browser ohne Anmeldung. Die Zahlen in der Verzeichnistabelle sind ein Referenzstand vom ${localized.snapshotDate}.`,
        },
      ];
    case 'ru':
      return [
        {
          q: `Какой контент публикует ${localized.displayName} (@${localized.username}) в TikTok?`,
          a: `${localized.displayName} (@${localized.username}) ведет профиль в категории «${localized.category}» (${localizedCountry}). Главная тема: ${localized.knownFor}. Основные рубрики: ${topicsText}.`,
        },
        {
          q: `В чем особенность стиля и формата видео ${localized.displayName}?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `Как посмотреть публичный профиль @${localized.username} без аккаунта и насколько точны цифры?`,
          a: `Интерактивный просмотрщик выше загружает доступные публичные данные и свежие ролики прямо в браузере без входа. Сводные показатели в таблице являются справочным снимком каталога от ${localized.snapshotDate}.`,
        },
      ];
    case 'zh':
      return [
        {
          q: `${localized.displayName} (@${localized.username}) 在 TikTok 上发布什么内容？`,
          a: `${localized.displayName} (@${localized.username}) 属于来自${localizedCountry}的${localized.category}创作者，核心特色为：${localized.knownFor}。常见主题包括：${topicsText}。`,
        },
        {
          q: `${localized.displayName} 的视频制作与剪辑风格有什么特点？`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `如何免账号查看 @${localized.username} 的公开主页？页面数据是否为实时值？`,
          a: `页面上方的查看器会直接免登录在浏览器中加载该账号的公开资料与近期作品；下方信息表中的数值为 ${localized.snapshotDate} 收录的目录参考快照，实际数据以实时加载或 TikTok 官方主页为准。`,
        },
      ];
    case 'pt':
      return [
        {
          q: `Que tipo de conteúdo ${localized.displayName} (@${localized.username}) publica no TikTok?`,
          a: `${localized.displayName} (@${localized.username}) atua na categoria ${localized.category} (${localizedCountry}) e é reconhecido por: ${localized.knownFor}. Temas principais: ${topicsText}.`,
        },
        {
          q: `O que define o estilo e formato de vídeo de ${localized.displayName}?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `Como ver o perfil público @${localized.username} sem conta e qual a data das estatísticas?`,
          a: `O visualizador no topo carrega o perfil público e os vídeos disponíveis direto no navegador sem login. Os números na tabela resumida representam um registro de referência do diretório de ${localized.snapshotDate}.`,
        },
      ];
    case 'he':
      return [
        {
          q: `איזה סוג תוכן מפרסם ${localized.displayName} (@${localized.username}) בטיקטוק?`,
          a: `${localized.displayName} (@${localized.username}) פעיל בקטגוריית ${localized.category} (${localizedCountry}), ומוכר בזכות: ${localized.knownFor}. נושאים מרכזיים: ${topicsText}.`,
        },
        {
          q: `מה מאפיין את סגנון הווידאו והעריכה של ${localized.displayName}?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `כיצד צופים בפרופיל הציבורי של @${localized.username} ללא חשבון ומה תאריך הנתונים?`,
          a: `המציג בראש העמוד טוען נתונים ציבוריים וסרטונים זמינים ישירות בדפדפן ללא התחברות. נתוני הטבלה מהווים תמונת מצב של המדריך מתאריך ${localized.snapshotDate}.`,
        },
      ];
    case 'hi':
      return [
        {
          q: `${localized.displayName} (@${localized.username}) TikTok पर किस तरह का कंटेंट साझा करते हैं?`,
          a: `${localized.displayName} (@${localized.username}) ${localizedCountry} के एक ${localized.category} क्रिएटर हैं और मुख्य रूप से ${localized.knownFor} के लिए जाने जाते हैं। मुख्य विषय: ${topicsText}।`,
        },
        {
          q: `${localized.displayName} के वीडियो निर्माण और शैली की क्या विशेषता है?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `बिना अकाउंट @${localized.username} का पब्लिक प्रोफाइल कैसे देखें और ये आंकड़े कब के हैं?`,
          a: `पेज के ऊपर दिया व्यूअर बिना लॉगिन सीधे ब्राउज़र में उपलब्ध पब्लिक प्रोफाइल और हालिया वीडियो लोड करता है। सारांश तालिका में दिए आंकड़े ${localized.snapshotDate} के डायरेक्टरी संदर्भ स्नैपशॉट हैं।`,
        },
      ];
    case 'en':
    default:
      return [
        {
          q: `What kind of content does ${localized.displayName} (@${localized.username}) post on TikTok?`,
          a: `${localized.displayName} (@${localized.username}) publishes in ${localized.category} from ${localizedCountry}, known for ${localized.knownFor.toLowerCase()}. Regular topics across this public profile include ${topicsText}.`,
        },
        {
          q: `What defines ${localized.displayName}'s video format and editing style?`,
          a: `${localized.contentStyle} ${firstHighlight}`,
        },
        {
          q: `Can I view @${localized.username}'s public TikTok profile without an account, and how current are the stats?`,
          a: `Yes. The live lookup viewer at the top of this page loads available public profile details and recent posts directly in your browser without a TikTok login. Directory summary figures shown below reflect a curated snapshot from ${localized.snapshotDate}, while current counts can vary on TikTok.`,
        },
      ];
  }
}