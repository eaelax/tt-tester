import Link from 'next/link';
import {
  Film,
  Zap,
  Download,
  Volume2,
  Music,
  EyeOff,
  UserCheck,
  BarChart2,
  Clock,
  Layers,
  ShieldCheck,
  Image as ImageIcon,
  Eraser,
  Search,
  Play,
  ChevronRight,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import TikTokProfileViewer from '@/components/TikTokProfileViewer';
import CreatorToolsSection from '@/components/CreatorToolsSection';
import AdSlot from '@/components/AdSlot';
import { getGuideDocument } from '@/lib/guides-data-b';
import type { GuideSlug } from '@/lib/guides-data-a';
import { getLocaleDictionaries } from '@/lib/i18n/server';
import {
  interpolateTemplate,
  localizeHref,
  type LanguageCode,
} from '@/lib/i18n/types';
import { SITE_LAST_UPDATED_ISO, getRequestLanguage } from '@/lib/seo/metadata';

export type ToolKey =
  | 'videoDl'
  | 'mp3Dl'
  | 'viewer'
  | 'storyDl'
  | 'photoDl'
  | 'watermark'
  | 'videoViewer'
  | 'usernameSearch';

export type ToolIconName =
  | 'film'
  | 'zap'
  | 'download'
  | 'volume2'
  | 'music'
  | 'eyeOff'
  | 'userCheck'
  | 'barChart2'
  | 'clock'
  | 'layers'
  | 'shieldCheck'
  | 'image'
  | 'eraser'
  | 'search'
  | 'play';

export interface ToolFeatureItem {
  readonly titleKey: string;
  readonly descKey: string;
  readonly iconName: ToolIconName;
  readonly iconBgClass: string;
  readonly iconTextClass: string;
  readonly iconBorderClass?: string;
}

export interface ToolFaqItem {
  readonly qKey: string;
  readonly aKey: string;
}

interface LocalizedToolViewProps {
  toolKey: ToolKey;
  features: readonly ToolFeatureItem[];
  faqs: readonly ToolFaqItem[];
  showAdSlot?: boolean;
}

interface ToolGeoStrings {
  lastUpdatedLabel: string;
  stepsHeading: string;
  stepsByTool: Record<ToolKey, [string, string, string]>;
  tableHeading: string;
  colTool: string;
  colFormat: string;
  colWatermark: string;
  colAccount: string;
  noWatermark: string;
  publicOnlyLabel: string;
  noAccount: string;
  relatedHeading: string;
  summaries: Record<ToolKey, string>;
  rows: {
    key: ToolKey;
    labelKey: string;
    format: string;
    watermark?: string;
  }[];
}

const TOOL_PATH_BY_KEY: Record<ToolKey, string> = {
  videoDl: '/tiktok-video-downloader',
  mp3Dl: '/tiktok-mp3-downloader',
  viewer: '/tiktok-profile-viewer',
  storyDl: '/tiktok-story-downloader',
  photoDl: '/tiktok-photo-downloader',
  watermark: '/tiktok-watermark-remover',
  videoViewer: '/tiktok-video-viewer',
  usernameSearch: '/tiktok-username-search',
};

type ClusterTarget =
  | { type: 'guide'; slug: GuideSlug }
  | { type: 'route'; href: string; labelKey: string };

const TOOL_CONTEXT_CLUSTERS: Record<ToolKey, readonly ClusterTarget[]> = {
  viewer: [
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'guide', slug: 'can-someone-see-tiktok-profile-views' },
    { type: 'guide', slug: 'public-vs-private-tiktok-accounts' },
    { type: 'guide', slug: 'tiktok-viewer-vs-tiktok-app' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
  videoViewer: [
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'guide', slug: 'tiktok-viewer-vs-tiktok-app' },
    { type: 'guide', slug: 'can-someone-see-tiktok-profile-views' },
    { type: 'route', href: '/how-to-use-tiktok-profile-viewer', labelKey: 'nav.howToUse' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
  ],
  usernameSearch: [
    { type: 'guide', slug: 'public-vs-private-tiktok-accounts' },
    { type: 'guide', slug: 'can-someone-see-tiktok-profile-views' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
  videoDl: [
    { type: 'route', href: '/how-to-use-tiktok-profile-viewer', labelKey: 'nav.howToUse' },
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'guide', slug: 'tiktok-viewer-vs-tiktok-app' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
  mp3Dl: [
    { type: 'route', href: '/how-to-use-tiktok-profile-viewer', labelKey: 'nav.howToUse' },
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'guide', slug: 'public-vs-private-tiktok-accounts' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
  storyDl: [
    { type: 'guide', slug: 'can-someone-see-tiktok-profile-views' },
    { type: 'guide', slug: 'public-vs-private-tiktok-accounts' },
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
  photoDl: [
    { type: 'route', href: '/how-to-use-tiktok-profile-viewer', labelKey: 'nav.howToUse' },
    { type: 'guide', slug: 'public-vs-private-tiktok-accounts' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
  watermark: [
    { type: 'route', href: '/how-to-use-tiktok-profile-viewer', labelKey: 'nav.howToUse' },
    { type: 'guide', slug: 'tiktok-viewer-vs-tiktok-app' },
    { type: 'guide', slug: 'tiktok-profile-not-loading-troubleshooting' },
    { type: 'guide', slug: 'view-tiktok-without-account-guide' },
    { type: 'route', href: '/creators', labelKey: 'nav.creators' },
    { type: 'route', href: '/categories', labelKey: 'nav.categories' },
  ],
};

const TOOL_GEO_COPY: Record<LanguageCode, ToolGeoStrings> = {
  en: {
    lastUpdatedLabel: 'Last Updated',
    stepsHeading: 'Step-by-Step Guide',
    stepsByTool: {
      videoDl: [
        'Type a public TikTok @username or paste a direct video link into the search bar above.',
        'Pick any clip from the creator grid or wait for the direct HD video player modal to open.',
        'Click Download HD Video to save the clean 1080p MP4 file directly to your device.',
      ],
      mp3Dl: [
        'Enter a public @username or paste the TikTok video URL containing the sound or song you want.',
        'Open the post in the player modal from the profile grid or direct URL lookup.',
        'Click Download Audio (MP3) to extract and save only the clean MP3 sound track.',
      ],
      viewer: [
        'Enter any public TikTok @username or profile link into the search box without logging in.',
        'Inspect live profile details including verified status, bio, follower counts, and total likes.',
        'Click any thumbnail to stream videos smoothly or click Show More Videos to browse older posts.',
      ],
      storyDl: [
        'Search the creator public @username before their 24-hour story expires from the TikTok app.',
        'Open the public story clip inside the viewer without triggering a view alert or login wall.',
        'Click Download HD Video to archive the clean MP4 story file permanently on your device.',
      ],
      photoDl: [
        'Paste a TikTok photo slideshow link or search the creator public @username above.',
        'Open the photo post to view the carousel and move between images with the slide arrows.',
        'Click Save Slide on each photo you want to store in original, unwatermarked HD JPG quality.',
      ],
      watermark: [
        'Paste a public TikTok video link or search the creator @username in the field above.',
        'Let the viewer resolve the unwatermarked source stream directly with zero cropping or corner blur.',
        'Click Download HD Video to save the full-frame clean MP4 ready for editing or offline playback.',
      ],
      videoViewer: [
        'Paste any public tiktok.com, vm.tiktok.com, or vt.tiktok.com video link or @username above.',
        'The browser player resolves the direct public stream and opens the HTML5 video modal automatically.',
        'Watch the clip smoothly without the TikTok app, or optionally save HD MP4 or MP3 audio.',
      ],
      usernameSearch: [
        'Enter the exact public @username or TikTok profile link in the lookup bar above.',
        'Review live account status (active public or private), verified badge, bio, and follower numbers.',
        'Browse recent public video thumbnails or save the profile avatar directly to verify authenticity.',
      ],
    },
    tableHeading: 'Supported Tool Formats',
    colTool: 'Tool',
    colFormat: 'Output Format',
    colWatermark: 'Watermark',
    colAccount: 'Login Required',
    noWatermark: 'Removed',
    publicOnlyLabel: 'Public only',
    noAccount: 'No',
    relatedHeading: 'Related Viewer Tools & Guides',
    summaries: {
      videoDl:
        'Use this free TikTok video downloader to save public videos in original 1080p MP4 quality with no bouncing logo or username watermark. Everything runs directly in your browser on iPhone, Android, Mac, and Windows without logging into an account or installing extra apps.',
      mp3Dl:
        'Use this free TikTok MP3 extractor to save background songs, voiceovers, and original sound clips from any public video. You can download only the clean MP3 audio file directly to your phone or computer with no account login and no video file bloat.',
      viewer:
        'Use this anonymous TikTok profile viewer to inspect public bios, follower counts, total likes, and recent uploads without signing in. Creators never see your name in visitor logs, and every public clip plays smoothly right inside your mobile or desktop browser.',
      storyDl:
        'Use this free TikTok story downloader to watch and save public 24-hour stories as clean HD MP4 files before they expire. No TikTok login is required, and creators do not receive any view notification when you open or save public stories.',
      photoDl:
        'Use this free TikTok photo and slideshow downloader to save individual images from public multi-slide posts in original HD JPG quality. Every slide loads cleanly without overlaid corner usernames, watermarks, or compression artifacts on any device.',
      watermark:
        'Use this free TikTok watermark remover to save original HD MP4 streams without the moving TikTok logo or creator tag. Unlike screen recorders or blur tools, it fetches the clean source video directly with zero cropping or quality loss.',
      videoViewer:
        'Use this TikTok video viewer to open shared TikTok links and watch public clips directly in your browser without installing the mobile app or signing into an account. Full and short URLs load in an HTML5 player with optional MP4 and MP3 saving.',
      usernameSearch:
        'Use this TikTok username search tool to look up any public @handle without an account. Check whether an account is public or private, verify bio details and blue checkmarks, review follower and like totals, and browse recent public videos.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'Browser HD Player' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'Public Profile Card',
        watermark: 'Public only',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'HD MP4 (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'MP3 Audio' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'HD MP4 (24h Story)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'Original HD JPG' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'Clean MP4 Stream' },
    ],
  },
  ar: {
    lastUpdatedLabel: 'آخر تحديث',
    stepsHeading: 'خطوات الاستخدام',
    stepsByTool: {
      videoDl: [
        'اكتب اسم مستخدم تيك توك عام @username أو الصق رابط الفيديو في شريط البحث أعلاه.',
        'اختر أي مقطع من شبكة المبدع أو انتظر فتح نافذة مشغل الفيديو عالي الدقة مباشرة.',
        'اضغط على تنزيل فيديو HD لحفظ ملف MP4 النقي بدقة 1080p على جهازك بدون علامة مائية.',
      ],
      mp3Dl: [
        'أدخل اسم مستخدم عام @username أو الصق رابط فيديو تيك توك الذي يحتوي على الصوت أو الأغنية المطلوبة.',
        'افتح المنشور في نافذة المشغل من شبكة الحساب أو عبر البحث المباشر بالرابط.',
        'اضغط على تنزيل الصوت (MP3) لاستخراج وحفظ المقطع الصوتي MP3 النقي فقط على جهازك.',
      ],
      viewer: [
        'أدخل أي اسم مستخدم عام @username أو رابط حساب في خانة البحث بدون تسجيل الدخول.',
        'استعرض تفاصيل الحساب المباشرة مثل شارة التوثيق والنبذة وعدد المتابعين وإجمالي الإعجابات.',
        'اضغط على أي صورة مصغرة للمشاهدة بسلاسة أو اختر عرض المزيد من الفيديوهات لتصفح الأقدم.',
      ],
      storyDl: [
        'ابحث عن اسم المستخدم العام @username قبل انتهاء صلاحية قصة الـ 24 ساعة في تطبيق تيك توك.',
        'افتح القصة العامة داخل العارض بدون تسجيل دخول ودون إرسال أي إشعار مشاهدة لصاحب الحساب.',
        'اضغط على تنزيل فيديو HD لأرشفة ملف القصة MP4 النقي وحفظه بشكل دائم على جهازك.',
      ],
      photoDl: [
        'الصق رابط عرض صور تيك توك أو ابحث عن اسم المستخدم العام @username في الأعلى.',
        'افتح منشور الصور لتصفح المعرض والتنقل بين الشرائح باستخدام أسهم العرض.',
        'اضغط على حفظ الشريحة لكل صورة تريد تنزيلها بجودة JPG الأصلية العالية وبدون علامة مائية.',
      ],
      watermark: [
        'الصق رابط فيديو تيك توك عام أو ابحث عن اسم المبدع @username في الحقل أعلاه.',
        'دع المشغل يجلب البث المصدري النقي مباشرة من الخادم دون أي قص للحواف أو تشويش للزوايا.',
        'اضغط على تنزيل فيديو HD لحفظ ملف MP4 كامل الإطار وجاهز للمونتاج أو المشاهدة.',
      ],
      videoViewer: [
        'الصق أي رابط فيديو تيك توك عام مثل tiktok.com أو vm.tiktok.com أو vt.tiktok.com في الأعلى.',
        'يقوم المشغل في المتصفح بجلب البث المباشر العام وفتح نافذة الفيديو تلقائياً.',
        'شاهد المقطع بسلاسة دون تطبيق تيك توك، أو احفظ ملف MP4 أو MP3 اختيارياً عند الحاجة.',
      ],
      usernameSearch: [
        'أدخل اسم المستخدم العام الدقيق @username أو رابط الملف الشخصي في شريط البحث أعلاه.',
        'تحقق من حالة الحساب (عام نشط أو خاص)، وشارة التوثيق، والنبذة، وعدد المتابعين.',
        'تصفح الفيديوهات العامة الأخيرة أو احفظ الصورة الشخصية للتأكد من موثوقية الحساب.',
      ],
    },
    tableHeading: 'مقارنة صيغ الأدوات المدعومة',
    colTool: 'الأداة',
    colFormat: 'صيغة الملف',
    colWatermark: 'العلامة المائية',
    colAccount: 'تسجيل الدخول',
    noWatermark: 'مزالة',
    publicOnlyLabel: 'عام فقط',
    noAccount: 'لا',
    relatedHeading: 'أدوات وأدلة مرتبطة',
    summaries: {
      videoDl:
        'تتيح لك أداة تنزيل فيديو تيك توك المجانية حفظ المقاطع العامة بجودة 1080p MP4 الأصلية بدون شعار تيك توك أو اسم المستخدم. يعمل كل شيء مباشرة في المتصفح على iPhone وAndroid وMac وWindows بدون تسجيل دخول أو تثبيت برامج.',
      mp3Dl:
        'تساعدك أداة استخراج MP3 المجانية على حفظ الموسيقى الخلفية والتعليقات الصوتية والأصوات الأصلية من أي فيديو عام. يمكنك تنزيل ملف الصوت MP3 النقي مباشرة على هاتفك أو جهازك بدون تسجيل دخول أو تحميل الفيديو الكامل.',
      viewer:
        'يتيح لك عارض حسابات تيك توك السري فحص النبذة العامة وعدد المتابعين وإجمالي الإعجابات وآخر المنشورات بدون تسجيل دخول. لا يظهر اسمك أبداً للمبدع، وتعمل المقاطع العامة بسلاسة داخل متصفح الهاتف أو الكمبيوتر.',
      storyDl:
        'تسمح لك أداة تنزيل قصص تيك توك المجانية بمشاهدة وحفظ قصص الـ 24 ساعة العامة بصيغة MP4 عالية الدقة قبل انتهائها. لا يلزم تسجيل الدخول، ولا يتلقى صاحب الحساب أي إشعار بالمشاهدة.',
      photoDl:
        'تتيح لك أداة تنزيل صور وعروض تيك توك المجانية حفظ كل صورة بشكل منفصل من المنشورات متعددة الشرائح بجودة JPG الأصلية العالية وبدون علامة مائية أو نصوص متراكبة على أي جهاز.',
      watermark:
        'تساعدك أداة إزالة العلامة المائية المجانية على حفظ البث الأصلي بدقة HD MP4 بدون شعار تيك توك المتحرك. وعلى عكس تطبيقات القص أو التشويش، تجلب الأداة الفيديو النقي مباشرة دون تقليل الدقة.',
      videoViewer:
        'يتيح لك عارض فيديو تيك توك فتح الروابط المشتركة ومشاهدة المقاطع العامة مباشرة في متصفحك دون تثبيت تطبيق الهاتف أو تسجيل الدخول إلى حساب، مع خيار حفظ MP4 و MP3.',
      usernameSearch:
        'تساعدك أداة البحث باسم مستخدم تيك توك على فحص أي معرف @username عام بدون حساب للتحقق من حالة الحساب العام أو الخاص وشارة التوثيق والنبذة وعدد المتابعين وآخر المنشورات.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'مشغل ويب HD' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'بطاقة ملف عام',
        watermark: 'عام فقط',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'MP4 بدقة HD' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'صوت MP3' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'MP4 (قصص 24 ساعة)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'صور JPG أصلية' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'MP4 نقي بدون شعار' },
    ],
  },
  fr: {
    lastUpdatedLabel: 'Dernière mise à jour',
    stepsHeading: 'Guide étape par étape',
    stepsByTool: {
      videoDl: [
        'Saisissez un pseudo TikTok public @username ou collez le lien direct d’une vidéo ci-dessus.',
        'Choisissez un clip dans la grille du créateur ou attendez l’ouverture du lecteur vidéo HD.',
        'Cliquez sur Télécharger Vidéo HD pour enregistrer le fichier MP4 1080p propre sur votre appareil.',
      ],
      mp3Dl: [
        'Entrez un @username public ou collez l’URL d’une vidéo TikTok contenant la musique ou voix voulue.',
        'Ouvrez la publication dans la fenêtre du lecteur depuis la grille ou par lien direct.',
        'Cliquez sur Télécharger Audio (MP3) pour extraire et sauver uniquement la piste audio MP3 nette.',
      ],
      viewer: [
        'Tapez n’importe quel @username public ou lien de profil dans le champ de recherche sans connexion.',
        'Consultez les statistiques en direct : badge vérifié, bio, abonnés et total des mentions j’aime.',
        'Cliquez sur une miniature pour lire la vidéo ou sur Afficher plus de vidéos pour charger l’historique.',
      ],
      storyDl: [
        'Recherchez le @username public du créateur avant que sa story de 24h ne disparaisse de l’application.',
        'Ouvrez la story publique dans la visionneuse sans compte ni notification envoyée au créateur.',
        'Cliquez sur Télécharger Vidéo HD pour archiver définitivement la story au format MP4 propre.',
      ],
      photoDl: [
        'Collez un lien de diaporama TikTok ou recherchez le @username public du créateur ci-dessus.',
        'Ouvrez la publication carrousel et parcourez chaque photo à l’aide des flèches de navigation.',
        'Cliquez sur Enregistrer Diapo pour télécharger chaque image en JPG HD d’origine sans filigrane.',
      ],
      watermark: [
        'Collez un lien vidéo TikTok public ou recherchez le @username du créateur dans la barre ci-dessus.',
        'Laissez le lecteur charger le flux source sans filigrane directement, sans recadrage ni zone floutée.',
        'Cliquez sur Télécharger Vidéo HD pour enregistrer le MP4 plein écran prêt pour le montage.',
      ],
      videoViewer: [
        'Collez un lien public tiktok.com, vm.tiktok.com ou vt.tiktok.com ou un @username ci-dessus.',
        'Le lecteur du navigateur résout le flux public direct et ouvre la fenêtre vidéo HTML5.',
        'Regardez le clip sans l’application TikTok ou enregistrez le MP4 HD et le son MP3 au besoin.',
      ],
      usernameSearch: [
        'Saisissez le @username public exact ou le lien du profil TikTok dans la barre de recherche.',
        'Vérifiez le statut du compte (public actif ou privé), le badge vérifié, la bio et les abonnés.',
        'Consultez les publications publiques récentes ou sauvegardez l’avatar pour vérifier l’authenticité.',
      ],
    },
    tableHeading: 'Formats pris en charge',
    colTool: 'Outil',
    colFormat: 'Format de sortie',
    colWatermark: 'Filigrane',
    colAccount: 'Connexion',
    noWatermark: 'Supprimé',
    publicOnlyLabel: 'Public uniquement',
    noAccount: 'Non',
    relatedHeading: 'Outils et guides associés',
    summaries: {
      videoDl:
        'Utilisez ce téléchargeur vidéo TikTok gratuit pour enregistrer des vidéos publiques en MP4 1080p sans logo ni filigrane. Tout fonctionne directement dans votre navigateur sur iPhone, Android, Mac et Windows sans compte ni application.',
      mp3Dl:
        'Utilisez cet extracteur MP3 gratuit pour enregistrer les musiques, voix off et sons originaux de toute vidéo TikTok publique. Téléchargez uniquement la piste audio MP3 nette sur votre appareil sans vous connecter.',
      viewer:
        'Utilisez cette visionneuse anonyme de profil TikTok pour consulter les bios publiques, abonnés, mentions j’aime et vidéos récentes sans connexion. Les créateurs ne voient jamais votre visite.',
      storyDl:
        'Utilisez ce téléchargeur de stories TikTok gratuit pour regarder et archiver les stories publiques de 24 heures en MP4 HD propre avant leur suppression, sans connexion ni notification.',
      photoDl:
        'Utilisez ce téléchargeur gratuit de photos et diaporamas TikTok pour enregistrer chaque image des publications carrousel en JPG HD d’origine, sans filigrane ni texte incrusté.',
      watermark:
        'Utilisez ce suppresseur de filigrane TikTok gratuit pour obtenir les flux MP4 HD d’origine sans logo rebondissant ni tag utilisateur, avec zéro recadrage et zéro flou.',
      videoViewer:
        'Utilisez cette visionneuse vidéo TikTok pour ouvrir les liens partagés et regarder des clips publics dans votre navigateur sans installer l’application ni vous connecter, avec sauvegarde MP4 et MP3 en option.',
      usernameSearch:
        'Utilisez cette recherche par pseudo TikTok pour vérifier n’importe quel @identifiant public sans compte : statut public ou privé, badge vérifié, bio, abonnés et vidéos récentes.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'Lecteur Web HD' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'Fiche Profil Public',
        watermark: 'Public uniquement',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'MP4 HD (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'Audio MP3' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'MP4 HD (Story 24h)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'JPG HD Original' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'MP4 Propre' },
    ],
  },
  es: {
    lastUpdatedLabel: 'Última actualización',
    stepsHeading: 'Guía paso a paso',
    stepsByTool: {
      videoDl: [
        'Escribe un usuario público @username de TikTok o pega el enlace de un video arriba.',
        'Elige un clip de la cuadrícula del creador o espera a que se abra el reproductor HD.',
        'Pulsa Descargar Video HD para guardar el archivo MP4 1080p limpio en tu dispositivo.',
      ],
      mp3Dl: [
        'Ingresa un @username público o pega el enlace del video que contiene el sonido o canción.',
        'Abre la publicación en el reproductor desde la cuadrícula del perfil o búsqueda directa.',
        'Pulsa Descargar Audio (MP3) para extraer y guardar solo la pista de audio MP3 limpia.',
      ],
      viewer: [
        'Escribe cualquier @username público o enlace de perfil en el buscador sin iniciar sesión.',
        'Revisa datos en vivo como insignia de verificación, biografía, seguidores y me gusta totales.',
        'Haz clic en cualquier miniatura para reproducir o en Mostrar más videos para ver anteriores.',
      ],
      storyDl: [
        'Busca el @username público del creador antes de que su historia de 24h caduque en la app.',
        'Abre la historia pública dentro del visor sin cuenta y sin generar aviso de visualización.',
        'Pulsa Descargar Video HD para archivar el MP4 limpio de la historia de forma permanente.',
      ],
      photoDl: [
        'Pega un enlace de carrusel de TikTok o busca el @username público del creador arriba.',
        'Abre la publicación de fotos y muévete por las diapositivas usando las flechas laterales.',
        'Pulsa Guardar Diapositiva en cada foto para descargarla en JPG HD original sin marca de agua.',
      ],
      watermark: [
        'Pega un enlace público de video o busca el @username del creador en el campo superior.',
        'Deja que el reproductor cargue el flujo fuente sin marca de agua, sin recortes ni desenfoques.',
        'Pulsa Descargar Video HD para guardar el MP4 a pantalla completa listo para editar o ver.',
      ],
      videoViewer: [
        'Pega arriba cualquier enlace público de tiktok.com, vm.tiktok.com o vt.tiktok.com o un @usuario.',
        'El visor en navegador carga la transmisión directa y abre el reproductor HTML5 al instante.',
        'Mira el video sin la app de TikTok o guarda opcionalmente el MP4 HD y audio MP3.',
      ],
      usernameSearch: [
        'Introduce el @usuario público exacto o el enlace del perfil en el buscador superior.',
        'Comprueba el estado de la cuenta (pública o privada), verificación, biografía y seguidores.',
        'Explora los videos públicos recientes o guarda el avatar para verificar la autenticidad.',
      ],
    },
    tableHeading: 'Formatos compatibles por herramienta',
    colTool: 'Herramienta',
    colFormat: 'Formato de salida',
    colWatermark: 'Marca de agua',
    colAccount: 'Cuenta',
    noWatermark: 'Eliminada',
    publicOnlyLabel: 'Solo público',
    noAccount: 'No',
    relatedHeading: 'Herramientas y guías relacionadas',
    summaries: {
      videoDl:
        'Usa este descargador gratuito de videos de TikTok para guardar videos públicos en calidad MP4 1080p original sin logotipo ni marca de agua. Todo funciona en tu navegador en iPhone, Android, Mac y Windows sin registro.',
      mp3Dl:
        'Usa este extractor gratuito de MP3 para guardar canciones de fondo, voces y sonidos originales de cualquier video público de TikTok. Descarga solo el archivo MP3 limpio en tu dispositivo sin iniciar sesión.',
      viewer:
        'Usa este visor anónimo de perfiles de TikTok para revisar biografías públicas, seguidores, me gusta y videos recientes sin cuenta. Los creadores nunca ven tu visita.',
      storyDl:
        'Usa este descargador gratuito de historias de TikTok para ver y guardar historias públicas de 24 horas en MP4 HD antes de que desaparezcan, sin registro ni avisos.',
      photoDl:
        'Usa este descargador gratuito de fotos y carruseles de TikTok para guardar cada imagen individual en JPG HD original sin nombres superpuestos ni marcas de agua.',
      watermark:
        'Usa este eliminador gratuito de marcas de agua de TikTok para descargar el video MP4 HD original sin el logotipo rebotante, sin recortes ni desenfoques.',
      videoViewer:
        'Usa este visor de videos de TikTok para abrir enlaces compartidos y ver clips públicos en tu navegador sin instalar la aplicación ni iniciar sesión, con opción de guardar MP4 y MP3.',
      usernameSearch:
        'Usa este buscador de usuarios de TikTok para consultar cualquier @usuario público sin cuenta: verifica si el perfil es público o privado, insignia verificada, bio, seguidores y publicaciones.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'Reproductor Web HD' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'Ficha Perfil Público',
        watermark: 'Solo público',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'MP4 HD (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'Audio MP3' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'MP4 HD (Historia 24h)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'JPG HD Original' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'MP4 Limpio' },
    ],
  },
  de: {
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    stepsHeading: 'Schritt-für-Schritt-Anleitung',
    stepsByTool: {
      videoDl: [
        'Gib oben einen öffentlichen TikTok-Benutzernamen @username ein oder füge einen Videolink ein.',
        'Wähle einen Clip aus dem Profilraster oder warte auf die direkte HD-Videoansicht.',
        'Klicke auf HD-Video herunterladen, um die saubere 1080p-MP4-Datei direkt zu speichern.',
      ],
      mp3Dl: [
        'Gib einen öffentlichen @username ein oder füge den TikTok-Link mit dem gewünschten Sound ein.',
        'Öffne den Beitrag über das Profilraster oder per Direktlink im Player-Fenster.',
        'Klicke auf Audio laden (MP3), um ausschließlich die saubere MP3-Tonspur zu speichern.',
      ],
      viewer: [
        'Trage einen öffentlichen @username oder Profillink ohne Anmeldung in das Suchfeld ein.',
        'Prüfe Live-Profildaten wie Verifizierungsabzeichen, Bio, Follower-Zahl und Likes gesamt.',
        'Klicke zum flüssigen Abspielen auf ein Video oder wähle Mehr Videos laden für ältere Clips.',
      ],
      storyDl: [
        'Suche den öffentlichen @username des Creators, bevor seine 24-Stunden-Story abläuft.',
        'Öffne die öffentliche Story im Viewer ohne Login und ohne Benachrichtigung für den Creator.',
        'Klicke auf HD-Video herunterladen, um die saubere MP4-Story dauerhaft auf deinem Gerät zu sichern.',
      ],
      photoDl: [
        'Füge einen TikTok-Diashow-Link ein oder suche oben den öffentlichen @username.',
        'Öffne den Fotobeitrag und blättere mit den Pfeilen zwischen den einzelnen Bildern.',
        'Klicke auf Folie speichern, um jedes Foto in originaler HD-JPG-Qualität ohne Wasserzeichen zu laden.',
      ],
      watermark: [
        'Füge oben einen öffentlichen Videolink ein oder suche den @username des Creators.',
        'Der Player lädt direkt den unmarkierten Originalstream ohne Zuschneiden oder Weichzeichnen.',
        'Klicke auf HD-Video herunterladen, um das volle MP4-Bild sauber für Schnitt oder Archiv zu sichern.',
      ],
      videoViewer: [
        'Füge oben einen öffentlichen tiktok.com-, vm.tiktok.com- oder vt.tiktok.com-Link oder @Namen ein.',
        'Der Browser-Player ruft den direkten öffentlichen Stream ab und öffnet das HTML5-Videofenster.',
        'Sieh dir den Clip ohne TikTok-App an oder speichere bei Bedarf sauberes MP4 und MP3.',
      ],
      usernameSearch: [
        'Gib oben den exakten öffentlichen @Benutzernamen oder den Profillink ein.',
        'Prüfe Kontostatus (öffentlich aktiv oder privat), Verifizierung, Bio und Follower-Werte.',
        'Sieh dir neue öffentliche Videos an oder speichere den Avatar zur Echtheitsprüfung.',
      ],
    },
    tableHeading: 'Unterstützte Formate',
    colTool: 'Tool',
    colFormat: 'Ausgabeformat',
    colWatermark: 'Wasserzeichen',
    colAccount: 'Login nötig',
    noWatermark: 'Entfernt',
    publicOnlyLabel: 'Nur öffentlich',
    noAccount: 'Nein',
    relatedHeading: 'Verwandte Tools & Leitfäden',
    summaries: {
      videoDl:
        'Nutze diesen kostenlosen TikTok-Video-Downloader, um öffentliche Videos in 1080p-MP4-Qualität ohne springendes Logo zu speichern. Alles läuft direkt im Browser auf iPhone, Android, Mac und Windows ohne Anmeldung.',
      mp3Dl:
        'Nutze diesen kostenlosen MP3-Extraktor, um Musik, Sprache und Originalsounds aus öffentlichen TikTok-Videos als saubere MP3-Datei ohne Login direkt auf dein Gerät zu laden.',
      viewer:
        'Nutze diesen anonymen TikTok-Profil-Viewer, um öffentliche Bios, Follower, Likes und neue Clips ohne Konto anzusehen. Creator erhalten keinerlei Benachrichtigung über deinen Besuch.',
      storyDl:
        'Nutze diesen kostenlosen Story-Downloader, um öffentliche 24-Stunden-Stories vor Ablauf anonym als sauberes HD-MP4-Video ohne Login zu speichern.',
      photoDl:
        'Nutze diesen kostenlosen Foto- und Diashow-Downloader, um einzelne Bilder aus öffentlichen Karussell-Beiträgen in originaler HD-JPG-Qualität ohne Wasserzeichen zu laden.',
      watermark:
        'Nutze diesen kostenlosen Wasserzeichen-Entferner, um reine HD-MP4-Streams ohne TikTok-Logo zu sichern. Anders als bei Bildschirmaufnahmen bleibt das Bild unbeschnitten und scharf.',
      videoViewer:
        'Nutze diesen TikTok Video Viewer, um geteilte Links und öffentliche Videos direkt im Browser ohne Mobile-App oder Login abzuspielen, optional inklusive MP4- und MP3-Download.',
      usernameSearch:
        'Nutze diese TikTok-Benutzernamen-Suche zur kostenlosen Prüfung öffentlicher @Handles: prüfe Öffentlich/Privat-Status, Verifizierung, Bio, Follower und aktuelle Uploads.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'Browser HD-Player' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'Öffentliches Profil',
        watermark: 'Nur öffentlich',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'HD MP4 (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'MP3-Audio' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'HD MP4 (24h-Story)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'Original HD JPG' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'Sauberes MP4' },
    ],
  },
  ru: {
    lastUpdatedLabel: 'Последнее обновление',
    stepsHeading: 'Пошаговая инструкция',
    stepsByTool: {
      videoDl: [
        'Введите публичный ник TikTok @username или вставьте прямую ссылку на ролик в поиск выше.',
        'Выберите видео в сетке автора или дождитесь открытия окна HD-плеера.',
        'Нажмите Скачать HD видео, чтобы сохранить чистый MP4 1080p без водяного знака на устройство.',
      ],
      mp3Dl: [
        'Укажите публичный @username или вставьте ссылку на ролик TikTok с нужной музыкой или голосом.',
        'Откройте публикацию в плеере через ленту профиля или прямой поиск по ссылке.',
        'Нажмите Скачать аудио (MP3), чтобы извлечь и сохранить только чистый звук MP3.',
      ],
      viewer: [
        'Введите любой открытый ник @username или ссылку профиля в строку поиска без авторизации.',
        'Изучите статистику в реальном времени: статус проверки, описание, подписчиков и лайки.',
        'Нажмите на миниатюру для просмотра видео или выберите Показать еще видео для старых постов.',
      ],
      storyDl: [
        'Найдите публичный @username автора до истечения 24 часов жизни истории в приложении TikTok.',
        'Откройте открытую историю в просмотрщике без входа в аккаунт и без уведомления автору.',
        'Нажмите Скачать HD видео, чтобы навсегда сохранить чистый MP4-файл сторис на устройство.',
      ],
      photoDl: [
        'Вставьте ссылку на фото-слайд-шоу TikTok или найдите публичный @username автора выше.',
        'Откройте фото-пост и переключайтесь между слайдами стрелками влево и вправо.',
        'Нажмите Сохранить слайд на каждом нужном кадре для загрузки в исходном HD JPG без знака.',
      ],
      watermark: [
        'Вставьте публичную ссылку на видео TikTok или введите @username автора в строку выше.',
        'Плеер напрямую получит чистый исходный поток без логотипа, без обрезки и размытия углов.',
        'Нажмите Скачать HD видео, чтобы сохранить полноэкранный MP4 для монтажа или просмотра.',
      ],
      videoViewer: [
        'Вставьте публичную ссылку tiktok.com, vm.tiktok.com или vt.tiktok.com либо @ник в поле выше.',
        'Браузерный плеер автоматически откроет прямой открытый видеопоток в окне HTML5.',
        'Смотрите клип без приложения TikTok или при необходимости скачайте чистый MP4 и MP3.',
      ],
      usernameSearch: [
        'Введите точный публичный @username или ссылку на профиль TikTok в строку поиска выше.',
        'Проверьте статус аккаунта (открытый или приватный), галочку верификации, био и подписчиков.',
        'Просмотрите свежие публичные ролики или сохраните аватар для проверки подлинности.',
      ],
    },
    tableHeading: 'Поддерживаемые форматы инструментов',
    colTool: 'Инструмент',
    colFormat: 'Формат файла',
    colWatermark: 'Водяной знак',
    colAccount: 'Нужен вход',
    noWatermark: 'Удален',
    publicOnlyLabel: 'Только открытые',
    noAccount: 'Нет',
    relatedHeading: 'Полезные инструменты и руководства',
    summaries: {
      videoDl:
        'Используйте бесплатный загрузчик видео TikTok для сохранения публичных роликов в оригинальном качестве MP4 1080p без логотипа. Работает в браузере на iPhone, Android, Mac и Windows без входа и установки программ.',
      mp3Dl:
        'Бесплатный экстрактор MP3 позволяет сохранить фоновую музыку, озвучку и оригинальные звуки из любого публичного ролика TikTok прямо на устройство без авторизации.',
      viewer:
        'Анонимный просмотр профилей TikTok открывает доступ к публичному описанию, числу подписчиков, лайкам и последним публикациям без аккаунта. Авторы не видят ваши просмотры.',
      storyDl:
        'Бесплатный загрузчик сторис позволяет анонимно смотреть и скачивать публичные 24-часовые истории в чистом HD MP4 до их исчезновения без входа в систему.',
      photoDl:
        'Бесплатный загрузчик фото и слайд-шоу сохраняет отдельные снимки из публичных каруселей в исходном качестве HD JPG без водяных знаков и наложенного текста.',
      watermark:
        'Бесплатное удаление водяного знака загружает чистый исходный видеопоток HD MP4 без логотипа TikTok, обрезки кадров и размытия углов.',
      videoViewer:
        'Просмотрщик видео TikTok позволяет открывать присланные ссылки и смотреть публичные ролики прямо в браузере без установки мобильного приложения и без регистрации.',
      usernameSearch:
        'Поиск по нику TikTok помогает проверить любой публичный @username без аккаунта: узнать статус доступа (открытый или приватный), верификацию, описание и статистику.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'Веб-плеер HD' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'Карточка профиля',
        watermark: 'Только открытые',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'HD MP4 (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'Аудио MP3' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'HD MP4 (Сторис 24ч)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'Исходный HD JPG' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'Чистый MP4' },
    ],
  },
  zh: {
    lastUpdatedLabel: '最近更新',
    stepsHeading: '操作步骤',
    stepsByTool: {
      videoDl: [
        '在上方搜索栏输入公开的 TikTok 用户名 @username，或直接粘贴视频分享链接。',
        '在创作者主页网格中选择作品，或等待高清视频播放弹窗直接加载。',
        '点击下载高清视频，即可将无水印 1080p MP4 视频保存至本地设备。',
      ],
      mp3Dl: [
        '输入公开的 @username，或粘贴包含目标配乐或原声的 TikTok 视频链接。',
        '在创作者网格或直链预览中打开该作品的视频播放器弹窗。',
        '点击下载音频 (MP3)，即可单独提取并保存纯净的 MP3 音频文件。',
      ],
      viewer: [
        '无需登录账号，在搜索框输入任意公开的 @username 或主页链接。',
        '即时查看主页认证徽章、个人简介、实时粉丝数及总获赞数等数据。',
        '点击任意封面即可流畅观看视频，或点击加载更多视频浏览更早发布的作品。',
      ],
      storyDl: [
        '在 24 小时快拍从 TikTok 应用消失前，搜索创作者的公开 @username。',
        '在查看器中免登录打开公开快拍内容，不会向作者发送查看通知。',
        '点击下载高清视频，将无水印高清 MP4 快拍文件永久保存到本地相册。',
      ],
      photoDl: [
        '在上方粘贴 TikTok 图文幻灯片链接，或搜索发布者的公开 @username。',
        '打开图文作品弹窗，使用左右箭头依次浏览轮播中的每张图片。',
        '在需要的图片上点击保存幻灯片，即可直接保存无水印原画高清 JPG。',
      ],
      watermark: [
        '在上方搜索栏粘贴公开 TikTok 视频链接或输入创作者 @username。',
        '工具会直接读取无水印原始高清流，无需裁切画面或模糊边角。',
        '点击下载高清视频，保存完整画幅的无水印 MP4 文件用于收藏或剪辑。',
      ],
      videoViewer: [
        '在上方粘贴公开的 tiktok.com、vm.tiktok.com、vt.tiktok.com 视频链接或输入 @用户名。',
        '浏览器播放器会自动解析公开直链并弹出 HTML5 视频观看窗口。',
        '无需安装 TikTok 应用即可流畅播放，也可按需保存无水印 MP4 或 MP3 音频。',
      ],
      usernameSearch: [
        '在上方查询栏中输入准确的公开 @用户名 或主页链接。',
        '查看账号公开/私密状态、认证徽章、简介、粉丝数与总获赞数。',
        '浏览近期公开视频缩略图或保存头像图片以核验账号真实性。',
      ],
    },
    tableHeading: '支持的工具输出格式',
    colTool: '工具名称',
    colFormat: '输出格式',
    colWatermark: '水印处理',
    colAccount: '需要登录',
    noWatermark: '已去除',
    publicOnlyLabel: '仅公开信息',
    noAccount: '不需要',
    relatedHeading: '相关工具与指南',
    summaries: {
      videoDl:
        '使用这款免费的 TikTok 视频下载器，可将公开视频保存为原始 1080p MP4 画质，完全去除跳动标志与用户名水印。支持 iPhone、Android、Mac 与 Windows 浏览器直接使用，无需登录或安装 App。',
      mp3Dl:
        '使用这款免费的 TikTok MP3 提取器，可从任意公开视频中单独保存背景音乐、配音与原声片段。无需登录账号，直接下载纯净 MP3 音频文件。',
      viewer:
        '使用这款匿名 TikTok 主页查看器，无需登录即可查看公开账号简介、粉丝数、总获赞和近期视频。创作者不会看到您的访问记录，视频可在浏览器流畅播放。',
      storyDl:
        '使用这款免费的 TikTok 快拍下载器，可在 24 小时快拍过期前匿名观看并保存纯净高清 MP4 文件，无需登录账号，也不会向作者发送查看通知。',
      photoDl:
        '使用这款免费的 TikTok 图片与幻灯片下载器，可将公开轮播图文中的每张照片保存为原始高清 JPG，无角落水印或文字遮挡。',
      watermark:
        '使用这款免费的 TikTok 去水印工具，可直接获取无水印原始高清 MP4 视频流。不同于录屏或模糊处理，画面完整清晰、无任何裁切。',
      videoViewer:
        '使用这款 TikTok 视频在线查看器，无需安装手机应用或登录账号即可在浏览器中打开分享的视频链接，并支持按需保存无水印 MP4 与 MP3。',
      usernameSearch:
        '使用这款 TikTok 用户名搜索工具可免登录查询任意公开 @账号，查看账号公开或私密状态、认证徽章、简介、粉丝数及近期公开作品。',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: '网页高清播放' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: '公开主页卡片',
        watermark: '仅公开信息',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: '高清 MP4 (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'MP3 音频' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: '高清 MP4 (24小时快拍)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: '原画高清 JPG' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: '无水印纯净 MP4' },
    ],
  },
  pt: {
    lastUpdatedLabel: 'Última atualização',
    stepsHeading: 'Passo a passo',
    stepsByTool: {
      videoDl: [
        'Digite um @usuário público do TikTok ou cole o link direto do vídeo na barra acima.',
        'Escolha qualquer clipe na grade do criador ou aguarde a abertura do player em HD.',
        'Clique em Baixar Vídeo HD para salvar o arquivo MP4 1080p limpo no seu aparelho.',
      ],
      mp3Dl: [
        'Informe um @usuário público ou cole o link do vídeo que contém a música ou áudio desejado.',
        'Abra a publicação no modal do player a partir da grade do perfil ou busca por link.',
        'Clique em Baixar Áudio (MP3) para extrair e salvar somente a faixa MP3 limpa.',
      ],
      viewer: [
        'Digite qualquer @usuário público ou link de perfil no campo acima sem precisar de login.',
        'Confira dados ao vivo como selo verificado, biografia, seguidores e curtidas totais.',
        'Clique em qualquer vídeo para assistir com fluidez ou em Mostrar mais vídeos para ver antigos.',
      ],
      storyDl: [
        'Pesquise o @usuário público do criador antes que o story de 24 horas expire no app.',
        'Abra o story público no visualizador sem fazer login e sem gerar aviso de visualização.',
        'Clique em Baixar Vídeo HD para arquivar o MP4 limpo do story de forma permanente.',
      ],
      photoDl: [
        'Cole o link de um slide de fotos do TikTok ou busque o @usuário público acima.',
        'Abra a publicação de fotos e navegue entre os slides com as setas laterais.',
        'Clique em Salvar Slide em cada foto que deseja baixar em JPG HD original sem marca d’água.',
      ],
      watermark: [
        'Cole o link de um vídeo público do TikTok ou pesquise o @usuário no campo acima.',
        'O leitor resolve o fluxo original sem marca d’água, sem cortes e sem cantos borrados.',
        'Clique em Baixar Vídeo HD para salvar o MP4 em tela cheia pronto para editar ou assistir.',
      ],
      videoViewer: [
        'Cole acima qualquer link público tiktok.com, vm.tiktok.com ou vt.tiktok.com ou um @usuário.',
        'O leitor no navegador resolve o fluxo público direto e abre o player HTML5 na hora.',
        'Assista ao vídeo sem o app do TikTok ou baixe MP4 HD e MP3 opcionalmente.',
      ],
      usernameSearch: [
        'Digite o @usuário público exato ou o link do perfil no campo de busca acima.',
        'Verifique status da conta (pública ou privada), selo verificado, biografia e seguidores.',
        'Veja os vídeos públicos recentes ou salve o avatar para confirmar autenticidade.',
      ],
    },
    tableHeading: 'Formatos compatíveis',
    colTool: 'Ferramenta',
    colFormat: 'Formato de saída',
    colWatermark: 'Marca d’água',
    colAccount: 'Login necessário',
    noWatermark: 'Removida',
    publicOnlyLabel: 'Apenas público',
    noAccount: 'Não',
    relatedHeading: 'Ferramentas e guias relacionados',
    summaries: {
      videoDl:
        'Use este baixador gratuito do TikTok para salvar vídeos públicos em MP4 1080p original sem logotipo ou marca d’água. Tudo funciona direto no navegador do iPhone, Android, Mac e Windows sem criar conta.',
      mp3Dl:
        'Use este extrator de MP3 gratuito para salvar músicas de fundo, narrações e sons originais de qualquer vídeo público em arquivo MP3 limpo, sem precisar fazer login.',
      viewer:
        'Use este visualizador anônimo de perfis do TikTok para ver bios públicas, seguidores, curtidas totais e vídeos recentes sem entrar em uma conta. Os criadores nunca veem sua visita.',
      storyDl:
        'Use este baixador gratuito de stories do TikTok para assistir e salvar stories públicos de 24 horas em MP4 HD limpo antes que sumam, sem login nem notificações.',
      photoDl:
        'Use este baixador gratuito de fotos e slides do TikTok para salvar cada imagem individual de carrosséis públicos em JPG HD original, sem textos ou marcas d’água.',
      watermark:
        'Use este removedor gratuito de marca d’água do TikTok para baixar o MP4 HD original sem o logotipo saltitante, mantendo a tela inteira nítida sem cortes nem borrões.',
      videoViewer:
        'Use este visualizador de vídeos do TikTok para abrir links compartilhados e assistir a clipes públicos no navegador sem instalar o aplicativo nem fazer login, com opção de salvar MP4 e MP3.',
      usernameSearch:
        'Use esta busca por usuário do TikTok para consultar qualquer @usuário público sem conta: veja se o perfil é público ou privado, selo verificado, bio, seguidores e vídeos.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'Player Web HD' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'Cartão Público',
        watermark: 'Apenas público',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'MP4 HD (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'Áudio MP3' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'MP4 HD (Story 24h)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'JPG HD Original' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'MP4 Limpo' },
    ],
  },
  he: {
    lastUpdatedLabel: 'עודכן לאחרונה',
    stepsHeading: 'מדריך שלב אחר שלב',
    stepsByTool: {
      videoDl: [
        'הקלד שם משתמש ציבורי @username בטיקטוק או הדבק קישור ישיר לסרטון למעלה.',
        'בחר סרטון מרשת הפרופיל או המתן לפתיחת נגן הווידאו באיכות HD.',
        'לחץ על הורד וידאו HD לשמירת קובץ MP4 1080p נקי ללא סימן מים במכשירך.',
      ],
      mp3Dl: [
        'הזן @username ציבורי או הדבק קישור לסרטון טיקטוק הכולל את השיר או הצליל הרצוי.',
        'פתח את הפוסט בחלונית הנגן מתוך רשת הפרופיל או מחיפוש ישיר לפי קישור.',
        'לחץ על הורד אודיו (MP3) כדי לחלץ ולשמור רק את רצועת ה-MP3 הנקייה.',
      ],
      viewer: [
        'הזן כל @username ציבורי או קישור פרופיל בשורת החיפוש ללא התחברות לחשבון.',
        'סקור נתונים חיים כולל תג מאומת, ביוגרפיה, עוקבים וסה״כ לייקים.',
        'לחץ על כל סרטון לניגון חלק או על הצג עוד סרטונים לטעינת פוסטים קודמים.',
      ],
      storyDl: [
        'חפש את שם המשתמש הציבורי @username לפני שהסטורי ל-24 שעות יפוג באפליקציה.',
        'פתח את הסטורי הציבורי במציג ללא התחברות ומבלי לשלוח התראת צפייה ליוצר.',
        'לחץ על הורד וידאו HD כדי לשמור את קובץ ה-MP4 של הסטורי לצמיתות במכשיר.',
      ],
      photoDl: [
        'הדבק קישור למצגת תמונות בטיקטוק או חפש את שם המשתמש הציבורי @username למעלה.',
        'פתח את פוסט התמונות ועבור בין השקופיות בעזרת חיצי הניווט בצדדים.',
        'לחץ על שמור שקופית עבור כל תמונה שברצונך להוריד ב-JPG HD מקורי ללא סימן מים.',
      ],
      watermark: [
        'הדבק קישור לסרטון טיקטוק ציבורי או חפש את שם היוצר @username בשדה למעלה.',
        'הנגן טוען ישירות את קובץ המקור הנקי ללא סימן מים, בלי חיתוך ובלי טשטוש.',
        'לחץ על הורד וידאו HD כדי לשמור MP4 במסך מלא המוכן לעריכה או צפייה אופליין.',
      ],
      videoViewer: [
        'הדבק למעלה קישור ציבורי של tiktok.com, vm.tiktok.com או vt.tiktok.com או @כינוי.',
        'נגן הדפדפן טוען ישירות את השידור הציבורי ופותח את חלונית הווידאו.',
        'צפה בסרטון ללא אפליקציית טיקטוק או שמור MP4 HD ו-MP3 לפי בחירה.',
      ],
      usernameSearch: [
        'הזן את שם המשתמש הציבורי המדויק @username או קישור פרופיל בשורת החיפוש למעלה.',
        'בדוק את סטטוס החשבון (ציבורי פעיל או פרטי), תג אימות, ביוגרפיה ומספר עוקבים.',
        'צפה בפוסטים הציבוריים האחרונים או שמור את תמונת הפרופיל לבדיקת אמינות.',
      ],
    },
    tableHeading: 'פורמטים נתמכים',
    colTool: 'כלי',
    colFormat: 'פורמט פלט',
    colWatermark: 'סימן מים',
    colAccount: 'נדרשת התחברות',
    noWatermark: 'מוסר',
    publicOnlyLabel: 'ציבורי בלבד',
    noAccount: 'לא',
    relatedHeading: 'כלים ומדריכים קשורים',
    summaries: {
      videoDl:
        'השתמש במוריד הווידאו החינמי של טיקטוק כדי לשמור סרטונים ציבוריים באיכות 1080p MP4 מקורית ללא לוגו וסימן מים. הכול עובד ישירות בדפדפן ב-iPhone, Android, Mac ו-Windows ללא התחברות.',
      mp3Dl:
        'השתמש במחלץ ה-MP3 החינמי כדי לשמור שירי רקע, קריינות וצלילים מקוריים מכל סרטון ציבורי כקובץ MP3 נקי ישירות למכשירך וללא חשבון.',
      viewer:
        'השתמש במציג הפרופילים האנונימי כדי לבדוק ביוגרפיה ציבורית, עוקבים, לייקים וסרטונים אחרונים ללא התחברות. יוצרים לעולם לא יודעים שביקרת בפרופיל.',
      storyDl:
        'השתמש במוריד הסטוריז החינמי כדי לצפות ולשמור סטוריז ציבוריים של 24 שעות כקובצי MP4 HD נקיים לפני שייעלמו, ללא התחברות.',
      photoDl:
        'השתמש במוריד התמונות והמצגות החינמי כדי לשמור תמונות בודדות מפוסטים מרובי שקופיות באיכות JPG HD מקורית ללא סימני מים.',
      watermark:
        'השתמש במסיר סימני המים החינמי כדי לשמור קובצי MP4 HD נקיים ללא הלוגו הקופץ של טיקטוק, בלי חיתוך ובלי טשטוש.',
      videoViewer:
        'השתמש בנגן הווידאו לטיקטוק כדי לפתוח קישורים משותפים ולצפות בסרטונים ציבוריים ישירות בדפדפן ללא התקנת האפליקציה או התחברות.',
      usernameSearch:
        'השתמש בחיפוש שמות המשתמש בטיקטוק כדי לבדוק כל @כינוי ציבורי ללא חשבון: מצב ציבורי או פרטי, תג אימות, ביוגרפיה, עוקבים ופוסטים.',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'נגן דפדפן HD' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'כרטיס פרופיל ציבורי',
        watermark: 'ציבורי בלבד',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'MP4 HD (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'אודיו MP3' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'MP4 HD (סטורי 24ש׳)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'JPG HD מקורי' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'MP4 נקי' },
    ],
  },
  hi: {
    lastUpdatedLabel: 'अंतिम अपडेट',
    stepsHeading: 'कदम-दर-कदम गाइड',
    stepsByTool: {
      videoDl: [
        'ऊपर सर्च बार में कोई पब्लिक TikTok @username लिखें या वीडियो का सीधा लिंक पेस्ट करें।',
        'क्रिएटर ग्रिड से कोई भी क्लिप चुनें या सीधी HD वीडियो प्लेयर विंडो खुलने दें।',
        'बिना वॉटरमार्क के साफ 1080p MP4 फ़ाइल डिवाइस पर सेव करने के लिए HD वीडियो डाउनलोड करें दबाएं।',
      ],
      mp3Dl: [
        'पब्लिक @username लिखें या उस TikTok वीडियो का लिंक पेस्ट करें जिसका गाना या आवाज़ चाहिए।',
        'प्रोफाइल ग्रिड या सीधे लिंक सर्च से प्लेयर विंडो में उस पोस्ट को खोलें।',
        'केवल साफ MP3 साउंड ट्रैक निकालने और सेव करने के लिए ऑडियो डाउनलोड करें (MP3) पर क्लिक करें।',
      ],
      viewer: [
        'बिना लॉगिन किए सर्च बॉक्स में कोई भी पब्लिक TikTok @username या प्रोफाइल लिंक लिखें।',
        'सत्यापन बैज, बायो, फॉलोअर्स गिनती और कुल लाइक्स सहित लाइव प्रोफाइल आंकड़े देखें।',
        'वीडियो चलाने के लिए किसी भी थंबनेल पर क्लिक करें या पुराने पोस्ट के लिए और वीडियो दिखाएं दबाएं।',
      ],
      storyDl: [
        '24 घंटे में ऐप से हटने से पहले क्रिएटर का पब्लिक @username ऊपर खोजें।',
        'बिना लॉगिन और बिना क्रिएटर को कोई सूचना मिले व्यूअर में पब्लिक स्टोरी क्लिप खोलें।',
        'साफ MP4 स्टोरी फ़ाइल को हमेशा के लिए डिवाइस पर सेव करने हेतु HD वीडियो डाउनलोड करें चुनें।',
      ],
      photoDl: [
        'ऊपर TikTok फोटो स्लाइडशो का लिंक पेस्ट करें या क्रिएटर का पब्लिक @username खोजें।',
        'फोटो पोस्ट खोलकर साइड तीरों से कैरोसेल की हर स्लाइड के बीच आगे-पीछे जाएं।',
        'बिना वॉटरमार्क मूल HD JPG में सेव करने के लिए हर पसंदीदा फोटो पर स्लाइड सेव करें दबाएं।',
      ],
      watermark: [
        'ऊपर सर्च बॉक्स में पब्लिक TikTok वीडियो का लिंक पेस्ट करें या क्रिएटर का @username लिखें।',
        'प्लेयर को बिना किसी क्रॉप या ब्लर के सीधे साफ मूल वीडियो स्ट्रीम लोड करने दें।',
        'एडिटिंग या ऑफलाइन देखने के लिए फुल-स्क्रीन साफ MP4 सेव करने को HD वीडियो डाउनलोड करें दबाएं।',
      ],
      videoViewer: [
        'ऊपर कोई भी पब्लिक tiktok.com, vm.tiktok.com या vt.tiktok.com वीडियो लिंक या @username पेस्ट करें।',
        'ब्राउज़र प्लेयर सीधे पब्लिक स्ट्रीम खोजकर तुरंत HTML5 वीडियो विंडो खोल देता है।',
        'बिना TikTok ऐप के वीडियो देखें या ज़रूरत होने पर साफ MP4 और MP3 सेव करें।',
      ],
      usernameSearch: [
        'ऊपर सर्च बॉक्स में सटीक पब्लिक @username या TikTok प्रोफाइल लिंक दर्ज करें।',
        'अकाउंट की स्थिति (सक्रिय पब्लिक या प्राइवेट), ब्लू टिक, बायो और फॉलोअर्स देखें।',
        'असली पहचान जांचने के लिए हालिया पब्लिक वीडियो देखें या अवतार फोटो सेव करें।',
      ],
    },
    tableHeading: 'सपोर्टेड टूल फॉर्मेट',
    colTool: 'टूल',
    colFormat: 'आउटपुट फॉर्मेट',
    colWatermark: 'वॉटरमार्क',
    colAccount: 'लॉगिन ज़रूरी',
    noWatermark: 'हटाया गया',
    publicOnlyLabel: 'केवल पब्लिक',
    noAccount: 'नहीं',
    relatedHeading: 'संबंधित टूल्स और गाइड',
    summaries: {
      videoDl:
        'बिना किसी लोगो या वॉटरमार्क के पब्लिक वीडियो को मूल 1080p MP4 क्वालिटी में सेव करने के लिए इस मुफ्त TikTok वीडियो डाउनलोडर का उपयोग करें। यह iPhone, Android, Mac और Windows के ब्राउज़र में बिना लॉगिन चलता है।',
      mp3Dl:
        'किसी भी पब्लिक TikTok वीडियो से बैकग्राउंड गाने, वॉइसओवर और असली साउंड क्लिप सेव करने के लिए इस मुफ्त MP3 एक्सट्रैक्टर का उपयोग करें। बिना लॉगिन सीधे साफ MP3 फ़ाइल डाउनलोड करें।',
      viewer:
        'बिना साइन-इन किए पब्लिक बायो, फॉलोअर्स गिनती, कुल लाइक्स और हाल के वीडियो देखने के लिए इस गुमनाम TikTok प्रोफाइल व्यूअर का उपयोग करें। क्रिएटर्स को कभी पता नहीं चलता।',
      storyDl:
        '24 घंटे में खत्म होने से पहले पब्लिक स्टोरीज़ को साफ HD MP4 फ़ाइलों के रूप में देखने और सेव करने के लिए इस मुफ्त TikTok स्टोरी डाउनलोडर का उपयोग करें।',
      photoDl:
        'बिना वॉटरमार्क या ओवरले टेक्स्ट के पब्लिक मल्टी-स्लाइड पोस्ट से अलग-अलग HD JPG इमेज सेव करने के लिए इस मुफ्त फोटो और स्लाइडशो डाउनलोडर का उपयोग करें।',
      watermark:
        'बिना क्रॉप या धुंधलेपन के चलते हुए TikTok लोगो को हटाकर साफ HD MP4 स्ट्रीम सेव करने के लिए इस मुफ्त वॉटरमार्क रिमूवर का उपयोग करें।',
      videoViewer:
        'शेयर किए गए लिंक खोलने और बिना मोबाइल ऐप इंस्टॉल या लॉगिन किए सीधे ब्राउज़र में पब्लिक वीडियो देखने के लिए इस TikTok वीडियो व्यूअर का उपयोग करें।',
      usernameSearch:
        'बिना अकाउंट किसी भी पब्लिक @हैंडल को खोजने, अकाउंट की पब्लिक/प्राइवेट स्थिति, सत्यापन बैज, बायो और फॉलोअर्स जांचने के लिए इस TikTok यूज़रनेम सर्च का उपयोग करें।',
    },
    rows: [
      { key: 'videoViewer', labelKey: 'page.videoViewer.crumb', format: 'ब्राउज़र HD प्लेयर' },
      {
        key: 'usernameSearch',
        labelKey: 'page.usernameSearch.crumb',
        format: 'पब्लिक प्रोफाइल कार्ड',
        watermark: 'केवल पब्लिक',
      },
      { key: 'videoDl', labelKey: 'nav.tool.video.label', format: 'HD MP4 (1080p)' },
      { key: 'mp3Dl', labelKey: 'nav.tool.mp3.label', format: 'MP3 ऑडियो' },
      { key: 'storyDl', labelKey: 'nav.tool.story.label', format: 'HD MP4 (24h स्टोरी)' },
      { key: 'photoDl', labelKey: 'nav.tool.photo.label', format: 'मूल HD JPG' },
      { key: 'watermark', labelKey: 'nav.tool.watermark.label', format: 'साफ MP4 स्ट्रीम' },
    ],
  },
};

function renderFeatureIcon(iconName: ToolIconName) {
  switch (iconName) {
    case 'film':
      return <Film className="w-4 h-4" aria-hidden="true" />;
    case 'zap':
      return <Zap className="w-4 h-4" aria-hidden="true" />;
    case 'download':
      return <Download className="w-4 h-4" aria-hidden="true" />;
    case 'volume2':
      return <Volume2 className="w-4 h-4" aria-hidden="true" />;
    case 'music':
      return <Music className="w-4 h-4" aria-hidden="true" />;
    case 'eyeOff':
      return <EyeOff className="w-4 h-4" aria-hidden="true" />;
    case 'userCheck':
      return <UserCheck className="w-4 h-4" aria-hidden="true" />;
    case 'barChart2':
      return <BarChart2 className="w-4 h-4" aria-hidden="true" />;
    case 'clock':
      return <Clock className="w-4 h-4" aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-4 h-4" aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className="w-4 h-4" aria-hidden="true" />;
    case 'image':
      return <ImageIcon className="w-4 h-4" aria-hidden="true" />;
    case 'eraser':
      return <Eraser className="w-4 h-4" aria-hidden="true" />;
    case 'search':
      return <Search className="w-4 h-4" aria-hidden="true" />;
    case 'play':
      return <Play className="w-4 h-4" aria-hidden="true" />;
  }
}

export default async function LocalizedToolView({
  toolKey,
  features,
  faqs,
}: LocalizedToolViewProps) {
  const lang = await getRequestLanguage();
  const { uiDict, pageDict } = getLocaleDictionaries(lang);

  const t = (key: string, vars?: Record<string, string | number>) =>
    interpolateTemplate(uiDict[key] ?? pageDict[key] ?? key, vars);

  const currentPath = TOOL_PATH_BY_KEY[toolKey];
  const geoCopy = TOOL_GEO_COPY[lang] || TOOL_GEO_COPY.en;
  const activeSteps = geoCopy.stepsByTool[toolKey] || geoCopy.stepsByTool.videoDl;

  const formattedUpdatedDate = new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(SITE_LAST_UPDATED_ISO));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    dateModified: SITE_LAST_UPDATED_ISO,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: t(faq.qKey),
      acceptedAnswer: {
        '@type': 'Answer',
        text: t(faq.aKey),
      },
    })),
  };

  const clusterTargets = TOOL_CONTEXT_CLUSTERS[toolKey] || [];
  const relatedLinks: { href: string; label: string; description?: string }[] = [];
  const seenRelated = new Set<string>([currentPath]);

  for (const target of clusterTargets) {
    if (target.type === 'guide') {
      const guide = getGuideDocument(target.slug, lang);
      const href = `/${guide.slug}`;
      if (seenRelated.has(href)) continue;
      seenRelated.add(href);
      relatedLinks.push({
        href,
        label: guide.navLabel,
        description: guide.subtitle,
      });
    } else {
      if (seenRelated.has(target.href)) continue;
      seenRelated.add(target.href);
      relatedLinks.push({
        href: target.href,
        label: t(target.labelKey),
      });
    }
  }

  return (
    <main id="main-content" className="flex-1 w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <TikTokProfileViewer
        initialUsername=""
        autoSearch={false}
        heroVariant="workbench"
        titleKey={`page.${toolKey}.title`}
        subtitleKey={`page.${toolKey}.subtitle`}
        title={t(`page.${toolKey}.title`)}
        subtitle={t(`page.${toolKey}.subtitle`)}
        breadcrumbs={
          <Breadcrumbs items={[{ label: t(`page.${toolKey}.crumb`) }]} />
        }
      >
        <div className="w-full flex flex-col">
          {/* Band 1: Key Features, Answer-First Summary, Steps & Format Table */}
          <section className="w-full bg-[var(--surface-sunken)] border-b border-[var(--border-subtle)] py-10 sm:py-12">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                  {t(`page.${toolKey}.bandTitle`)}
                </h2>
                <p className="text-sm text-[var(--ink-secondary)] mt-1.5 leading-relaxed">
                  {t(`page.${toolKey}.bandSubtitle`)}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {features.map((feature) => (
                  <div
                    key={feature.titleKey}
                    className="p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col gap-2.5"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
                        feature.iconBgClass
                      } ${feature.iconTextClass} ${
                        feature.iconBorderClass || 'border-transparent'
                      }`}
                    >
                      {renderFeatureIcon(feature.iconName)}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                      {t(feature.descKey)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Answer-First Summary + Tool-Specific Ordered Steps + Format Table */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight">
                    {t(`page.${toolKey}.crumb`)}
                  </h2>
                  <div className="text-xs text-[var(--ink-muted)] font-medium">
                    {geoCopy.lastUpdatedLabel}:{' '}
                    <time
                      dateTime={SITE_LAST_UPDATED_ISO}
                      className="font-semibold text-[var(--ink-primary)]"
                    >
                      {formattedUpdatedDate}
                    </time>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[75ch]">
                  {geoCopy.summaries[toolKey]}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-2.5">
                    <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                      {geoCopy.stepsHeading}
                    </h3>
                    <ol className="list-decimal ps-5 space-y-2 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                      {activeSteps.map((stepText, idx) => (
                        <li key={idx}>{stepText}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="lg:col-span-7 space-y-2.5">
                    <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                      {geoCopy.tableHeading}
                    </h3>
                    <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
                      <table className="w-full text-start border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)] text-[var(--ink-primary)]">
                            <th className="py-2.5 px-3.5 font-bold text-start">{geoCopy.colTool}</th>
                            <th className="py-2.5 px-3.5 font-bold text-start">{geoCopy.colFormat}</th>
                            <th className="py-2.5 px-3.5 font-bold text-start">{geoCopy.colWatermark}</th>
                            <th className="py-2.5 px-3.5 font-bold text-start">{geoCopy.colAccount}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
                          {geoCopy.rows.map((row) => (
                            <tr
                              key={row.key}
                              className={
                                row.key === toolKey
                                  ? 'bg-[var(--pastel-blue)]/45 font-semibold text-[var(--ink-primary)]'
                                  : 'hover:bg-[var(--surface-elevated)] transition-colors'
                              }
                            >
                              <td className="py-2.5 px-3.5 text-[var(--ink-primary)] whitespace-nowrap">
                                {t(row.labelKey)}
                              </td>
                              <td className="py-2.5 px-3.5 font-mono text-[11px] text-[var(--accent-cyan-text)] font-semibold whitespace-nowrap">
                                {row.format}
                              </td>
                              <td className="py-2.5 px-3.5 whitespace-nowrap">
                                {row.watermark ?? geoCopy.noWatermark}
                              </td>
                              <td className="py-2.5 px-3.5 whitespace-nowrap">
                                {geoCopy.noAccount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Band 2: Localized FAQs */}
          {faqs.length > 0 && (
            <section className="w-full bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] py-10 sm:py-12">
              <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
                <div className="text-center max-w-xl mx-auto mb-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                    {t(`page.${toolKey}.faqHeading`)}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {faqs.map((faq) => (
                    <div
                      key={faq.qKey}
                      className="p-5 rounded-xl bg-[var(--surface-sunken)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col gap-1.5"
                    >
                      <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                        {t(faq.qKey)}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                        {t(faq.aKey)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Band 3: Intent-Matched Guides & Discovery Hubs + Sibling Tools + Footer Ad Slot */}
          <section className="w-full bg-[var(--surface-canvas)] py-10 sm:py-12">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-8">
              <div className="p-5 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)] mb-3.5">
                  {geoCopy.relatedHeading}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {relatedLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={localizeHref(item.href, lang)}
                      className="min-h-[54px] px-3.5 py-2.5 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] flex items-center justify-between gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-bold">{item.label}</span>
                        {item.description ? (
                          <span className="block truncate text-[11px] font-normal text-[var(--ink-muted)] mt-0.5">
                            {item.description}
                          </span>
                        ) : null}
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[var(--ink-muted)] rtl:rotate-180" />
                    </Link>
                  ))}
                </div>
              </div>

              <CreatorToolsSection currentPath={currentPath} />
              <AdSlot placement="footer" className="mt-8 mb-0" />
            </div>
          </section>
        </div>
      </TikTokProfileViewer>
    </main>
  );
}