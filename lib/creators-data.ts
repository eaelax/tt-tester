export type CreatorEntityType = 'person' | 'organization' | 'pet';

export interface CreatorData {
  username: string;
  displayName: string;
  entityType: CreatorEntityType;
  category: string;
  categorySlug: string;
  followers: string;
  followerCount: number;
  likes: string;
  heartCount: number;
  snapshotDate: string;
  bio: string;
  verified: boolean;
  avatar: string;
  country: string;
  contentStyle: string;
  knownFor: string;
  postingTopics: string[];
  highlights: string[];
}

export interface CategoryData {
  slug: string;
  name: string;
  title: string;
  iconName: string;
  shortDescription: string;
  seoDescription: string;
  creatorUsernames: string[];
  trendingTags: string[];
  faqs: { question: string; answer: string }[];
}

export interface DatasetValidationResult {
  valid: boolean;
  errors: string[];
}

export const CREATOR_DIRECTORY_SNAPSHOT_DATE = '2026-11-28';

const HANDLE_PATTERN = /^[a-z0-9._]{1,32}$/;
const SNAPSHOT_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const CATEGORIES: CategoryData[] = [
  {
    slug: 'comedy',
    name: 'Comedy & Entertainment',
    title: 'Top TikTok Comedians & Viral Sketch Creators',
    iconName: 'Laugh',
    shortDescription:
      'Discover the funniest TikTok creators, viral parodies, and life-hack debunkers.',
    seoDescription:
      'Explore trending TikTok comedy creators, view engagement stats, and download funny clips in HD watermark-free MP4 and MP3 audio.',
    creatorUsernames: [
      'khaby.lame',
      'zachking',
      'mrbeast',
      'spencerx',
      'jasonderulo',
      'kallmekris',
    ],
    trendingTags: ['#funny', '#comedy', '#humor', '#meme', '#sketch', '#lol'],
    faqs: [
      {
        question: 'Who is the most followed comedy creator on TikTok?',
        answer:
          'Khaby Lame (@khaby.lame) is the most followed comedy creator on TikTok with over 160 million followers, famous for his silent reactions to overcomplicated life hacks.',
      },
      {
        question: 'Can I download TikTok comedy clips without watermarks?',
        answer:
          'Yes. Using Tik Profiles Viewer, you can download any public TikTok comedy video in original HD MP4 quality without the bouncing TikTok watermark logo.',
      },
      {
        question: 'How do TikTok comedians achieve high engagement rates?',
        answer:
          'Comedy creators often maintain 8 to 15 percent engagement rates because funny short videos drive high rewatch counts, active comments, and shares.',
      },
    ],
  },
  {
    slug: 'food-cooking',
    name: 'Food & Cooking',
    title: 'Best TikTok Chefs, Foodies & Recipe Creators',
    iconName: 'Utensils',
    shortDescription:
      'Watch mouthwatering culinary creations, quick 15-minute recipes, and restaurant reviews.',
    seoDescription:
      'Browse the top culinary and recipe creators on TikTok. View follower counts, stream recipes without watermarks, and save audio tracks.',
    creatorUsernames: [
      'cznburak',
      'gordonramsayofficial',
      'the_pastaqueen',
      'bayashi.tiktok',
      'albert_cancook',
      'joshuaweissman',
    ],
    trendingTags: [
      '#foodtiktok',
      '#recipe',
      '#easyrecipe',
      '#cheflife',
      '#foodie',
      '#delicious',
    ],
    faqs: [
      {
        question: 'How do I download TikTok recipe videos to cook later?',
        answer:
          'Search any food creator on Tik Profiles Viewer (like @gordonramsayofficial or @cznburak) and click Download HD Video to save the cooking tutorial directly to your device.',
      },
      {
        question: 'Who are the top chefs on TikTok?',
        answer:
          'Notable chefs on TikTok include Gordon Ramsay (@gordonramsayofficial), Burak Özdemir (@cznburak), Bayashi (@bayashi.tiktok), and Albert Cancook (@albert_cancook).',
      },
    ],
  },
  {
    slug: 'tech-ai',
    name: 'Tech & AI',
    title: 'Top TikTok Tech Reviewers, AI Hacks & Gadget Creators',
    iconName: 'Cpu',
    shortDescription:
      'Stay ahead of the curve with AI tools, smartphone reviews, PC setups, and software tricks.',
    seoDescription:
      'Discover premier tech and AI creators on TikTok. View stats, download tutorial videos without watermarks, and analyze engagement metrics.',
    creatorUsernames: [
      'mkbhd',
      'supersaf',
      'mrwhosetheboss',
      'ijustine',
      'linustech',
    ],
    trendingTags: ['#techtok', '#gadgets', '#apple', '#techreview', '#ai', '#productivity'],
    faqs: [
      {
        question: 'Can I download TikTok tech tutorials to watch offline?',
        answer:
          'Yes, Tik Profiles Viewer allows instant watermark-free MP4 downloads so you can watch software tutorials, coding tips, and hardware guides offline.',
      },
      {
        question: 'What is the best way to analyze a tech creator on TikTok?',
        answer:
          'Use the Tik Profiles Viewer Analytics tool to check average view counts, engagement percentage, and total likes across their public posts.',
      },
    ],
  },
  {
    slug: 'gaming',
    name: 'Gaming & Esports',
    title: 'Best TikTok Gamers, Streamers & Esports Highlights',
    iconName: 'Gamepad2',
    shortDescription:
      'Watch intense gaming clips, speedruns, funny glitches, and esports tournament highlights.',
    seoDescription:
      'Explore top TikTok gaming personalities. Stream clips without watermarks, download sound effects in MP3, and view gamer profile statistics.',
    creatorUsernames: ['ninja', 'pokimane', 'timthetatman', 'tfue', 'sypherpk'],
    trendingTags: ['#gaming', '#gamer', '#gamertok', '#esports', '#fortnite', '#minecraft'],
    faqs: [
      {
        question: 'How do I extract TikTok gaming sound clips in MP3 format?',
        answer:
          'Open the gamer profile on Tik Profiles Viewer, select any video card, and click Download Audio (MP3) to save the background music or sound clip.',
      },
      {
        question: 'Can I view gamer TikTok profiles without having an account?',
        answer:
          'Yes. Tik Profiles Viewer is 100% anonymous and free. No TikTok login, app installation, or personal account is required.',
      },
    ],
  },
  {
    slug: 'fitness-sports',
    name: 'Fitness & Sports',
    title: 'Top TikTok Fitness Coaches, Athletes & Workout Routines',
    iconName: 'Dumbbell',
    shortDescription:
      'Get inspired by gym workout routines, calisthenics, mobility drills, and athletic stunts.',
    seoDescription:
      'Find leading fitness coaches and athletes on TikTok. Download workout tutorials in watermark-free HD to follow along at the gym.',
    creatorUsernames: [
      'demibagby',
      'leanbeefpatty',
      'chris_heria',
      'hybridcalisthenics',
      'cbum',
    ],
    trendingTags: [
      '#gymtok',
      '#fitnesstips',
      '#workout',
      '#calisthenics',
      '#bodybuilding',
      '#health',
    ],
    faqs: [
      {
        question: 'How can I save TikTok workout videos to my phone gallery?',
        answer:
          'Enter the fitness creator username on Tik Profiles Viewer, tap on the workout routine video, and click Download HD Video. The MP4 saves directly to your device storage.',
      },
      {
        question: 'Are fitness videos downloaded with watermarks?',
        answer:
          'No. All videos downloaded through Tik Profiles Viewer are clean, high-definition streams with zero watermark or creator overlays.',
      },
    ],
  },
  {
    slug: 'dance-music',
    name: 'Dance & Music',
    title: 'Trending TikTok Dancers, Choreographers & Musical Artists',
    iconName: 'Music',
    shortDescription:
      'Learn viral dance trends, watch choreography, and extract trending sound tracks.',
    seoDescription:
      'Discover viral TikTok dance creators and musicians. Download HD choreography videos and extract original trending audio files in MP3 format.',
    creatorUsernames: [
      'charlidamelio',
      'bellapoarch',
      'addisonre',
      'michael.le',
      'dixiedamelio',
    ],
    trendingTags: [
      '#dance',
      '#dancetrend',
      '#music',
      '#choreography',
      '#trendingdance',
      '#pop',
    ],
    faqs: [
      {
        question: 'How do I download the original sound from a viral TikTok dance?',
        answer:
          'Select the dance video in Tik Profiles Viewer and click Download Audio (MP3) to download the clean audio file directly.',
      },
      {
        question: 'Who are the biggest dance influencers on TikTok?',
        answer:
          'Charli D’Amelio (@charlidamelio), Addison Rae (@addisonre), and Michael Le (@michael.le) are among the most famous dance creators in TikTok history.',
      },
    ],
  },
  {
    slug: 'beauty-fashion',
    name: 'Beauty & Fashion',
    title: 'Top TikTok Beauty Creators, Makeup Artists & Style Icons',
    iconName: 'Sparkles',
    shortDescription:
      'Explore makeup tutorials, skincare routines, outfit inspiration, and fashion trends.',
    seoDescription:
      'Browse popular beauty and fashion creators on TikTok. View profiles anonymously and download tutorial clips in watermark-free HD.',
    creatorUsernames: [
      'mikaylanogueira',
      'jamescharles',
      'hyram',
      'abbyroberts',
      'wisdomkaye',
    ],
    trendingTags: ['#beautytok', '#makeup', '#skincare', '#fashion', '#ootd', '#style'],
    faqs: [
      {
        question: 'How do I save TikTok makeup tutorials without watermarks?',
        answer:
          'Search any beauty creator username on Tik Profiles Viewer, select the tutorial clip, and click Download HD Video to save the clean MP4 file.',
      },
      {
        question: 'Can I browse fashion creators anonymously?',
        answer:
          'Yes. You do not need a TikTok login, and creators never see your profile visits.',
      },
    ],
  },
  {
    slug: 'education-science',
    name: 'Education & Science',
    title: 'Top TikTok Science Communicators, Teachers & Fact Creators',
    iconName: 'GraduationCap',
    shortDescription:
      'Learn space facts, physics experiments, language tips, and bite-sized science lessons.',
    seoDescription:
      'Discover top educational and science creators on TikTok. Watch explainers smoothly and save study clips in HD MP4 without watermarks.',
    creatorUsernames: [
      'hankgreen',
      'markrober',
      'nilered',
      'astro_alexandra',
      'billnye',
    ],
    trendingTags: ['#edutok', '#science', '#learnontiktok', '#facts', '#space', '#physics'],
    faqs: [
      {
        question: 'Can teachers and students save educational TikTok clips offline?',
        answer:
          'Yes. Use Tik Profiles Viewer to save public educational explainers in clean HD MP4 for offline classroom or study review.',
      },
      {
        question: 'Who are the most popular science creators on TikTok?',
        answer:
          'Creators like Hank Green (@hankgreen), Mark Rober (@markrober), and NileRed (@nilered) share widely watched science explainers and experiments.',
      },
    ],
  },
  {
    slug: 'travel-adventure',
    name: 'Travel & Lifestyle',
    title: 'Best TikTok Travel Creators, Photographers & Explorers',
    iconName: 'Compass',
    shortDescription:
      'Discover hidden travel destinations, city guides, scenic cinematography, and lifestyle vlogs.',
    seoDescription:
      'Explore top travel creators on TikTok. Watch destination guides without lag and download scenic HD clips without watermarks.',
    creatorUsernames: [
      'samkolder',
      'drewbinsky',
      'nasdaily',
      'yes_theory',
      'lexie.limitless',
    ],
    trendingTags: ['#traveltok', '#travel', '#wanderlust', '#explore', '#adventure', '#vlog'],
    faqs: [
      {
        question: 'How can I save TikTok travel guides before a trip?',
        answer:
          'Open the travel creator profile on Tik Profiles Viewer and download their destination clips in clean MP4 so you can watch offline while traveling.',
      },
      {
        question: 'Can I extract travel vlog background songs in MP3?',
        answer:
          'Yes. Click any travel video and choose Download Audio (MP3) to save the original sound track.',
      },
    ],
  },
  {
    slug: 'pets-animals',
    name: 'Pets & Animals',
    title: 'Top TikTok Pet Accounts, Cute Dogs, Cats & Wildlife Creators',
    iconName: 'Heart',
    shortDescription:
      'Watch heartwarming pet moments, clever animal tricks, and rescue stories on TikTok.',
    seoDescription:
      'Browse the cutest pet and animal creators on TikTok. Watch clips anonymously and download watermark-free HD videos.',
    creatorUsernames: [
      'thatlittlepuff',
      'tuckerbudzyn',
      'jiffpom',
      'itsdougthepug',
      'nala_cat',
    ],
    trendingTags: ['#petsoftiktok', '#dogsoftiktok', '#catsoftiktok', '#animals', '#cute'],
    faqs: [
      {
        question: 'Who is the most popular pet creator on TikTok?',
        answer:
          'That Little Puff (@thatlittlepuff) and Tucker Budzyn (@tuckerbudzyn) are among the largest pet creator accounts on TikTok with tens of millions of followers.',
      },
      {
        question: 'Can I download funny pet videos without the TikTok watermark?',
        answer:
          'Yes. Click any video on the creator profile and select Download HD Video to save the clean MP4.',
      },
    ],
  },
];

export const CREATORS: CreatorData[] = [
  // Comedy & Entertainment
  {
    username: 'khaby.lame',
    displayName: 'Khaby Lame',
    entityType: 'person',
    category: 'Comedy & Entertainment',
    categorySlug: 'comedy',
    followers: '162.8M',
    followerCount: 162800000,
    likes: '2.5B',
    heartCount: 2500000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'If you want to laugh, you are in the right place! Italian-Senegalese creator known for silent life-hack debunking.',
    verified: true,
    avatar: '/api/avatar?username=khaby.lame',
    country: 'Italy',
    knownFor: 'Silent reaction skits debunking overly complicated viral life hacks',
    contentStyle:
      'Deadpan facial expressions and simple hand-gesture reveals filmed in single-take vertical frames without spoken dialogue.',
    postingTopics: ['Silent Comedy', 'Life-Hack Parodies', 'Visual Humor', 'Pop Culture Reactions'],
    highlights: [
      'Wordless reaction clips driven by expressive timing rather than spoken captions.',
      'Side-by-side stitch videos contrasting elaborate DIY tricks with practical everyday solutions.',
      'Lighthearted comedy collaborations filmed across casual home and event settings.',
    ],
  },
  {
    username: 'mrbeast',
    displayName: 'MrBeast',
    entityType: 'person',
    category: 'Comedy & Entertainment',
    categorySlug: 'comedy',
    followers: '104.2M',
    followerCount: 104200000,
    likes: '1.1B',
    heartCount: 1100000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'I want to make the world a better place before I die. Philanthropist and creator of high-stakes challenges.',
    verified: true,
    avatar: '/api/avatar?username=mrbeast',
    country: 'United States',
    knownFor: 'Large-scale philanthropy challenges and high-stakes giveaway stunts',
    contentStyle:
      'Fast-paced cuts, bold on-screen text hooks, and energetic challenge recaps condensed into punchy vertical clips.',
    postingTopics: ['Challenge Stunts', 'Philanthropy', 'Giveaways', 'Behind-the-Scenes Clips'],
    highlights: [
      'Short highlights from large obstacle challenges, endurance contests, and community giveaways.',
      'Quick-fire trivia and street-challenge clips featuring fans and guest creators.',
      'Behind-the-scenes glimpses of large production sets and charity initiatives.',
    ],
  },
  {
    username: 'zachking',
    displayName: 'Zach King',
    entityType: 'person',
    category: 'Comedy & Entertainment',
    categorySlug: 'comedy',
    followers: '82.3M',
    followerCount: 82300000,
    likes: '1.2B',
    heartCount: 1200000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Bringing a little more wonder into the world. Master of digital sleight of hand and illusion videos.',
    verified: true,
    avatar: '/api/avatar?username=zachking',
    country: 'United States',
    knownFor: 'Seamless digital sleight-of-hand magic tricks and optical illusions',
    contentStyle:
      'Precision match-cut transitions and practical perspective tricks edited to appear as continuous real-time magic.',
    postingTopics: ['Visual Illusions', 'Match-Cut Editing', 'Magic Shorts', 'Creative Filmmaking'],
    highlights: [
      'Optical illusion shorts where everyday props transform mid-frame through timed cuts.',
      'Playful storytelling sketches combining physical sets with clean post-production effects.',
      'Behind-the-camera breakdowns showing how angles and forced perspective create illusions.',
    ],
  },
  {
    username: 'spencerx',
    displayName: 'Spencer X',
    entityType: 'person',
    category: 'Comedy & Entertainment',
    categorySlug: 'comedy',
    followers: '55.3M',
    followerCount: 55300000,
    likes: '1.3B',
    heartCount: 1300000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'One-man beatbox powerhouse producing mind-blowing tracks entirely with his mouth.',
    verified: true,
    avatar: '/api/avatar?username=spencerx',
    country: 'United States',
    knownFor: 'Multi-layered vocal percussion and acapella beatbox performances',
    contentStyle:
      'Close-up studio microphone framing with rhythmic sound-effect layering and beat drops synced to quick camera cuts.',
    postingTopics: ['Beatboxing', 'Vocal Percussion', 'Sound Effects', 'Music Collaborations'],
    highlights: [
      'Original beatbox routines recreating electronic drums, basslines, and synth textures vocally.',
      'Beatbox duets and friendly battles alongside singers, dancers, and instrumentalists.',
      'Playful sound-effect skits demonstrating tempo switches and microphone technique.',
    ],
  },
  {
    username: 'jasonderulo',
    displayName: 'Jason Derulo',
    entityType: 'person',
    category: 'Comedy & Entertainment',
    categorySlug: 'comedy',
    followers: '60.4M',
    followerCount: 60400000,
    likes: '1.4B',
    heartCount: 1400000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Savage Love! Singer, entertainer, and creator of viral culinary and dance skits.',
    verified: true,
    avatar: '/api/avatar?username=jasonderulo',
    country: 'United States',
    knownFor: 'Viral dance challenges, studio music teasers, and oversized food skits',
    contentStyle:
      'High-production music clips and lighthearted comedy skits built around catchy vocal hooks and synchronized choreography.',
    postingTopics: ['Pop Music Clips', 'Dance Challenges', 'Comedy Skits', 'Studio Previews'],
    highlights: [
      'Choreographed dance routines set to chart singles and upcoming studio releases.',
      'Comedic lifestyle videos and celebratory oversized dessert cooking skits.',
      'Behind-the-scenes tour footage, vocal warmups, and creator collaboration clips.',
    ],
  },
  {
    username: 'kallmekris',
    displayName: 'Kris Collins (Kallmekris)',
    entityType: 'person',
    category: 'Comedy & Entertainment',
    categorySlug: 'comedy',
    followers: '51.2M',
    followerCount: 51200000,
    likes: '2.4B',
    heartCount: 2400000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Canadian comedy creator famous for multi-character family skits and relatable humor.',
    verified: true,
    avatar: '/api/avatar?username=kallmekris',
    country: 'Canada',
    knownFor: 'Multi-character comedy skits portraying family members and recurring personas',
    contentStyle:
      'Quick costume and wig switches paired with snappy dialogue cuts between distinct personas played by one actor.',
    postingTopics: ['Character Comedy', 'Family Skits', 'Relatable Humor', 'Acting Shorts'],
    highlights: [
      'Scripted comedy dialogues featuring recurring characters with distinct voices and quirks.',
      'Relatable everyday scenarios covering sibling banter, retail moments, and childhood memories.',
      'Storytelling clips and reaction humor filmed in crisp indoor lighting.',
    ],
  },

  // Food & Cooking
  {
    username: 'cznburak',
    displayName: 'Burak Özdemir (CznBurak)',
    entityType: 'person',
    category: 'Food & Cooking',
    categorySlug: 'food-cooking',
    followers: '75.2M',
    followerCount: 75200000,
    likes: '1.5B',
    heartCount: 1500000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Smiley chef preparing giant kebabs, burgers, and Turkish feasts with a constant smile.',
    verified: true,
    avatar: '/api/avatar?username=cznburak',
    country: 'Turkey',
    knownFor: 'Oversized Turkish feast preparation while smiling directly into the camera',
    contentStyle:
      'Steady eye-contact framing paired with rhythmic knife work, open-fire grilling, and dramatic dish reveals.',
    postingTopics: ['Turkish Cuisine', 'Oversized Dishes', 'Open-Fire Grilling', 'Culinary Showmanship'],
    highlights: [
      'Large-scale traditional kebabs, stuffed dishes, and brick-oven breads cooked outdoors.',
      'Signature high-speed chopping sequences and camera-gaze plating.',
      'Community meal preparation clips and warm hospitality moments.',
    ],
  },
  {
    username: 'bayashi.tiktok',
    displayName: 'Bayashi',
    entityType: 'person',
    category: 'Food & Cooking',
    categorySlug: 'food-cooking',
    followers: '54.8M',
    followerCount: 54800000,
    likes: '1.6B',
    heartCount: 1600000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'ASMR fast-paced cooking tutorials featuring deep-fried cheeses, meats, and delicious comfort food.',
    verified: true,
    avatar: '/api/avatar?username=bayashi.tiktok',
    country: 'Japan',
    knownFor: 'High-tempo ASMR cooking clips featuring crispy fried cheese and comfort food',
    contentStyle:
      'Close-up overhead kitchen shots with amplified sizzle audio, rapid jump cuts, and zero spoken narration.',
    postingTopics: ['ASMR Cooking', 'Crispy Recipes', 'Cheese Dishes', 'Late-Night Snacks'],
    highlights: [
      'Crunchy, cheese-filled comfort food tutorials driven by crisp kitchen sound effects.',
      'Fast step-by-step preparation clips focusing on batter, texture, and golden frying.',
      'Signature cross-section cheese pulls and taste-test endings in natural kitchen lighting.',
    ],
  },
  {
    username: 'gordonramsayofficial',
    displayName: 'Gordon Ramsay',
    entityType: 'person',
    category: 'Food & Cooking',
    categorySlug: 'food-cooking',
    followers: '40.6M',
    followerCount: 40600000,
    likes: '620M',
    heartCount: 620000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Always judging your cooking. Multi-Michelin starred chef and TV personality.',
    verified: true,
    avatar: '/api/avatar?username=gordonramsayofficial',
    country: 'United Kingdom',
    knownFor: 'Candid duets critiquing home cooks alongside sharp culinary technique shorts',
    contentStyle:
      'Split-screen reaction duets paired with fast-cut kitchen demonstrations and candid chef commentary.',
    postingTopics: ['Recipe Critiques', 'Chef Duets', 'Cooking Technique', 'Kitchen Humor'],
    highlights: [
      'Split-screen reactions reviewing inventive, unusual, or chaotic home-cooked recipes.',
      'Concise knife-skill demonstrations, steak searing guides, and restaurant-style plating.',
      'Family kitchen moments and behind-the-scenes clips from culinary television sets.',
    ],
  },
  {
    username: 'albert_cancook',
    displayName: 'Albert Niazhvinski (Albert Cancook)',
    entityType: 'person',
    category: 'Food & Cooking',
    categorySlug: 'food-cooking',
    followers: '15.8M',
    followerCount: 15800000,
    likes: '380M',
    heartCount: 380000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Fast-cut culinary creator turning iconic movie dishes and restaurant classics into home recipes.',
    verified: true,
    avatar: '/api/avatar?username=albert_cancook',
    country: 'United States',
    knownFor: 'Recreating iconic film and animation dishes with rapid-fire culinary edits',
    contentStyle:
      'Kinetic whip-pan transitions, rhythmic chopping beats, and tight close-ups linking screen clips to home cooking.',
    postingTopics: ['Movie Recipes', 'Fast-Cut Cooking', 'Comfort Classics', 'Sauce Craft'],
    highlights: [
      'Screen-inspired recreations of famous meals from animated films, series, and games.',
      'Energetic transition-driven recipe videos showing marinades, doughs, and pan sauces.',
      'Playful taste-test finales pairing homemade comfort food with clean restaurant plating.',
    ],
  },
  {
    username: 'the_pastaqueen',
    displayName: 'Nadia Caterina Munno (The Pasta Queen)',
    entityType: 'person',
    category: 'Food & Cooking',
    categorySlug: 'food-cooking',
    followers: '3.6M',
    followerCount: 3600000,
    likes: '64M',
    heartCount: 64000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Italian cookbook author sharing authentic pasta recipes, sauces, and dramatic Mediterranean cooking.',
    verified: true,
    avatar: '/api/avatar?username=the_pastaqueen',
    country: 'Italy',
    knownFor: 'Theatrical Italian pasta tutorials and regional Mediterranean sauce recipes',
    contentStyle:
      'Expressive spoken storytelling blended with sunlit overhead pasta-making shots and dramatic plating.',
    postingTopics: ['Italian Pasta', 'Traditional Sauces', 'Mediterranean Cooking', 'Food Storytelling'],
    highlights: [
      'Step-by-step handmade pasta shapes, glossy emulsions, and classic Italian sauces.',
      'Ingredient spotlights highlighting olive oil, San Marzano tomatoes, and aged cheeses.',
      'Warm storytelling connecting family traditions and regional Italian history to each dish.',
    ],
  },
  {
    username: 'joshuaweissman',
    displayName: 'Joshua Weissman',
    entityType: 'person',
    category: 'Food & Cooking',
    categorySlug: 'food-cooking',
    followers: '9.4M',
    followerCount: 9400000,
    likes: '240M',
    heartCount: 240000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Chef and cookbook author making gourmet "But Better" versions of popular fast food classics.',
    verified: true,
    avatar: '/api/avatar?username=joshuaweissman',
    country: 'United States',
    knownFor: '"But Better" homemade upgrades of popular fast-food menu items',
    contentStyle:
      'Crisp studio kitchen cinematography with snappy B-roll inserts, witty captions, and side-by-side taste comparisons.',
    postingTopics: ['Homemade Fast Food', 'Baking & Bread', 'Culinary Technique', 'Recipe Comparisons'],
    highlights: [
      'From-scratch recreations of drive-thru burgers, crispy chicken, and bakery pastries.',
      'Accessible explanations of dough hydration, fermentation, and pan browning.',
      'Ingredient breakdowns comparing packaged staples against fresh homemade versions.',
    ],
  },

  // Tech & AI
  {
    username: 'mkbhd',
    displayName: 'Marques Brownlee (MKBHD)',
    entityType: 'person',
    category: 'Tech & AI',
    categorySlug: 'tech-ai',
    followers: '3.8M',
    followerCount: 3800000,
    likes: '68M',
    heartCount: 68000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Crisp tech reviews, smartphone blind camera tests, and deep dives into the future of technology.',
    verified: true,
    avatar: '/api/avatar?username=mkbhd',
    country: 'United States',
    knownFor: 'Clean studio hardware reviews and smartphone blind camera comparisons',
    contentStyle:
      'Color-graded 4K studio framing, smooth gimbal pans, and measured analytical commentary on consumer hardware.',
    postingTopics: ['Smartphone Reviews', 'Camera Comparisons', 'Electric Vehicles', 'Industrial Design'],
    highlights: [
      'Concise impressions of flagship phones, laptops, headphones, and studio displays.',
      'Side-by-side low-light and portrait camera tests evaluating color accuracy and detail.',
      'First-look clips covering electric vehicle cabins, software updates, and concept hardware.',
    ],
  },
  {
    username: 'mrwhosetheboss',
    displayName: 'Arun Maini (Mrwhosetheboss)',
    entityType: 'person',
    category: 'Tech & AI',
    categorySlug: 'tech-ai',
    followers: '3.1M',
    followerCount: 3100000,
    likes: '59M',
    heartCount: 59000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'UK-based technology reviewer testing smartphones, weird gadgets, and next-gen AI hardware.',
    verified: true,
    avatar: '/api/avatar?username=mrwhosetheboss',
    country: 'United Kingdom',
    knownFor: 'Visual gadget roundups, unusual tech inventions, and smartphone battery tests',
    contentStyle:
      'High-contrast studio sets with animated graphics, fast visual hooks, and side-by-side device stress testing.',
    postingTopics: ['Gadget Roundups', 'Smartphone Testing', 'Future Hardware', 'Camera Showdowns'],
    highlights: [
      'Short breakdowns of unusual consumer electronics, pocket gadgets, and desk tools.',
      'Head-to-head smartphone battery drain, display brightness, and speed tests.',
      'Clear walkthroughs of mobile processors, foldable screens, and on-device AI tools.',
    ],
  },
  {
    username: 'supersaf',
    displayName: 'Safwan Ahmedmia (SuperSaf)',
    entityType: 'person',
    category: 'Tech & AI',
    categorySlug: 'tech-ai',
    followers: '1.2M',
    followerCount: 1200000,
    likes: '21M',
    heartCount: 21000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Smartphone camera comparisons, unboxings, and consumer gadget insights.',
    verified: true,
    avatar: '/api/avatar?username=supersaf',
    country: 'United Kingdom',
    knownFor: 'Practical smartphone camera face-offs and straightforward unboxing clips',
    contentStyle:
      'Direct-to-camera presenter framing supported by side-by-side photo samples and clear specification callouts.',
    postingTopics: ['Camera Face-Offs', 'Phone Unboxings', 'Mobile Photography', 'Consumer Tech'],
    highlights: [
      'Real-world camera comparisons checking optical zoom, skin tones, and video stability.',
      'First-day unboxing clips showing box accessories, finishes, and in-hand ergonomics.',
      'Practical buying takeaways for flagship phones, smartwatches, and wireless earbuds.',
    ],
  },
  {
    username: 'ijustine',
    displayName: 'Justine Ezarik (iJustine)',
    entityType: 'person',
    category: 'Tech & AI',
    categorySlug: 'tech-ai',
    followers: '1.4M',
    followerCount: 1400000,
    likes: '28M',
    heartCount: 28000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Tech creator covering Apple releases, studio gear, gaming setups, and electric vehicles.',
    verified: true,
    avatar: '/api/avatar?username=ijustine',
    country: 'United States',
    knownFor: 'Energetic Apple hardware unboxings, creator desk tours, and EV road tests',
    contentStyle:
      'Bright studio lighting, upbeat handheld reactions, and approachable hands-on walkthroughs of new consumer gear.',
    postingTopics: ['Apple Ecosystem', 'Creator Desk Gear', 'Editing Setups', 'Tech Lifestyle'],
    highlights: [
      'Hands-on unboxings of new iPhones, Macs, tablets, and studio audio gear.',
      'Behind-the-scenes glimpses of multi-camera editing desks and cable organization.',
      'Approachable walkthroughs of software updates and mobile creator accessories.',
    ],
  },
  {
    username: 'linustech',
    displayName: 'Linus Tech Tips',
    entityType: 'organization',
    category: 'Tech & AI',
    categorySlug: 'tech-ai',
    followers: '2.4M',
    followerCount: 2400000,
    likes: '45M',
    heartCount: 45000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'PC hardware builds, server experiments, and consumer electronics explainers.',
    verified: true,
    avatar: '/api/avatar?username=linustech',
    country: 'Canada',
    knownFor: 'Custom PC hardware builds, server experiments, and tech teardown shorts',
    contentStyle:
      'Workshop bench camera angles with fast technical narration, component close-ups, and benchmark overlays.',
    postingTopics: ['Custom PC Builds', 'Hardware Teardowns', 'Server Setups', 'Gaming Hardware'],
    highlights: [
      'Short looks at water-cooled PC builds, graphics cards, and vintage hardware rescues.',
      'Lab tests measuring cooling thermals, monitor refresh rates, and NVMe storage speeds.',
      'Lighthearted workshop bloopers and quick hardware troubleshooting tips for builders.',
    ],
  },

  // Gaming & Esports
  {
    username: 'ninja',
    displayName: 'Tyler Blevins (Ninja)',
    entityType: 'person',
    category: 'Gaming & Esports',
    categorySlug: 'gaming',
    followers: '19.2M',
    followerCount: 19200000,
    likes: '180M',
    heartCount: 180000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'World famous gaming streamer, competitive battle royale pioneer, and content creator.',
    verified: true,
    avatar: '/api/avatar?username=ninja',
    country: 'United States',
    knownFor: 'High-elimination battle royale highlights and energetic live stream reactions',
    contentStyle:
      'Webcam picture-in-picture overlays set above crisp 60fps gameplay footage and reactive voice comms.',
    postingTopics: ['Battle Royale', 'Stream Highlights', 'Competitive Aim', 'Gaming Commentary'],
    highlights: [
      'Clutch end-game eliminations and rapid-build sequences captured from live broadcasts.',
      'Comedic squad banter, unexpected in-game moments, and viewer Q&A clips.',
      'Reactions to seasonal map updates, weapon changes, and tournament highlights.',
    ],
  },
  {
    username: 'pokimane',
    displayName: 'Imane Anys (Pokimane)',
    entityType: 'person',
    category: 'Gaming & Esports',
    categorySlug: 'gaming',
    followers: '6.7M',
    followerCount: 6700000,
    likes: '85M',
    heartCount: 85000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Gaming enthusiast, variety streamer, and co-founder of RTS talent agency.',
    verified: true,
    avatar: '/api/avatar?username=pokimane',
    country: 'Canada',
    knownFor: 'Variety stream highlights, candid creator commentary, and cozy gaming chats',
    contentStyle:
      'Clean webcam framing paired with expressive subtitles, upbeat reaction cuts, and gameplay snippets.',
    postingTopics: ['Variety Gaming', 'Stream Moments', 'Creator Life', 'Co-Op Banter'],
    highlights: [
      'Funny co-op mishaps and competitive match reactions from multi-game live streams.',
      'Relaxed studio vlogs covering streaming desks, podcast clips, and travel.',
      'Interactive chats responding to fan questions and trending gaming topics.',
    ],
  },
  {
    username: 'timthetatman',
    displayName: 'TimTheTatman',
    entityType: 'person',
    category: 'Gaming & Esports',
    categorySlug: 'gaming',
    followers: '4.3M',
    followerCount: 4300000,
    likes: '72M',
    heartCount: 72000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Variety FPS streamer sharing funny squad highlights and live reaction moments.',
    verified: true,
    avatar: '/api/avatar?username=timthetatman',
    country: 'United States',
    knownFor: 'Humorous FPS squad banter and spectating dramatic multiplayer matches',
    contentStyle:
      'Expressive webcam reactions paired with bold subtitles and high-energy comical stream moments.',
    postingTopics: ['FPS Gameplay', 'Squad Banter', 'Match Spectating', 'Live Reactions'],
    highlights: [
      'Lighthearted multiplayer moments where chaotic squad plans go sideways.',
      'Live spectating commentary breaking down wild player loadouts and risky drops.',
      'Family-friendly gaming stories and off-stream lifestyle clips.',
    ],
  },
  {
    username: 'sypherpk',
    displayName: 'Ali Hassan (SypherPK)',
    entityType: 'person',
    category: 'Gaming & Esports',
    categorySlug: 'gaming',
    followers: '7.5M',
    followerCount: 7500000,
    likes: '140M',
    heartCount: 140000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Competitive Fortnite creator sharing map updates, tournament tips, and gameplay breakdowns.',
    verified: true,
    avatar: '/api/avatar?username=sypherpk',
    country: 'United States',
    knownFor: 'Tactical Fortnite map breakdowns, trap plays, and competitive strategy clips',
    contentStyle:
      'Annotated gameplay replays with crisp voiceover explanations, zoomed-in HUD cues, and clean facecam framing.',
    postingTopics: ['Fortnite Strategy', 'Map Secrets', 'Tournament Clips', 'Loadout Guides'],
    highlights: [
      'Rapid explanations of seasonal map changes, vault locations, and weapon adjustments.',
      'Creative build fights and trick-shot eliminations from ranked multiplayer matches.',
      'Concise strategy tips helping players improve storm rotation and positioning.',
    ],
  },
  {
    username: 'tfue',
    displayName: 'Turner Tenney (Tfue)',
    entityType: 'person',
    category: 'Gaming & Esports',
    categorySlug: 'gaming',
    followers: '7.9M',
    followerCount: 7900000,
    likes: '95M',
    heartCount: 95000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Esports veteran known for high-skill shooter gameplay and speedrun clips.',
    verified: true,
    avatar: '/api/avatar?username=tfue',
    country: 'United States',
    knownFor: 'High-precision shooter mechanics, speedrun clips, and outdoor adventure',
    contentStyle:
      'Raw high-frame-rate gameplay highlights mixed with unscripted outdoor and fitness footage.',
    postingTopics: ['Precision Aim', 'Speedruns', 'Competitive Shooters', 'Outdoor Clips'],
    highlights: [
      'Sharp long-range shots, rapid movement techniques, and tournament highlight reels.',
      'Focused speedrun attempts and mechanical skill showcases across popular shooters.',
      'Casual lifestyle updates featuring outdoor sports, boating, and training clips.',
    ],
  },

  // Fitness & Sports
  {
    username: 'demibagby',
    displayName: 'Demi Bagby',
    entityType: 'person',
    category: 'Fitness & Sports',
    categorySlug: 'fitness-sports',
    followers: '14.5M',
    followerCount: 14500000,
    likes: '340M',
    heartCount: 340000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Crossfit athlete, stunt enthusiast, and calisthenics adventurer spreading positive energy.',
    verified: true,
    avatar: '/api/avatar?username=demibagby',
    country: 'United States',
    knownFor: 'Acrobatic outdoor stunts, CrossFit challenges, and upbeat mobility feats',
    contentStyle:
      'Dynamic wide-angle outdoor shots capturing flips, handstands, and strength stunts in natural sunlight.',
    postingTopics: ['Acrobatic Stunts', 'CrossFit Conditioning', 'Calisthenics', 'Outdoor Fitness'],
    highlights: [
      'Athletic backflips, beach tumbling passes, and creative partner balance challenges.',
      'High-energy functional fitness circuits filmed on tracks, beaches, and turf fields.',
      'Positive motivational clips showing progression on complex gymnastic skills.',
    ],
  },
  {
    username: 'leanbeefpatty',
    displayName: 'Patty (LeanBeefPatty)',
    entityType: 'person',
    category: 'Fitness & Sports',
    categorySlug: 'fitness-sports',
    followers: '8.2M',
    followerCount: 8200000,
    likes: '215M',
    heartCount: 215000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Strength athlete and fitness creator mixing gym training tips with lighthearted humor.',
    verified: true,
    avatar: '/api/avatar?username=leanbeefpatty',
    country: 'United States',
    knownFor: 'Strength training tutorials blended with deadpan gym humor and playful edits',
    contentStyle:
      'Playful gym-floor camera angles, punchy meme captions, and clear form cues on compound lifts.',
    postingTopics: ['Strength Training', 'Gym Humor', 'Upper-Body Workouts', 'Mobility Form'],
    highlights: [
      'Clear exercise form demonstrations covering pull-ups, rows, and shoulder stability.',
      'Relatable gym humor poking fun at daily training habits and workout recovery.',
      'Balanced strength and flexibility routines filmed in everyday commercial gyms.',
    ],
  },
  {
    username: 'chris_heria',
    displayName: 'Chris Heria',
    entityType: 'person',
    category: 'Fitness & Sports',
    categorySlug: 'fitness-sports',
    followers: '3.4M',
    followerCount: 3400000,
    likes: '42M',
    heartCount: 42000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Calisthenics coach sharing bodyweight workouts, handstand progressions, and home routines.',
    verified: true,
    avatar: '/api/avatar?username=chris_heria',
    country: 'United States',
    knownFor: 'Structured bodyweight calisthenics progressions and street-workout routines',
    contentStyle:
      'Clean outdoor park cinematography with timer overlays, rep counters, and slow-motion skill breakdowns.',
    postingTopics: ['Calisthenics', 'Handstand Progressions', 'Home Workouts', 'Core Conditioning'],
    highlights: [
      'Follow-along bodyweight routines requiring zero gym equipment for chest, core, and arms.',
      'Step-by-step skill tutorials for muscle-ups, planches, and handstand balance.',
      'Timed circuit challenges built for beginners through experienced street athletes.',
    ],
  },
  {
    username: 'hybridcalisthenics',
    displayName: 'Hampton (Hybrid Calisthenics)',
    entityType: 'person',
    category: 'Fitness & Sports',
    categorySlug: 'fitness-sports',
    followers: '5.1M',
    followerCount: 5100000,
    likes: '110M',
    heartCount: 110000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Encouraging, beginner-friendly bodyweight fitness and mobility guides for every age.',
    verified: true,
    avatar: '/api/avatar?username=hybridcalisthenics',
    country: 'United States',
    knownFor: 'Gentle, beginner-accessible bodyweight exercise regressions for every fitness level',
    contentStyle:
      'Calm, encouraging direct-to-camera coaching with clear side-view demonstrations of scalable variations.',
    postingTopics: ['Beginner Fitness', 'Bodyweight Regressions', 'Joint Mobility', 'Positive Coaching'],
    highlights: [
      'Step-by-step progressions moving from wall pushups to full-range bodyweight strength.',
      'Practical stretching and posture drills tailored for desk workers and newcomers.',
      'Encouraging fitness reminders emphasizing consistency, rest, and pain-free movement.',
    ],
  },
  {
    username: 'cbum',
    displayName: 'Chris Bumstead (CBum)',
    entityType: 'person',
    category: 'Fitness & Sports',
    categorySlug: 'fitness-sports',
    followers: '9.8M',
    followerCount: 9800000,
    likes: '165M',
    heartCount: 165000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Classic Physique champion sharing bodybuilding training splits, mindset, and prep clips.',
    verified: true,
    avatar: '/api/avatar?username=cbum',
    country: 'Canada',
    knownFor: 'Classic Physique bodybuilding training splits and focused gym motivation',
    contentStyle:
      'Cinematic dark-lit gym footage paired with reflective voiceovers and controlled hypertrophy lift sets.',
    postingTopics: ['Bodybuilding', 'Hypertrophy Splits', 'Contest Prep', 'Training Mindset'],
    highlights: [
      'Focused heavy-compound and isolation workout clips from classic bodybuilding prep.',
      'Straightforward commentary on training discipline, nutrition consistency, and recovery.',
      'Stage posing clips and behind-the-scenes gym sessions.',
    ],
  },

  // Dance & Music
  {
    username: 'charlidamelio',
    displayName: 'Charli D’Amelio',
    entityType: 'person',
    category: 'Dance & Music',
    categorySlug: 'dance-music',
    followers: '155.4M',
    followerCount: 155400000,
    likes: '11.6B',
    heartCount: 11600000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'All smiles here :) Viral dancer, creator, and entrepreneur from Connecticut.',
    verified: true,
    avatar: '/api/avatar?username=charlidamelio',
    country: 'United States',
    knownFor: 'Signature upbeat dance trends and synchronized choreography shorts',
    contentStyle:
      'Natural indoor framing, crisp beat-matched movement, and smooth choreography transitions.',
    postingTopics: ['TikTok Dance Trends', 'Choreography', 'Music Collaborations', 'Lifestyle Clips'],
    highlights: [
      'Clean, rhythm-focused dance routines set to trending pop and hip-hop audio tracks.',
      'Duet and group choreography clips filmed with friends and fellow dancers.',
      'Casual lifestyle updates, rehearsal snippets, and behind-the-scenes event moments.',
    ],
  },
  {
    username: 'bellapoarch',
    displayName: 'Bella Poarch',
    entityType: 'person',
    category: 'Dance & Music',
    categorySlug: 'dance-music',
    followers: '94.1M',
    followerCount: 94100000,
    likes: '2.3B',
    heartCount: 2300000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Navy veteran, singer, and creator of the most liked video in TikTok history (M to the B).',
    verified: true,
    avatar: '/api/avatar?username=bellapoarch',
    country: 'United States',
    knownFor: 'Expressive facial-sync music videos and stylized pop single previews',
    contentStyle:
      'Centered close-up camera stabilization with precise beat-locked facial expressions and bold pop aesthetics.',
    postingTopics: ['Lip-Sync Shorts', 'Pop Music Releases', 'Visual Aesthetics', 'Gaming & Cosplay'],
    highlights: [
      'Close-up beat-sync performances highlighting expressive timing and camera stabilization.',
      'Teasers and official choreography snippets for her original pop singles.',
      'Stylized fashion looks, cosplay themes, and collaborative creator clips.',
    ],
  },
  {
    username: 'addisonre',
    displayName: 'Addison Rae',
    entityType: 'person',
    category: 'Dance & Music',
    categorySlug: 'dance-music',
    followers: '88.5M',
    followerCount: 88500000,
    likes: '5.9B',
    heartCount: 5900000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Pop singer, actress, and dance icon from Louisiana.',
    verified: true,
    avatar: '/api/avatar?username=addisonre',
    country: 'United States',
    knownFor: 'High-energy dance collaborations, pop music teasers, and red-carpet styling',
    contentStyle:
      'Brightly lit full-body dance framing mixed with candid backstage lifestyle and studio clips.',
    postingTopics: ['Dance Routines', 'Pop Singles', 'Fashion Styling', 'Backstage Vlogs'],
    highlights: [
      'Synchronized choreographies set to viral pop songs and original releases.',
      'Behind-the-scenes glimpses from music video sets, studio sessions, and premieres.',
      'Outfit transitions and lighthearted lifestyle moments with friends.',
    ],
  },
  {
    username: 'dixiedamelio',
    displayName: 'Dixie D’Amelio',
    entityType: 'person',
    category: 'Dance & Music',
    categorySlug: 'dance-music',
    followers: '55.8M',
    followerCount: 55800000,
    likes: '3.3B',
    heartCount: 3300000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Singer and digital creator sharing behind-the-scenes studio clips and music releases.',
    verified: true,
    avatar: '/api/avatar?username=dixiedamelio',
    country: 'United States',
    knownFor: 'Studio vocal sessions, live performance clips, and candid sister banter',
    contentStyle:
      'Casual handheld framing alternating between recording-booth teasers and relaxed daily vlogs.',
    postingTopics: ['Pop Vocals', 'Studio Sessions', 'Tour Clips', 'Daily Vlogs'],
    highlights: [
      'Acoustic previews, vocal harmonies, and behind-the-scenes recording studio moments.',
      'Lighthearted family skits and candid everyday lifestyle videos.',
      'Event styling clips and live concert rehearsal footage.',
    ],
  },
  {
    username: 'michael.le',
    displayName: 'Michael Le (JustMaiko)',
    entityType: 'person',
    category: 'Dance & Music',
    categorySlug: 'dance-music',
    followers: '51.4M',
    followerCount: 51400000,
    likes: '1.5B',
    heartCount: 1500000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Choreographer and dancer known for escalator routines and synchronized group trends.',
    verified: true,
    avatar: '/api/avatar?username=michael.le',
    country: 'United States',
    knownFor: 'Synchronized escalator choreography and dynamic street-dance transitions',
    contentStyle:
      'Smooth tracking camera movements, creative public-space blocking, and sharp footwork sync edits.',
    postingTopics: ['Street Dance', 'Group Choreography', 'Camera Tracking', 'Family Dance'],
    highlights: [
      'Synchronized dance routines performed with tight crew timing in creative public locations.',
      'Dynamic one-take camera-panning choreography featuring smooth tempo changes.',
      'Playful dance collaborations with younger family members and touring dancers.',
    ],
  },

  // Beauty & Fashion
  {
    username: 'mikaylanogueira',
    displayName: 'Mikayla Nogueira',
    entityType: 'person',
    category: 'Beauty & Fashion',
    categorySlug: 'beauty-fashion',
    followers: '15.9M',
    followerCount: 15900000,
    likes: '1.4B',
    heartCount: 1400000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Makeup artist sharing detailed product reviews, glam transformations, and foundation tests.',
    verified: true,
    avatar: '/api/avatar?username=mikaylanogueira',
    country: 'United States',
    knownFor: 'Detailed foundation wear tests and dramatic glam makeup transformations',
    contentStyle:
      'Close-up ring-lit beauty framing showing bare skin texture alongside fast-paced product application.',
    postingTopics: ['Makeup Reviews', 'Wear Tests', 'Glam Looks', 'Cosmetics Comparisons'],
    highlights: [
      'Close-up product trials testing coverage, blendability, and all-day wear performance.',
      'Bold eyeshadow tutorials, lip combinations, and full-face editorial glam.',
      'Enthusiastic first impressions comparing drugstore and luxury beauty launches.',
    ],
  },
  {
    username: 'jamescharles',
    displayName: 'James Charles',
    entityType: 'person',
    category: 'Beauty & Fashion',
    categorySlug: 'beauty-fashion',
    followers: '38.7M',
    followerCount: 38700000,
    likes: '1.1B',
    heartCount: 1100000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Beauty creator known for editorial eyeshadow looks, transitions, and cosmetics tutorials.',
    verified: true,
    avatar: '/api/avatar?username=jamescharles',
    country: 'United States',
    knownFor: 'Editorial eyeshadow art and sharp transition beauty transformations',
    contentStyle:
      'High-saturation studio lighting with brush-swipe transitions revealing intricate graphic makeup looks.',
    postingTopics: ['Editorial Makeup', 'Beauty Transitions', 'Color Theory', 'Product Trials'],
    highlights: [
      'Creative graphic eyeliner, colorful cut-crease tutorials, and full-glam transitions.',
      'Timed makeup challenges testing precision and color blending under constraints.',
      'Candid cosmetics reviews and special-effects face art.',
    ],
  },
  {
    username: 'hyram',
    displayName: 'Hyram Yarbro',
    entityType: 'person',
    category: 'Beauty & Fashion',
    categorySlug: 'beauty-fashion',
    followers: '6.1M',
    followerCount: 6100000,
    likes: '280M',
    heartCount: 280000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Skincare specialist breaking down ingredient lists and affordable daily routines.',
    verified: true,
    avatar: '/api/avatar?username=hyram',
    country: 'United States',
    knownFor: 'Accessible skincare ingredient breakdowns and gentle routine evaluations',
    contentStyle:
      'Clean direct-to-camera educational commentary paired with ingredient label overlays and reaction stitches.',
    postingTopics: ['Skincare Ingredients', 'Routine Reviews', 'Sunscreen Tips', 'Budget Skincare'],
    highlights: [
      'Plain-language explanations of active ingredients including niacinamide, salicylic acid, and retinoids.',
      'Constructive reactions evaluating daily skincare routines shared by viewers and guests.',
      'Practical tips for building affordable, gentle cleansing and daily SPF habits.',
    ],
  },
  {
    username: 'abbyroberts',
    displayName: 'Abby Roberts',
    entityType: 'person',
    category: 'Beauty & Fashion',
    categorySlug: 'beauty-fashion',
    followers: '16.8M',
    followerCount: 16800000,
    likes: '1.3B',
    heartCount: 1300000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'UK makeup artist famous for optical illusion face paint and creative transformation videos.',
    verified: true,
    avatar: '/api/avatar?username=abbyroberts',
    country: 'United Kingdom',
    knownFor: 'Optical illusion face painting and theatrical character transformations',
    contentStyle:
      'Time-lapse brushwork transitions synced to dramatic audio drops revealing intricate full-face body art.',
    postingTopics: ['Illusion Face Paint', 'SFX Makeup', 'Creative Transitions', 'Pop Art Looks'],
    highlights: [
      'Hyper-detailed 3D optical illusions painted directly onto the face and neck.',
      'Multi-hour special-effects transformations condensed into punchy 30-second reveals.',
      'Behind-the-scenes brush techniques showing shading, highlights, and pigment layering.',
    ],
  },
  {
    username: 'wisdomkaye',
    displayName: 'Wisdom Kaye',
    entityType: 'person',
    category: 'Beauty & Fashion',
    categorySlug: 'beauty-fashion',
    followers: '11.4M',
    followerCount: 11400000,
    likes: '420M',
    heartCount: 420000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Fashion model and stylist creating high-fashion outfit challenges and runway aesthetics.',
    verified: true,
    avatar: '/api/avatar?username=wisdomkaye',
    country: 'United States',
    knownFor: 'High-fashion editorial styling challenges inspired by characters and themes',
    contentStyle:
      'Crisp full-length mirror and studio framing with rhythmic pose cuts showcasing layered textures and silhouettes.',
    postingTopics: ['High-Fashion Styling', 'Outfit Challenges', 'Color Palettes', 'Runway Aesthetics'],
    highlights: [
      'Creative wardrobe challenges translating fictional characters or themes into runway outfits.',
      'Visual breakdowns of proportion, tailoring, layering, and statement accessories.',
      'Editorial street-style transitions shot with clean studio lighting and sharp framing.',
    ],
  },

  // Education & Science
  {
    username: 'hankgreen',
    displayName: 'Hank Green',
    entityType: 'person',
    category: 'Education & Science',
    categorySlug: 'education-science',
    followers: '8.2M',
    followerCount: 8200000,
    likes: '710M',
    heartCount: 710000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Science communicator answering everyday biology, astronomy, and curious internet questions.',
    verified: true,
    avatar: '/api/avatar?username=hankgreen',
    country: 'United States',
    knownFor: 'Curious biology, astronomy, and everyday science Q&A explainers',
    contentStyle:
      'Conversational green-screen commentary layered over scientific diagrams, articles, and viewer comments.',
    postingTopics: ['Biology Facts', 'Astronomy News', 'Science Q&A', 'Everyday Curiosity'],
    highlights: [
      'Clear, jargon-free answers to intriguing viewer questions about nature, space, and biology.',
      'Timely explainers breaking down recent scientific studies and wildlife discoveries.',
      'Green-screen visual aids turning complex concepts into memorable stories.',
    ],
  },
  {
    username: 'markrober',
    displayName: 'Mark Rober',
    entityType: 'person',
    category: 'Education & Science',
    categorySlug: 'education-science',
    followers: '12.6M',
    followerCount: 12600000,
    likes: '190M',
    heartCount: 190000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Former NASA engineer building creative science experiments, obstacle courses, and gadgets.',
    verified: true,
    avatar: '/api/avatar?username=markrober',
    country: 'United States',
    knownFor: 'Engineering builds, backyard obstacle courses, and creative physics demonstrations',
    contentStyle:
      'High-speed slow-motion footage mixed with prototype previews and energetic storytelling narration.',
    postingTopics: ['Engineering Builds', 'Physics Demos', 'Science Experiments', 'Maker Projects'],
    highlights: [
      'Short highlights from backyard engineering builds, trick-shot machines, and physics tests.',
      'Clear visual demonstrations of fluid dynamics, momentum, and mechanical design.',
      'Fun maker challenges inspiring curiosity in engineering and hands-on building.',
    ],
  },
  {
    username: 'nilered',
    displayName: 'Nigel Braun (NileRed)',
    entityType: 'person',
    category: 'Education & Science',
    categorySlug: 'education-science',
    followers: '4.6M',
    followerCount: 4600000,
    likes: '130M',
    heartCount: 130000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Chemistry creator turning everyday materials into surprising compounds in lab experiments.',
    verified: true,
    avatar: '/api/avatar?username=nilered',
    country: 'Canada',
    knownFor: 'Surprising laboratory chemistry transformations turning ordinary items into novel compounds',
    contentStyle:
      'Macro glassware cinematography, calm step-by-step voiceover narration, and vivid color-change reactions.',
    postingTopics: ['Chemistry Experiments', 'Lab Glassware', 'Chemical Reactions', 'Material Science'],
    highlights: [
      'Close-up lab reactions turning household items into crystals, flavors, or polymers.',
      'Measured, safety-minded narration explaining distillations, extractions, and precipitates.',
      'Short previews of multi-week synthesis projects inside a dedicated chemistry lab.',
    ],
  },
  {
    username: 'astro_alexandra',
    displayName: 'Alexandra Doten (Astro Alexandra)',
    entityType: 'person',
    category: 'Education & Science',
    categorySlug: 'education-science',
    followers: '1.9M',
    followerCount: 1900000,
    likes: '62M',
    heartCount: 62000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Space communicator explaining telescope discoveries, planets, and aerospace news.',
    verified: true,
    avatar: '/api/avatar?username=astro_alexandra',
    country: 'United States',
    knownFor: 'Accessible astrophysics explainers covering space telescopes and planetary discoveries',
    contentStyle:
      'Crisp green-screen walks through deep-space imagery paired with clear scale comparisons and calm narration.',
    postingTopics: ['Space Telescopes', 'Planetary Science', 'Astrophysics', 'Aerospace News'],
    highlights: [
      'Guided tours of new space telescope imagery and distant exoplanet discoveries.',
      'Down-to-earth explanations of black holes, orbital mechanics, and rocket launches.',
      'Visual scale comparisons helping viewers picture cosmic distances and star clusters.',
    ],
  },
  {
    username: 'billnye',
    displayName: 'Bill Nye',
    entityType: 'person',
    category: 'Education & Science',
    categorySlug: 'education-science',
    followers: '9.5M',
    followerCount: 9500000,
    likes: '145M',
    heartCount: 145000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Science educator sharing quick physics demonstrations and climate explainers.',
    verified: true,
    avatar: '/api/avatar?username=billnye',
    country: 'United States',
    knownFor: 'Classic hands-on physics demonstrations and practical climate science clips',
    contentStyle:
      'Upbeat tabletop prop experiments mixed with punchy direct-to-camera explanations and signature bow-tie flair.',
    postingTopics: ['Physics Demos', 'Climate Science', 'STEM Education', 'Earth Science'],
    highlights: [
      'Simple tabletop demos illustrating air pressure, inertia, and atmospheric heat.',
      'Quick science myth-busting clips explaining everyday physical phenomena.',
      'Energetic educational reminders aimed at curious learners of every age.',
    ],
  },

  // Travel & Lifestyle
  {
    username: 'nasdaily',
    displayName: 'Nuseir Yassin (Nas Daily)',
    entityType: 'person',
    category: 'Travel & Lifestyle',
    categorySlug: 'travel-adventure',
    followers: '8.7M',
    followerCount: 8700000,
    likes: '185M',
    heartCount: 185000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'One-minute stories highlighting extraordinary people, cultures, and places around the globe.',
    verified: true,
    avatar: '/api/avatar?username=nasdaily',
    country: 'United Arab Emirates',
    knownFor: 'Concise one-minute global stories spotlighting unique cultures and innovators',
    contentStyle:
      'Fast-moving on-location cuts with bold subtitle bars, enthusiastic narration, and aerial scenery shots.',
    postingTopics: ['Global Cultures', 'Human Stories', 'Travel Facts', 'Social Innovation'],
    highlights: [
      'Tight 60-second mini-documentaries exploring local traditions, towns, and inventors worldwide.',
      'On-the-ground travel facts comparing architecture, sustainability, and daily life across regions.',
      'Uplifting interviews with community builders and artists around the globe.',
    ],
  },
  {
    username: 'drewbinsky',
    displayName: 'Drew Binsky',
    entityType: 'person',
    category: 'Travel & Lifestyle',
    categorySlug: 'travel-adventure',
    followers: '2.8M',
    followerCount: 2800000,
    likes: '68M',
    heartCount: 68000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'World traveler documenting every country with cultural stories and local street food guides.',
    verified: true,
    avatar: '/api/avatar?username=drewbinsky',
    country: 'United States',
    knownFor: 'Country-by-country travel diaries, street food tastings, and cultural interviews',
    contentStyle:
      'Handheld documentary-style vlogs filmed in bustling markets, landmarks, and local neighborhoods.',
    postingTopics: ['World Travel', 'Street Food', 'Cultural Guides', 'Travel Logistics'],
    highlights: [
      'Firsthand stories and local interviews from journeys across every recognized country.',
      'Budget travel breakdowns, street-market food tours, and lesser-known historic sites.',
      'Practical cultural etiquette tips for respectful international travel.',
    ],
  },
  {
    username: 'samkolder',
    displayName: 'Sam Kolder',
    entityType: 'person',
    category: 'Travel & Lifestyle',
    categorySlug: 'travel-adventure',
    followers: '1.6M',
    followerCount: 1600000,
    likes: '24M',
    heartCount: 24000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Travel filmmaker creating cinematic drone transitions and nature expedition reels.',
    verified: true,
    avatar: '/api/avatar?username=samkolder',
    country: 'Canada',
    knownFor: 'Cinematic drone sweeps and seamless travel filmmaking transitions',
    contentStyle:
      'Widescreen vertical color grading, speed-ramped drone dives, and ambient sound design.',
    postingTopics: ['Travel Filmmaking', 'Drone Cinematography', 'Nature Expeditions', 'Color Grading'],
    highlights: [
      'Smooth transition reels linking mountain peaks, ocean cliffs, and city skylines.',
      'Behind-the-scenes clips showing FPV drone rigs, camera movement, and editing timelines.',
      'Atmospheric expedition highlights from remote islands, glaciers, and desert canyons.',
    ],
  },
  {
    username: 'yes_theory',
    displayName: 'Yes Theory',
    entityType: 'organization',
    category: 'Travel & Lifestyle',
    categorySlug: 'travel-adventure',
    followers: '4.1M',
    followerCount: 4100000,
    likes: '98M',
    heartCount: 98000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Seek discomfort through spontaneous travel adventures and meeting strangers worldwide.',
    verified: true,
    avatar: '/api/avatar?username=yes_theory',
    country: 'United States',
    knownFor: 'Spontaneous travel challenges built around stepping outside comfort zones',
    contentStyle:
      'Documentary-style handheld storytelling capturing genuine conversations with strangers and bold trips.',
    postingTopics: ['Spontaneous Travel', 'Human Connection', 'Adventure Challenges', 'Global Stories'],
    highlights: [
      'Short stories from last-minute flights, solo adventures, and welcoming local hosts.',
      'Heartwarming street conversations showing kindness and shared curiosity across borders.',
      'Behind-the-scenes reflections from documentary expeditions worldwide.',
    ],
  },
  {
    username: 'lexie.limitless',
    displayName: 'Lexie Alford (Lexie Limitless)',
    entityType: 'person',
    category: 'Travel & Lifestyle',
    categorySlug: 'travel-adventure',
    followers: '1.1M',
    followerCount: 1100000,
    likes: '19M',
    heartCount: 19000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Global explorer sharing solo travel safety tips, itineraries, and road trip adventures.',
    verified: true,
    avatar: '/api/avatar?username=lexie.limitless',
    country: 'United States',
    knownFor: 'Solo travel safety advice, global itineraries, and overland expedition vlogs',
    contentStyle:
      'Informative on-location travel guides pairing scenic B-roll with practical packing and planning tips.',
    postingTopics: ['Solo Travel', 'Travel Safety', 'Itineraries', 'Road Expeditions'],
    highlights: [
      'Actionable planning guides for solo travelers navigating airports, transit, and lodging.',
      'Scenic highlights from cross-continental road trips and coastal drives.',
      'Honest travel reflections covering budgeting, packing light, and visiting remote regions.',
    ],
  },

  // Pets & Animals
  {
    username: 'thatlittlepuff',
    displayName: 'That Little Puff',
    entityType: 'pet',
    category: 'Pets & Animals',
    categorySlug: 'pets-animals',
    followers: '33.6M',
    followerCount: 33600000,
    likes: '650M',
    heartCount: 650000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Adorable cooking and life-hack cat famous for miniature kitchen inventions.',
    verified: true,
    avatar: '/api/avatar?username=thatlittlepuff',
    country: 'United States',
    knownFor: 'Miniature kitchen inventions and clever cooking tricks starring an expressive cat',
    contentStyle:
      'Eye-level tabletop shots framed around a calm cat using custom tiny cooking tools and colorful props.',
    postingTopics: ['Cat Cooking', 'Miniature Gadgets', 'Pet Comedy', 'DIY Crafts'],
    highlights: [
      'Playful miniature recipes and life-hack skits featuring tiny pans, molds, and utensils.',
      'Expressive feline reactions timed seamlessly with snappy kitchen sound effects.',
      'Wholesome, family-friendly pet stories enjoyed by viewers of all ages.',
    ],
  },
  {
    username: 'tuckerbudzyn',
    displayName: 'Tucker Budzyn',
    entityType: 'pet',
    category: 'Pets & Animals',
    categorySlug: 'pets-animals',
    followers: '11.4M',
    followerCount: 11400000,
    likes: '340M',
    heartCount: 340000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Expressive Golden Retriever tasting funny treats and reacting to hilarious challenges.',
    verified: true,
    avatar: '/api/avatar?username=tuckerbudzyn',
    country: 'United States',
    knownFor: 'Dramatic Golden Retriever taste-tests with humorous inner-monologue captions',
    contentStyle:
      'Close-up pet reaction shots paired with rhythmic subtitle narration voicing playful thoughts.',
    postingTopics: ['Golden Retriever', 'Pet Taste Tests', 'Dog Comedy', 'Family Pets'],
    highlights: [
      'Hilarious reaction clips watching a Golden Retriever sample safe fruits, treats, and toys.',
      'Lighthearted obstacle challenges and family moments alongside his puppy sidekick.',
      'Distinctive comedic captions turning subtle ear twitches and side-eyes into mini stories.',
    ],
  },
  {
    username: 'jiffpom',
    displayName: 'Jiffpom',
    entityType: 'pet',
    category: 'Pets & Animals',
    categorySlug: 'pets-animals',
    followers: '20.4M',
    followerCount: 20400000,
    likes: '515M',
    heartCount: 515000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'World famous Pomeranian performing cute tricks, outfits, and seasonal skits.',
    verified: true,
    avatar: '/api/avatar?username=jiffpom',
    country: 'United States',
    knownFor: 'Tiny Pomeranian trick performances, seasonal outfits, and cute lifestyle skits',
    contentStyle:
      'Bright, close-up pet framing highlighting agile bipedal walks, neat spins, and colorful props.',
    postingTopics: ['Pomeranian Tricks', 'Cute Dog Outfits', 'Pet Sketches', 'Feel-Good Clips'],
    highlights: [
      'Impressive dog agility tricks including handstands, spins, and balanced poses.',
      'Seasonal costume reels and playful miniature prop sketches.',
      'Quick feel-good clips highlighting cheerful expressions and gentle pet care.',
    ],
  },
  {
    username: 'itsdougthepug',
    displayName: 'Doug The Pug',
    entityType: 'pet',
    category: 'Pets & Animals',
    categorySlug: 'pets-animals',
    followers: '6.1M',
    followerCount: 6100000,
    likes: '140M',
    heartCount: 140000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'King of Pop Culture pug starring in cozy lifestyle and snack videos.',
    verified: true,
    avatar: '/api/avatar?username=itsdougthepug',
    country: 'United States',
    knownFor: 'Cozy pop-culture pug parodies, nap routines, and snack-loving skits',
    contentStyle:
      'Playful close-up dog portraits set to trending audio tracks and relatable comfort captions.',
    postingTopics: ['Pug Humor', 'Pop-Culture Parodies', 'Cozy Lifestyle', 'Cute Dog Clips'],
    highlights: [
      'Relatable pug reactions to snacks, cozy blankets, and weekend nap schedules.',
      'Lighthearted parodies dressed in fun costumes inspired by music and movies.',
      'Wholesome daily snippets showcasing pug personality and gentle humor.',
    ],
  },
  {
    username: 'nala_cat',
    displayName: 'Nala Cat',
    entityType: 'pet',
    category: 'Pets & Animals',
    categorySlug: 'pets-animals',
    followers: '2.3M',
    followerCount: 2300000,
    likes: '48M',
    heartCount: 48000000,
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    bio: 'Rescue Siamese-tabby mix sharing heartwarming daily moments and cat tips.',
    verified: true,
    avatar: '/api/avatar?username=nala_cat',
    country: 'United States',
    knownFor: 'Wide-eyed rescue cat moments, playful curiosity, and feline care stories',
    contentStyle:
      'Soft indoor lighting with close-up portraits capturing expressive blue eyes and gentle cat antics.',
    postingTopics: ['Rescue Cats', 'Cat Care Tips', 'Cute Felines', 'Adoptable Pets'],
    highlights: [
      'Endearing daily clips celebrating rescue cat adoption and cozy indoor play.',
      'Playful curiosity moments exploring cardboard boxes, toys, and sunbeams.',
      'Gentle reminders supporting animal shelters and responsible pet companionship.',
    ],
  },
];

export function isValidCreatorHandleFormat(username: string): boolean {
  const clean = username.toLowerCase().replace(/^@+/, '').trim();
  if (!clean || !HANDLE_PATTERN.test(clean)) return false;
  if (clean === '.' || clean === '..' || clean.includes('..')) {
    return false;
  }
  return true;
}

export function getCreatorTikTokUrl(username: string): string {
  const clean = username.toLowerCase().replace(/^@+/, '').trim();
  if (!isValidCreatorHandleFormat(clean)) {
    return '';
  }
  return `https://www.tiktok.com/@${clean}`;
}

export function getCreatorByUsername(username: string): CreatorData | undefined {
  const clean = username.toLowerCase().replace(/^@+/, '').trim();
  if (!isValidCreatorHandleFormat(clean)) return undefined;
  return CREATORS.find((c) => c.username.toLowerCase() === clean);
}

export function getCategoryBySlug(slug: string): CategoryData | undefined {
  return CATEGORIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

export function getCreatorsByCategory(categorySlug: string): CreatorData[] {
  return CREATORS.filter((c) => c.categorySlug === categorySlug);
}

export function getRelatedCreators(
  username: string,
  categorySlug?: string,
  limit = 6
): CreatorData[] {
  const clean = username.toLowerCase().replace(/^@+/, '').trim();
  const safeLimit = Math.max(1, limit);

  if (categorySlug) {
    const inCategory = CREATORS.filter((c) => c.categorySlug === categorySlug);
    const currentIndex = inCategory.findIndex(
      (c) => c.username.toLowerCase() === clean
    );
    const peers = inCategory.filter((c) => c.username.toLowerCase() !== clean);

    if (peers.length === 0) {
      return [];
    }

    if (currentIndex > 0 && peers.length > 1) {
      const offset = currentIndex % peers.length;
      const rotated = [...peers.slice(offset), ...peers.slice(0, offset)];
      return rotated.slice(0, safeLimit);
    }

    return peers.slice(0, safeLimit);
  }

  // When no category context exists (e.g., unknown profile lookup), return a
  // multi-category discovery sample instead of repeating one single category.
  const seenCategories = new Set<string>();
  const diverseSample: CreatorData[] = [];

  for (const candidate of CREATORS) {
    if (candidate.username.toLowerCase() === clean) continue;
    if (seenCategories.has(candidate.categorySlug)) continue;
    seenCategories.add(candidate.categorySlug);
    diverseSample.push(candidate);
    if (diverseSample.length >= safeLimit) {
      return diverseSample;
    }
  }

  return diverseSample;
}

export function validateCreatorsDataset(): DatasetValidationResult {
  const errors: string[] = [];
  const categoryMap = new Map<string, CategoryData>();
  const categorySlugSet = new Set<string>();

  for (const cat of CATEGORIES) {
    if (!cat.slug || !/^[a-z0-9-]+$/.test(cat.slug)) {
      errors.push(`Invalid category slug: "${cat.slug}".`);
    }
    if (categorySlugSet.has(cat.slug)) {
      errors.push(`Duplicate category slug: "${cat.slug}".`);
    }
    categorySlugSet.add(cat.slug);
    categoryMap.set(cat.slug, cat);

    if (!cat.name.trim() || !cat.shortDescription.trim() || !cat.seoDescription.trim()) {
      errors.push(`Category "${cat.slug}" has missing title or description fields.`);
    }
    if (!Array.isArray(cat.trendingTags) || cat.trendingTags.length < 2) {
      errors.push(`Category "${cat.slug}" must include at least 2 trending tags.`);
    }
    if (!Array.isArray(cat.faqs) || cat.faqs.length < 2) {
      errors.push(`Category "${cat.slug}" must include at least 2 FAQs.`);
    }
    if (new Set(cat.creatorUsernames).size !== cat.creatorUsernames.length) {
      errors.push(`Category "${cat.slug}" has duplicate creatorUsernames entries.`);
    }
  }

  const seenUsernames = new Set<string>();
  const creatorMap = new Map<string, CreatorData>();

  for (const creator of CREATORS) {
    const normalized = creator.username.toLowerCase();
    if (creator.username !== normalized || !isValidCreatorHandleFormat(creator.username)) {
      errors.push(`Invalid creator username format: "${creator.username}".`);
    }
    if (seenUsernames.has(normalized)) {
      errors.push(`Duplicate creator username: "${creator.username}".`);
    }
    seenUsernames.add(normalized);
    creatorMap.set(normalized, creator);

    if (
      creator.entityType !== 'person' &&
      creator.entityType !== 'organization' &&
      creator.entityType !== 'pet'
    ) {
      errors.push(`Creator "@${creator.username}" has invalid entityType.`);
    }

    if (!SNAPSHOT_DATE_PATTERN.test(creator.snapshotDate)) {
      errors.push(`Creator "@${creator.username}" has invalid snapshotDate.`);
    }

    if (
      !creator.displayName.trim() ||
      !creator.bio.trim() ||
      !creator.knownFor.trim() ||
      !creator.contentStyle.trim() ||
      !creator.country.trim() ||
      !creator.followers.trim() ||
      !creator.likes.trim()
    ) {
      errors.push(`Creator "@${creator.username}" has empty required identity or bio fields.`);
    }

    if (
      !Number.isFinite(creator.followerCount) ||
      creator.followerCount <= 0 ||
      !Number.isFinite(creator.heartCount) ||
      creator.heartCount <= 0
    ) {
      errors.push(`Creator "@${creator.username}" has invalid numeric follower or heart counts.`);
    }

    if (!Array.isArray(creator.postingTopics) || creator.postingTopics.length < 2) {
      errors.push(`Creator "@${creator.username}" must have at least 2 postingTopics.`);
    }
    if (!Array.isArray(creator.highlights) || creator.highlights.length < 2) {
      errors.push(`Creator "@${creator.username}" must have at least 2 highlights.`);
    }

    const cat = categoryMap.get(creator.categorySlug);
    if (!cat) {
      errors.push(
        `Creator "@${creator.username}" references unknown categorySlug "${creator.categorySlug}".`
      );
    } else {
      if (creator.category !== cat.name) {
        errors.push(
          `Creator "@${creator.username}" category name "${creator.category}" does not match "${cat.name}".`
        );
      }
      if (!cat.creatorUsernames.includes(creator.username)) {
        errors.push(
          `Creator "@${creator.username}" is missing from category "${cat.slug}" creatorUsernames.`
        );
      }
    }
  }

  for (const cat of CATEGORIES) {
    for (const handle of cat.creatorUsernames) {
      const record = creatorMap.get(handle.toLowerCase());
      if (!record) {
        errors.push(
          `Category "${cat.slug}" lists unknown creator "@${handle}" in creatorUsernames.`
        );
      } else if (record.categorySlug !== cat.slug) {
        errors.push(
          `Category "${cat.slug}" lists "@${handle}", whose categorySlug is "${record.categorySlug}".`
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}