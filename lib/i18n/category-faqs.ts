import type { CategoryData, CreatorData } from '@/lib/creators-data';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import type { LanguageCode } from '@/lib/i18n/types';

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

  const localizedName = keyMap ? uiDict[keyMap.nameKey] || category.name : category.name;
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
  const catMap = CATEGORY_NICHE_KEY_MAP[creator.categorySlug];
  const localizedCategory = catMap
    ? uiDict[catMap.nameKey] || creator.category
    : creator.category;
  const localizedCountry =
    uiDict[`country.${creator.country}`] || creator.country;
  const topicsText = creator.postingTopics.join(', ');

  switch (lang) {
    case 'ar':
      return [
        {
          q: `ما نوع الفيديوهات التي ينشرها ${creator.displayName} (@${creator.username}) على تيك توك؟`,
          a: `ينتمي ${creator.displayName} (@${creator.username}) إلى تصنيف ${localizedCategory} من ${localizedCountry}، ويشتهر بـ: ${creator.knownFor}. تشمل المواضيع الرئيسية في الحساب: ${topicsText}.`,
        },
        {
          q: `ما الذي يميز أسلوب تصوير ${creator.displayName} وكيف أنزل فيديوهاته بدون علامة مائية؟`,
          a: `يتميز الأسلوب البصري في @${creator.username} بالتالي: ${creator.contentStyle} يمكنك الضغط على أي فيديو في الشبكة أعلاه واختيار تنزيل فيديو HD لحفظ ملف MP4 نقي بدون شعار تيك توك.`,
        },
        {
          q: `هل يمكنني فحص إحصائيات @${creator.username} وحفظ الصوتيات بصيغة MP3 بسرية؟`,
          a: `نعم. يضم الحساب ${creator.followers} متابع وإجمالي ${creator.likes} إعجاب. التصفح سري 100% بدون تسجيل دخول، ويمكنك الضغط على تنزيل الصوت (MP3) داخل المشغل لحفظ المقاطع الصوتية مباشرة.`,
        },
      ];
    case 'fr':
      return [
        {
          q: `Quel type de contenu publie ${creator.displayName} (@${creator.username}) sur TikTok ?`,
          a: `${creator.displayName} (@${creator.username}) crée dans la catégorie ${localizedCategory} depuis ${localizedCountry}. Format signature : ${creator.knownFor}. Sujets principaux : ${topicsText}.`,
        },
        {
          q: `Quel est le style vidéo de ${creator.displayName} et comment télécharger ses clips sans filigrane ?`,
          a: `Approche visuelle de @${creator.username} : ${creator.contentStyle} Cliquez sur n’importe quelle vidéo ci-dessus puis sur Télécharger Vidéo HD pour sauvegarder le MP4 propre.`,
        },
        {
          q: `Puis-je consulter les chiffres de @${creator.username} et enregistrer l’audio MP3 anonymement ?`,
          a: `Oui. Ce profil public rassemble ${creator.followers} abonnés et ${creator.likes} mentions j’aime. La lecture est 100% anonyme sans compte, avec extraction audio via Télécharger Audio (MP3).`,
        },
      ];
    case 'es':
      return [
        {
          q: `¿Qué tipo de videos publica ${creator.displayName} (@${creator.username}) en TikTok?`,
          a: `${creator.displayName} (@${creator.username}) publica en la categoría ${localizedCategory} desde ${localizedCountry}. Formato destacado: ${creator.knownFor}. Temas habituales: ${topicsText}.`,
        },
        {
          q: `¿Cuál es el estilo visual de ${creator.displayName} y cómo descargar sus videos sin marca de agua?`,
          a: `Estilo de edición en @${creator.username}: ${creator.contentStyle} Pulsa cualquier tarjeta arriba y selecciona Descargar Video HD para guardar el archivo MP4 limpio.`,
        },
        {
          q: `¿Puedo ver las estadísticas de @${creator.username} y extraer audio MP3 de forma anónima?`,
          a: `Sí. Este perfil público cuenta con ${creator.followers} seguidores y ${creator.likes} me gusta. El visor funciona sin registro y permite guardar el sonido con Descargar Audio (MP3).`,
        },
      ];
    case 'de':
      return [
        {
          q: `Welche Videos veröffentlicht ${creator.displayName} (@${creator.username}) auf TikTok?`,
          a: `${creator.displayName} (@${creator.username}) veröffentlicht in der Kategorie ${localizedCategory} aus ${localizedCountry}. Bekannt für: ${creator.knownFor}. Häufige Themen: ${topicsText}.`,
        },
        {
          q: `Was zeichnet den Stil von ${creator.displayName} aus und wie lade ich Clips ohne Wasserzeichen?`,
          a: `Videoformat von @${creator.username}: ${creator.contentStyle} Klicke oben auf einen beliebigen Clip und wähle HD-Video herunterladen, um die saubere MP4-Datei zu sichern.`,
        },
        {
          q: `Kann ich Statistiken von @${creator.username} prüfen und MP3-Audio anonym speichern?`,
          a: `Ja. Das öffentliche Profil verzeichnet ${creator.followers} Follower und ${creator.likes} Likes. Der Abruf erfolgt anonym ohne Login, inklusive Audio-Download über Audio laden (MP3).`,
        },
      ];
    case 'ru':
      return [
        {
          q: `Какие видео публикует ${creator.displayName} (@${creator.username}) в TikTok?`,
          a: `${creator.displayName} (@${creator.username}) ведет контент в категории «${localizedCategory}» (${localizedCountry}). Известный формат: ${creator.knownFor}. Основные темы: ${topicsText}.`,
        },
        {
          q: `Какой стиль съемки у ${creator.displayName} и как скачать ролики без водяного знака?`,
          a: `Стиль роликов @${creator.username}: ${creator.contentStyle} Нажмите на любое видео в сетке выше и выберите «Скачать HD видео» для сохранения чистого MP4.`,
        },
        {
          q: `Можно ли анонимно изучить статистику @${creator.username} и скачать звук в MP3?`,
          a: `Да. В открытом профиле указано ${creator.followers} подписчиков и ${creator.likes} лайков. Просмотр работает без аккаунта, а звук сохраняется кнопкой «Скачать аудио (MP3)».`,
        },
      ];
    case 'zh':
      return [
        {
          q: `${creator.displayName} (@${creator.username}) 在 TikTok 上发布什么内容？`,
          a: `${creator.displayName} (@${creator.username}) 属于来自${localizedCountry}的${localizedCategory}创作者，代表风格：${creator.knownFor}。常见主题包括：${topicsText}。`,
        },
        {
          q: `${creator.displayName} 的视频制作风格是什么？如何下载无水印高清版？`,
          a: `@${creator.username} 的作品特点：${creator.contentStyle} 点击上方任意视频卡片并选择“下载高清视频”，即可直接保存无水印 MP4 文件。`,
        },
        {
          q: `可以匿名查看 @${creator.username} 的数据并提取 MP3 原声音频吗？`,
          a: `可以。该公开主页拥有 ${creator.followers} 粉丝和 ${creator.likes} 总获赞。浏览全程免登录匿名，点击播放器内的“下载音频 (MP3)”即可保存原声。`,
        },
      ];
    case 'pt':
      return [
        {
          q: `Que tipo de conteúdo ${creator.displayName} (@${creator.username}) publica no TikTok?`,
          a: `${creator.displayName} (@${creator.username}) atua na categoria ${localizedCategory} em ${localizedCountry}. Destaque principal: ${creator.knownFor}. Temas frequentes: ${topicsText}.`,
        },
        {
          q: `Qual é o estilo dos vídeos de ${creator.displayName} e como baixar sem marca d’água?`,
          a: `Formato visual de @${creator.username}: ${creator.contentStyle} Clique em qualquer vídeo na grade acima e escolha Baixar Vídeo HD para salvar o MP4 limpo.`,
        },
        {
          q: `Posso ver as métricas de @${creator.username} e salvar áudios MP3 anonimamente?`,
          a: `Sim. Este perfil público soma ${creator.followers} seguidores e ${creator.likes} curtidas. A consulta dispensa login e permite extrair áudio via Baixar Áudio (MP3).`,
        },
      ];
    case 'he':
      return [
        {
          q: `איזה תוכן מפרסם ${creator.displayName} (@${creator.username}) בטיקטוק?`,
          a: `${creator.displayName} (@${creator.username}) יוצר בקטגוריית ${localizedCategory} מ-${localizedCountry}. פורמט בולט: ${creator.knownFor}. נושאים מרכזיים: ${topicsText}.`,
        },
        {
          q: `מה מאפיין את סגנון העריכה של ${creator.displayName} ואיך מורידים ללא סימן מים?`,
          a: `סגנון הסרטונים של @${creator.username}: ${creator.contentStyle} לחץ על כל סרטון ברשת למעלה ובחר הורד וידאו HD לשמירת MP4 נקי.`,
        },
        {
          q: `האם ניתן לבדוק נתונים של @${creator.username} ולשמור שמע MP3 באנונימיות?`,
          a: `כן. לפרופיל הציבורי יש ${creator.followers} עוקבים ו-${creator.likes} לייקים. הצפייה מתבצעת ללא התחברות, וניתן לשמור אודיו דרך הורד אודיו (MP3).`,
        },
      ];
    case 'hi':
      return [
        {
          q: `${creator.displayName} (@${creator.username}) TikTok पर किस तरह के वीडियो बनाते हैं?`,
          a: `${creator.displayName} (@${creator.username}) ${localizedCountry} के एक प्रमुख ${localizedCategory} क्रिएटर हैं। खास पहचान: ${creator.knownFor}। मुख्य विषय: ${topicsText}।`,
        },
        {
          q: `${creator.displayName} की वीडियो शैली कैसी है और बिना वॉटरमार्क वीडियो कैसे सेव करें?`,
          a: `@${creator.username} की वीडियो शैली: ${creator.contentStyle} ऊपर ग्रिड में किसी भी वीडियो पर क्लिक करके बिना वॉटरमार्क HD MP4 सेव करने के लिए HD वीडियो डाउनलोड करें चुनें।`,
        },
        {
          q: `क्या मैं @${creator.username} के आंकड़े और MP3 ऑडियो गुमनाम रूप से डाउनलोड कर सकता हूँ?`,
          a: `हाँ। इस पब्लिक प्रोफाइल के ${creator.followers} फॉलोअर्स और ${creator.likes} लाइक्स हैं। यह व्यूअर बिना लॉगिन चलता है और ऑडियो डाउनलोड करें (MP3) से साउंड सेव करने देता है।`,
        },
      ];
    case 'en':
    default:
      return [
        {
          q: `What kind of videos does ${creator.displayName} (@${creator.username}) post on TikTok?`,
          a: `${creator.displayName} (@${creator.username}) shares ${creator.category} content from ${creator.country}, especially recognized for ${creator.knownFor}. Regular topics across this public profile include ${topicsText}.`,
        },
        {
          q: `What defines ${creator.displayName}'s editing style and how can I save clips without watermark?`,
          a: `${creator.contentStyle} To save any clip from @${creator.username}, click a thumbnail in the feed above and choose Download HD Video to store a clean MP4 file without the TikTok watermark.`,
        },
        {
          q: `Can I view @${creator.username}'s public stats and download MP3 audio anonymously?`,
          a: `Yes. This curated public profile lists ${creator.followers} followers and ${creator.likes} total likes. Browsing requires zero login, and clicking Download Audio (MP3) inside any video saves the soundtrack directly.`,
        },
      ];
  }
}