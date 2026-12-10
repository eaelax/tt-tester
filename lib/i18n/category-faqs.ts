import type { CategoryData, CreatorData } from '@/lib/creators-data';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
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

function interpolateTemplate(
  template: string,
  vars?: Record<string, string | number>
): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, token: string) => {
    const val = vars[token];
    return val !== undefined && val !== null ? String(val) : `{${token}}`;
  });
}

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
  faqs: CategoryFaqItem[];
}

export interface LocalizedCreatorProfile extends CreatorData {
  isLocalized: boolean;
}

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

interface NicheContextDetail {
  contentSample: string;
  audioSample: string;
  useCase: string;
}

const CATEGORY_TOP_CREATORS_BY_SLUG: Record<CategorySlug, string> = {
  comedy: '@khaby.lame, @zachking, @mrbeast',
  'food-cooking': '@cznburak, @gordonramsayofficial, @bayashi.tiktok',
  'tech-ai': '@mkbhd, @mrwhosetheboss, @supersaf',
  gaming: '@ninja, @pokimane, @sypherpk',
  'fitness-sports': '@demibagby, @leanbeefpatty, @chris_heria',
  'dance-music': '@charlidamelio, @bellapoarch, @addisonre',
  'beauty-fashion': '@mikaylanogueira, @jamescharles, @hyram',
  'education-science': '@hankgreen, @markrober, @nilered',
  'travel-adventure': '@nasdaily, @drewbinsky, @samkolder',
  'pets-animals': '@thatlittlepuff, @tuckerbudzyn, @jiffpom',
};

const CATEGORY_NICHE_CONTEXT_BY_SLUG: Record<
  Exclude<LanguageCode, 'en'>,
  Record<CategorySlug, NicheContextDetail>
> = {
  ar: {
    comedy: {
      contentSample: 'المشاهد الساخرة، ردود الفعل الصامتة، ومقاطع الخدع البصرية',
      audioSample: 'التعليقات الصوتية الساخرة والمؤثرات الكوميدية',
      useCase: 'لمشاهدتها لاحقاً أو حفظ المقاطع المضحكة بدون شعار تيك توك',
    },
    'food-cooking': {
      contentSample: 'وصفات الطبخ السريعة، فيديوهات ASMR للمطبخ، وأطباق المطاعم',
      audioSample: 'أصوات الطهي الهادئة والموسيقى المصاحبة للوصفات',
      useCase: 'لمتابعة خطوات التحضير في المطبخ دون اتصال بالإنترنت',
    },
    'tech-ai': {
      contentSample: 'مراجعات الهواتف، اختبارات الكاميرات، وشروحات أدوات الذكاء الاصطناعي',
      audioSample: 'الشروحات التقنية والتعليقات الصوتية الواضحة',
      useCase: 'لمقارنة مواصفات الأجهزة وحفظ نصائح البرامج للرجوع إليها',
    },
    gaming: {
      contentSample: 'لقطات البطولات، تحديات الألعاب، ومقاطع البث المباشر',
      audioSample: 'الموسيقى الحماسية وتأثيرات الألعاب ومحادثات اللاعبين',
      useCase: 'لحفظ لقطات اللعب المميزة ودراسة خطط الفوز دون تقطيع',
    },
    'fitness-sports': {
      contentSample: 'تمارين الكاليسثينكس، تدريبات القوة، وحركات المرونة اليومية',
      audioSample: 'الموسيقى الإيقاعية وإرشادات المدربين الصوتية',
      useCase: 'لاتباع روتين التمارين في النادي الرياضي دون استهلاك بيانات الهاتف',
    },
    'dance-music': {
      contentSample: 'تصميمات الرقص الرائجة، العروض الجماعية، ومقاطع الغناء',
      audioSample: 'الأغاني الأصلية والإيقاعات الموسيقية الرائجة',
      useCase: 'لتعلم خطوات الرقص خطوة بخطوة أو حفظ المسار الصوتي',
    },
    'beauty-fashion': {
      contentSample: 'خطوات المكياج، مراجعات العناية بالبشرة، وتنسيقات الأزياء',
      audioSample: 'نصائح خبراء البشرة والموسيقى الهادئة للعروض',
      useCase: 'لحفظ إطلالات المكياج وقوائم المكونات لمراجعتها قبل التسوق',
    },
    'education-science': {
      contentSample: 'تجارب الفيزياء والكيمياء، حقائق الفضاء، والشروحات الدراسية',
      audioSample: 'الملاحظات العلمية والشروحات التعليمية المختصرة',
      useCase: 'للمراجعة الدراسية أو حفظ التجارب العملية لعرضها في الصف',
    },
    'travel-adventure': {
      contentSample: 'أدلة المدن، لقطات الطائرات المسيرة، وتجارب طعام الشوارع',
      audioSample: 'الموسيقى التصويرية الهادئة وأصوات الطبيعة في الرحلات',
      useCase: 'لحفظ مسارات السفر والأماكن السياحية قبل موعد الرحلة',
    },
    'pets-animals': {
      contentSample: 'حيل الكلاب والقطط، مواقف الحيوانات اللطيفة، وقصص الإنقاذ',
      audioSample: 'الأصوات الطريفة والموسيقى اللطيفة المصاحبة للقطات',
      useCase: 'لحفظ المقاطع العائلية الممتعة ومشاركتها بسهولة',
    },
  },
  fr: {
    comedy: {
      contentSample: 'sketchs courts, réactions silencieuses et illusions visuelles',
      audioSample: 'répliques humoristiques et effets sonores viraux',
      useCase: 'pour revoir et partager des extraits drôles sans logo TikTok',
    },
    'food-cooking': {
      contentSample: 'recettes rapides, vidéos ASMR culinaires et astuces de chefs',
      audioSample: 'sons de cuisine ASMR et bandes-son de recettes',
      useCase: 'pour cuisiner hors ligne étape par étape sans publicités',
    },
    'tech-ai': {
      contentSample: 'tests de smartphones, comparatifs photo et tutoriels IA',
      audioSample: 'commentaires techniques et présentations produit',
      useCase: 'pour consulter des guides matériels et réglages logiciels hors connexion',
    },
    gaming: {
      contentSample: 'actions de tournois, speedruns et extraits de streams',
      audioSample: 'musiques de gameplay et effets sonores de parties',
      useCase: 'pour revoir des stratégies et temps forts sans mise en mémoire tampon',
    },
    'fitness-sports': {
      contentSample: 'séances de callisthénie, exercices de force et mobilité',
      audioSample: 'rythmes d’entraînement et consignes vocales de coachs',
      useCase: 'pour suivre vos entraînements à la salle ou à la maison hors ligne',
    },
    'dance-music': {
      contentSample: 'chorégraphies tendances, duos et extraits musicaux studio',
      audioSample: 'morceaux pop originaux et boucles instrumentales',
      useCase: 'pour répéter une chorégraphie ou sauvegarder un titre en MP3',
    },
    'beauty-fashion': {
      contentSample: 'tutoriels maquillage, revues de soins et transitions tenues',
      audioSample: 'conseils d’ingrédients et ambiances musicales de défilés',
      useCase: 'pour garder vos looks et routines beauté à portée de main',
    },
    'education-science': {
      contentSample: 'expériences de chimie, vulgarisation spatiale et faits physiques',
      audioSample: 'explications scientifiques claires et résumés audio',
      useCase: 'pour réviser des cours ou illustrer une présentation hors ligne',
    },
    'travel-adventure': {
      contentSample: 'guides de destinations, plans drone et carnets street-food',
      audioSample: 'bandes-son d’aventure et ambiances sonores locales',
      useCase: 'pour préparer vos itinéraires avant de partir en voyage',
    },
    'pets-animals': {
      contentSample: 'tours d’animaux, réactions de chiens et chats et sauvetages',
      audioSample: 'sons amusants et musiques douces de vidéos animalières',
      useCase: 'pour conserver des souvenirs familiaux et clips attendrissants',
    },
  },
  es: {
    comedy: {
      contentSample: 'sketches virales, reacciones mudas e ilusiones visuales',
      audioSample: 'frases graciosas y efectos de sonido virales',
      useCase: 'para guardar momentos divertidos y verlos sin marca de agua',
    },
    'food-cooking': {
      contentSample: 'recetas rápidas, cocina ASMR y platos de chefs',
      audioSample: 'sonidos crujientes de cocina y música de fondo',
      useCase: 'para seguir los pasos de una receta sin conexión mientras cocinas',
    },
    'tech-ai': {
      contentSample: 'reseñas de móviles, pruebas de cámara y trucos de IA',
      audioSample: 'análisis técnicos y explicaciones de software',
      useCase: 'para revisar comparativas de hardware y guías sin conexión',
    },
    gaming: {
      contentSample: 'jugadas competitivas, speedruns y momentos de directos',
      audioSample: 'efectos de juego y música energética de partidas',
      useCase: 'para analizar tácticas y conservar tus jugadas favoritas en HD',
    },
    'fitness-sports': {
      contentSample: 'rutinas de calistenia, fuerza en gimnasio y movilidad',
      audioSample: 'ritmos de entrenamiento y guías de postura por voz',
      useCase: 'para entrenar en el gimnasio o en casa sin depender de cobertura',
    },
    'dance-music': {
      contentSample: 'coreografías virales, duetos y adelantos musicales',
      audioSample: 'canciones originales y ritmos populares de baile',
      useCase: 'para ensayar pasos de baile y guardar canciones en MP3',
    },
    'beauty-fashion': {
      contentSample: 'tutoriales de maquillaje, rutinas de piel y cambios de atuendo',
      audioSample: 'reseñas de cosméticos y pistas de estilo',
      useCase: 'para consultar técnicas de maquillaje y listas de ingredientes',
    },
    'education-science': {
      contentSample: 'experimentos de laboratorio, astronomía y ciencia diaria',
      audioSample: 'explicaciones educativas y narraciones científicas',
      useCase: 'para repasar lecciones de estudio o mostrar demos en clase',
    },
    'travel-adventure': {
      contentSample: 'guías de ciudades, tomas con dron y rutas gastronómicas',
      audioSample: 'música ambiental de viaje y sonidos de destino',
      useCase: 'para llevar recomendaciones e itinerarios guardados durante el viaje',
    },
    'pets-animals': {
      contentSample: 'trucos de perros y gatos, reacciones tiernas y rescates',
      audioSample: 'audios divertidos y melodías alegres para mascotas',
      useCase: 'para conservar videos familiares y clips adorables en tu galería',
    },
  },
  de: {
    comedy: {
      contentSample: 'kurze Sketche, stumme Reaktionen und optische Illusionen',
      audioSample: 'lustige Voiceover und virale Soundeffekte',
      useCase: 'um witzige Clips sauber ohne störendes Wasserzeichen zu sichern',
    },
    'food-cooking': {
      contentSample: 'schnelle Rezepte, ASMR-Kochen und Restaurant-Gerichte',
      audioSample: 'knusprige Küchengeräusche und Begleitmusik',
      useCase: 'um Kochanleitungen beim Zubereiten offline nachzusehen',
    },
    'tech-ai': {
      contentSample: 'Smartphone-Tests, Kamera-Vergleiche und KI-Workflows',
      audioSample: 'klare Technik-Erklärungen und Produktkommentare',
      useCase: 'um Kaufberatungen und PC-Tipps jederzeit offline parat zu haben',
    },
    gaming: {
      contentSample: 'Turnier-Highlights, Speedruns und witzige Stream-Szenen',
      audioSample: 'Gaming-Soundtracks und In-Game-Effekte',
      useCase: 'um Taktiken zu prüfen und Best-of-Clips in HD zu speichern',
    },
    'fitness-sports': {
      contentSample: 'Calisthenics-Übungen, Krafttraining und Dehnroutinen',
      audioSample: 'Trainingsbeats und klare Coaching-Ansagen',
      useCase: 'um Workouts im Fitnessstudio ohne Pufferung nachzutrainieren',
    },
    'dance-music': {
      contentSample: 'Choreografien, Studio-Snippets und Synchron-Tänze',
      audioSample: 'aktuelle Pop-Tracks und originale Gesangsspuren',
      useCase: 'um Tanzschritte zu üben oder den passenden Song als MP3 zu sichern',
    },
    'beauty-fashion': {
      contentSample: 'Make-up-Tutorials, Hautpflege-Checks und Outfit-Wechsel',
      audioSample: 'Produktbewertungen und dezente Styling-Musik',
      useCase: 'um Schminktipps und Wirkstoff-Hinweise vor dem Einkauf abzurufen',
    },
    'education-science': {
      contentSample: 'Chemie-Experimente, Weltraum-Fakten und Physik-Demos',
      audioSample: 'kompakte Lern-Erklärungen und Wissensbeiträge',
      useCase: 'um Erklärvideos für Unterricht oder Studium offline zu nutzen',
    },
    'travel-adventure': {
      contentSample: 'Reiseführer, Drohnenaufnahmen und Streetfood-Tagebücher',
      audioSample: 'atmosphärische Reisemusik und Umgebungsgeräusche',
      useCase: 'um Reiserouten und Geheimtipps für unterwegs griffbereit zu haben',
    },
    'pets-animals': {
      contentSample: 'Hunde- und Katzentricks, niedliche Reaktionen und Tierrettung',
      audioSample: 'verspielte Haustier-Audios und fröhliche Melodien',
      useCase: 'um lustige und herzerwärmende Tierclips privat aufzubewahren',
    },
  },
  ru: {
    comedy: {
      contentSample: 'короткие скетчи, немые реакции и визуальные иллюзии',
      audioSample: 'юмористическую озвучку и популярные звуковые эффекты',
      useCase: 'чтобы пересматривать и сохранять смешные ролики без логотипа',
    },
    'food-cooking': {
      contentSample: 'быстрые рецепты, ASMR-готовку и ресторанные блюда',
      audioSample: 'звуки готовки и фоновую музыку для рецептов',
      useCase: 'чтобы удобно повторять этапы приготовления на кухне офлайн',
    },
    'tech-ai': {
      contentSample: 'обзоры смартфонов, тесты камер и советы по ИИ-инструментам',
      audioSample: 'технические комментарии и разборы характеристик',
      useCase: 'чтобы сохранять сравнения гаджетов и инструкции по сборке ПК',
    },
    gaming: {
      contentSample: 'моменты с турниров, спидраны и нарезки со стримов',
      audioSample: 'динамичные игровые треки и внутриигровые звуки',
      useCase: 'чтобы изучать игровые тактики и сохранять лучшие матчи в HD',
    },
    'fitness-sports': {
      contentSample: 'тренировки по воркауту, силовые упражнения и растяжку',
      audioSample: 'энергичную музыку для тренировок и подсказки тренеров',
      useCase: 'чтобы заниматься в зале по видео без зависаний интернета',
    },
    'dance-music': {
      contentSample: 'вирусные танцы, групповую хореографию и студийные клипы',
      audioSample: 'популярные песни и оригинальные вокальные дорожки',
      useCase: 'чтобы разучивать танцевальные связки и сохранять музыку в MP3',
    },
    'beauty-fashion': {
      contentSample: 'уроки макияжа, обзоры ухода за кожей и подбор образов',
      audioSample: 'обзоры косметики и стильную фоновую музыку',
      useCase: 'чтобы сохранять схемы макияжа и списки полезных ингредиентов',
    },
    'education-science': {
      contentSample: 'химические опыты, новости космоса и наглядную физику',
      audioSample: 'понятные научные объяснения и учебные заметки',
      useCase: 'чтобы использовать познавательные ролики в учебе без сети',
    },
    'travel-adventure': {
      contentSample: 'гиды по странам, съемку с дронов и обзоры уличной еды',
      audioSample: 'атмосферную музыку и звуки путешествий',
      useCase: 'чтобы сохранить маршруты и локации перед поездкой',
    },
    'pets-animals': {
      contentSample: 'трюки питомцев, забавные реакции собак и кошек и истории спасения',
      audioSample: 'милые звуковые тренды и веселые мелодии',
      useCase: 'чтобы беречь добрые семейные ролики с животными в галерее',
    },
  },
  zh: {
    comedy: {
      contentSample: '搞笑短剧、无声反应视频与视觉魔术特效',
      audioSample: '幽默旁白与热门搞笑音效',
      useCase: '方便离线回看或保存无水印趣味短片',
    },
    'food-cooking': {
      contentSample: '快手食谱、ASMR 烹饪声音视频与餐厅名菜还原',
      audioSample: '厨房 ASMR 音效与轻快料理配乐',
      useCase: '方便在下厨时离线对照步骤慢慢学习',
    },
    'tech-ai': {
      contentSample: '手机评测、相机盲测对比与 AI 工具实战教程',
      audioSample: '清晰的数码解说与参数分析音频',
      useCase: '方便随时查阅硬件对比与电脑装机技巧',
    },
    gaming: {
      contentSample: '电竞赛事高光、速通挑战与直播趣味集锦',
      audioSample: '游戏背景音乐与高燃音效片段',
      useCase: '方便复盘操作技巧并将精彩瞬间保存为高清视频',
    },
    'fitness-sports': {
      contentSample: '徒手街健、力量训练动作与日常拉伸指南',
      audioSample: '训练节奏音乐与动作要领语音指导',
      useCase: '方便在健身房无网络卡顿时直接跟练',
    },
    'dance-music': {
      contentSample: '热门编舞、双人合拍与录音室新歌片段',
      audioSample: '原唱流行歌曲与热门舞蹈节拍音轨',
      useCase: '方便练习舞步或单独保存纯净 MP3 配乐',
    },
    'beauty-fashion': {
      contentSample: '妆容教程、护肤成分解析与穿搭变装视频',
      audioSample: '美妆测评讲解与时尚秀场配乐',
      useCase: '方便在选购护肤品或化妆时离线参考',
    },
    'education-science': {
      contentSample: '化学实验、宇宙探索科普与物理趣味演示',
      audioSample: '通俗易懂的科普讲解与知识要点音频',
      useCase: '方便学生和老师在课堂或自习时离线使用',
    },
    'travel-adventure': {
      contentSample: '城市攻略、无人机航拍大片与街头美食探访',
      audioSample: '旅行氛围配乐与当地实景环境声',
      useCase: '方便在出发前将目的地攻略保存到本地设备',
    },
    'pets-animals': {
      contentSample: '猫狗才艺表演、萌宠搞笑反应与救助日常',
      audioSample: '可爱宠物配音与轻松治愈背景音乐',
      useCase: '方便收藏温馨有趣的萌宠瞬间',
    },
  },
  pt: {
    comedy: {
      contentSample: 'esquetes rápidas, reações mudas e ilusões visuais',
      audioSample: 'falas engraçadas e efeitos sonoros virais',
      useCase: 'para assistir novamente e guardar clipes sem logotipo',
    },
    'food-cooking': {
      contentSample: 'receitas práticas, culinária ASMR e pratos clássicos',
      audioSample: 'sons crocantes de cozinha e trilhas de receitas',
      useCase: 'para acompanhar o passo a passo na cozinha sem depender da internet',
    },
    'tech-ai': {
      contentSample: 'análises de celulares, testes de câmera e ferramentas de IA',
      audioSample: 'comentários técnicos claros e explicações de software',
      useCase: 'para consultar comparativos e guias de tecnologia offline',
    },
    gaming: {
      contentSample: 'jogadas decisivas, speedruns e cortes de transmissões',
      audioSample: 'trilhas de jogos e efeitos sonoros de partidas',
      useCase: 'para estudar estratégias e guardar seus melhores lances em HD',
    },
    'fitness-sports': {
      contentSample: 'rotinas de calistenia, treinos de força e mobilidade',
      audioSample: 'batidas de treino e orientações de postura por voz',
      useCase: 'para treinar na academia ou em casa sem travamentos',
    },
    'dance-music': {
      contentSample: 'coreografias em alta, duetos e prévias musicais',
      audioSample: 'músicas originais e batidas virais de dança',
      useCase: 'para ensaiar passos de dança e salvar faixas em MP3',
    },
    'beauty-fashion': {
      contentSample: 'tutoriais de maquiagem, cuidados com a pele e looks',
      audioSample: 'resenhas de cosméticos e trilhas de moda',
      useCase: 'para consultar técnicas de maquiagem e listas de ingredientes',
    },
    'education-science': {
      contentSample: 'experimentos de laboratório, astronomia e física prática',
      audioSample: 'explicações didáticas e resumos científicos em áudio',
      useCase: 'para revisar conteúdos de estudo e aulas offline',
    },
    'travel-adventure': {
      contentSample: 'guias de viagem, cenas de drone e gastronomia de rua',
      audioSample: 'música ambiente de viagem e sons locais',
      useCase: 'para levar roteiros e dicas salvas antes de embarcar',
    },
    'pets-animals': {
      contentSample: 'truques de cães e gatos, reações fofas e resgates',
      audioSample: 'áudios divertidos e músicas alegres de animais',
      useCase: 'para guardar vídeos leves e divertidos na galeria',
    },
  },
  he: {
    comedy: {
      contentSample: 'מערכונים קצרים, תגובות שקטות ואשליות אופטיות',
      audioSample: 'קטעי דיבור מצחיקים ואפקטים ויראליים',
      useCase: 'כדי לצפות שוב ולשמור קטעים מצחיקים ללא לוגו',
    },
    'food-cooking': {
      contentSample: 'מתכונים מהירים, בישול ASMR ומנות שף',
      audioSample: 'צלילי בישול פריכים ומוזיקת רקע למתכונים',
      useCase: 'כדי לעקוב אחר שלבי ההכנה במטבח גם ללא חיבור רשת',
    },
    'tech-ai': {
      contentSample: 'סקירות סמארטפונים, השוואות מצלמות ומדריכי AI',
      audioSample: 'הסברים טכניים ברורים וסקירות חומרה',
      useCase: 'כדי לשמור מדריכי ציוד והשוואות לעיון חוזר',
    },
    gaming: {
      contentSample: 'מהלכי טורנירים, ספידראנים וקטעי שידור חי',
      audioSample: 'מוזיקת משחקים ואפקטי קול מתוך שידורים',
      useCase: 'כדי ללמוד טקטיקות ולשמור רגעי שיא באיכות HD',
    },
    'fitness-sports': {
      contentSample: 'אימוני משקל גוף, כוח ותרגילי גמישות',
      audioSample: 'קצב לאימון והנחיות קוליות לטכניקה נכונה',
      useCase: 'כדי להתאמן בחדר הכושר או בבית ללא תקיעות',
    },
    'dance-music': {
      contentSample: 'כוריאוגרפיות טרנדיות, דואטים וקטעי אולפן',
      audioSample: 'שירים מקוריים ומקצבים פופולריים לריקוד',
      useCase: 'כדי לתרגל צעדי ריקוד ולשמור רצועות שמע ב-MP3',
    },
    'beauty-fashion': {
      contentSample: 'מדריכי איפור, שגרות טיפוח עור ושילובי לבוש',
      audioSample: 'סקירות מוצרים ומוזיקת רקע לאופנה',
      useCase: 'כדי לשמור טכניקות איפור ורשימות רכיבים לעיון מהיר',
    },
    'education-science': {
      contentSample: 'ניסויי מעבדה, עובדות חלל והדגמות פיזיקה',
      audioSample: 'הסברים מדעיים פשוטים והערות לימוד',
      useCase: 'כדי לחזור על חומר לימודי או להציג ניסויים בכיתה',
    },
    'travel-adventure': {
      contentSample: 'מדריכי יעדים, צילומי רחפן ואוכל רחוב מקומי',
      audioSample: 'פסקולי טיולים וצלילי טבע מיעדים בעולם',
      useCase: 'כדי לשמור מסלולים והמלצות נסיעה מראש על המכשיר',
    },
    'pets-animals': {
      contentSample: 'טריקים של כלבים וחתולים, תגובות חמודות וסיפורי הצלה',
      audioSample: 'קטעי שמע משעשעים ומנגינות קלילות',
      useCase: 'כדי לשמור רגעי חיות מחמד משפחתיים בגלריה',
    },
  },
  hi: {
    comedy: {
      contentSample: 'छोटे कॉमेडी स्किट, साइलेंट रिएक्शन और विज़ुअल मैजिक क्लिप',
      audioSample: 'मज़ेदार वॉइसओवर और वायरल कॉमेडी साउंड इफेक्ट्स',
      useCase: 'ताकि बिना वॉटरमार्क मज़ेदार क्लिप ऑफलाइन देखे जा सकें',
    },
    'food-cooking': {
      contentSample: 'झटपट रेसिपी, ASMR कुकिंग और रेस्तरां स्टाइल व्यंजन',
      audioSample: 'कुकिंग के क्रिस्पी साउंड और रेसिपी बैकग्राउंड म्यूजिक',
      useCase: 'ताकि रसोई में खाना बनाते समय बिना नेटवर्क के स्टेप्स देखे जा सकें',
    },
    'tech-ai': {
      contentSample: 'स्मार्टफोन रिव्यू, कैमरा तुलना और AI टूल गाइड',
      audioSample: 'साफ टेक एक्सप्लेनर और हार्डवेयर विश्लेषण',
      useCase: 'ताकि गैजेट तुलना और सॉफ्टवेयर टिप्स बाद के लिए सेव रहें',
    },
    gaming: {
      contentSample: 'टूर्नामेंट हाइलाइट्स, स्पीडरन और लाइव स्ट्रीम क्लिप्स',
      audioSample: 'गेमिंग साउंडट्रैक और मैच के मुख्य साउंड इफेक्ट्स',
      useCase: 'ताकि गेमप्ले रणनीति समझी जा सके और बेस्ट क्लिप्स HD में रहें',
    },
    'fitness-sports': {
      contentSample: 'कैलिसथेनिक्स, स्ट्रेंथ ट्रेनिंग और बॉडीवेट एक्सरसाइज रूटीन',
      audioSample: 'वर्कआउट बीट्स और कोच की फॉर्म गाइडेंस',
      useCase: 'ताकि जिम या घर पर बिना बफरिंग अभ्यास किया जा सके',
    },
    'dance-music': {
      contentSample: 'ट्रेंडिंग कोरियोग्राफी, डुएट वीडियो और स्टूडियो म्यूजिक क्लिप्स',
      audioSample: 'ओरिजिनल पॉप गाने और वायरल डांस बीट्स',
      useCase: 'ताकि डांस स्टेप्स का अभ्यास हो सके और MP3 गाना सेव हो सके',
    },
    'beauty-fashion': {
      contentSample: 'मेकअप ट्यूटोरियल, स्किनकेयर सामग्री विश्लेषण और आउटफिट ट्रांज़िशन',
      audioSample: 'प्रोडक्ट रिव्यू ऑडियो और फैशन ट्रेंड म्यूजिक',
      useCase: 'ताकि शॉपिंग या तैयार होते समय मेकअप टिप्स आसानी से मिल सकें',
    },
    'education-science': {
      contentSample: 'केमिस्ट्री प्रयोग, अंतरिक्ष तथ्य और फिजिक्स डेमो',
      audioSample: 'सरल वैज्ञानिक व्याख्या और अध्ययन नोट्स',
      useCase: 'ताकि छात्र और शिक्षक ऑफलाइन पढ़ाई में क्लिप्स का उपयोग कर सकें',
    },
    'travel-adventure': {
      contentSample: 'सिटी ट्रैवल गाइड, ड्रोन शॉट्स और स्ट्रीट फूड व्लॉग्स',
      audioSample: 'यात्रा संगीत और स्थानीय जगहों की स्वाभाविक ध्वनियाँ',
      useCase: 'ताकि यात्रा पर निकलने से पहले घूमने की सूची और गाइड सेव रहें',
    },
    'pets-animals': {
      contentSample: 'पालतू जानवरों के करतब, प्यारे रिएक्शन और रेस्क्यू कहानियां',
      audioSample: 'प्यारे एनिमल साउंड ट्रेंड्स और हल्का बैकग्राउंड संगीत',
      useCase: 'ताकि परिवार के साथ देखने लायक प्यारे वीडियो गैलरी में सेव रहें',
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

function buildCategorySpecificFaqsForLocale(
  lang: Exclude<LanguageCode, 'en'>,
  name: string,
  handles: string,
  ctx: NicheContextDetail
): CategoryFaqItem[] {
  switch (lang) {
    case 'ar':
      return [
        {
          question: `ما نوع المحتوى الذي يقدمه مبدعو ${name} على تيك توك؟`,
          answer: `يركز صناع المحتوى في تصنيف ${name} (مثل ${handles}) على ${ctx.contentSample}. يمكنك تصفح أعمالهم هنا مباشرة بدون تسجيل الدخول.`,
        },
        {
          question: `كيف يمكنني تنزيل مقاطع ${name} بجودة HD بدون علامة مائية؟`,
          answer: `افتح حساب أي مبدع في ${name} واضغط على الفيديو المطلوب ثم اختر تنزيل فيديو HD، وهو خيار مثالي ${ctx.useCase}.`,
        },
        {
          question: `هل يمكنني استخراج الصوتيات في قسم ${name} بصيغة MP3؟`,
          answer: `نعم. عند فتح أي مقطع في ${name}، اضغط على تنزيل الصوت (MP3) لحفظ ${ctx.audioSample} بجودة نقية مباشرة على جهازك.`,
        },
        {
          question: `هل تصفح حسابات ${name} يتم بشكل سري ومجاني؟`,
          answer: `نعم، الخدمة مجانية 100% ولا تتطلب حساب تيك توك، ولن يظهر اسمك للمبدعين عند استعراض منشوراتهم في ${name}.`,
        },
      ];
    case 'fr':
      return [
        {
          question: `Quels contenus publient les créateurs ${name} sur TikTok ?`,
          answer: `Dans la catégorie ${name}, des comptes connus comme ${handles} partagent surtout des ${ctx.contentSample}. Chaque profil public s’ouvre ici sans connexion.`,
        },
        {
          question: `Comment télécharger les vidéos ${name} en MP4 HD sans filigrane ?`,
          answer: `Ouvrez le profil d’un créateur ${name}, sélectionnez la vidéo voulue et cliquez sur Télécharger Vidéo HD, idéal ${ctx.useCase}.`,
        },
        {
          question: `Puis-je extraire le son MP3 des publications ${name} ?`,
          answer: `Oui. Le lecteur permet d’enregistrer facilement en MP3 les ${ctx.audioSample} de n’importe quelle vidéo publique de la rubrique ${name}.`,
        },
        {
          question: `La consultation des profils ${name} est-elle anonyme et gratuite ?`,
          answer: `Oui. Vous consultez les statistiques et vidéos de la rubrique ${name} sans compte TikTok, gratuitement et sans laisser de trace de visite.`,
        },
      ];
    case 'es':
      return [
        {
          question: `¿Qué tipo de videos publican los creadores de ${name}?`,
          answer: `En ${name}, perfiles destacados como ${handles} suelen publicar ${ctx.contentSample}. Puedes explorar sus publicaciones públicas sin iniciar sesión.`,
        },
        {
          question: `¿Cómo descargar videos de ${name} en MP4 HD sin marca de agua?`,
          answer: `Abre cualquier perfil de ${name}, elige un clip y pulsa Descargar Video HD; resulta práctico ${ctx.useCase}.`,
        },
        {
          question: `¿Puedo extraer audio en MP3 de los clips de ${name}?`,
          answer: `Sí. Desde el reproductor puedes pulsar Descargar Audio (MP3) para guardar ${ctx.audioSample} en tu teléfono o computadora.`,
        },
        {
          question: `¿Es gratis y anónimo ver cuentas de ${name}?`,
          answer: `Sí. El visor de perfiles en ${name} es 100% gratuito y no requiere cuenta de TikTok ni envía avisos de visita al creador.`,
        },
      ];
    case 'de':
      return [
        {
          question: `Welche Inhalte zeigen Creator im Bereich ${name} auf TikTok?`,
          answer: `Bekannte Creator wie ${handles} veröffentlichen in ${name} vor allem ${ctx.contentSample}. Alle öffentlichen Beiträge lassen sich hier direkt ohne Login abspielen.`,
        },
        {
          question: `Wie speichere ich ${name}-Videos als HD-MP4 ohne Wasserzeichen?`,
          answer: `Öffne ein Profil aus ${name}, wähle den gewünschten Clip und klicke auf HD-Video herunterladen, praktisch ${ctx.useCase}.`,
        },
        {
          question: `Kann ich die Tonspur aus ${name}-Clips als MP3 laden?`,
          answer: `Ja. Im Player genügt ein Klick auf Audio laden (MP3), um ${ctx.audioSample} direkt auf dein Gerät zu laden.`,
        },
        {
          question: `Ist das Ansehen von ${name}-Profilen kostenlos und anonym?`,
          answer: `Ja. Du benötigst kein TikTok-Konto für ${name}, und kein Creator erhält eine Benachrichtigung über deinen Aufruf.`,
        },
      ];
    case 'ru':
      return [
        {
          question: `Какие ролики снимают авторы категории «${name}» в TikTok?`,
          answer: `В разделе «${name}» популярные авторы, включая ${handles}, публикуют ${ctx.contentSample}. Открыть их ленты можно без регистрации.`,
        },
        {
          question: `Как скачать видео из раздела «${name}» в HD MP4 без знака?`,
          answer: `Откройте любой профиль категории «${name}», выберите ролик и нажмите «Скачать HD видео», ${ctx.useCase}.`,
        },
        {
          question: `Можно ли сохранить звук из видео «${name}» в формате MP3?`,
          answer: `Да. В окне плеера нажмите «Скачать аудио (MP3)», чтобы отдельно сохранить ${ctx.audioSample} на устройство.`,
        },
        {
          question: `Бесплатно и анонимно ли просматривать авторов «${name}»?`,
          answer: `Да, сервис полностью бесплатен, не требует входа в TikTok и скрывает ваш визит от владельцев аккаунтов в категории «${name}».`,
        },
      ];
    case 'zh':
      return [
        {
          question: `${name}分类的 TikTok 创作者主要发布什么内容？`,
          answer: `在${name}领域，以 ${handles} 为代表的公开创作者主要分享${ctx.contentSample}，您可以在本站免登录直接观看。`,
        },
        {
          question: `如何保存无水印的高清 ${name} MP4 视频？`,
          answer: `打开任意${name}创作者主页，选中作品后点击“下载高清视频”即可保存原画 MP4，${ctx.useCase}。`,
        },
        {
          question: `可以单独提取${name}视频中的 MP3 音频吗？`,
          answer: `可以。在视频窗口点击“下载音频 (MP3)”，即可直接保存视频中的${ctx.audioSample}。`,
        },
        {
          question: `查看${name}创作者主页需要账号或费用吗？`,
          answer: `完全不需要。所有${name}公开主页均免费且匿名浏览，不会向作者发送任何访问提示。`,
        },
      ];
    case 'pt':
      return [
        {
          question: `Que tipos de vídeos os criadores de ${name} publicam no TikTok?`,
          answer: `Na categoria ${name}, perfis conhecidos como ${handles} compartilham ${ctx.contentSample}. Você pode conferir tudo sem fazer login.`,
        },
        {
          question: `Como baixar vídeos de ${name} em MP4 HD sem marca d’água?`,
          answer: `Abra um perfil de ${name}, escolha o vídeo e clique em Baixar Vídeo HD, ideal ${ctx.useCase}.`,
        },
        {
          question: `Posso salvar o áudio em MP3 dos vídeos de ${name}?`,
          answer: `Sim. No player do vídeo, clique em Baixar Áudio (MP3) para baixar ${ctx.audioSample} diretamente.`,
        },
        {
          question: `A visualização dos perfis de ${name} é gratuita e anônima?`,
          answer: `Sim. O serviço é 100% gratuito e nenhum criador de ${name} recebe notificação da sua visita.`,
        },
      ];
    case 'he':
      return [
        {
          question: `אילו תכנים מפרסמים יוצרי ${name} בטיקטוק?`,
          answer: `בקטגוריית ${name}, יוצרים מוכרים כמו ${handles} משתפים ${ctx.contentSample}. ניתן לצפות בכל הפרופילים הציבוריים ללא התחברות.`,
        },
        {
          question: `איך מורידים סרטוני ${name} באיכות HD ללא סימן מים?`,
          answer: `פתח כל פרופיל של ${name}, בחר סרטון ולחץ על הורד וידאו HD, פתרון נוח ${ctx.useCase}.`,
        },
        {
          question: `אפשר לחלץ רק את האודיו של סרטוני ${name} כ-MP3?`,
          answer: `כן. בחלונית הנגן ניתן ללחוץ על הורד אודיו (MP3) כדי לשמור ${ctx.audioSample} ישירות למכשיר.`,
        },
        {
          question: `האם הגלישה ביוצרי ${name} היא בחינם ובאנונימיות?`,
          answer: `כן. הצפייה בפרופילים בקטגוריית ${name} היא חינמית לחלוטין ללא חשבון טיקטוק וללא השארת עקבות.`,
        },
      ];
    case 'hi':
      return [
        {
          question: `${name} श्रेणी के TikTok क्रिएटर्स किस तरह के वीडियो बनाते हैं?`,
          answer: `${name} श्रेणी में ${handles} जैसे लोकप्रिय क्रिएटर्स मुख्य रूप से ${ctx.contentSample} साझा करते हैं, जिन्हें आप बिना लॉगिन यहाँ देख सकते हैं।`,
        },
        {
          question: `बिना वॉटरमार्क के ${name} वीडियो HD MP4 में कैसे सेव करें?`,
          answer: `${name} का कोई भी प्रोफाइल खोलें, वीडियो चुनें और HD वीडियो डाउनलोड करें दबाएं; यह विशेष रूप से उपयोगी है ${ctx.useCase}।`,
        },
        {
          question: `क्या ${name} वीडियो से MP3 ऑडियो अलग से डाउनलोड किया जा सकता है?`,
          answer: `हाँ। प्लेयर में ऑडियो डाउनलोड करें (MP3) बटन दबाकर आप ${ctx.audioSample} सीधे अपने डिवाइस पर सेव कर सकते हैं।`,
        },
        {
          question: `क्या ${name} क्रिएटर प्रोफाइल देखना मुफ्त और गुमनाम है?`,
          answer: `हाँ, यह सेवा 100% मुफ्त है और बिना लॉगिन चलती है, इसलिए ${name} के क्रिएटर्स को आपकी विज़िट की कोई सूचना नहीं मिलती।`,
        },
      ];
  }
}

export function getLocalizedCategoryBundle(
  category: CategoryData,
  lang: LanguageCode
): LocalizedCategoryBundle {
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const keyMap = CATEGORY_NICHE_KEY_MAP[category.slug];

  const localizedName = keyMap
    ? uiDict[keyMap.nameKey] || category.name
    : category.name;
  const localizedDesc = keyMap
    ? uiDict[keyMap.descKey] || category.shortDescription
    : category.shortDescription;

  const metaTitle =
    lang === 'en'
      ? category.title
      : interpolateTemplate(
          pageDict['page.category.metaTitle'] ||
            '{name} TikTok Creators & Free HD Videos Without Watermark',
          { name: localizedName }
        );

  const metaDesc =
    lang === 'en'
      ? category.seoDescription
      : interpolateTemplate(
          pageDict['page.category.metaDesc'] ||
            'Browse top {name} TikTok creators anonymously with no login.',
          { name: localizedName }
        );

  if (lang === 'en') {
    return {
      name: localizedName,
      description: localizedDesc,
      metaTitle,
      metaDesc,
      faqs: category.faqs,
    };
  }

  const slugKey = category.slug as CategorySlug;
  const handles =
    CATEGORY_TOP_CREATORS_BY_SLUG[slugKey] ||
    category.creatorUsernames
      .slice(0, 3)
      .map((u) => `@${u}`)
      .join(', ');

  const ctx =
    CATEGORY_NICHE_CONTEXT_BY_SLUG[lang][slugKey] || {
      contentSample: localizedDesc,
      audioSample: localizedName,
      useCase: '',
    };

  return {
    name: localizedName,
    description: localizedDesc,
    metaTitle,
    metaDesc,
    faqs: buildCategorySpecificFaqsForLocale(lang, localizedName, handles, ctx),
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