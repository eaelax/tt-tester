// File: components/ProfileSeoSection.tsx
import Link from 'next/link';
import {
  ChevronRight,
  Globe,
  ExternalLink,
  Users,
  CheckCircle2,
  Sparkles,
  BarChart3,
  BookOpen,
  Compass,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import {
  getCreatorTikTokUrl,
  type CreatorData,
} from '@/lib/creators-data';
import { getLocaleDictionaries } from '@/lib/i18n/server';
import { getLocalizedCreatorProfile } from '@/lib/i18n/category-faqs';
import {
  interpolateTemplate,
  localizeHref,
  type LanguageCode,
} from '@/lib/i18n/types';
import { getRequestLanguage } from '@/lib/seo/metadata';

const CATEGORY_TRANSLATION_MAP: Record<string, string> = {
  comedy: 'niches.c1',
  'food-cooking': 'niches.c2',
  'tech-ai': 'niches.c3',
  gaming: 'niches.c4',
  'fitness-sports': 'niches.c5',
  'dance-music': 'niches.c6',
  'beauty-fashion': 'niches.c7',
  'education-science': 'niches.c8',
  'travel-adventure': 'niches.c9',
  'pets-animals': 'niches.c10',
};

interface ProfileGeoCopy {
  overviewHeading: (name: string, handle: string) => string;
  answerKnown: (p: {
    name: string;
    handle: string;
    category: string;
    knownFor: string;
    country: string;
    snapshotDate: string;
  }) => string;
  answerUnknown: (handle: string) => string;
  snapshotHeadingLabel: string;
  snapshotDisclaimer: (date: string) => string;
  snapshotFollowersLabel: string;
  snapshotLikesLabel: string;
  editorialHeading: string;
  knownForLabel: string;
  contentStyleLabel: string;
  topicsLabel: string;
  highlightsLabel: string;
  colField: string;
  colValue: string;
  rowHandle: string;
  rowCategory: string;
  rowFollowers: string;
  rowLikes: string;
  rowCountry: string;
  rowAccess: string;
  rowStatus: string;
  rowSnapshotDate: string;
  accessValue: string;
  openPublicProfile: string;
  relatedHeading: string;
  relatedSubtitle: string;
  browseCategories: string;
  viewerGuideTitle: string;
  viewerGuideDesc: string;
  profileViewerTitle: string;
  profileViewerDesc: string;
}

const PROFILE_GEO_COPY: Record<LanguageCode, ProfileGeoCopy> = {
  en: {
    overviewHeading: (name, handle) => `About ${name} (@${handle}) on TikTok`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) is a public ${category} TikTok creator based in ${country}, recognized for ${knownFor}. Use the live viewer above to inspect current public posts without a TikTok account, or review the curated directory profile breakdown below (snapshot dated ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `@${handle} is not listed in our curated creator directory, so this page uses live public TikTok lookups. If @${handle} is a public account, available bio details and recent posts load in the viewer above with no login required.`,
    snapshotHeadingLabel: 'Directory Snapshot',
    snapshotDisclaimer: (date) =>
      `Directory figures reflect a curated reference snapshot from ${date}. Use the live viewer above for current TikTok counts.`,
    snapshotFollowersLabel: 'Snapshot Followers',
    snapshotLikesLabel: 'Snapshot Likes',
    editorialHeading: 'Creator Format & Content Breakdown',
    knownForLabel: 'Known For',
    contentStyleLabel: 'Video & Editing Style',
    topicsLabel: 'Primary Content Topics',
    highlightsLabel: 'Profile Highlights',
    colField: 'Profile Field',
    colValue: 'Directory Snapshot',
    rowHandle: 'TikTok Handle',
    rowCategory: 'Primary Category',
    rowFollowers: 'Reference Followers',
    rowLikes: 'Reference Likes',
    rowCountry: 'Country / Region',
    rowAccess: 'Viewer Access',
    rowStatus: 'Directory Status',
    rowSnapshotDate: 'Snapshot Date',
    accessValue: 'Public, no login required',
    openPublicProfile: 'Official TikTok Profile',
    relatedHeading: 'More Creators in This Category',
    relatedSubtitle: 'Explore verified public profiles sharing a similar content niche.',
    browseCategories: 'All Categories',
    viewerGuideTitle: 'View TikTok Without an Account',
    viewerGuideDesc: 'How public profile lookups work and troubleshooting tips',
    profileViewerTitle: 'Anonymous Profile Viewer',
    profileViewerDesc: 'Look up another public TikTok handle',
  },
  ar: {
    overviewHeading: (name, handle) => `نبذة عن ${name} (@${handle}) على تيك توك`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `يُعرف حساب ${name} (@${handle}) في تصنيف ${category} من ${country} بتقديم: ${knownFor}. استخدم العارض المباشر أعلاه لفحص المنشورات العامة الحالية بدون حساب تيك توك، أو طالع ملخص الدليل المنسق أدناه (تاريخ اللقطة ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `حساب @${handle} غير مدرج في دليل المبدعين المنسق لدينا، لذلك تعتمد هذه الصفحة على الفحص المباشر للحسابات العامة. إذا كان @${handle} حساباً عاماً، فستظهر التفاصيل والمقاطع المتاحة في العارض أعلاه بدون تسجيل دخول.`,
    snapshotHeadingLabel: 'لقطة الدليل',
    snapshotDisclaimer: (date) =>
      `تعكس أرقام الدليل لقطة مرجعية بتاريخ ${date}. استخدم العارض المباشر أعلاه للاطلاع على الأعداد الحالية على تيك توك.`,
    snapshotFollowersLabel: 'المتابعون (مرجع)',
    snapshotLikesLabel: 'الإعجابات (مرجع)',
    editorialHeading: 'تحليل أسلوب ومحتوى المبدع',
    knownForLabel: 'يشتهر بـ',
    contentStyleLabel: 'أسلوب التصوير والمونتاج',
    topicsLabel: 'المواضيع الرئيسية',
    highlightsLabel: 'أبرز ما يقدمه الحساب',
    colField: 'بيانات الحساب',
    colValue: 'لقطة الدليل',
    rowHandle: 'معرف تيك توك',
    rowCategory: 'التصنيف الرئيسي',
    rowFollowers: 'المتابعون المرجعيون',
    rowLikes: 'الإعجابات المرجعية',
    rowCountry: 'الدولة / المنطقة',
    rowAccess: 'طريقة الوصول',
    rowStatus: 'حالة الحساب في الدليل',
    rowSnapshotDate: 'تاريخ اللقطة',
    accessValue: 'حساب عام بدون تسجيل دخول',
    openPublicProfile: 'الحساب الرسمي على تيك توك',
    relatedHeading: 'مبدعون آخرون في نفس التصنيف',
    relatedSubtitle: 'استكشف حسابات عامة أخرى تشارك نفس مجال المحتوى.',
    browseCategories: 'كل التصنيفات',
    viewerGuideTitle: 'دليل تصفح تيك توك بدون حساب',
    viewerGuideDesc: 'كيف يعمل فحص الحسابات العامة وحل الأخطاء الشائعة',
    profileViewerTitle: 'عارض الملفات السري',
    profileViewerDesc: 'ابحث عن معرف تيك توك عام آخر',
  },
  fr: {
    overviewHeading: (name, handle) => `À propos de ${name} (@${handle}) sur TikTok`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) est un créateur TikTok public dans la catégorie ${category} (${country}), reconnu pour : ${knownFor}. Utilisez la visionneuse en haut pour consulter ses publications publiques sans compte, ou parcourez la fiche ci-dessous (instantané du ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `@${handle} ne figure pas dans notre répertoire sélectionné ; cette page utilise donc une recherche publique en direct. Si @${handle} est un compte public, la bio et les vidéos disponibles se chargent ci-dessus sans connexion.`,
    snapshotHeadingLabel: 'Instantané du répertoire',
    snapshotDisclaimer: (date) =>
      `Les chiffres affichés correspondent à un instantané de référence daté du ${date}. Utilisez la visionneuse ci-dessus pour les données actuelles.`,
    snapshotFollowersLabel: 'Abonnés (réf.)',
    snapshotLikesLabel: 'J’aime (réf.)',
    editorialHeading: 'Format Vidéo & Profil Éditorial',
    knownForLabel: 'Connu pour',
    contentStyleLabel: 'Style Vidéo & Montage',
    topicsLabel: 'Sujets Principaux',
    highlightsLabel: 'Points Forts du Profil',
    colField: 'Champ du profil',
    colValue: 'Instantané du répertoire',
    rowHandle: 'Identifiant TikTok',
    rowCategory: 'Catégorie principale',
    rowFollowers: 'Abonnés de référence',
    rowLikes: 'J’aime de référence',
    rowCountry: 'Pays / Région',
    rowAccess: 'Accès lecteur',
    rowStatus: 'Statut du répertoire',
    rowSnapshotDate: 'Date de l’instantané',
    accessValue: 'Public, sans connexion',
    openPublicProfile: 'Profil TikTok officiel',
    relatedHeading: 'Autres créateurs dans cette catégorie',
    relatedSubtitle: 'Découvrez des comptes publics partageant une thématique similaire.',
    browseCategories: 'Toutes les catégories',
    viewerGuideTitle: 'Voir TikTok sans compte',
    viewerGuideDesc: 'Fonctionnement des profils publics et dépannage',
    profileViewerTitle: 'Visionneuse de profil',
    profileViewerDesc: 'Rechercher un autre pseudo TikTok public',
  },
  es: {
    overviewHeading: (name, handle) => `Acerca de ${name} (@${handle}) en TikTok`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) es un creador público de TikTok en la categoría ${category} (${country}), reconocido por: ${knownFor}. Usa el visor superior para consultar sus publicaciones públicas sin cuenta o revisa la ficha editorial abajo (registro del ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `@${handle} no forma parte de nuestro directorio curado, por lo que esta página realiza una búsqueda pública en vivo. Si @${handle} es una cuenta pública, la bio y los clips disponibles cargarán arriba sin iniciar sesión.`,
    snapshotHeadingLabel: 'Registro del directorio',
    snapshotDisclaimer: (date) =>
      `Las cifras corresponden a un registro de referencia del ${date}. Usa el visor superior para consultar conteos actuales en TikTok.`,
    snapshotFollowersLabel: 'Seguidores (ref.)',
    snapshotLikesLabel: 'Me gusta (ref.)',
    editorialHeading: 'Formato de Video y Perfil Editorial',
    knownForLabel: 'Conocido por',
    contentStyleLabel: 'Estilo de Video y Edición',
    topicsLabel: 'Temas Principales',
    highlightsLabel: 'Aspectos Destacados',
    colField: 'Campo del perfil',
    colValue: 'Registro del directorio',
    rowHandle: 'Usuario de TikTok',
    rowCategory: 'Categoría principal',
    rowFollowers: 'Seguidores de referencia',
    rowLikes: 'Me gusta de referencia',
    rowCountry: 'País / Región',
    rowAccess: 'Acceso al visor',
    rowStatus: 'Estado en directorio',
    rowSnapshotDate: 'Fecha del registro',
    accessValue: 'Público, sin registro',
    openPublicProfile: 'Perfil oficial en TikTok',
    relatedHeading: 'Más creadores en esta categoría',
    relatedSubtitle: 'Explora perfiles públicos verificados dentro de la misma temática.',
    browseCategories: 'Todas las categorías',
    viewerGuideTitle: 'Ver TikTok sin cuenta',
    viewerGuideDesc: 'Cómo funciona el visor público y soluciones',
    profileViewerTitle: 'Visor anónimo de perfiles',
    profileViewerDesc: 'Consultar otro usuario público de TikTok',
  },
  de: {
    overviewHeading: (name, handle) => `Über ${name} (@${handle}) auf TikTok`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) ist ein öffentlicher TikTok-Creator in der Kategorie ${category} (${country}), bekannt für: ${knownFor}. Nutze den Viewer oben für aktuelle öffentliche Beiträge ohne Konto oder sieh dir unten den Verzeichnis-Eintrag an (Stand: ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `@${handle} ist nicht in unserem kuratierten Verzeichnis gelistet, daher nutzt diese Seite eine direkte öffentliche Live-Abfrage. Wenn @${handle} ein öffentliches Konto ist, werden verfügbare Daten oben ohne Login geladen.`,
    snapshotHeadingLabel: 'Verzeichnisstand',
    snapshotDisclaimer: (date) =>
      `Die Kennzahlen zeigen einen kuratierten Referenzstand vom ${date}. Für aktuelle Zahlen nutze den Live-Viewer oben.`,
    snapshotFollowersLabel: 'Follower (Ref.)',
    snapshotLikesLabel: 'Likes (Ref.)',
    editorialHeading: 'Videoformat & Inhaltsprofil',
    knownForLabel: 'Bekannt für',
    contentStyleLabel: 'Video- & Schnittstil',
    topicsLabel: 'Hauptthemen',
    highlightsLabel: 'Profil-Highlights',
    colField: 'Profilfeld',
    colValue: 'Verzeichnisstand',
    rowHandle: 'TikTok-Name',
    rowCategory: 'Hauptkategorie',
    rowFollowers: 'Referenz-Follower',
    rowLikes: 'Referenz-Likes',
    rowCountry: 'Land / Region',
    rowAccess: 'Zugriff',
    rowStatus: 'Verzeichnisstatus',
    rowSnapshotDate: 'Stand des Eintrags',
    accessValue: 'Öffentlich, ohne Login',
    openPublicProfile: 'Offizielles TikTok-Profil',
    relatedHeading: 'Weitere Creator in dieser Kategorie',
    relatedSubtitle: 'Entdecke ähnliche öffentliche Konten aus demselben Themenbereich.',
    browseCategories: 'Alle Kategorien',
    viewerGuideTitle: 'TikTok ohne Konto ansehen',
    viewerGuideDesc: 'Regeln öffentlicher Abfragen und Fehlerhilfe',
    profileViewerTitle: 'Anonymer Profil-Viewer',
    profileViewerDesc: 'Einen weiteren öffentlichen Namen prüfen',
  },
  ru: {
    overviewHeading: (name, handle) => `О профиле ${name} (@${handle}) в TikTok`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) ведет публичный профиль в категории «${category}» (${country}) и известен тем, что публикует: ${knownFor}. Используйте просмотрщик выше для загрузки открытых видео без аккаунта или изучите обзор ниже (снимок каталога от ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `Профиль @${handle} отсутствует в нашем каталоге, поэтому страница выполняет прямой поиск по открытой ленте. Если аккаунт @${handle} публичный, доступные данные и ролики загрузятся выше без входа.`,
    snapshotHeadingLabel: 'Снимок каталога',
    snapshotDisclaimer: (date) =>
      `Показатели в таблице являются справочным снимком от ${date}. Актуальные цифры запрашиваются через просмотрщик выше.`,
    snapshotFollowersLabel: 'Подписчики (справ.)',
    snapshotLikesLabel: 'Лайки (справ.)',
    editorialHeading: 'Формат видео и обзор контента',
    knownForLabel: 'Чем известен',
    contentStyleLabel: 'Стиль съемки и монтажа',
    topicsLabel: 'Основные темы',
    highlightsLabel: 'Особенности профиля',
    colField: 'Параметр профиля',
    colValue: 'Снимок каталога',
    rowHandle: 'Ник в TikTok',
    rowCategory: 'Основная категория',
    rowFollowers: 'Справочно подписчиков',
    rowLikes: 'Справочно лайков',
    rowCountry: 'Страна / регион',
    rowAccess: 'Доступ',
    rowStatus: 'Статус в каталоге',
    rowSnapshotDate: 'Дата снимка',
    accessValue: 'Открытый профиль, без входа',
    openPublicProfile: 'Официальный профиль TikTok',
    relatedHeading: 'Другие авторы в этой категории',
    relatedSubtitle: 'Откройте похожие публичные профили из той же тематики.',
    browseCategories: 'Все категории',
    viewerGuideTitle: 'Как смотреть TikTok без аккаунта',
    viewerGuideDesc: 'Правила публичного просмотра и решение ошибок',
    profileViewerTitle: 'Анонимный просмотр профиля',
    profileViewerDesc: 'Найти другой публичный профиль TikTok',
  },
  zh: {
    overviewHeading: (name, handle) => `关于 ${name} (@${handle}) 的 TikTok 主页`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) 是来自${country}的${category}公开创作者，核心特色为：${knownFor}。您可在页面上方免账号查看当前公开视频，或在下方浏览目录整理的主页资料（快照日期 ${snapshotDate}）。`,
    answerUnknown: (handle) =>
      `@${handle} 暂未收录于本站精选目录，因此本页面直接执行公开主页实时查询。若 @${handle} 为公开账号，可用资料与近期作品将在上方免登录加载。`,
    snapshotHeadingLabel: '目录参考快照',
    snapshotDisclaimer: (date) =>
      `下方表格数据为 ${date} 收录的目录参考快照；实时数据请以上方查看器或官方主页为准。`,
    snapshotFollowersLabel: '参考粉丝数',
    snapshotLikesLabel: '参考获赞数',
    editorialHeading: '视频风格与内容概览',
    knownForLabel: '代表特色',
    contentStyleLabel: '拍摄与剪辑风格',
    topicsLabel: '主要内容主题',
    highlightsLabel: '主页内容亮点',
    colField: '主页项目',
    colValue: '目录参考快照',
    rowHandle: 'TikTok 账号',
    rowCategory: '所属分类',
    rowFollowers: '参考粉丝数',
    rowLikes: '参考获赞数',
    rowCountry: '国家 / 地区',
    rowAccess: '访问方式',
    rowStatus: '目录状态',
    rowSnapshotDate: '快照日期',
    accessValue: '公开主页，无需登录',
    openPublicProfile: '打开 TikTok 官方主页',
    relatedHeading: '同分类更多创作者',
    relatedSubtitle: '浏览同领域其他公开创作者主页。',
    browseCategories: '全部分类',
    viewerGuideTitle: '免账号浏览 TikTok 指南',
    viewerGuideDesc: '了解公开查看规则与常见加载排查方法',
    profileViewerTitle: '匿名主页查看器',
    profileViewerDesc: '查询其他公开 TikTok 用户名',
  },
  pt: {
    overviewHeading: (name, handle) => `Sobre ${name} (@${handle}) no TikTok`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) é um criador público do TikTok na categoria ${category} (${country}), reconhecido por: ${knownFor}. Use o visualizador acima para conferir postagens públicas sem conta ou veja o resumo editorial abaixo (registro de ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `@${handle} não consta no diretório curado, por isso esta página faz busca pública ao vivo. Se @${handle} for uma conta pública, bio e vídeos disponíveis carregam acima sem login.`,
    snapshotHeadingLabel: 'Registro do diretório',
    snapshotDisclaimer: (date) =>
      `Os números representam um registro de referência de ${date}. Use o visualizador acima para conferir contagens atuais.`,
    snapshotFollowersLabel: 'Seguidores (ref.)',
    snapshotLikesLabel: 'Curtidas (ref.)',
    editorialHeading: 'Formato de Vídeo e Perfil Editorial',
    knownForLabel: 'Conhecido por',
    contentStyleLabel: 'Estilo de Vídeo e Edição',
    topicsLabel: 'Temas Principais',
    highlightsLabel: 'Destaques do Perfil',
    colField: 'Campo do perfil',
    colValue: 'Registro do diretório',
    rowHandle: 'Usuário do TikTok',
    rowCategory: 'Categoria principal',
    rowFollowers: 'Seguidores de referência',
    rowLikes: 'Curtidas de referência',
    rowCountry: 'País / Região',
    rowAccess: 'Acesso ao leitor',
    rowStatus: 'Status no diretório',
    rowSnapshotDate: 'Data do registro',
    accessValue: 'Público, sem login',
    openPublicProfile: 'Perfil oficial no TikTok',
    relatedHeading: 'Mais criadores nesta categoria',
    relatedSubtitle: 'Explore contas públicas parecidas dentro do mesmo nicho.',
    browseCategories: 'Todas as categorias',
    viewerGuideTitle: 'Ver TikTok sem conta',
    viewerGuideDesc: 'Como funciona a busca pública e solução de problemas',
    profileViewerTitle: 'Visualizador de perfis',
    profileViewerDesc: 'Pesquisar outro usuário público no TikTok',
  },
  he: {
    overviewHeading: (name, handle) => `אודות ${name} (@${handle}) בטיקטוק`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) פועל בקטגוריית ${category} (${country}) ומוכר בזכות: ${knownFor}. השתמש במציג למעלה לצפייה בפוסטים ציבוריים ללא חשבון, או עיין בסיכום המדריך למטה (עדכון ${snapshotDate}).`,
    answerUnknown: (handle) =>
      `@${handle} אינו מופיע במדריך הערוך שלנו, ולכן עמוד זה מבצע בדיקה ציבורית ישירה. אם @${handle} הוא חשבון ציבורי, הפרטים והסרטונים הזמינים ייטענו למעלה ללא התחברות.`,
    snapshotHeadingLabel: 'נתוני מדריך',
    snapshotDisclaimer: (date) =>
      `המספרים בטבלה משקפים תמונת מצב מהמדריך בתאריך ${date}. לצפייה בנתונים עדכניים השתמש במציג החי למעלה.`,
    snapshotFollowersLabel: 'עוקבים (מדריך)',
    snapshotLikesLabel: 'לייקים (מדריך)',
    editorialHeading: 'פורמט וידאו ופרופיל תוכן',
    knownForLabel: 'מוכר בזכות',
    contentStyleLabel: 'סגנון צילום ועריכה',
    topicsLabel: 'נושאים מרכזיים',
    highlightsLabel: 'דגשים בפרופיל',
    colField: 'שדה פרופיל',
    colValue: 'תמונת מצב במדריך',
    rowHandle: 'כינוי טיקטוק',
    rowCategory: 'קטגוריה ראשית',
    rowFollowers: 'עוקבים במדריך',
    rowLikes: 'לייקים במדריך',
    rowCountry: 'מדינה / אזור',
    rowAccess: 'גישה לצפייה',
    rowStatus: 'סטטוס במדריך',
    rowSnapshotDate: 'תאריך עדכון',
    accessValue: 'ציבורי, ללא התחברות',
    openPublicProfile: 'פרופיל רשמי בטיקטוק',
    relatedHeading: 'עוד יוצרים בקטגוריה זו',
    relatedSubtitle: 'גלה חשבונות ציבוריים דומים מאותו תחום תוכן.',
    browseCategories: 'כל הקטגוריות',
    viewerGuideTitle: 'צפייה בטיקטוק ללא חשבון',
    viewerGuideDesc: 'איך עובד חיפוש ציבורי ופתרון תקלות',
    profileViewerTitle: 'מציג פרופילים אנונימי',
    profileViewerDesc: 'חיפוש כינוי ציבורי נוסף בטיקטוק',
  },
  hi: {
    overviewHeading: (name, handle) => `TikTok पर ${name} (@${handle}) के बारे में`,
    answerKnown: ({ name, handle, category, knownFor, country, snapshotDate }) =>
      `${name} (@${handle}) ${country} के एक पब्लिक ${category} क्रिएटर हैं और मुख्य रूप से ${knownFor} के लिए जाने जाते हैं। बिना लॉगिन हालिया पब्लिक वीडियो देखने के लिए ऊपर लाइव व्यूअर का उपयोग करें या नीचे दिया डायरेक्टरी विवरण देखें (${snapshotDate} का स्नैपशॉट)।`,
    answerUnknown: (handle) =>
      `@${handle} हमारी क्यूरेटेड डायरेक्टरी में सूचीबद्ध नहीं है, इसलिए यह पेज लाइव पब्लिक लुकअप का उपयोग करता है। यदि @${handle} एक पब्लिक अकाउंट है, तो उपलब्ध विवरण और वीडियो ऊपर बिना लॉगिन लोड होंगे।`,
    snapshotHeadingLabel: 'डायरेक्टरी स्नैपशॉट',
    snapshotDisclaimer: (date) =>
      `डायरेक्टरी आंकड़े ${date} के संदर्भ स्नैपशॉट हैं। वर्तमान संख्या देखने के लिए ऊपर लाइव व्यूअर का उपयोग करें।`,
    snapshotFollowersLabel: 'संदर्भ फॉलोअर्स',
    snapshotLikesLabel: 'संदर्भ लाइक्स',
    editorialHeading: 'वीडियो शैली और कंटेंट विवरण',
    knownForLabel: 'मुख्य पहचान',
    contentStyleLabel: 'वीडियो और एडिटिंग शैली',
    topicsLabel: 'मुख्य विषय',
    highlightsLabel: 'प्रोफाइल की मुख्य झलकियां',
    colField: 'प्रोफाइल विवरण',
    colValue: 'डायरेक्टरी स्नैपशॉट',
    rowHandle: 'TikTok हैंडल',
    rowCategory: 'मुख्य श्रेणी',
    rowFollowers: 'संदर्भ फॉलोअर्स',
    rowLikes: 'संदर्भ लाइक्स',
    rowCountry: 'देश / क्षेत्र',
    rowAccess: 'व्यूअर एक्सेस',
    rowStatus: 'डायरेक्टरी स्थिति',
    rowSnapshotDate: 'स्नैपशॉट तिथि',
    accessValue: 'पब्लिक, बिना लॉगिन',
    openPublicProfile: 'आधिकारिक TikTok प्रोफाइल',
    relatedHeading: 'इस श्रेणी में अन्य क्रिएटर्स',
    relatedSubtitle: 'समान विषय वाले अन्य पब्लिक क्रिएटर प्रोफाइल देखें।',
    browseCategories: 'सभी श्रेणियां',
    viewerGuideTitle: 'बिना अकाउंट TikTok देखें',
    viewerGuideDesc: 'पब्लिक प्रोफाइल खोज के नियम और समस्या समाधान',
    profileViewerTitle: 'गुमनाम प्रोफाइल व्यूअर',
    profileViewerDesc: 'कोई अन्य पब्लिक TikTok हैंडल खोजें',
  },
};

interface ProfileSeoSectionProps {
  username: string;
  creator?: CreatorData;
  relatedCreators: CreatorData[];
  lang?: LanguageCode;
}

export default async function ProfileSeoSection({
  username,
  creator,
  relatedCreators,
  lang,
}: ProfileSeoSectionProps) {
  const activeLang = lang ?? (await getRequestLanguage());
  const { uiDict, pageDict } = getLocaleDictionaries(activeLang);

  const t = (key: string, vars?: Record<string, string | number>) =>
    interpolateTemplate(uiDict[key] ?? pageDict[key] ?? key, vars);

  const geoCopy = PROFILE_GEO_COPY[activeLang] || PROFILE_GEO_COPY.en;
  const localizedCreator = creator
    ? getLocalizedCreatorProfile(creator, activeLang)
    : undefined;

  const categoryLabel = creator
    ? CATEGORY_TRANSLATION_MAP[creator.categorySlug]
      ? t(CATEGORY_TRANSLATION_MAP[creator.categorySlug])
      : creator.category
    : null;

  const localizedCountry = creator
    ? uiDict[`country.${creator.country}`] || creator.country
    : '';

  const snapshotDateStr = creator?.snapshotDate || '2026-11-28';
  const parsedSnapshotDate = new Date(`${snapshotDateStr}T00:00:00.000Z`);
  const formattedSnapshotDate = Number.isNaN(parsedSnapshotDate.getTime())
    ? snapshotDateStr
    : new Intl.DateTimeFormat(activeLang, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(parsedSnapshotDate);

  const externalProfileUrl = getCreatorTikTokUrl(
    creator ? creator.username : username
  );

  const answerParagraph =
    creator && localizedCreator && categoryLabel
      ? geoCopy.answerKnown({
          name: creator.displayName,
          handle: creator.username,
          category: categoryLabel,
          knownFor: localizedCreator.knownFor,
          country: localizedCountry,
          snapshotDate: formattedSnapshotDate,
        })
      : geoCopy.answerUnknown(username);

  return (
    <div className="w-full flex flex-col">
      {/* Band 1: Server-Rendered Creator Overview, Editorial Breakdown, Snapshot Metrics & Contextual Links */}
      <section className="w-full bg-[var(--surface-elevated)] border-t border-[var(--border-subtle)] py-10 sm:py-12">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="p-5 sm:p-6 rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    data-no-translate="true"
                    className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight"
                  >
                    {geoCopy.overviewHeading(
                      creator ? creator.displayName : `@${username}`,
                      creator ? creator.username : username
                    )}
                  </h2>
                  {creator?.verified && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[var(--pastel-blue)] border border-[var(--pastel-blue-border)] text-[var(--accent-cyan-text)]">
                      {t('profile.verified')}
                    </span>
                  )}
                  {creator?.country && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--ink-secondary)]">
                      <Globe className="w-3 h-3 text-[var(--accent-cyan-text)]" />
                      <span>{localizedCountry}</span>
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[75ch]">
                  {answerParagraph}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                  {creator && categoryLabel && (
                    <Link
                      href={localizeHref(`/category/${creator.categorySlug}`, activeLang)}
                      className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--ink-primary)] font-semibold transition-colors"
                    >
                      <span>{categoryLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] rtl:rotate-180" />
                    </Link>
                  )}
                  <Link
                    href={localizeHref('/creators', activeLang)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-semibold transition-colors"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>{t('nav.creators')}</span>
                  </Link>
                  <Link
                    href={localizeHref('/categories', activeLang)}
                    className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-semibold transition-colors"
                  >
                    <span>{geoCopy.browseCategories}</span>
                  </Link>
                  {externalProfileUrl && (
                    <a
                      href={externalProfileUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      referrerPolicy="no-referrer"
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--ink-primary)] hover:text-[var(--accent-primary-text)] font-semibold transition-colors"
                    >
                      <span>{geoCopy.openPublicProfile}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </div>

              {creator && (
                <div className="flex flex-col gap-2 shrink-0">
                  <div className="grid grid-cols-2 gap-3 tabular-nums">
                    <div className="px-4 py-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-center min-w-[120px]">
                      <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                        {geoCopy.snapshotFollowersLabel}
                      </div>
                      <div className="text-base sm:text-lg font-bold text-[var(--ink-primary)] font-mono mt-0.5">
                        {creator.followers}
                      </div>
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-center min-w-[120px]">
                      <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                        {geoCopy.snapshotLikesLabel}
                      </div>
                      <div className="text-base sm:text-lg font-bold text-[var(--accent-primary-text)] font-mono mt-0.5">
                        {creator.likes}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[var(--ink-muted)] text-center md:text-end max-w-[260px]">
                    {geoCopy.snapshotHeadingLabel}:{' '}
                    <time
                      dateTime={snapshotDateStr}
                      className="font-semibold text-[var(--ink-primary)]"
                    >
                      {formattedSnapshotDate}
                    </time>
                  </p>
                </div>
              )}
            </div>

            {/* Dedicated Localized Editorial Breakdown + Directory Snapshot Table */}
            {creator && localizedCreator && categoryLabel && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] space-y-4">
                  <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                    <Sparkles className="w-4 h-4 text-[var(--accent-primary-text)] shrink-0" />
                    <h3 className="text-sm font-bold text-[var(--ink-primary)] tracking-tight">
                      {geoCopy.editorialHeading}
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs sm:text-[13px]">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                        {geoCopy.knownForLabel}
                      </span>
                      <p className="text-[var(--ink-primary)] font-semibold leading-relaxed">
                        {localizedCreator.knownFor}
                      </p>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                        {geoCopy.contentStyleLabel}
                      </span>
                      <p className="text-[var(--ink-secondary)] leading-relaxed">
                        {localizedCreator.contentStyle}
                      </p>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                        {geoCopy.topicsLabel}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {localizedCreator.postingTopics.map((topic) => (
                          <span
                            key={topic}
                            className="px-2.5 py-1 rounded-md bg-[var(--pastel-blue)] border border-[var(--pastel-blue-border)] text-[var(--accent-cyan-text)] text-[11px] font-semibold"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                        {geoCopy.highlightsLabel}
                      </span>
                      <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                        {localizedCreator.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
                    <table className="w-full text-start border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)] text-[var(--ink-primary)]">
                          <th className="py-2.5 px-4 font-bold text-start">{geoCopy.colField}</th>
                          <th className="py-2.5 px-4 font-bold text-start">{geoCopy.colValue}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowHandle}
                          </td>
                          <td dir="ltr" data-no-translate="true" className="py-2.5 px-4 font-mono">
                            @{creator.username}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowCategory}
                          </td>
                          <td className="py-2.5 px-4">
                            <Link
                              href={localizeHref(`/category/${creator.categorySlug}`, activeLang)}
                              className="text-[var(--accent-cyan-text)] font-semibold hover:underline"
                            >
                              {categoryLabel}
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowFollowers}
                          </td>
                          <td className="py-2.5 px-4 font-mono font-semibold text-[var(--ink-primary)] tabular-nums">
                            {creator.followers}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowLikes}
                          </td>
                          <td className="py-2.5 px-4 font-mono font-semibold text-[var(--accent-primary-text)] tabular-nums">
                            {creator.likes}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowCountry}
                          </td>
                          <td className="py-2.5 px-4">{localizedCountry}</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowStatus}
                          </td>
                          <td className="py-2.5 px-4">
                            {creator.verified ? t('profile.verified') : t('profile.publicAccount')}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowSnapshotDate}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[11px]">
                            <time dateTime={snapshotDateStr}>{formattedSnapshotDate}</time>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-semibold text-[var(--ink-primary)]">
                            {geoCopy.rowAccess}
                          </td>
                          <td className="py-2.5 px-4">{geoCopy.accessValue}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed px-1">
                    {geoCopy.snapshotDisclaimer(formattedSnapshotDate)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Contextual Viewer & Discovery Links (Aligned to Profile Viewing Intent) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href={localizeHref('/tiktok-profile-viewer', activeLang)}
              className="min-h-[68px] p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary-text)] border border-[var(--pastel-pink-border)] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    {geoCopy.profileViewerTitle}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    {geoCopy.profileViewerDesc}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
            </Link>

            <Link
              href={localizeHref('/tiktok-analytics', activeLang)}
              className="min-h-[68px] p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)] border border-[var(--accent-cyan)] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    {t('nav.tool.analytics.label')}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    {t('nav.tool.analytics.desc')}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
            </Link>

            <Link
              href={localizeHref('/view-tiktok-without-account-guide', activeLang)}
              className="min-h-[68px] p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[var(--surface-elevated)] text-[var(--ink-primary)] border border-[var(--border-strong)] flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] truncate">
                    {geoCopy.viewerGuideTitle}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] truncate">
                    {geoCopy.viewerGuideDesc}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Band 2: Same-Category Related Creators & Footer Ad Slot */}
      {relatedCreators.length > 0 ? (
        <section className="w-full bg-[var(--surface-canvas)] border-t border-[var(--border-subtle)] py-10 sm:py-12">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] tracking-tight">
                  {creator ? geoCopy.relatedHeading : t('home.trendingTitle')}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
                  {creator ? geoCopy.relatedSubtitle : t('home.trendingSubtitle')}
                </p>
              </div>
              <Link
                href={
                  creator
                    ? localizeHref(`/category/${creator.categorySlug}`, activeLang)
                    : localizeHref('/creators', activeLang)
                }
                className="text-xs font-bold text-[var(--accent-cyan-text)] hover:underline shrink-0"
              >
                {creator && categoryLabel
                  ? categoryLabel
                  : t('home.viewAllCreators')}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {relatedCreators.map((item) => {
                const itemCatKey = CATEGORY_TRANSLATION_MAP[item.categorySlug];
                const itemCategoryLabel = itemCatKey
                  ? t(itemCatKey)
                  : item.category;
                const itemCountry =
                  uiDict[`country.${item.country}`] || item.country;

                return (
                  <Link
                    key={item.username}
                    href={localizeHref(`/profile/${item.username}`, activeLang)}
                    className="p-4 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors flex items-center gap-3.5 group"
                  >
                    <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-[var(--surface-sunken)] shrink-0 border border-[var(--border-subtle)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          item.avatar ||
                          `/api/avatar?username=${encodeURIComponent(item.username)}`
                        }
                        alt={item.displayName}
                        width={44}
                        height={44}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div
                        data-no-translate="true"
                        className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors truncate"
                      >
                        {item.displayName}
                      </div>
                      <div
                        dir="ltr"
                        data-no-translate="true"
                        className="text-[11px] font-mono font-semibold text-[var(--ink-muted)] truncate w-fit"
                      >
                        @{item.username}
                      </div>
                      <div className="text-[11px] text-[var(--ink-secondary)] font-medium mt-0.5 truncate">
                        {creator ? itemCountry : itemCategoryLabel}
                      </div>
                    </div>

                    <ChevronRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
                  </Link>
                );
              })}
            </div>

            <AdSlot placement="footer" className="mt-8 mb-0" />
          </div>
        </section>
      ) : (
        <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6">
          <AdSlot placement="footer" />
        </div>
      )}
    </div>
  );
}