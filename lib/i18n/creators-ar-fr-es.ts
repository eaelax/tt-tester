export interface LocalizedCreatorEntry {
  bio: string;
  knownFor: string;
  contentStyle: string;
  postingTopics: string[];
  highlights: string[];
}

export type LocalizedCreatorsByUsername = Record<string, LocalizedCreatorEntry>;

export const AR_CREATORS: LocalizedCreatorsByUsername = {
  'khaby.lame': {
    bio: 'إذا كنت تبحث عن الضحك فأنت في المكان الصحيح. صانع محتوى إيطالي سنغالي اشتهر بالردود الصامتة على الحيل المعقدة.',
    knownFor: 'مقاطع ردود فعل صامتة تسخر من الحيل اليومية المبالغ في تعقيدها',
    contentStyle:
      'تعبيرات وجه هادئة وإشارات يد بسيطة في لقطات عمودية متصلة بدون حوار منطوق.',
    postingTopics: ['كوميديا صامتة', 'سخرية الحيل', 'فكاهة بصرية', 'تفاعلات رائجة'],
    highlights: [
      'مقاطع رد فعل بدون كلام تعتمد على التوقيت البصري والتعبير بدلاً من التعليق الصوتي.',
      'فيديوهات دمج تقارن بين الحيل المعقدة والحلول العملية البسيطة في الحياة اليومية.',
    ],
  },
  mrbeast: {
    bio: 'صانع محتوى خيري ومبتكر تحديات كبرى بمكافآت ضخمة.',
    knownFor: 'تحديات خيرية واسعة النطاق ومنافسات ذات جوائز كبيرة',
    contentStyle:
      'مونتاج سريع الإيقاع مع عناوين واضحة على الشاشة وملخصات تحديات حيوية.',
    postingTopics: ['تحديات كبرى', 'أعمال خيرية', 'مسابقات وجوائز', 'كواليس الإنتاج'],
    highlights: [
      'مقتطفات سريعة من تحديات التحمل والمنافسات الجماعية ومبادرات العطاء.',
      'تحديات ومقابلات عفوية مع المتابعين وصناع المحتوى الضيوف.',
    ],
  },
  zachking: {
    bio: 'صانع أفلام قصيرة اشتهر بخدع المونتاج البصرية والسحر الرقمي.',
    knownFor: 'خدع بصرية متقنة وانتقالات مونتاج سلسة تبدو كالسحر المباشر',
    contentStyle:
      'انتقالات بصرية دقيقة وخدع منظور عملية تُمنتج لتظهر كلقطة سحرية متواصلة.',
    postingTopics: ['خدع بصرية', 'مونتاج إبداعي', 'مقاطع سحرية', 'صناعة الأفلام'],
    highlights: [
      'قصص بصرية قصيرة تتحول فيها الأدوات اليومية أثناء الحركة عبر قصات مدروسة.',
      'كواليس توضح كيف تصنع زوايا الكاميرا والمنظور الخدعة البصرية.',
    ],
  },
  spencerx: {
    bio: 'فنان بيتبوكس يقدم مقطوعات إيقاعية كاملة باستخدام الصوت البشري فقط.',
    knownFor: 'عروض بيتبوكس متعددة الطبقات وإيقاعات صوتية بدون آلات',
    contentStyle:
      'لقطات قريبة بميكروفون الاستوديو مع دمج مؤثرات إيقاعية متزامنة مع القصات.',
    postingTopics: ['بيتبوكس', 'إيقاع صوتي', 'مؤثرات صوتية', 'تعاونات موسيقية'],
    highlights: [
      'عروض أصلية تحاكي الطبول والإيقاعات الإلكترونية بالصوت البشري فقط.',
      'تحديات وتعاونات موسيقية مع مغنين وراقصين وعازفين.',
    ],
  },
  jasonderulo: {
    bio: 'مغني وفنان ترفيهي يشارك تحديات الرقص والمقالب ومقاطع الطهي الطريفة.',
    knownFor: 'تحديات رقص رائجة ومقاطع أغانٍ جديدة ومشاهد حلوى عملاقة',
    contentStyle:
      'مقاطع موسيقية عالية الإنتاج إلى جانب مشاهد كوميدية خفيفة مبنية على الإيقاع.',
    postingTopics: ['موسيقى البوب', 'تحديات رقص', 'مشاهد كوميدية', 'معاينات أغاني'],
    highlights: [
      'تصميمات رقص متزامنة على أشهر أغانيه وإصداراته الجديدة.',
      'لقطات كواليس الجولات الغنائية وفيديوهات طهي ترفيهية مرحة.',
    ],
  },
  kallmekris: {
    bio: 'صانعة محتوى كوميدي كندية اشتهرت بتمثيل عدة شخصيات في مشاهد عائلية طريفة.',
    knownFor: 'مشاهد كوميدية متعددة الشخصيات تحاكي مواقف العائلة والحياة اليومية',
    contentStyle:
      'تبديل سريع للأزياء والشعر المستعار مع حوارات خاطفة بين شخصيات تؤديها بمفردها.',
    postingTopics: ['كوميديا الشخصيات', 'مشاهد عائلية', 'مواقف يومية', 'تمثيل قصير'],
    highlights: [
      'حوارات تمثيلية مكتوبة تضم شخصيات متكررة بأساليب وأصوات مميزة.',
      'مواقف يومية قريبة من الجمهور حول الأسرة والذكريات والعمل.',
    ],
  },
  cznburak: {
    bio: 'الشيف المبتسم المعروف بتحضير أطباق المشاوي العملاقة والولائم التركية.',
    knownFor: 'إعداد ولائم تركية ضخمة مع الحفاظ على الابتسامة والنظر للكاميرا',
    contentStyle:
      'لقطات متواصلة مع تقطيع إيقاعي سريع وشواء على النار المكشوفة وتقديم استعراضي.',
    postingTopics: ['مطبخ تركي', 'أطباق عملاقة', 'شواء مفتوح', 'فن الطهي'],
    highlights: [
      'تحضير أطباق تقليدية كبرى من الكباب والفطائر في الهواء الطلق.',
      'لقطات فرم سريعة وتقديم دافئ يعكس الضيافة والمشاركة المجتمعية.',
    ],
  },
  'bayashi.tiktok': {
    bio: 'مبتكر وصفات طبخ سريعة بأسلوب ASMR تركز على الأجبان والأطباق المقرمشة.',
    knownFor: 'فيديوهات طبخ سريعة بتقنية ASMR للأجبان المقلية والمقرمشات',
    contentStyle:
      'زوايا تصوير قريبة من أعلى مع تضخيم أصوات القلي والقرمشة ومونتاج خاطف بدون كلام.',
    postingTopics: ['طبخ ASMR', 'وصفات مقرمشة', 'أطباق الأجبان', 'وجبات سريعة'],
    highlights: [
      'شروحات تحضير سريعة تبرز صوت القرمشة وقوام الجبن الذائب.',
      'خطوات طهي بصرية واضحة وسهلة المتابعة دون تعليق صوتي.',
    ],
  },
  gordonramsayofficial: {
    bio: 'شيف عالمي حائز على نجوم ميشلان ومقدم برامج طهي يشارك تقييمات ومهارات المطبخ.',
    knownFor: 'فيديوهات ثنائية لتقييم طبخ الهواة ونصائح تقنية الطهي الاحترافية',
    contentStyle:
      'شاشة مقسمة للتعليق المباشر على الوصفات إلى جانب عروض سريعة لتقنيات المطبخ.',
    postingTopics: ['تقييم وصفات', 'ثنائيات الشيف', 'تقنيات الطهي', 'فكاهة المطبخ'],
    highlights: [
      'ردود فعل صريحة ومباشرة على وصفات منزلية مبتكرة أو غير تقليدية.',
      'نصائح عملية لتقطيع المكونات وتحمير اللحوم وتنسيق الأطباق.',
    ],
  },
  albert_cancook: {
    bio: 'طاهٍ يبتكر نسخاً منزلية سريعة من أطباق الأفلام الشهيرة والمطاعم.',
    knownFor: 'إعادة تقديم وجبات الأفلام الشهيرة بأسلوب مونتاج سريع ومبتكر',
    contentStyle:
      'انتقالات كاميرا حيوية ولقطات قريبة تربط مشاهد الشاشة بخطوات التحضير المنزلية.',
    postingTopics: ['وصفات الأفلام', 'طبخ سريع', 'أطباق كلاسيكية', 'تحضير الصلصات'],
    highlights: [
      'إعادة ابتكار أطباق معروفة من أفلام الرسوم المتحركة والسينما بمكونات متاحة.',
      'شروحات ديناميكية لتحضير العجائن والتتبيلات والصلصات المنزلية.',
    ],
  },
  the_pastaqueen: {
    bio: 'مؤلفة كتب طهي إيطالية تشارك وصفات المعكرونة الأصلية والصلصات المتوسطية.',
    knownFor: 'شروحات معكرونة إيطالية أصيلة بأسلوب درامي دافئ ووصفات متوسطية',
    contentStyle:
      'سرد قصصي معبر ممزوج بلقطات مضيئة لصنع العجين وتقديم الأطباق.',
    postingTopics: ['معكرونة إيطالية', 'صلصات تقليدية', 'مطبخ متوسطي', 'قصص الطعام'],
    highlights: [
      'خطوات واضحة لتشكيل المعكرونة الطازجة وتحضير الصلصات الإيطالية الكلاسيكية.',
      'تسليط الضوء على المكونات الأساسية مثل زيت الزيتون والأجبان المعتقة.',
    ],
  },
  joshuaweissman: {
    bio: 'شيف ومؤلف يقدم نسخاً منزلية مطورة من أشهر وجبات المطاعم السريعة.',
    knownFor: 'تطوير الوجبات السريعة الشهيرة بطرق طهي منزلية متقنة',
    contentStyle:
      'تصوير مطبخ احترافي واضح مع تعليقات طريفة ومقارنات بين الطبق الجاهز والمنزلي.',
    postingTopics: ['برغر ومقرمشات', 'خبز ومعجنات', 'أساسيات الطهي', 'مقارنات الوصفات'],
    highlights: [
      'وصفات تحضير الخبز والبرغر والدجاج المقرمش من الصفر في المنزل.',
      'شرح مبسط لتقنيات التخمير والتحمير وتوازن النكهات.',
    ],
  },
  mkbhd: {
    bio: 'مراجع تقنية يركز على تقييم الهواتف الذكية واختبارات الكاميرات وتقنيات المستقبل.',
    knownFor: 'مراجعات أجهزة دقيقة واختبارات مقارنة عمياء لكاميرات الهواتف',
    contentStyle:
      'تصوير استوديو عالي الدقة بألوان متوازنة وتحليل تقني هادئ ومباشر.',
    postingTopics: ['مراجعات الهواتف', 'مقارنات الكاميرا', 'سيارات كهربائية', 'تصميم الأجهزة'],
    highlights: [
      'انطباعات موجزة عن أحدث الهواتف والحواسيب المحمولة والسماعات.',
      'مقارنات عملية لدقة التصوير الليلي والألوان وجودة الفيديو.',
    ],
  },
  mrwhosetheboss: {
    bio: 'مراجع تقني بريطاني يختبر الهواتف الذكية والأجهزة الغريبة وتقنيات الذكاء الاصطناعي.',
    knownFor: 'استعراض الأجهزة الغريبة واختبارات بطاريات وأداء الهواتف',
    contentStyle:
      'ديكورات استوديو واضحة مدعومة برسوم توضيحية ومقارنات مباشرة بين الأجهزة.',
    postingTopics: ['أجهزة مبتكرة', 'اختبار الهواتف', 'تقنيات قادمة', 'مقارنات الشاشات'],
    highlights: [
      'جولات سريعة على إكسسوارات ذكية وأجهزة إلكترونية غير مألوفة.',
      'اختبارات عملية لعمر البطارية وسرعة المعالجات وسطوع الشاشات.',
    ],
  },
  supersaf: {
    bio: 'مراجع تقني متخصص في مقارنات كاميرات الهواتف وفتح صناديق الأجهزة الجديدة.',
    knownFor: 'مقارنات مباشرة لكاميرات الهواتف واستعراضات فتح الصندوق',
    contentStyle:
      'تقديم مباشر أمام الكاميرا مع عرض عينات الصور والفيديو جنباً إلى جنب.',
    postingTopics: ['مقارنات التصوير', 'فتح الصناديق', 'تصوير الهاتف', 'تقنية المستهلك'],
    highlights: [
      'اختبارات ميدانية لتقريب الكاميرا وألوان البشرة وتثبيت الفيديو.',
      'خلاصات عملية تساعد على اختيار الهاتف أو السماعة المناسبة.',
    ],
  },
  ijustine: {
    bio: 'صانعة محتوى تقني تغطي أجهزة أبل ومعدات الاستوديو وتجهيزات المونتاج.',
    knownFor: 'فتح صناديق أجهزة أبل وجولات مكاتب التصوير والمونتاج',
    contentStyle:
      'إضاءة استوديو مشرقة مع ردود فعل حيوية وجولات عملية مبسطة للأجهزة.',
    postingTopics: ['أجهزة أبل', 'معدات الاستوديو', 'مكاتب المونتاج', 'تقنية يومية'],
    highlights: [
      'معاينات سريعة لأحدث إصدارات الهواتف والأجهزة اللوحية وميكروفونات البث.',
      'نظرات من خلف الكواليس على تجهيزات الكاميرات وتنظيم الأسلاك.',
    ],
  },
  linustech: {
    bio: 'قناة تقنية متخصصة في تجميع الحواسيب وتجارب الخوادم وشرح مكونات الهاردوير.',
    knownFor: 'تجميعات حواسيب مخصصة وتجارب خوادم وفك مكونات الأجهزة',
    contentStyle:
      'زوايا ورشة العمل التقنية مع لقطات قريبة للقطع وقياسات الأداء.',
    postingTopics: ['تجميع الحواسيب', 'فحص الهاردوير', 'تجارب الخوادم', 'عتاد الألعاب'],
    highlights: [
      'مقاطع قصيرة لتجميعات التبريد المائي وبطاقات الرسوميات والأجهزة النادرة.',
      'اختبارات عملية لحرارة المعالجات ومعدلات تحديث الشاشات.',
    ],
  },
  ninja: {
    bio: 'صانع محتوى ألعاب وبث مباشر معروف بلقطات الباتل رويال التنافسية.',
    knownFor: 'لقطات الباتل رويال عالية المهارة وردود فعل البث المباشر',
    contentStyle:
      'عرض وجه اللاعب فوق لقطات لعب سلسة مع تفاعل صوتي حيوي مع الفريق.',
    postingTopics: ['باتل رويال', 'لقطات البث', 'مهارات التصويب', 'تعليق الألعاب'],
    highlights: [
      'مواجهات حاسمة في نهاية المباريات مأخوذة من البث المباشر.',
      'لحظات طريفة مع الأصدقاء وردود فعل على تحديثات المواسم.',
    ],
  },
  pokimane: {
    bio: 'صانعة محتوى ألعاب وبث متنوع تشارك لقطات اللعب واليوميات.',
    knownFor: 'مقتطفات البث المتنوع وتعليقات صناع المحتوى العفوية',
    contentStyle:
      'إطار كاميرا واضح مع ترجمات تعبيرية ومقاطع تفاعلية من الألعاب الجماعية.',
    postingTopics: ['ألعاب متنوعة', 'لحظات البث', 'حياة المبدعين', 'ألعاب جماعية'],
    highlights: [
      'مواقف مضحكة وتحديات عفوية أثناء اللعب التعاوني المباشر.',
      'مقاطع بودكاست ويوميات هادئة من غرفة البث والسفر.',
    ],
  },
  timthetatman: {
    bio: 'صانع محتوى ألعاب تصويب يشارك المواقف الطريفة ولقطات الفرق الجماعية.',
    knownFor: 'فكاهة فرق ألعاب التصويب والتعليق على المباريات الحماسية',
    contentStyle:
      'ردود فعل معبرة على الكاميرا مع نصوص واضحة ولقطات جماعية مرحة.',
    postingTopics: ['ألعاب التصويب', 'طرائف الفرق', 'تحليل المباريات', 'تفاعلات حية'],
    highlights: [
      'مواقف غير متوقعة في اللعب الجماعي عندما تنقلب خطط الفريق.',
      'تعليقات عفوية على عتاد اللاعبين وأسلوبهم في المباريات.',
    ],
  },
  sypherpk: {
    bio: 'صانع محتوى ألعاب تنافسية يشارك أسرار الخرائط ونصائح البطولات.',
    knownFor: 'تحليلات خرائط فورتنايت وخطط اللعب التنافسية',
    contentStyle:
      'إعادة عرض مشروحة للقطات اللعب مع صوت واضح وتوضيح لنقاط القوة بالخريطة.',
    postingTopics: ['خطط فورتنايت', 'أسرار الخرائط', 'مقاطع البطولات', 'دليل الأسلحة'],
    highlights: [
      'شروحات سريعة لتغييرات المواسم والأسلحة والمناطق السرية.',
      'نصائح تكتيكية تساعد اللاعبين على تحسين التمركز والفوز.',
    ],
  },
  tfue: {
    bio: 'لاعب محترف ومخضرم يشتهر بمقاطع التصويب الدقيق وتحديات السرعة.',
    knownFor: 'دقة التصويب العالية في ألعاب التصويب ومقاطع المغامرات الخارجية',
    contentStyle:
      'مقتطفات لعب سريعة عالية الإطارات إلى جانب لقطات رياضية في الهواء الطلق.',
    postingTopics: ['تصويب دقيق', 'تحديات السرعة', 'ألعاب تنافسية', 'مغامرات خارجية'],
    highlights: [
      'إصابات بعيدة المدى وحركات سريعة من مباريات تنافسية.',
      'يوميات خارجية تضم الرياضات المائية والأنشطة البدنية.',
    ],
  },
  demibagby: {
    bio: 'رياضية كروس فيت ومؤدية حركات بهلوانية تشارك تمارين اللياقة في الهواء الطلق.',
    knownFor: 'الحركات البهلوانية الخارجية وتحديات القوة والمرونة',
    contentStyle:
      'لقطات واسعة في الطبيعة والشواطئ تبرز القفزات والتوازن في إضاءة طبيعية.',
    postingTopics: ['حركات بهلوانية', 'تمارين كروس فيت', 'كاليسثينكس', 'لياقة خارجية'],
    highlights: [
      'قفزات خلفية وتمارين توازن حركي في الحدائق وعلى الشاطئ.',
      'تحديات لياقة مشجعة تظهر التدرج في المهارات البدنية.',
    ],
  },
  leanbeefpatty: {
    bio: 'رياضية قوة تمزج بين شروحات التمارين في النادي والفكاهة الرياضية اللطيفة.',
    knownFor: 'تمارين القوة البدنية ممزوجة بفكاهة صالات الرياضة',
    contentStyle:
      'زوايا تصوير عملية داخل النادي مع تعليقات طريفة وإرشادات واضحة للأداء.',
    postingTopics: ['تدريب القوة', 'فكاهة النادي', 'تمارين الجزء العلوي', 'مرونة الحركة'],
    highlights: [
      'توضيح الأداء السليم لتمارين السحب والكتفين والظهر.',
      'مقاطع خفيفة تعكس روتين التمرين اليومي والتشافي العضلي.',
    ],
  },
  chris_heria: {
    bio: 'مدرب كاليسثينكس يشارك تمارين وزن الجسم وتدرجات الوقوف على اليدين.',
    knownFor: 'تمارين الكاليسثينكس المنظمة وتدريبات وزن الجسم في المنزل والحدائق',
    contentStyle:
      'تصوير خارجي منظم مع مؤقتات عد واضحة وعرض بطيء للمهارات الصعبة.',
    postingTopics: ['كاليسثينكس', 'الوقوف على اليدين', 'تمارين منزلية', 'تقوية الجذع'],
    highlights: [
      'جداول تمارين بوزن الجسم لا تتطلب أجهزة أو اشتراك نادي.',
      'شروحات متدرجة لمهارات التوازن والضغط العقلة.',
    ],
  },
  hybridcalisthenics: {
    bio: 'مدرب يقدم تمارين وزن جسم لطيفة ومناسبة للمبتدئين ومختلف الأعمار.',
    knownFor: 'تدرجات لياقة مبسطة تجعل تمارين القوة متاحة للمبتدئين',
    contentStyle:
      'شرح هادئ ومشجع أمام الكاميرا مع عرض جانبي لبدائل التمارين السهلة.',
    postingTopics: ['لياقة المبتدئين', 'تدرجات وزن الجسم', 'مرونة المفاصل', 'تحفيز إيجابي'],
    highlights: [
      'خطوات متدرجة تبدأ من الضغط على الحائط وصولاً للتمارين الكاملة.',
      'تمارين إطالة عملية لتحسين القوام وتخفيف تيبس المفاصل.',
    ],
  },
  cbum: {
    bio: 'بطل كمال أجسام يشارك جداول التمرين والانضباط الرياضي ولقطات الاستعداد للبطولات.',
    knownFor: 'جداول تمارين كمال الأجسام الكلاسيكي والانضباط البدني',
    contentStyle:
      'تصوير سينمائي داخل النادي مع تعليقات هادئة حول الاستمرارية والتركيز.',
    postingTopics: ['كمال الأجسام', 'جداول التدريب', 'تحضير البطولات', 'عقلية الرياضي'],
    highlights: [
      'لقطات مركزة لأداء التمارين الأساسية مع التحكم بالحركة.',
      'تأملات حول الالتزام الرياضي والتغذية المتوازنة والراحة.',
    ],
  },
  charlidamelio: {
    bio: 'راقصة وصانعة محتوى رائجة اشتهرت بتصميمات الرقص الإيقاعية من ولاية كونيتيكت.',
    knownFor: 'حركات الرقص الرائجة والتصميمات الإيقاعية المتناسقة',
    contentStyle:
      'تصوير منزلي طبيعي بحركة متناغمة مع الإيقاع وانتقالات رقص سلسلة.',
    postingTopics: ['ترندات الرقص', 'تصميم الحركات', 'تعاونات موسيقية', 'مقتطفات يومية'],
    highlights: [
      'مقاطع رقص متزامنة على أشهر الأغاني الإيقاعية والبوب.',
      'تعاونات جماعية وثنائية إلى جانب لقطات عفوية من الكواليس.',
    ],
  },
  bellapoarch: {
    bio: 'مغنية وصانعة محتوى اشتهرت بمقاطع مزامنة التعبير والإيقاع وإصدارات البوب.',
    knownFor: 'مزامنة تعبيرات الوجه مع الإيقاع ومعاينات أغاني البوب',
    contentStyle:
      'تثبيت كاميرا قريب متمركز مع دقة تزامن الوجه وألوان بصرية مميزة.',
    postingTopics: ['مزامنة الإيقاع', 'أغاني البوب', 'جماليات بصرية', 'ألعاب وتنكر'],
    highlights: [
      'عروض قريبة تبرز دقة التوقيت وتثبيت الكاميرا مع الإيقاع.',
      'مقاطع تشويقية لأغانيها وإطلالات مستوحاة من الألعاب.',
    ],
  },
  addisonre: {
    bio: 'مغنية بوب وممثلة وراقصة تشارك عروض الرقص وكواليس الأعمال الفنية.',
    knownFor: 'تعاونات الرقص الحيوية ومعاينات أغاني البوب وإطلالات السجادة الحمراء',
    contentStyle:
      'لقطات كاملة القوام بإضاءة مشرقة مع يوميات عفوية من الاستوديو.',
    postingTopics: ['عروض الرقص', 'أغاني البوب', 'تنسيق الأزياء', 'كواليس التصوير'],
    highlights: [
      'رقصات جماعية متزامنة على أنغام أغاني البوب الرائجة.',
      'لقطات من خلف كواليس تصوير الكليبات وجلسات الأزياء.',
    ],
  },
  dixiedamelio: {
    bio: 'مغنية وصانعة محتوى رقمي تشارك كواليس التسجيل في الاستوديو وإصداراتها الغنائية.',
    knownFor: 'جلسات الغناء في الاستوديو ولقطات الحفلات والحياة اليومية',
    contentStyle:
      'تصوير عفوي يجمع بين مقاطع الغناء الصوتية واليوميات العائلية.',
    postingTopics: ['أغاني البوب', 'جلسات الاستوديو', 'لقطات الحفلات', 'يوميات قصيرة'],
    highlights: [
      'مقتطفات صوتية من كواليس تسجيل الأغاني والتدريبات الصوتية.',
      'لحظات عائلية مرحة وتجهيزات الفعاليات والمهرجانات.',
    ],
  },
  'michael.le': {
    bio: 'مصمم رقصات وراقص اشتهر بتحديات السلم الكهربائي والعروض الجماعية المتناغمة.',
    knownFor: 'تصميمات الرقص على السلالم وحركات الشارع الجماعية المتزامنة',
    contentStyle:
      'تتبع كاميرا سلس في الأماكن العامة مع حركات قدم سريعة وتناسق جماعي.',
    postingTopics: ['رقص الشارع', 'عروض جماعية', 'تتبع الكاميرا', 'رقص عائلي'],
    highlights: [
      'عروض رقص متزامنة بدقة عالية مع فريق راقص في أماكن عامة.',
      'لقطات متصلة بمقاطع مرحة مع أفراد العائلة الصغار.',
    ],
  },
  mikaylanogueira: {
    bio: 'خبيرة مكياج تشارك تقييمات مفصلة لمستحضرات التجميل واختبارات الثبات.',
    knownFor: 'اختبارات تغطية كريم الأساس وتحولات المكياج الكاملة',
    contentStyle:
      'تصوير قريب بإضاءة حلقية واضحة يظهر ملمس البشرة وخطوات التطبيق.',
    postingTopics: ['تقييم المكياج', 'اختبارات الثبات', 'إطلالات سهرة', 'مقارنات التجميل'],
    highlights: [
      'تجارب عملية لمنتجات التجميل لقياس التغطية وسهولة الدمج.',
      'مقارنات بين المستحضرات الاقتصادية والفاخرة مع شروحات الألوان.',
    ],
  },
  jamescharles: {
    bio: 'صانع محتوى تجميل اشتهر بدمج ظلال العيون الفني والانتقالات البصرية.',
    knownFor: 'فنون ظلال العيون الجريئة وانتقالات تحول المكياج السريعة',
    contentStyle:
      'إضاءة استوديو عالية التباين مع انتقالات حركة الفرشاة لكشف الإطلالة النهائية.',
    postingTopics: ['مكياج فني', 'انتقالات بصرية', 'تنسيق الألوان', 'تجارب منتجات'],
    highlights: [
      'رسومات عيون إبداعية وتدرجات لونية متقنة بتحديات وقت قصير.',
      'تقييمات عفوية لمستحضرات جديدة وأعمال رسم فنية على الوجه.',
    ],
  },
  hyram: {
    bio: 'متخصص في العناية بالبشرة يشرح قوائم المكونات والروتين اليومي البسيط.',
    knownFor: 'تحليل مكونات منتجات العناية بالبشرة بأسلوب مبسط وسهل الفهم',
    contentStyle:
      'تقديم تعليمي مباشر مع عرض ملصقات المكونات وردود فعل بناءة.',
    postingTopics: ['مكونات البشرة', 'مراجعة الروتين', 'الوقاية من الشمس', 'عناية اقتصادية'],
    highlights: [
      'شروحات واضحة لمكونات فعالة مثل النياسيناميد وحمض الساليسيليك.',
      'نصائح عملية لبناء روتين تنظيف وترطيب لطيف ومناسب للميزانية.',
    ],
  },
  abbyroberts: {
    bio: 'فنانة مكياج بريطانية اشتهرت بالرسم الوهمي البصري على الوجه والتحولات الفنية.',
    knownFor: 'رسومات الخداع البصري على الوجه والتحولات الدرامية الإبداعية',
    contentStyle:
      'تسريع مراحل الرسم بالفرشاة بالتزامن مع الموسيقى لإظهار العمل الفني الكامل.',
    postingTopics: ['خداع بصري بالوجه', 'مكياج مؤثرات', 'انتقالات إبداعية', 'فن البوب'],
    highlights: [
      'رسومات ثلاثية الأبعاد دقيقة تنفذ مباشرة على الوجه والرقبة.',
      'تلخيص ساعات من العمل الفني في مقاطع قصيرة توضح التظليل والألوان.',
    ],
  },
  wisdomkaye: {
    bio: 'عارض أزياء ومنسق ملابس يبتكر تحديات تنسيق أزياء مستوحاة من شخصيات وألوان.',
    knownFor: 'تنسيق الأزياء الراقية وتحديات استلهام الملابس من الشخصيات',
    contentStyle:
      'تصوير طولي كامل يبرز تناسق القطع والأقمشة والقصات عبر انتقالات إيقاعية.',
    postingTopics: ['تنسيق الأزياء', 'تحديات الملابس', 'تناسق الألوان', 'أناقة عصرية'],
    highlights: [
      'تحديات ابتكار إطلالات متكاملة مستوحاة من شخصيات أو لوحات لونية.',
      'توضيح دور التوازن بين القصات والإكسسوارات في تنسيق الملابس.',
    ],
  },
  hankgreen: {
    bio: 'مبسط علوم يجيب عن أسئلة الأحياء والفضاء والظواهر اليومية بأسلوب شيق.',
    knownFor: 'إجابات علمية مبسطة لأسئلة المتابعين في الأحياء والفلك',
    contentStyle:
      'شاشة خضراء تفاعلية تعرض رسوماً علمية ومقالات مع شرح حواري سلس.',
    postingTopics: ['حقائق الأحياء', 'أخبار الفضاء', 'أسئلة علمية', 'فضول معرفي'],
    highlights: [
      'إجابات واضحة وخالية من التعقيد حول الطبيعة والكائنات والكون.',
      'تلخيص الأبحاث العلمية الحديثة وربطها بمشاهدات الحياة اليومية.',
    ],
  },
  markrober: {
    bio: 'مهندس سابق في ناسا يصمم تجارب علمية مبتكرة ومسارات عوائق وأدوات هندسية.',
    knownFor: 'ابتكارات هندسية وتجارب فيزيائية ممتعة ومسارات حركية',
    contentStyle:
      'لقطات حركة بطيئة عالية السرعة مع معاينة النماذج الأولية وسرد مشوق.',
    postingTopics: ['تصميم هندسي', 'تجارب فيزيائية', 'مشاريع صناع', 'علوم تطبيقية'],
    highlights: [
      'مقتطفات من اختراعات الفناء الخلفي والآلات الذكية وتجارب الفيزياء.',
      'توضيح بصري لمفاهيم الضغط والديناميكا والحركة بطريقة ممتعة.',
    ],
  },
  nilered: {
    bio: 'مبتكر تجارب كيمياء يحول المواد اليومية إلى مركبات مدهشة داخل المختبر.',
    knownFor: 'تحويل مواد منزلية بسيطة إلى بلورات ومركبات مخبرية مدهشة',
    contentStyle:
      'تصوير دقيق للأدوات الزجاجية في المختبر مع سرد هادئ لتفاعلات الألوان.',
    postingTopics: ['تجارب كيمياء', 'مختبر زجاجي', 'تفاعلات كيميائية', 'علوم المواد'],
    highlights: [
      'تفاعلات قريبة تظهر تحول مواد مألوفة إلى بلورات أو بوليمرات.',
      'شرح متدرج يراعي قواعد السلامة في عمليات التقطير والاستخلاص.',
    ],
  },
  astro_alexandra: {
    bio: 'متخصصة في التواصل الفضائي تشرح اكتشافات التلسكوبات والكواكب وأخبار الفضاء.',
    knownFor: 'تبسيط علوم الفلك واكتشافات التلسكوبات الفضائية والكواكب',
    contentStyle:
      'جولات هادئة عبر صور الفضاء العميق على شاشة خضراء مع مقارنات للأحجام.',
    postingTopics: ['تلسكوبات الفضاء', 'علوم الكواكب', 'الفيزياء الفلكية', 'أخبار الفضاء'],
    highlights: [
      'قراءة مبسطة لأحدث صور التلسكوبات واكتشافات الكواكب البعيدة.',
      'شروحات ميسرة للثقوب السوداء والمدارات وإطلاق الصواريخ.',
    ],
  },
  billnye: {
    bio: 'معلم علوم يشارك تجارب فيزيائية سريعة وشروحات حول الأرض والمناخ.',
    knownFor: 'تجارب الفيزياء العملية المبسطة وتبسيط علوم المناخ',
    contentStyle:
      'تجارب طاولة سريعة بأدوات بسيطة وشرح مباشر مليء بالحيوية.',
    postingTopics: ['تجارب فيزياء', 'علوم المناخ', 'تعليم علمي', 'علوم الأرض'],
    highlights: [
      'عروض بصرية بسيطة توضح ضغط الهواء والقصور الذاتي وحرارة الغلاف الجوي.',
      'مقاطع سريعة تصحح مفاهيم علمية شائعة بأسلوب يناسب كل الأعمار.',
    ],
  },
  nasdaily: {
    bio: 'قصص مدتها دقيقة واحدة تسلط الضوء على أشخاص وثقافات وأماكن ملهمة حول العالم.',
    knownFor: 'قصص عالمية مكثفة في دقيقة واحدة عن الثقافات والمبتكرين',
    contentStyle:
      'تصوير ميداني سريع الإيقاع مع ترجمات واضحة ومشاهد جوية للمدن.',
    postingTopics: ['ثقافات العالم', 'قصص إنسانية', 'حقائق السفر', 'ابتكار مجتمعي'],
    highlights: [
      'أفلام قصيرة من 60 ثانية تستعرض تقاليد المدن وأفكار المبتكرين عالمياً.',
      'حوارات إيجابية مع بناة المجتمعات والمشاريع البيئية حول العالم.',
    ],
  },
  drewbinsky: {
    bio: 'رحالة عالمي يوثق ثقافات الدول المختلفة وتجارب طعام الشارع حول العالم.',
    knownFor: 'يوميات السفر حول الدول وتجارب الأسواق الشعبية وطعام الشوارع',
    contentStyle:
      'تدوين مرئي ميداني بكاميرا محمولة داخل الأسواق والأحياء المحلية.',
    postingTopics: ['سفر عالمي', 'طعام الشوارع', 'أدلة ثقافية', 'نصائح السفر'],
    highlights: [
      'قصص مباشرة ومقابلات مع السكان المحليين من رحلات عبر دول العالم.',
      'جولات أسواق تقليدية ونصائح عملية لآداب السفر والميزانية.',
    ],
  },
  samkolder: {
    bio: 'صانع أفلام سفر يبتكر انتقالات سينمائية بالطائرات المسيرة ولقطات طبيعية.',
    knownFor: 'لقطات الدرون السينمائية وانتقالات تصوير السفر السلسة',
    contentStyle:
      'تدرج لوني سينمائي وحركة درون سريعة مع تصميم صوتي للطبيعة.',
    postingTopics: ['أفلام السفر', 'تصوير الدرون', 'مغامرات الطبيعة', 'تعديل الألوان'],
    highlights: [
      'انتقالات بصرية تربط قمم الجبال والسواحل والمدن بانسيابية.',
      'نظرات على كواليس التصوير الجوي ومعدات الرحلات الاستكشافية.',
    ],
  },
  yes_theory: {
    bio: 'مجموعة تقدم مغامرات سفر عفوية وقصص لقاءات إنسانية حول العالم.',
    knownFor: 'تحديات السفر العفوية والتواصل الإنساني خارج منطقة الراحة',
    contentStyle:
      'سرد وثائقي بكاميرا محمولة يلتقط الحوارات الصادقة والرحلات المفاجئة.',
    postingTopics: ['سفر عفوي', 'تواصل إنساني', 'تحديات المغامرة', 'قصص عالمية'],
    highlights: [
      'حكايات قصيرة عن رحلات اللحظة الأخيرة وكرم الضيافة في مختلف البلدان.',
      'مقاطع تعكس الفضول الإيجابي والتقارب بين الثقافات.',
    ],
  },
  'lexie.limitless': {
    bio: 'مستكشفة تشارك نصائح السفر الفردي الآمن وخطط الرحلات والمغامرات البرية.',
    knownFor: 'نصائح أمان السفر الفردي ومسارات الرحلات الطويلة',
    contentStyle:
      'أدلة سفر عملية تمزج بين المناظر الطبيعية ونصائح التخطيط وتجهيز الحقائب.',
    postingTopics: ['السفر الفردي', 'أمان السفر', 'خطط الرحلات', 'رحلات برية'],
    highlights: [
      'إرشادات مفيدة للمسافرين بمفردهم في المطارات والمواصلات والإقامة.',
      'مقتطفات من الطرق الساحلية والرحلات العابرة للقارات وتنظيم الميزانية.',
    ],
  },
  thatlittlepuff: {
    bio: 'قط لطيف اشتهر باختراعات المطبخ المصغرة ومقاطع الطهي والحيل المنزلية الطريفة.',
    knownFor: 'وصفات المطبخ المصغرة والحيل الذكية ببطولة قط معبر',
    contentStyle:
      'لقطات طاولة قريبة بمستوى العين لقط هادئ يستخدم أدوات مطبخ صغيرة.',
    postingTopics: ['قط يطبخ', 'أدوات مصغرة', 'كوميديا الحيوانات', 'أعمال يدوية'],
    highlights: [
      'مقالب وصفات مصغرة بمقالي وأوانٍ صغيرة وألوان مبهجة.',
      'مقاطع عائلية لطيفة تجمع بين الطرافة والتوقيت الصوتي المتقن.',
    ],
  },
  tuckerbudzyn: {
    bio: 'كلب غولدن ريتريفر معبر يجرب أطعمة آمنة ويتفاعل مع تحديات مضحكة.',
    knownFor: 'تجارب تذوق الأطعمة الآمنة بتعليقات ساخرة معبرة',
    contentStyle:
      'لقطات قريبة لردود فعل الكلب مصحوبة بنصوص طريفة تحاكي أفكاره.',
    postingTopics: ['غولدن ريتريفر', 'تجارب التذوق', 'طرائف الكلاب', 'حيوانات عائلية'],
    highlights: [
      'ردود فعل مضحكة أثناء تجربة الفواكه الآمنة والألعاب الجديدة.',
      'مقاطع دافئة مع العائلة تبرز حركات الأذنين والنظرات المعبرة.',
    ],
  },
  jiffpom: {
    bio: 'كلب بوميرانيان شهير يؤدي حركات بهلوانية لطيفة ويرتدي أزياء موسمية.',
    knownFor: 'حركات التوازن اللطيفة والأزياء الموسمية والمشاهد القصيرة',
    contentStyle:
      'تصوير مشرق قريب يسلط الضوء على المشي الرشيق والحركات المتوازنة.',
    postingTopics: ['حركات البوميرانيان', 'أزياء الحيوانات', 'مشاهد لطيفة', 'مقاطع مبهجة'],
    highlights: [
      'حركات خفة مثل الدوران والوقوف المتوازن بأسلوب لطيف وآمن.',
      'لقطات موسمية مرحة بأدوات مصغرة وإطلالات لطيفة.',
    ],
  },
  itsdougthepug: {
    bio: 'كلب باغ مرح يظهر في مشاهد يومية مريحة ومقاطع طريفة عن الوجبات الخفيفة.',
    knownFor: 'محاكاة ثقافة البوب اللطيفة ومواقف النوم والوجبات الخفيفة',
    contentStyle:
      'لقطات بورتريه قريبة للكلب على أنغام رائجة وتعليقات يومية مريحة.',
    postingTopics: ['طرائف الباغ', 'محاكاة مرحة', 'أجواء مريحة', 'كلاب لطيفة'],
    highlights: [
      'مواقف طريفة تعبر عن حب الطعام والبطانيات الدافئة وعطلة نهاية الأسبوع.',
      'أزياء لطيفة مستوحاة من الموسيقى والأفلام بأسلوب عائلي.',
    ],
  },
  nala_cat: {
    bio: 'قطة إنقاذ تشارك لحظاتها اليومية الدافئة ونصائح العناية بالقطط.',
    knownFor: 'لحظات القطط المنقذة ذات العيون الواسعة وقصص الرعاية اليومية',
    contentStyle:
      'إضاءة منزلية ناعمة مع لقطات قريبة تبرز الفضول اللطيف ولحظات اللعب.',
    postingTopics: ['قطط الإنقاذ', 'العناية بالقطط', 'قطط لطيفة', 'تبني الحيوانات'],
    highlights: [
      'مقتطفات يومية تدعم تبني الحيوانات المنقذة والرعاية المسؤولة.',
      'مواقف عفوية لاستكشاف الصناديق والألعاب والجلوس تحت الشمس.',
    ],
  },
};

export const FR_CREATORS: LocalizedCreatorsByUsername = {
  'khaby.lame': {
    bio: 'Créateur italo-sénégalais célèbre pour ses réactions silencieuses face aux astuces inutilement compliquées.',
    knownFor: 'Sketchs de réaction muets démontant des astuces virales trop complexes',
    contentStyle:
      'Expressions impassibles et gestes simples filmés en une prise verticale sans dialogue.',
    postingTopics: ['Humour muet', 'Parodies d’astuces', 'Comédie visuelle', 'Réactions virales'],
    highlights: [
      'Clips sans paroles portés par le rythme visuel et les expressions.',
      'Comparaisons directes entre bricolages compliqués et solutions simples.',
    ],
  },
  mrbeast: {
    bio: 'Philanthrope et créateur de défis à grande échelle avec d’importantes récompenses.',
    knownFor: 'Défis caritatifs spectaculaires et concours à forts enjeux',
    contentStyle:
      'Montage rapide, accroches visuelles nettes et résumés dynamiques de défis.',
    postingTopics: ['Grands défis', 'Philanthropie', 'Concours', 'Coulisses de tournage'],
    highlights: [
      'Extraits rythmés de parcours d’obstacles, d’endurance et d’actions solidaires.',
      'Défis éclair et quiz spontanés avec des abonnés et créateurs invités.',
    ],
  },
  zachking: {
    bio: 'Réalisateur de courts métrages spécialisé dans la magie numérique et les illusions d’optique.',
    knownFor: 'Tours de passe-passe numériques et transitions de montage invisibles',
    contentStyle:
      'Raccords millimétrés et effets de perspective filmés pour simuler une magie en direct.',
    postingTopics: ['Illusions visuelles', 'Montage créatif', 'Magie courte', 'Réalisation vidéo'],
    highlights: [
      'Illusions d’optique où les objets du quotidien se transforment en plein mouvement.',
      'Coulisses révélant comment les angles et la perspective créent l’effet.',
    ],
  },
  spencerx: {
    bio: 'Artiste de beatbox produisant des rythmes complexes uniquement avec sa voix.',
    knownFor: 'Performances vocales polyphoniques et percussions de beatbox a cappella',
    contentStyle:
      'Cadrage serré au micro de studio avec superpositions rythmiques et coupes rapides.',
    postingTopics: ['Beatbox', 'Percussion vocale', 'Effets sonores', 'Duos musicaux'],
    highlights: [
      'Compositions vocales recréant batteries, basses et textures électroniques.',
      'Collaborations rythmiques avec chanteurs, danseurs et musiciens.',
    ],
  },
  jasonderulo: {
    bio: 'Chanteur et performeur partageant danses virales, aperçus musicaux et recettes géantes.',
    knownFor: 'Défis de danse viraux, extraits pop studio et sketchs culinaires géants',
    contentStyle:
      'Clips musicaux soignés mêlés à des scènes humoristiques portées par le rythme.',
    postingTopics: ['Musique pop', 'Défis de danse', 'Sketchs légers', 'Aperçus studio'],
    highlights: [
      'Chorégraphies synchronisées sur ses singles phares et nouveautés.',
      'Moments de tournée en coulisses et recettes festives démesurées.',
    ],
  },
  kallmekris: {
    bio: 'Créatrice canadienne connue pour ses sketchs familiaux incarnant plusieurs personnages.',
    knownFor: 'Sketchs à personnages multiples inspirés de scènes familiales et du quotidien',
    contentStyle:
      'Changements rapides de perruques et costumes avec dialogues vifs entre personnages.',
    postingTopics: ['Comédie de personnages', 'Sketchs familiaux', 'Humour du quotidien', 'Jeu d’actrice'],
    highlights: [
      'Dialogues comiques mettant en scène des personnages récurrents aux voix distinctes.',
      'Situations du quotidien accessibles sur la famille, l’enfance et le travail.',
    ],
  },
  cznburak: {
    bio: 'Chef souriant préparant des brochettes géantes, burgers et festins turcs au feu de bois.',
    knownFor: 'Cuisine turque monumentale réalisée avec un sourire constant face caméra',
    contentStyle:
      'Regard fixe caméra associé à une découpe rythmée et des cuissons au feu ouvert.',
    postingTopics: ['Cuisine turque', 'Plats géants', 'Grillades au feu', 'Spectacle culinaire'],
    highlights: [
      'Préparation en plein air de grands plats traditionnels et pains au four en brique.',
      'Découpes rapides et moments chaleureux de partage communautaire.',
    ],
  },
  'bayashi.tiktok': {
    bio: 'Créateur de recettes ASMR rapides mettant en vedette fromages fondants et fritures croustillantes.',
    knownFor: 'Cuisine ASMR rythmée autour du fromage pané et des plats réconfortants',
    contentStyle:
      'Gros plans en plongée amplifiant le grésillement de cuisson avec coupes rapides sans voix.',
    postingTopics: ['Cuisine ASMR', 'Recettes croustillantes', 'Plats au fromage', 'Snacks rapides'],
    highlights: [
      'Préparations visuelles centrées sur la panure dorée et le croustillant sonore.',
      'Coupes nettes montrant le fromage fondant dans une lumière naturelle.',
    ],
  },
  gordonramsayofficial: {
    bio: 'Chef étoilé et personnalité télévisée partageant critiques culinaires et techniques de cuisine.',
    knownFor: 'Duos critiques spontanés et techniques de cuisine professionnelle rapides',
    contentStyle:
      'Réactions en écran partagé associées à des démonstrations précises en cuisine.',
    postingTopics: ['Critiques culinaires', 'Duos de chef', 'Techniques de coupe', 'Humour en cuisine'],
    highlights: [
      'Réactions directes sur des recettes maison insolites ou créatives.',
      'Conseils pratiques sur la maîtrise du couteau, la cuisson des viandes et le dressage.',
    ],
  },
  albert_cancook: {
    bio: 'Créateur culinaire rapide reproduisant des plats cultes du cinéma et des restaurants à la maison.',
    knownFor: 'Recréations de plats iconiques de films avec montage culinaire très rythmé',
    contentStyle:
      'Transitions dynamiques et gros plans précis reliant extraits vidéo et préparation.',
    postingTopics: ['Recettes de films', 'Cuisine rapide', 'Classiques réconfortants', 'Sauces maison'],
    highlights: [
      'Adaptations maison de repas célèbres issus du cinéma d’animation et de séries.',
      'Démonstrations dynamiques de pâtes, marinades et sauces réduites.',
    ],
  },
  the_pastaqueen: {
    bio: 'Autrice culinaire italienne partageant pâtes fraîches authentiques et sauces méditerranéennes.',
    knownFor: 'Tutoriels théâtraux de pâtes italiennes et sauces méditerranéennes traditionnelles',
    contentStyle:
      'Récits expressifs mêlés à des plans lumineux de façonnage des pâtes.',
    postingTopics: ['Pâtes italiennes', 'Sauces classiques', 'Cuisine méditerranéenne', 'Récits culinaires'],
    highlights: [
      'Façonnage pas à pas des pâtes fraîches et émulsions de sauces traditionnelles.',
      'Mise en valeur de l’huile d’olive, des tomates et des fromages affinés.',
    ],
  },
  joshuaweissman: {
    bio: 'Chef et auteur proposant des versions gastronomiques maison des classiques de fast-food.',
    knownFor: 'Améliorations maison façon « But Better » des classiques de restauration rapide',
    contentStyle:
      'Image studio soignée, plans de coupe nets et comparaisons gustatives directes.',
    postingTopics: ['Burgers maison', 'Boulangerie', 'Techniques culinaires', 'Comparatifs recettes'],
    highlights: [
      'Pains briochés, poulets croustillants et pâtisseries préparés entièrement maison.',
      'Explications simples sur la fermentation, l’hydratation et la cuisson.',
    ],
  },
  mkbhd: {
    bio: 'Testeur tech reconnu pour ses analyses matérielles nettes et tests photo à l’aveugle.',
    knownFor: 'Tests matériels de studio soignés et comparatifs photo de smartphones',
    contentStyle:
      'Image 4K étalonnée, mouvements fluides et commentaires analytiques mesurés.',
    postingTopics: ['Tests smartphones', 'Comparatifs photo', 'Véhicules électriques', 'Design industriel'],
    highlights: [
      'Avis concis sur les nouveaux téléphones, ordinateurs, casques et écrans.',
      'Tests comparatifs détaillant la colorimétrie et les photos de nuit.',
    ],
  },
  mrwhosetheboss: {
    bio: 'Testeur britannique examinant smartphones, gadgets insolites et matériel IA.',
    knownFor: 'Sélections de gadgets originaux et tests d’autonomie de smartphones',
    contentStyle:
      'Décors contrastés avec graphiques clairs et comparatifs directs d’appareils.',
    postingTopics: ['Gadgets insolites', 'Tests smartphones', 'Matériel futur', 'Comparatifs écrans'],
    highlights: [
      'Découvertes rapides d’accessoires pratiques et d’appareils peu communs.',
      'Mesures comparatives d’autonomie, de luminosité et de fluidité.',
    ],
  },
  supersaf: {
    bio: 'Créateur tech spécialisé dans les comparatifs photo de smartphones et déballages.',
    knownFor: 'Face-à-face photo pratiques sur smartphones et déballages directs',
    contentStyle:
      'Présentation face caméra appuyée par des échantillons photo côte à côte.',
    postingTopics: ['Comparatifs photo', 'Déballages', 'Photo mobile', 'Tech grand public'],
    highlights: [
      'Comparaisons concrètes du zoom optique, des tons chair et de la stabilisation.',
      'Premières impressions claires sur les accessoires et prises en main.',
    ],
  },
  ijustine: {
    bio: 'Créatrice tech couvrant les produits Apple, le matériel studio et les postes de montage.',
    knownFor: 'Déballages énergiques Apple, visites de bureaux créateurs et essais EV',
    contentStyle:
      'Éclairage lumineux, réactions spontanées et présentations accessibles du matériel.',
    postingTopics: ['Écosystème Apple', 'Matériel studio', 'Postes de montage', 'Lifestyle tech'],
    highlights: [
      'Prises en main d’iPhone, Mac, tablettes et microphones de création.',
      'Coulisses de bureaux multi-caméras et organisation des câbles.',
    ],
  },
  linustech: {
    bio: 'Chaîne dédiée aux montages PC, expérimentations serveurs et vulgarisation matérielle.',
    knownFor: 'Configurations PC sur mesure, tests serveurs et démontages matériels',
    contentStyle:
      'Plans d’atelier techniques avec gros plans composants et mesures chiffrées.',
    postingTopics: ['Montage PC', 'Démontage matériel', 'Serveurs', 'Matériel gaming'],
    highlights: [
      'Aperçus de PC refroidis par eau, cartes graphiques et matériel rétro.',
      'Mesures thermiques, fréquences d’écran et dépannages pratiques en atelier.',
    ],
  },
  ninja: {
    bio: 'Streamer de jeu vidéo connu pour ses parties compétitives de battle royale.',
    knownFor: 'Temps forts battle royale à haut niveau et réactions en direct',
    contentStyle:
      'Caméra joueur incrustée sur gameplay fluide en 60 ips et audio d’équipe réactif.',
    postingTopics: ['Battle Royale', 'Extraits de stream', 'Précision de tir', 'Commentaires jeu'],
    highlights: [
      'Fins de partie décisives et constructions rapides tirées des lives.',
      'Échanges humoristiques en escouade et réactions aux mises à jour.',
    ],
  },
  pokimane: {
    bio: 'Streameuse variété et créatrice partageant extraits de jeu et coulisses studio.',
    knownFor: 'Moments forts de streams variés et discussions détendues avec sa communauté',
    contentStyle:
      'Cadrage facecam net accompagné de sous-titres expressifs et extraits coopératifs.',
    postingTopics: ['Jeux variés', 'Moments de stream', 'Vie de créatrice', 'Jeu en coop'],
    highlights: [
      'Péripéties amusantes et réactions spontanées en parties multijoueurs.',
      'Vlogs calmes sur son bureau de stream, podcasts et voyages.',
    ],
  },
  timthetatman: {
    bio: 'Streamer FPS partageant fous rires d’escouade et réactions en direct.',
    knownFor: 'Humour d’équipe sur jeux de tir et commentaires de parties chaotiques',
    contentStyle:
      'Réactions expressives face caméra avec grands sous-titres et rythme léger.',
    postingTopics: ['Jeux FPS', 'Humour d’équipe', 'Observation de matchs', 'Réactions en direct'],
    highlights: [
      'Scènes comiques quand les plans d’équipe tournent mal en multijoueur.',
      'Commentaires détendus sur les équipements improbables d’autres joueurs.',
    ],
  },
  sypherpk: {
    bio: 'Créateur Fortnite compétitif partageant secrets de cartes et stratégies de tournoi.',
    knownFor: 'Analyses tactiques de cartes Fortnite et stratégies de placement',
    contentStyle:
      'Ralentis de gameplay commentés avec zoom sur les indices et voix claire.',
    postingTopics: ['Stratégie Fortnite', 'Secrets de carte', 'Tournois', 'Guides d’équipement'],
    highlights: [
      'Explications rapides des nouveautés saisonnières, coffres et armes.',
      'Astuces de rotation et duels de construction en parties classées.',
    ],
  },
  tfue: {
    bio: 'Vétéran esport connu pour sa précision aux jeux de tir et ses speedruns.',
    knownFor: 'Mécaniques de tir de haute précision, speedruns et sorties plein air',
    contentStyle:
      'Extraits de gameplay bruts à haute fluidité mêlés à des vidéos de sport nautique.',
    postingTopics: ['Précision de tir', 'Speedruns', 'Jeux compétitifs', 'Plein air'],
    highlights: [
      'Éliminations à longue distance et séquences de déplacement rapide.',
      'Aperçus quotidiens de navigation, sport et entraînement extérieur.',
    ],
  },
  demibagby: {
    bio: 'Athlète de CrossFit et acrobate partageant défis athlétiques et énergie positive.',
    knownFor: 'Acrobaties en plein air, défis CrossFit et figures d’équilibre',
    contentStyle:
      'Plans larges en lumière naturelle capturant saltos et figures sur plage ou terrain.',
    postingTopics: ['Acrobaties', 'CrossFit', 'Callisthénie', 'Sport en plein air'],
    highlights: [
      'Saltos arrière, enchaînements sur plage et figures d’équilibre à deux.',
      'Circuits sportifs dynamiques mettant l’accent sur la progression.',
    ],
  },
  leanbeefpatty: {
    bio: 'Athlète de force mêlant conseils de musculation et humour décalé de salle de sport.',
    knownFor: 'Tutoriels de force physique associés à un humour pince-sans-rire',
    contentStyle:
      'Angles pratiques en salle, légendes légères et rappels de posture clairs.',
    postingTopics: ['Musculation', 'Humour de salle', 'Haut du corps', 'Mobilité'],
    highlights: [
      'Démonstrations propres de tractions, tirages et stabilité des épaules.',
      'Clin d’œil amusants sur les habitudes quotidiennes d’entraînement.',
    ],
  },
  chris_heria: {
    bio: 'Coach de callisthénie partageant séances au poids du corps et progressions d’équilibre.',
    knownFor: 'Progressions structurées de street-workout et équilibres sur les mains',
    contentStyle:
      'Images de parcs sportifs avec minuteurs visibles et ralentis techniques.',
    postingTopics: ['Callisthénie', 'Équilibre sur mains', 'Sport maison', 'Gainage'],
    highlights: [
      'Séances guidées sans matériel pour travailler abdominaux, bras et dos.',
      'Étapes progressives pour maîtriser muscle-ups et maintien en poirier.',
    ],
  },
  hybridcalisthenics: {
    bio: 'Coach bienveillant proposant des exercices au poids du corps accessibles aux débutants.',
    knownFor: 'Variantes progressives douces permettant à chacun de débuter au poids du corps',
    contentStyle:
      'Coaching calme face caméra avec vues de profil pour chaque niveau.',
    postingTopics: ['Sport débutant', 'Variantes progressives', 'Mobilité articulaire', 'Coaching positif'],
    highlights: [
      'Progressions pas à pas des pompes murales jusqu’aux mouvements complets.',
      'Étirements simples adaptés au travail de bureau et à la souplesse.',
    ],
  },
  cbum: {
    bio: 'Champion de Classic Physique partageant entraînements, préparation et discipline.',
    knownFor: 'Séances de musculation Classic Physique et motivation disciplinée',
    contentStyle:
      'Plans soignés en salle sombre avec voix posée sur la régularité et la récupération.',
    postingTopics: ['Bodybuilding', 'Séances ciblées', 'Préparation scène', 'Mental sportif'],
    highlights: [
      'Séries contrôlées axées sur l’exécution propre et la surcharge progressive.',
      'Réflexions simples sur la constance alimentaire et le repos.',
    ],
  },
  charlidamelio: {
    bio: 'Danseuse et créatrice virale originaire du Connecticut connue pour ses chorégraphies.',
    knownFor: 'Danses tendances et chorégraphies synchronisées rythmées',
    contentStyle:
      'Cadrage naturel en intérieur, mouvements calés sur le rythme et transitions fluides.',
    postingTopics: ['Tendances danse', 'Chorégraphies', 'Collaborations', 'Lifestyle'],
    highlights: [
      'Routines rythmées sur les titres pop et hip-hop populaires.',
      'Duos avec amis, répétitions et coulisses d’événements.',
    ],
  },
  bellapoarch: {
    bio: 'Chanteuse et créatrice célèbre pour ses clips rythmés en gros plan et titres pop.',
    knownFor: 'Performances faciales synchronisées au rythme et extraits pop stylisés',
    contentStyle:
      'Gros plan stabilisé centré avec synchronisation précise sur les temps forts.',
    postingTopics: ['Synchronisation labiale', 'Sorties pop', 'Esthétique visuelle', 'Gaming & Cosplay'],
    highlights: [
      'Performances expressives mettant l’accent sur la précision rythmique.',
      'Teasers de singles pop, tenues stylisées et clins d’œil cosplay.',
    ],
  },
  addisonre: {
    bio: 'Chanteuse pop, actrice et icône de danse originaire de Louisiane.',
    knownFor: 'Collaborations de danse énergiques, extraits musicaux et looks de tapis rouge',
    contentStyle:
      'Cadrage en pied lumineux alternant chorégraphies et coulisses de studio.',
    postingTopics: ['Routines de danse', 'Titres pop', 'Stylisme mode', 'Coulisses'],
    highlights: [
      'Chorégraphies synchronisées sur des musiques populaires et ses propres titres.',
      'Instants spontanés sur les plateaux de clips et en répétition.',
    ],
  },
  dixiedamelio: {
    bio: 'Chanteuse et créatrice partageant sessions d’enregistrement studio et sorties musicales.',
    knownFor: 'Sessions vocales en studio, extraits de concerts et scènes familiales',
    contentStyle:
      'Caméra spontanée alternant cabine d’enregistrement et vlogs détendus.',
    postingTopics: ['Chant pop', 'Sessions studio', 'Tournées', 'Vlogs quotidiens'],
    highlights: [
      'Aperçus acoustiques et harmonies filmés en cabine d’enregistrement.',
      'Moments complices en famille et préparatifs de scènes.',
    ],
  },
  'michael.le': {
    bio: 'Chorégraphe et danseur célèbre pour ses routines synchronisées en groupe et sur escalators.',
    knownFor: 'Chorégraphies sur escalators et transitions de street-dance en groupe',
    contentStyle:
      'Mouvements de caméra fluides en lieux publics avec jeu de jambes précis.',
    postingTopics: ['Street-dance', 'Chorégraphie de groupe', 'Suivi caméra', 'Danse en famille'],
    highlights: [
      'Enchaînements millimétrés filmés en une prise avec sa troupe.',
      'Vidéos dansées ludiques en duo avec de jeunes membres de sa famille.',
    ],
  },
  mikaylanogueira: {
    bio: 'Maquilleuse partageant tests de tenue détaillés, revues produits et looks glam.',
    knownFor: 'Tests d’usure de fonds de teint et transformations maquillage complètes',
    contentStyle:
      'Gros plans en lumière annulaire montrant la texture réelle pendant l’application.',
    postingTopics: ['Revues maquillage', 'Tests de tenue', 'Looks glam', 'Comparatifs beauté'],
    highlights: [
      'Essais détaillés évaluant couvrance, estompe et tenue sur la journée.',
      'Comparatifs honnêtes entre marques accessibles et gammes de luxe.',
    ],
  },
  jamescharles: {
    bio: 'Créateur beauté connu pour ses maquillages artistiques colorés et transitions.',
    knownFor: 'Fards à paupières éditoriaux et transitions beauté nettes',
    contentStyle:
      'Éclairage studio saturé avec transitions au pinceau révélant des motifs graphiques.',
    postingTopics: ['Maquillage éditorial', 'Transitions beauté', 'Théorie des couleurs', 'Tests produits'],
    highlights: [
      'Traits d’eye-liner graphiques, dégradés colorés et défis chronométrés.',
      'Maquillages artistiques et avis spontanés sur les nouveautés.',
    ],
  },
  hyram: {
    bio: 'Spécialiste soin de la peau analysant les ingrédients et routines accessibles.',
    knownFor: 'Vulgarisation des listes d’ingrédients cosmétiques et routines douces',
    contentStyle:
      'Commentaires pédagogiques face caméra appuyés par l’analyse d’étiquettes.',
    postingTopics: ['Ingrédients skincare', 'Avis routines', 'Protection solaire', 'Soins abordables'],
    highlights: [
      'Explications claires d’actifs comme la niacinamide, l’acide salicylique et le rétinol.',
      'Conseils pratiques pour composer une routine nettoyante et solaire abordable.',
    ],
  },
  abbyroberts: {
    bio: 'Maquilleuse britannique célèbre pour ses peintures faciales en illusion d’optique.',
    knownFor: 'Peintures faciales illusion d’optique 3D et transformations théâtrales',
    contentStyle:
      'Accélérés de coups de pinceau calés sur la musique jusqu’au rendu final.',
    postingTopics: ['Illusions faciales', 'Maquillage SFX', 'Transitions créatives', 'Pop Art'],
    highlights: [
      'Illusions en trois dimensions peintes directement sur le visage.',
      'Coulisses de techniques d’ombrage, lumière et superposition des pigments.',
    ],
  },
  wisdomkaye: {
    bio: 'Mannequin et styliste créant des défis vestimentaires haute couture et looks éditoriaux.',
    knownFor: 'Défis de stylisme haute couture inspirés de thèmes et personnages',
    contentStyle:
      'Plans en pied nets avec poses rythmées soulignant textures et silhouettes.',
    postingTopics: ['Haute couture', 'Défis tenues', 'Palettes couleurs', 'Style éditorial'],
    highlights: [
      'Interprétation de personnages ou thèmes abstraits en tenues complètes.',
      'Mise en avant des proportions, superpositions et accessoires clés.',
    ],
  },
  hankgreen: {
    bio: 'Vulgarisateur scientifique répondant aux questions sur la biologie, l’espace et la nature.',
    knownFor: 'Réponses claires de biologie, d’astronomie et de curiosités scientifiques',
    contentStyle:
      'Fond vert pédagogique sur schémas scientifiques et questions d’internautes.',
    postingTopics: ['Biologie', 'Astronomie', 'Questions sciences', 'Curiosité'],
    highlights: [
      'Explications accessibles sans jargon sur la nature, le vivant et l’univers.',
      'Décryptages rapides d’études scientifiques et découvertes récentes.',
    ],
  },
  markrober: {
    bio: 'Ancien ingénieur de la NASA concevant expériences scientifiques, parcours et prototypes.',
    knownFor: 'Constructions d’ingénierie, parcours créatifs et démonstrations de physique',
    contentStyle:
      'Ralentis haute vitesse mêlés aux prototypes et récits dynamiques.',
    postingTopics: ['Ingénierie', 'Démos physique', 'Expériences', 'Projets makers'],
    highlights: [
      'Extraits d’inventions mécaniques, machines de précision et tests physiques.',
      'Visualisation ludique de la dynamique des fluides et de l’élan.',
    ],
  },
  nilered: {
    bio: 'Créateur chimiste transformant des matériaux courants en composés surprenants en laboratoire.',
    knownFor: 'Transformations chimiques de laboratoire à partir d’objets ordinaires',
    contentStyle:
      'Plans macro sur verrerie de laboratoire, narration posée et réactions colorées.',
    postingTopics: ['Expériences chimie', 'Verrerie labo', 'Réactions chimiques', 'Science des matériaux'],
    highlights: [
      'Synthèses rapprochées transformant des produits simples en cristaux ou polymères.',
      'Explications prudentes sur les distillations, extractions et précipitations.',
    ],
  },
  astro_alexandra: {
    bio: 'Communicante spatiale expliquant les découvertes des télescopes et l’actualité aérospatiale.',
    knownFor: 'Vulgarisation astrophysique claire sur les télescopes et exoplanètes',
    contentStyle:
      'Visites guidées d’images spatiales sur fond vert avec comparaisons d’échelles.',
    postingTopics: ['Télescopes spatiaux', 'Planétologie', 'Astrophysique', 'Actualité spatiale'],
    highlights: [
      'Exploration commentée des clichés récents du ciel profond et d’exoplanètes.',
      'Explications simples des trous noirs, orbites et lancements spatiaux.',
    ],
  },
  billnye: {
    bio: 'Éducateur scientifique partageant expériences rapides de physique et explications climatiques.',
    knownFor: 'Démonstrations classiques de physique sur table et vulgarisation climat',
    contentStyle:
      'Expériences d’objets du quotidien dynamiques face caméra.',
    postingTopics: ['Démos physique', 'Sciences du climat', 'Éducation STEM', 'Sciences Terre'],
    highlights: [
      'Expériences accessibles illustrant pression de l’air, inertie et chaleur.',
      'Rappels clairs démontant les idées reçues scientifiques.',
    ],
  },
  nasdaily: {
    bio: 'Récits d’une minute mettant en valeur des personnes, cultures et initiatives du monde entier.',
    knownFor: 'Mini-documentaires d’une minute sur les cultures et innovateurs mondiaux',
    contentStyle:
      'Séquences dynamiques tournées sur place avec sous-titres nets et vues aériennes.',
    postingTopics: ['Cultures mondiales', 'Récits humains', 'Faits de voyage', 'Innovation sociale'],
    highlights: [
      'Formats courts de 60 secondes sur les traditions locales et solutions écologiques.',
      'Portraits positifs d’artisans, bâtisseurs et artistes internationaux.',
    ],
  },
  drewbinsky: {
    bio: 'Voyageur mondial documentant chaque pays à travers récits culturels et street food.',
    knownFor: 'Carnets de voyage par pays, marchés locaux et rencontres culturelles',
    contentStyle:
      'Vlogs documentaires caméra à la main dans les marchés et quartiers typiques.',
    postingTopics: ['Tour du monde', 'Street food', 'Guides culturels', 'Logistique voyage'],
    highlights: [
      'Récits directs et entretiens avec des habitants aux quatre coins du globe.',
      'Conseils de budget, découvertes culinaires de rue et respect des coutumes.',
    ],
  },
  samkolder: {
    bio: 'Réalisateur de voyage créant des transitions fluides par drone et expéditions nature.',
    knownFor: 'Survols cinématographiques par drone et transitions de voyage fluides',
    contentStyle:
      'Étalonnage cinématographique vertical, accélérations drone et design sonore.',
    postingTopics: ['Vidéo voyage', 'Cinéma drone', 'Expéditions nature', 'Étalonnage couleur'],
    highlights: [
      'Transitions fluides reliant sommets montagneux, océans et métropoles.',
      'Aperçus techniques des drones FPV, mouvements caméra et montage.',
    ],
  },
  yes_theory: {
    bio: 'Collectif partageant aventures spontanées et rencontres humaines à travers le monde.',
    knownFor: 'Défis de voyage improvisés centrés sur la rencontre et le dépassement',
    contentStyle:
      'Récits documentaires spontanés capturant échanges humains authentiques.',
    postingTopics: ['Voyages spontanés', 'Rencontres humaines', 'Défis aventure', 'Histoires mondiales'],
    highlights: [
      'Brefs récits de départs improvisés et d’accueil chaleureux chez l’habitant.',
      'Conversations de rue illustrant la bienveillance au-delà des frontières.',
    ],
  },
  'lexie.limitless': {
    bio: 'Exploratrice partageant conseils de sécurité en voyage solo, itinéraires et road trips.',
    knownFor: 'Conseils pratiques de voyage solo, itinéraires mondiaux et expéditions',
    contentStyle:
      'Guides de terrain mêlant beaux paysages, organisation et astuces bagages.',
    postingTopics: ['Voyage solo', 'Sécurité voyage', 'Itinéraires', 'Road trips'],
    highlights: [
      'Guides pratiques pour aéroports, transports locaux et hébergements en solo.',
      'Retours honnêtes sur la gestion du budget et le voyage léger.',
    ],
  },
  thatlittlepuff: {
    bio: 'Chat célèbre pour ses recettes miniatures et inventions culinaires amusantes.',
    knownFor: 'Cuisine miniature et astuces ludiques jouées par un chat expressif',
    contentStyle:
      'Plans de table à hauteur des yeux montrant un chat calme avec ustensiles miniatures.',
    postingTopics: ['Chat cuisinier', 'Objets miniatures', 'Comédie animale', 'Bricolages'],
    highlights: [
      'Mini recettes créatives avec minuscules poêles, moules et accessoires.',
      'Réactions félines synchronisées avec effets sonores rythmés.',
    ],
  },
  tuckerbudzyn: {
    bio: 'Golden Retriever expressif testant des friandises sûres avec réactions comiques.',
    knownFor: 'Dégustations amusantes de Golden Retriever avec pensées sous-titrées',
    contentStyle:
      'Gros plans expressifs accompagnés de sous-titres humoristiques.',
    postingTopics: ['Golden Retriever', 'Tests friandises', 'Humour canin', 'Animaux famille'],
    highlights: [
      'Réactions drôles face aux fruits sains, friandises et nouveaux jouets.',
      'Complicité familiale mettant en scène ses mimiques et son chiot.',
    ],
  },
  jiffpom: {
    bio: 'Spitz nain célèbre réalisant tours d’agilité, tenues saisonnières et petits sketchs.',
    knownFor: 'Tours agiles de petit spitz nain et déguisements saisonniers mignons',
    contentStyle:
      'Plans lumineux serrés soulignant équilibre, pirouettes et décors colorés.',
    postingTopics: ['Tours canins', 'Tenues mignonnes', 'Sketchs animaux', 'Clips joyeux'],
    highlights: [
      'Tours d’agilité tels que marches sur deux pattes et pirouettes nettes.',
      'Petites scènes saisonnières joyeuses avec accessoires adaptés.',
    ],
  },
  itsdougthepug: {
    bio: 'Carlin familier vedette de parodies douillettes et de scènes autour des goûters.',
    knownFor: 'Parodies pop douillettes, siestes et sketchs gourmands de carlin',
    contentStyle:
      'Portraits canins rapprochés calés sur des sons tendance et légendes légères.',
    postingTopics: ['Humour carlin', 'Parodies pop', 'Ambiance cocooning', 'Chiens mignons'],
    highlights: [
      'Réactions attachantes devant friandises, plaids douillets et siestes.',
      'Costumes ludiques inspirés de films et clips musicaux.',
    ],
  },
  nala_cat: {
    bio: 'Chatte rescapée croisée siamoise partageant son quotidien doux et conseils félins.',
    knownFor: 'Instants tendres de chatte adoptée aux grands yeux bleus',
    contentStyle:
      'Lumière douce d’intérieur avec gros plans capturant curiosité et jeux calmes.',
    postingTopics: ['Chats rescapés', 'Soins félins', 'Chats mignons', 'Adoption animale'],
    highlights: [
      'Clips quotidiens célébrant l’adoption en refuge et la vie en intérieur.',
      'Moments curieux explorant cartons, jouets et rayons de soleil.',
    ],
  },
};

export const ES_CREATORS: LocalizedCreatorsByUsername = {
  'khaby.lame': {
    bio: 'Creador ítalo-senegalés famoso por sus reacciones mudas ante trucos innecesariamente complejos.',
    knownFor: 'Sketches silenciosos que desmontan trucos virales demasiado complicados',
    contentStyle:
      'Expresiones serias y gestos simples grabados en tomas verticales sin diálogo.',
    postingTopics: ['Comedia muda', 'Parodias de trucos', 'Humor visual', 'Reacciones virales'],
    highlights: [
      'Clips sin palabras guiados por el ritmo visual y los gestos expresivos.',
      'Dúos comparando inventos rebuscados frente a soluciones simples del día a día.',
    ],
  },
  mrbeast: {
    bio: 'Filántropo y creador de grandes retos y concursos con premios llamativos.',
    knownFor: 'Retos benéficos a gran escala y competencias con grandes premios',
    contentStyle:
      'Cortes rápidos, textos llamativos en pantalla y resúmenes dinámicos.',
    postingTopics: ['Grandes retos', 'Filantropía', 'Sorteos y premios', 'Detrás de cámaras'],
    highlights: [
      'Momentos destacados de pruebas de obstáculos, resistencia y donaciones.',
      'Retos rápidos y preguntas en la calle con seguidores e invitados.',
    ],
  },
  zachking: {
    bio: 'Creador de cortos famoso por sus ilusiones ópticas y magia digital de edición.',
    knownFor: 'Ilusiones ópticas y trucos visuales con transiciones imperceptibles',
    contentStyle:
      'Cortes exactos en movimiento y trucos de perspectiva que simulan magia en tiempo real.',
    postingTopics: ['Ilusiones visuales', 'Edición creativa', 'Magia breve', 'Cine creativo'],
    highlights: [
      'Cortos donde objetos cotidianos se transforman en pleno plano mediante cortes precisos.',
      'Explicaciones de cómo la perspectiva forzada crea el efecto visual.',
    ],
  },
  spencerx: {
    bio: 'Artista de beatbox que produce ritmos completos usando únicamente su boca.',
    knownFor: 'Percusión vocal multicapa y rutinas de beatbox a capela',
    contentStyle:
      'Primeros planos con micrófono de estudio y efectos rítmicos sincronizados.',
    postingTopics: ['Beatbox', 'Percusión vocal', 'Efectos sonoros', 'Dúos musicales'],
    highlights: [
      'Rutinas originales recreando baterías, bajos y sintetizadores con la voz.',
      'Colaboraciones musicales junto a cantantes, bailarines e instrumentistas.',
    ],
  },
  jasonderulo: {
    bio: 'Cantante y animador que comparte bailes virales, adelantos musicales y comedia ligera.',
    knownFor: 'Retos de baile virales, adelantos pop y sketches culinarios gigantes',
    contentStyle:
      'Clips musicales cuidados junto a escenas cómicas basadas en el ritmo.',
    postingTopics: ['Música pop', 'Retos de baile', 'Sketches ligeros', 'Adelantos de estudio'],
    highlights: [
      'Coreografías sincronizadas con sus sencillos más sonados y estrenos.',
      'Escenas tras bambalinas de giras y postres gigantes divertidos.',
    ],
  },
  kallmekris: {
    bio: 'Creadora canadiense famosa por interpretar múltiples personajes en comedias familiares.',
    knownFor: 'Sketches con varios personajes recreando escenas familiares cotidianas',
    contentStyle:
      'Cambios rápidos de peluca y vestuario con diálogos ágiles entre personajes.',
    postingTopics: ['Comedia de personajes', 'Sketches familiares', 'Humor cotidiano', 'Actuación breve'],
    highlights: [
      'Diálogos humorísticos con personajes recurrentes de voces y gestos propios.',
      'Situaciones cotidianas sobre familia, recuerdos de infancia y trabajo.',
    ],
  },
  cznburak: {
    bio: 'Chef sonriente conocido por preparar parrilladas gigantes y festines turcos.',
    knownFor: 'Platos turcos de gran tamaño preparados sin dejar de sonreír a cámara',
    contentStyle:
      'Contacto visual continuo combinado con corte rítmico y cocina a fuego abierto.',
    postingTopics: ['Cocina turca', 'Platos gigantes', 'Parrilla abierta', 'Arte culinario'],
    highlights: [
      'Elaboración al aire libre de grandes recetas tradicionales y horneados.',
      'Secuencias rápidas de picado y gestos cálidos de hospitalidad.',
    ],
  },
  'bayashi.tiktok': {
    bio: 'Creador de cocina rápida ASMR especializada en quesos fundidos y frituras crujientes.',
    knownFor: 'Clips culinarios ASMR de ritmo rápido con queso frito y antojos',
    contentStyle:
      'Planos cenitales cercanos que realzan el crujido de cocina sin narración hablada.',
    postingTopics: ['Cocina ASMR', 'Recetas crujientes', 'Platos con queso', 'Antojos rápidos'],
    highlights: [
      'Recetas visuales enfocadas en el empanizado dorado y el sonido crujiente.',
      'Cortes limpios mostrando queso derretido con luz natural de cocina.',
    ],
  },
  gordonramsayofficial: {
    bio: 'Chef multipremiado con estrellas Michelin que comparte críticas y técnica culinaria.',
    knownFor: 'Dúos espontáneos evaluando platos caseros y consejos de cocina profesional',
    contentStyle:
      'Pantalla dividida para reacciones junto a demostraciones rápidas en cocina.',
    postingTopics: ['Críticas de recetas', 'Dúos de chef', 'Técnica culinaria', 'Humor de cocina'],
    highlights: [
      'Reacciones francas a recetas caseras creativas o inusuales.',
      'Consejos breves de manejo de cuchillo, sellado de carnes y emplatado.',
    ],
  },
  albert_cancook: {
    bio: 'Cocinero rápido que recrea platos icónicos de películas y restaurantes en casa.',
    knownFor: 'Recreaciones de comidas famosas del cine con edición culinaria veloz',
    contentStyle:
      'Transiciones dinámicas y primeros planos enlazando escenas de cine con la sartén.',
    postingTopics: ['Recetas de cine', 'Cocina veloz', 'Clásicos caseros', 'Salsas'],
    highlights: [
      'Versiones caseras de platos emblemáticos de películas y series animadas.',
      'Preparaciones enérgicas de masas, marinados y salsas caseras.',
    ],
  },
  the_pastaqueen: {
    bio: 'Autora gastronómica italiana que comparte pastas artesanales y salsas mediterráneas.',
    knownFor: 'Tutoriales teatrales de pasta italiana y salsas tradicionales mediterráneas',
    contentStyle:
      'Narración expresiva combinada con planos luminosos de amasado y emplatado.',
    postingTopics: ['Pasta italiana', 'Salsas clásicas', 'Cocina mediterránea', 'Historias culinarias'],
    highlights: [
      'Paso a paso de formas de pasta fresca y emulsiones tradicionales.',
      'Protagonismo de ingredientes como aceite de oliva y quesos curados.',
    ],
  },
  joshuaweissman: {
    bio: 'Chef y autor que prepara versiones caseras mejoradas de clásicos de comida rápida.',
    knownFor: 'Versiones caseras estilo "But Better" de platos populares de comida rápida',
    contentStyle:
      'Fotografía nítida en cocina de estudio con comparaciones directas de sabor.',
    postingTopics: ['Comida rápida casera', 'Panadería', 'Técnica culinaria', 'Comparativas'],
    highlights: [
      'Hamburguesas, pollo crujiente y panadería elaborados desde cero en casa.',
      'Explicaciones claras de fermentación, hidratación de masas y dorado.',
    ],
  },
  mkbhd: {
    bio: 'Analista tecnológico conocido por reseñas claras y pruebas ciegas de cámara móvil.',
    knownFor: 'Reseñas limpias de hardware y comparativas ciegas de cámaras móviles',
    contentStyle:
      'Encuadres 4K de estudio con color cuidado y análisis sereno de dispositivos.',
    postingTopics: ['Reseñas móviles', 'Comparativas cámara', 'Vehículos eléctricos', 'Diseño industrial'],
    highlights: [
      'Impresiones concisas sobre teléfonos insignia, portátiles, audio y pantallas.',
      'Pruebas lado a lado de fotografía nocturna, color y rango dinámico.',
    ],
  },
  mrwhosetheboss: {
    bio: 'Revisor británico que pone a prueba teléfonos, inventos curiosos y hardware con IA.',
    knownFor: 'Recopilaciones de gadgets curiosos y pruebas de batería en teléfonos',
    contentStyle:
      'Sets contrastados con gráficos claros y pruebas comparativas directas.',
    postingTopics: ['Gadgets curiosos', 'Pruebas móviles', 'Hardware futuro', 'Duelos de pantallas'],
    highlights: [
      'Resúmenes breves de electrónica inusual y accesorios de escritorio.',
      'Pruebas de autonomía de batería, brillo de pantalla y rendimiento.',
    ],
  },
  supersaf: {
    bio: 'Creador tecnológico enfocado en comparativas de cámaras móviles y desempaquetados.',
    knownFor: 'Duelos prácticos de cámaras de teléfonos y primeros contactos claros',
    contentStyle:
      'Presentación directa a cámara acompañada de muestras fotográficas paralelas.',
    postingTopics: ['Duelos de cámara', 'Desempaquetados', 'Fotografía móvil', 'Tecnología diaria'],
    highlights: [
      'Pruebas reales de zoom óptico, tonos de piel y estabilidad de video.',
      'Conclusiones prácticas para elegir teléfonos, relojes o auriculares.',
    ],
  },
  ijustine: {
    bio: 'Creadora tecnológica enfocada en lanzamientos Apple, equipo de estudio y edición.',
    knownFor: 'Desempaquetados entusiastas de Apple, escritorios de edición y autos eléctricos',
    contentStyle:
      'Iluminación brillante y recorridos cercanos de nuevos dispositivos.',
    postingTopics: ['Ecosistema Apple', 'Equipo de estudio', 'Mesas de edición', 'Estilo tech'],
    highlights: [
      'Primeras pruebas de iPhone, Mac, tabletas y micrófonos de estudio.',
      'Vistazos detrás de cámaras de estudios multicámara y orden de cables.',
    ],
  },
  linustech: {
    bio: 'Canal especializado en montajes de PC, servidores y explicaciones de hardware.',
    knownFor: 'Montajes personalizados de PC, pruebas de servidores y análisis de piezas',
    contentStyle:
      'Planos en banco de taller con primeros planos de componentes y mediciones.',
    postingTopics: ['Montaje de PC', 'Análisis hardware', 'Servidores', 'Equipos gaming'],
    highlights: [
      'Muestras de PC con refrigeración líquida, tarjetas gráficas y hardware clásico.',
      'Pruebas de temperaturas, frecuencias de monitor y solución de fallos.',
    ],
  },
  ninja: {
    bio: 'Streamer de videojuegos conocido por partidas competitivas de battle royale.',
    knownFor: 'Jugadas destacadas de battle royale y reacciones en directo',
    contentStyle:
      'Cámara facial sobre gameplay fluido a 60 fps y comunicación de equipo.',
    postingTopics: ['Battle Royale', 'Momentos de stream', 'Puntería', 'Comentarios gaming'],
    highlights: [
      'Cierres de partida decisivos y construcción veloz tomados de sus directos.',
      'Charlas divertidas de escuadrón y reacciones a cambios de temporada.',
    ],
  },
  pokimane: {
    bio: 'Streamer de variedad y creadora que comparte partidas y momentos de estudio.',
    knownFor: 'Momentos variados de streaming y comentarios cercanos sobre creación',
    contentStyle:
      'Encuadre limpio con subtítulos expresivos y clips cooperativos divertidos.',
    postingTopics: ['Juegos variados', 'Clips de directo', 'Vida de creadora', 'Cooperativo'],
    highlights: [
      'Anécdotas divertidas y reacciones espontáneas en partidas multijugador.',
      'Vlogs tranquilos sobre su escritorio de stream, pódcast y viajes.',
    ],
  },
  timthetatman: {
    bio: 'Streamer de juegos de disparos que comparte humor de escuadrón y reacciones.',
    knownFor: 'Humor de equipo en juegos FPS y narración de partidas caóticas',
    contentStyle:
      'Reacciones expresivas en cámara con subtítulos grandes y tono ligero.',
    postingTopics: ['Juegos FPS', 'Humor de escuadrón', 'Análisis de partidas', 'Reacciones en vivo'],
    highlights: [
      'Momentos graciosos cuando los planes del equipo fallan en multijugador.',
      'Comentarios relajados analizando configuraciones curiosas de jugadores.',
    ],
  },
  sypherpk: {
    bio: 'Creador competitivo de Fortnite que comparte novedades de mapa y consejos.',
    knownFor: 'Análisis tácticos de mapas de Fortnite y jugadas estratégicas',
    contentStyle:
      'Repeticiones comentadas con voz clara e indicadores visuales en pantalla.',
    postingTopics: ['Estrategia Fortnite', 'Secretos de mapa', 'Torneos', 'Guías de armas'],
    highlights: [
      'Explicaciones rápidas de cambios de temporada, bóvedas y ajustes de armas.',
      'Consejos prácticos para mejorar rotaciones y posicionamiento.',
    ],
  },
  tfue: {
    bio: 'Veterano de esports conocido por su puntería en shooters y retos de velocidad.',
    knownFor: 'Precisión en juegos de disparos, speedruns y aventuras al aire libre',
    contentStyle:
      'Gameplay sin filtros a alta fluidez mezclado con deportes acuáticos y ejercicio.',
    postingTopics: ['Puntería precisa', 'Speedruns', 'Shooters competitivos', 'Aire libre'],
    highlights: [
      'Eliminaciones a larga distancia y movimientos rápidos en partidas.',
      'Clips cotidianos de navegación, pesca y entrenamiento físico.',
    ],
  },
  demibagby: {
    bio: 'Atleta de CrossFit y acróbata que comparte retos deportivos al aire libre.',
    knownFor: 'Acrobacias al aire libre, circuitos CrossFit y pruebas de agilidad',
    contentStyle:
      'Tomas abiertas con luz natural capturando saltos y equilibrios en playa y parque.',
    postingTopics: ['Acrobacias', 'CrossFit', 'Calistenia', 'Fitness exterior'],
    highlights: [
      'Mortales hacia atrás, rutinas en la arena y equilibrios en pareja.',
      'Circuitos funcionales energéticos mostrando progreso físico.',
    ],
  },
  leanbeefpatty: {
    bio: 'Atleta de fuerza que combina consejos de gimnasio con humor ligero.',
    knownFor: 'Guías de fuerza física combinadas con humor irónico de gimnasio',
    contentStyle:
      'Planos prácticos en sala de pesas, textos breves graciosos y técnica clara.',
    postingTopics: ['Fuerza física', 'Humor de gimnasio', 'Tren superior', 'Movilidad'],
    highlights: [
      'Demostraciones claras de dominadas, remos y estabilidad de hombros.',
      'Chistes cotidianos sobre rutinas de entrenamiento y recuperación.',
    ],
  },
  chris_heria: {
    bio: 'Entrenador de calistenia que enseña rutinas con peso corporal y equilibrio invertido.',
    knownFor: 'Progresiones ordenadas de calistenia y entrenamientos sin máquinas',
    contentStyle:
      'Videos en parques deportivos con temporizadores visibles y cámara lenta.',
    postingTopics: ['Calistenia', 'Pino invertido', 'Rutinas en casa', 'Fortalecimiento core'],
    highlights: [
      'Rutinas guiadas sin equipamiento para pecho, abdomen y brazos.',
      'Pasos progresivos para lograr dominadas explosivas y equilibrio.',
    ],
  },
  hybridcalisthenics: {
    bio: 'Entrenador cercano que enseña ejercicios adaptables con peso corporal para todas las edades.',
    knownFor: 'Progresiones suaves accesibles para principiantes con peso corporal',
    contentStyle:
      'Guía tranquila a cámara con vistas laterales de variantes graduables.',
    postingTopics: ['Fitness inicial', 'Progresiones suaves', 'Movilidad articular', 'Guía positiva'],
    highlights: [
      'Escalas paso a paso desde flexiones en pared hasta movimientos completos.',
      'Estiramientos útiles para movilidad de oficina y constancia sin dolor.',
    ],
  },
  cbum: {
    bio: 'Campeón de Classic Physique que comparte divisiones de entreno y mentalidad.',
    knownFor: 'Rutinas de hipertrofia Classic Physique y constancia en el gimnasio',
    contentStyle:
      'Grabación cinematográfica de gimnasio con reflexión tranquila sobre disciplina.',
    postingTopics: ['Culturismo', 'Rutinas hipertrofia', 'Preparación física', 'Mentalidad'],
    highlights: [
      'Series controladas de ejercicios básicos enfocadas en la técnica.',
      'Reflexiones directas sobre constancia, alimentación y descanso.',
    ],
  },
  charlidamelio: {
    bio: 'Bailarina y creadora de Connecticut conocida por sus coreografías virales.',
    knownFor: 'Tendencias de baile alegres y coreografías sincronizadas',
    contentStyle:
      'Planos naturales en interiores con pasos rítmicos claros y transiciones suaves.',
    postingTopics: ['Tendencias de baile', 'Coreografía', 'Colaboraciones musicales', 'Estilo diario'],
    highlights: [
      'Rutinas limpias y rítmicas al compás de éxitos pop y urbanos.',
      'Dúos con amigos, ensayos y momentos detrás de eventos.',
    ],
  },
  bellapoarch: {
    bio: 'Cantante y creadora reconocida por videos rítmicos en primer plano y música pop.',
    knownFor: 'Sincronización facial al ritmo y adelantos estilizados de pop',
    contentStyle:
      'Primer plano estabilizado al centro con expresiones sincronizadas al pulso.',
    postingTopics: ['Sincronización rítmica', 'Música pop', 'Estética visual', 'Gaming y cosplay'],
    highlights: [
      'Actuaciones cercanas que destacan precisión rítmica y estabilidad.',
      'Adelantos de sus canciones pop y atuendos temáticos.',
    ],
  },
  addisonre: {
    bio: 'Cantante pop, actriz y bailarina originaria de Luisiana.',
    knownFor: 'Colaboraciones de baile dinámicas, adelantos pop y moda',
    contentStyle:
      'Planos completos muy iluminados combinando baile y momentos tras cámaras.',
    postingTopics: ['Rutinas de baile', 'Sencillos pop', 'Moda', 'Detrás de cámaras'],
    highlights: [
      'Coreografías grupales sobre canciones pop actuales y temas propios.',
      'Vistazos en sets de grabación, estudios musicales y estrenos.',
    ],
  },
  dixiedamelio: {
    bio: 'Cantante y creadora digital que comparte sesiones de estudio y vida cotidiana.',
    knownFor: 'Sesiones vocales en estudio, clips en vivo y charlas familiares',
    contentStyle:
      'Cámara cercana alternando cabinas de grabación y vlogs relajados.',
    postingTopics: ['Voces pop', 'Sesiones estudio', 'Giras', 'Vlogs diarios'],
    highlights: [
      'Adelantos acústicos, armonías vocales y momentos en cabina.',
      'Escenas familiares distendidas y preparativos de conciertos.',
    ],
  },
  'michael.le': {
    bio: 'Coreógrafo y bailarín conocido por sus rutinas sincronizadas en grupo y escaleras.',
    knownFor: 'Coreografías en escaleras mecánicas y bailes urbanos grupales',
    contentStyle:
      'Seguimientos de cámara fluidos en lugares públicos y juego de pies preciso.',
    postingTopics: ['Baile urbano', 'Coreografía grupal', 'Seguimiento cámara', 'Baile familiar'],
    highlights: [
      'Coreografías en una sola toma sincronizadas con su equipo de baile.',
      'Videos divertidos bailando junto a miembros jóvenes de su familia.',
    ],
  },
  mikaylanogueira: {
    bio: 'Maquilladora que comparte reseñas detalladas, pruebas de duración y looks glam.',
    knownFor: 'Pruebas de duración de bases y transformaciones completas de maquillaje',
    contentStyle:
      'Primeros planos con aro de luz mostrando textura real y aplicación paso a paso.',
    postingTopics: ['Reseñas maquillaje', 'Pruebas de duración', 'Looks glam', 'Comparativas'],
    highlights: [
      'Ensayos detallados evaluando cobertura, difuminado y resistencia diaria.',
      'Comparaciones directas entre lanzamientos económicos y de alta gama.',
    ],
  },
  jamescharles: {
    bio: 'Creador de belleza conocido por sombras editoriales y transiciones precisas.',
    knownFor: 'Arte editorial en sombras de ojos y transiciones rápidas de maquillaje',
    contentStyle:
      'Iluminación de estudio intensa con pases de brocha revelando diseños gráficos.',
    postingTopics: ['Maquillaje editorial', 'Transiciones belleza', 'Teoría del color', 'Pruebas'],
    highlights: [
      'Delineados gráficos creativos, degradados y retos contrarreloj.',
      'Reseñas sinceras de cosméticos y pintura facial artística.',
    ],
  },
  hyram: {
    bio: 'Especialista en cuidado facial que explica ingredientes y rutinas accesibles.',
    knownFor: 'Análisis sencillo de ingredientes cosméticos y rutinas suaves',
    contentStyle:
      'Explicación directa a cámara con etiquetas de ingredientes y reacciones amables.',
    postingTopics: ['Ingredientes piel', 'Revisión rutinas', 'Protección solar', 'Cuidado económico'],
    highlights: [
      'Explicaciones claras sobre niacinamida, ácido salicílico y retinoides.',
      'Consejos prácticos para armar rutinas diarias suaves y económicas.',
    ],
  },
  abbyroberts: {
    bio: 'Maquilladora británica famosa por pinturas faciales de ilusión óptica y caracterización.',
    knownFor: 'Pintura facial con ilusiones ópticas 3D y transformaciones teatrales',
    contentStyle:
      'Cámaras rápidas de pinceladas sincronizadas al ritmo revelando arte corporal.',
    postingTopics: ['Ilusiones faciales', 'Maquillaje SFX', 'Transiciones creativas', 'Arte pop'],
    highlights: [
      'Ilusiones tridimensionales pintadas directamente sobre rostro y cuello.',
      'Detrás de cámaras de sombreado, luz y capas de pigmento.',
    ],
  },
  wisdomkaye: {
    bio: 'Modelo y estilista que crea retos de moda editorial y combinaciones de pasarela.',
    knownFor: 'Retos de estilismo de alta moda inspirados en personajes y paletas',
    contentStyle:
      'Planos de cuerpo entero nítidos destacando proporciones, telas y capas.',
    postingTopics: ['Estilismo moda', 'Retos de atuendos', 'Paletas de color', 'Pasarela'],
    highlights: [
      'Traducciones creativas de personajes o conceptos en conjuntos completos.',
      'Desgloses visuales de proporciones, sastrería y accesorios.',
    ],
  },
  hankgreen: {
    bio: 'Divulgador científico que responde preguntas cotidianas sobre biología y astronomía.',
    knownFor: 'Respuestas amenas de biología, astronomía y dudas cotidianas',
    contentStyle:
      'Comentario cercano sobre pantalla verde con diagramas científicos y preguntas reales.',
    postingTopics: ['Biología', 'Astronomía', 'Preguntas ciencia', 'Curiosidad diaria'],
    highlights: [
      'Respuestas claras sin tecnicismos sobre naturaleza, vida y espacio.',
      'Resúmenes accesibles de hallazgos científicos recientes.',
    ],
  },
  markrober: {
    bio: 'Exingeniero de la NASA que construye experimentos creativos, circuitos y prototipos.',
    knownFor: 'Inventos de ingeniería, pistas de obstáculos y demostraciones de física',
    contentStyle:
      'Cámara lenta de alta velocidad combinada con prototipos y narración amena.',
    postingTopics: ['Ingeniería', 'Física práctica', 'Experimentos', 'Proyectos maker'],
    highlights: [
      'Muestras de inventos mecánicos caseros y pruebas de física visual.',
      'Demostraciones claras de dinámica de fluidos, impulso y diseño.',
    ],
  },
  nilered: {
    bio: 'Divulgador de química que transforma materiales comunes en compuestos sorprendentes.',
    knownFor: 'Transformaciones químicas de laboratorio partiendo de objetos cotidianos',
    contentStyle:
      'Macrofotografía de material de laboratorio con voz pausada y cambios de color.',
    postingTopics: ['Experimentos química', 'Laboratorio', 'Reacciones químicas', 'Materiales'],
    highlights: [
      'Reacciones de laboratorio convirtiendo objetos simples en cristales o polímeros.',
      'Narración cuidadosa sobre seguridad, destilación y extracción.',
    ],
  },
  astro_alexandra: {
    bio: 'Divulgadora espacial que explica hallazgos de telescopios, planetas y noticias aeroespaciales.',
    knownFor: 'Explicaciones claras de astrofísica sobre telescopios espaciales y planetas',
    contentStyle:
      'Recorridos por imágenes del espacio profundo en pantalla verde con escalas claras.',
    postingTopics: ['Telescopios espaciales', 'Ciencia planetaria', 'Astrofísica', 'Espacio'],
    highlights: [
      'Visitas guiadas por nuevas imágenes telescópicas y exoplanetas lejanos.',
      'Explicaciones sencillas de agujeros negros, órbitas y lanzamientos.',
    ],
  },
  billnye: {
    bio: 'Educador científico que comparte demostraciones rápidas de física y ciencia climática.',
    knownFor: 'Demostraciones prácticas de física de mesa y ciencia climática',
    contentStyle:
      'Experimentos dinámicos con objetos cotidianos y explicación directa a cámara.',
    postingTopics: ['Física en mesa', 'Ciencia climática', 'Educación STEM', 'Ciencias Tierra'],
    highlights: [
      'Demostraciones claras de presión del aire, inercia y calor atmosférico.',
      'Clips breves desmontando mitos científicos para todas las edades.',
    ],
  },
  nasdaily: {
    bio: 'Historias de un minuto destacando personas, culturas y lugares inspiradores del mundo.',
    knownFor: 'Relatos breves de un minuto sobre culturas locales e innovadores globales',
    contentStyle:
      'Cortes ágiles en exteriores con subtítulos grandes y tomas aéreas.',
    postingTopics: ['Culturas del mundo', 'Historias humanas', 'Datos de viaje', 'Innovación social'],
    highlights: [
      'Minidocumentales de 60 segundos sobre tradiciones y proyectos sostenibles.',
      'Entrevistas optimistas con creadores comunitarios de distintos países.',
    ],
  },
  drewbinsky: {
    bio: 'Viajero global que documenta países mediante historias culturales y comida callejera.',
    knownFor: 'Diarios de viaje país por país, mercados locales y comida callejera',
    contentStyle:
      'Vlogs documentales cámara en mano por mercados y barrios locales.',
    postingTopics: ['Viajes mundiales', 'Comida callejera', 'Guías culturales', 'Rutas y presupuesto'],
    highlights: [
      'Relatos directos y entrevistas con habitantes de numerosos países.',
      'Consejos prácticos de presupuesto y respeto cultural al viajar.',
    ],
  },
  samkolder: {
    bio: 'Cineasta de viajes que realiza transiciones aéreas con dron y expediciones naturales.',
    knownFor: 'Planos cinematográficos con dron y transiciones de viaje fluidas',
    contentStyle:
      'Gradación cinematográfica vertical, giros de dron y diseño sonoro natural.',
    postingTopics: ['Cine de viajes', 'Drones', 'Naturaleza extrema', 'Edición de color'],
    highlights: [
      'Transiciones suaves uniendo montañas, costas oceánicas y ciudades.',
      'Vistazos detrás de cámara de equipos FPV y flujo de edición.',
    ],
  },
  yes_theory: {
    bio: 'Colectivo que comparte aventuras espontáneas y encuentros humanos por el mundo.',
    knownFor: 'Retos de viaje espontáneos centrados en salir de la zona de confort',
    contentStyle:
      'Narrativa documental cámara en mano capturando charlas reales en ruta.',
    postingTopics: ['Viajes espontáneos', 'Conexión humana', 'Retos de aventura', 'Historias globales'],
    highlights: [
      'Relatos breves sobre vuelos de último minuto y anfitriones locales amables.',
      'Conversaciones en la calle mostrando cercanía entre culturas.',
    ],
  },
  'lexie.limitless': {
    bio: 'Exploradora que comparte consejos de viaje en solitario, rutas y travesías por carretera.',
    knownFor: 'Consejos de seguridad para viajar solo, itinerarios y rutas por tierra',
    contentStyle:
      'Guías prácticas en ruta combinando paisajes con consejos de equipaje.',
    postingTopics: ['Viaje en solitario', 'Seguridad al viajar', 'Itinerarios', 'Rutas por carretera'],
    highlights: [
      'Guías claras para moverse en aeropuertos, transporte y alojamientos.',
      'Reflexiones honestas sobre presupuesto y viajar ligero.',
    ],
  },
  thatlittlepuff: {
    bio: 'Gato adorable famoso por inventos culinarios en miniatura y trucos caseros.',
    knownFor: 'Recetas en cocina miniatura y trucos divertidos protagonizados por un gato',
    contentStyle:
      'Tomas sobre mesa a la altura de los ojos con utensilios en miniatura.',
    postingTopics: ['Gato cocinero', 'Cocina miniatura', 'Comedia animal', 'Manualidades'],
    highlights: [
      'Mini recetas creativas con sartenes diminutas y moldes coloridos.',
      'Reacciones felinas combinadas con efectos sonoros rítmicos.',
    ],
  },
  tuckerbudzyn: {
    bio: 'Golden Retriever expresivo que prueba premios seguros y participa en retos graciosos.',
    knownFor: 'Pruebas de sabor caninas con subtítulos humorísticos de pensamientos',
    contentStyle:
      'Primeros planos del perro acompañados de subtítulos narrativos divertidos.',
    postingTopics: ['Golden Retriever', 'Pruebas de sabor', 'Humor canino', 'Mascotas familia'],
    highlights: [
      'Reacciones graciosas probando frutas seguras, premios y juguetes.',
      'Momentos familiares tiernos junto a su cachorro acompañante.',
    ],
  },
  jiffpom: {
    bio: 'Pomerania famoso que realiza trucos ágiles, luce atuendos y participa en cortos tiernos.',
    knownFor: 'Trucos ágiles de pomerania, trajes de temporada y escenas tiernas',
    contentStyle:
      'Encuadres cercanos luminosos destacando giros, equilibrio y accesorios.',
    postingTopics: ['Trucos de perros', 'Ropa de temporada', 'Escenas tiernas', 'Clips alegres'],
    highlights: [
      'Trucos simpáticos de equilibrio, giros y paseos en dos patas.',
      'Escenas breves y alegres con pequeños decorados de temporada.',
    ],
  },
  itsdougthepug: {
    bio: 'Carlino simpático protagonista de parodias relajadas y videos sobre siestas y bocadillos.',
    knownFor: 'Parodias cómodas de cultura pop, siestas y humor alrededor de comida',
    contentStyle:
      'Retratos cercanos con audios populares y textos cotidianos relajados.',
    postingTopics: ['Humor carlino', 'Parodias pop', 'Vida tranquila', 'Perros simpáticos'],
    highlights: [
      'Reacciones graciosas frente a premios, mantas suaves y fines de semana.',
      'Disfraces simpáticos inspirados en música y películas familiares.',
    ],
  },
  nala_cat: {
    bio: 'Gata rescatada mezcla siamesa que comparte momentos diarios y consejos felinos.',
    knownFor: 'Tiernos momentos de gata adoptada de ojos azules y cuidado responsable',
    contentStyle:
      'Luz suave en interiores con retratos cercanos de su curiosidad diaria.',
    postingTopics: ['Gatos rescatados', 'Cuidado felino', 'Gatos tiernos', 'Adopción responsable'],
    highlights: [
      'Clips cotidianos que celebran la adopción y el cuidado en casa.',
      'Escenas explorando cajas, juguetes y rayos de sol.',
    ],
  },
};