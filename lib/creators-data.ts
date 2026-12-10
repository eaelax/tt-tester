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
  introduction: string;
  contentFormats: string[];
  discoveryTips: string[];
  relatedCategorySlugs: string[];
  snapshotDate: string;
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
    title: 'Comedy & Entertainment TikTok Creators Directory',
    iconName: 'Laugh',
    shortDescription:
      'Discover public TikTok comedy creators, silent reaction skits, visual illusions, and vocal performers.',
    seoDescription:
      'Discover public comedy TikTok profiles including silent skits, visual illusions, beatboxing, and character sketches without an account.',
    introduction:
      'The Comedy & Entertainment directory brings together public TikTok creators specializing in silent reactions, match-cut visual illusions, multi-character dialogue skits, and vocal percussion. You can filter creators by topic or country, review reference snapshot stats, and open any profile directly in your browser with no TikTok account.',
    contentFormats: [
      'Wordless reaction stitches comparing complicated hacks to simple fixes',
      'Match-cut sleight-of-hand shorts and forced-perspective visual illusions',
      'Single-actor multi-character family and workplace dialogue skits',
      'Studio beatboxing routines and rhythm-driven musical comedy clips',
    ],
    discoveryTips: [
      'Check each creator card topic tags to separate silent visual humor from dialogue-heavy character comedy.',
      'Open an individual profile page to inspect recent public uploads and current follower figures without logging in.',
      'Use the in-category sort selector to order profiles by reference snapshot followers, likes, or alphabetical handle.',
    ],
    relatedCategorySlugs: ['dance-music', 'gaming', 'pets-animals', 'food-cooking'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'What styles of comedy creators are included in this category?',
        answer:
          'This directory covers distinct public comedy formats on TikTok, including silent reaction skits (@khaby.lame), optical illusion editing (@zachking), multi-character acting (@kallmekris), beatboxing (@spencerx), challenge stunts (@mrbeast), and musical comedy (@jasonderulo).',
      },
      {
        question: 'How are comedy creators ordered in this directory?',
        answer:
          'By default, profiles are ordered descending by reference snapshot follower count as of November 28, 2026. You can switch the sort order to snapshot likes or alphabetical name using the explorer controls.',
      },
      {
        question: 'Can I view public comedy TikTok profiles without logging in?',
        answer:
          'Yes. Selecting any creator card opens their profile page on TikProfilesViewer.com, where live public details and recent posts load directly in your browser without a TikTok login.',
      },
    ],
  },
  {
    slug: 'food-cooking',
    name: 'Food & Cooking',
    title: 'Food & Cooking TikTok Creators: Chefs & Recipes',
    iconName: 'Utensils',
    shortDescription:
      'Browse public culinary creators sharing ASMR cooking, quick home recipes, handmade pasta, and chef critiques.',
    seoDescription:
      'Browse public food and cooking TikTok creators sharing ASMR recipes, movie dish recreations, handmade pasta, and open-fire meals.',
    introduction:
      'The Food & Cooking directory indexes public TikTok chefs, cookbook authors, and recipe creators spanning ASMR frying clips, regional Italian pasta, open-fire Turkish grilling, and movie dish recreations. Filter by cooking style or country to find creators whose pacing and ingredients match what you want to watch.',
    contentFormats: [
      'Overhead ASMR cooking sequences focused on crisp textures without spoken narration',
      'Split-screen chef reaction duets critiquing creative home recipes and knife skills',
      'Fast-cut recreations of famous meals from animated films and cinema',
      'From-scratch handmade pasta, dough hydration, and fast-food upgrade tutorials',
    ],
    discoveryTips: [
      'Choose creators tagged with ASMR Cooking or Fast-Cut Cooking when you prefer visual step-by-step preparation over spoken commentary.',
      'Review the Country filter to explore regional culinary traditions from Italy, Japan, Turkey, the UK, and the United States.',
      'Open any profile to verify current public posts and bio links directly in your browser.',
    ],
    relatedCategorySlugs: ['travel-adventure', 'comedy', 'fitness-sports', 'pets-animals'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'Which cooking formats appear most across these Food & Cooking profiles?',
        answer:
          'This niche includes open-fire large-scale grilling (@cznburak), rapid ASMR snack prep (@bayashi.tiktok), chef technique critiques (@gordonramsayofficial), movie-inspired recipes (@albert_cancook), handmade pasta (@the_pastaqueen), and from-scratch fast-food upgrades (@joshuaweissman).',
      },
      {
        question: 'Are the follower and like numbers on recipe creator cards live?',
        answer:
          'Directory cards show curated snapshot metrics from November 28, 2026 so profiles can be compared consistently. Open any individual creator page to request live public counts directly.',
      },
      {
        question: 'Do I need the TikTok app to browse public chef profiles?',
        answer:
          'No. Every creator card links to a browser-based public profile viewer where you can inspect public bios and recent recipe posts without installing the mobile app.',
      },
    ],
  },
  {
    slug: 'tech-ai',
    name: 'Tech & AI',
    title: 'Tech & AI TikTok Creators: Hardware & Camera Profiles',
    iconName: 'Cpu',
    shortDescription:
      'Explore public tech reviewers covering smartphones, blind camera tests, PC builds, and studio setups.',
    seoDescription:
      'Explore public tech TikTok profiles covering smartphone camera tests, custom PC builds, studio gear tours, and practical gadget reviews.',
    introduction:
      'The Tech & AI directory gathers public technology reviewers and hardware builders who publish concise smartphone impressions, blind camera comparisons, unusual gadget roundups, and PC workshop teardowns. Compare creators across the US, UK, and Canada before inspecting their live public uploads.',
    contentFormats: [
      'Side-by-side smartphone camera comparisons testing night mode, zoom, and skin tones',
      'Battery drain, display brightness, and processor stress-test breakdowns',
      'Custom water-cooled PC builds, server experiments, and component teardowns',
      'Unboxing impressions and multi-camera creator desk organization tours',
    ],
    discoveryTips: [
      'Filter by topics like Camera Comparisons or Custom PC Builds to match mobile buyers versus PC hardware enthusiasts.',
      'Compare snapshot metrics alongside verification status to confirm official studio channels.',
      'Pair profile inspection with our Analytics utility to check recent engagement patterns on hardware launches.',
    ],
    relatedCategorySlugs: ['education-science', 'gaming', 'travel-adventure', 'comedy'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'What kind of tech creators are listed in this directory?',
        answer:
          'The Tech & AI category covers smartphone and EV reviewers (@mkbhd), practical camera face-offs (@supersaf), unusual gadget roundups (@mrwhosetheboss), Apple and desk setup coverage (@ijustine), and custom PC hardware channels (@linustech).',
      },
      {
        question: 'How can I verify official tech reviewer handles before sharing links?',
        answer:
          'Check the Verified badge, exact @username spelling, and snapshot country on each card, then open the profile page to review their live bio and recent uploads.',
      },
      {
        question: 'Can I analyze a tech creator engagement rate from public posts?',
        answer:
          'Yes. After discovering a handle here, you can inspect their profile directly or enter their @username into the Profile Analytics tool for recent post metrics.',
      },
    ],
  },
  {
    slug: 'gaming',
    name: 'Gaming & Esports',
    title: 'Gaming & Esports TikTok Creators: Streamers & Clips',
    iconName: 'Gamepad2',
    shortDescription:
      'Browse public gaming creators sharing battle royale clips, FPS squad banter, map guides, and stream highlights.',
    seoDescription:
      'Browse public gaming TikTok accounts featuring battle royale highlights, FPS squad moments, map strategy guides, and variety streams.',
    introduction:
      'The Gaming & Esports directory features public streamers and competitive players posting high-frame-rate battle royale highlights, tactical map breakdowns, speedruns, and comedic multiplayer squad clips. Use the filters below to distinguish strategy guides from variety stream moments.',
    contentFormats: [
      'High-elimination battle royale end-game clutches captured from live broadcasts',
      'Annotated gameplay replays breaking down seasonal map changes and weapon balance',
      'Webcam reaction clips highlighting funny co-op mishaps and squad voice comms',
      'Precision shooter mechanics and speedrun attempts in competitive lobbies',
    ],
    discoveryTips: [
      'Use topic tags like Fortnite Strategy vs. Variety Gaming to separate tactical tutorials from comedy stream highlights.',
      'Open any profile to watch public clips in your browser without needing a gaming platform login.',
      'Check Education & Science or Tech & AI for creator desk hardware and PC build coverage.',
    ],
    relatedCategorySlugs: ['tech-ai', 'comedy', 'dance-music', 'fitness-sports'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
    creatorUsernames: ['ninja', 'pokimane', 'timthetatman', 'tfue', 'sypherpk'],
    trendingTags: ['#gaming', '#gamer', '#gamertok', '#esports', '#fortnite', '#minecraft'],
    faqs: [
      {
        question: 'What types of gaming accounts are covered in Gaming & Esports?',
        answer:
          'This directory includes competitive battle royale streamers (@ninja, @tfue), tactical map analysts (@sypherpk), FPS squad humor (@timthetatman), and variety gaming creators (@pokimane).',
      },
      {
        question: 'Can I browse gaming TikTok profiles without creating an account?',
        answer:
          'Yes. Every profile linked in this category opens publicly in your browser with no TikTok account, app download, or login wall.',
      },
      {
        question: 'Why do snapshot follower counts differ slightly from live TikTok?',
        answer:
          'Category directory cards use a shared reference snapshot dated November 28, 2026 for consistent comparison. Live counts update whenever you open an individual profile page.',
      },
    ],
  },
  {
    slug: 'fitness-sports',
    name: 'Fitness & Sports',
    title: 'Fitness & Sports TikTok Creators: Calisthenics & Gym',
    iconName: 'Dumbbell',
    shortDescription:
      'Discover public fitness coaches and athletes sharing calisthenics, strength form cues, and outdoor stunts.',
    seoDescription:
      'Discover public fitness TikTok profiles focused on bodyweight calisthenics, strength training form, mobility drills, and athletic stunts.',
    introduction:
      'The Fitness & Sports directory collects public coaches, strength athletes, and bodyweight specialists posting beginner exercise regressions, calisthenics skills, CrossFit conditioning, and bodybuilding splits. Filter by training topic to match beginner mobility drills or advanced gym programs.',
    contentFormats: [
      'Scalable bodyweight progressions moving from wall pushups to full-range strength',
      'Outdoor calisthenics skill tutorials with rep counters and slow-motion form cues',
      'Gym-floor strength demonstrations pairing lifting mechanics with lighthearted humor',
      'Acrobatic tumbling sequences and heavy hypertrophy training clips',
    ],
    discoveryTips: [
      'Look for Beginner Fitness or Bodyweight Regressions tags if you want equipment-free workouts at home.',
      'Compare different coaching styles from calm form explanations to high-energy outdoor circuits.',
      'Open any coach profile to view recent public workout demonstrations directly in the browser.',
    ],
    relatedCategorySlugs: ['food-cooking', 'education-science', 'dance-music', 'travel-adventure'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'Are there beginner-friendly fitness coaches in this category?',
        answer:
          'Yes. Creators like Hybrid Calisthenics (@hybridcalisthenics) focus specifically on scalable bodyweight regressions and joint mobility for beginners, while others cover street calisthenics (@chris_heria), CrossFit stunts (@demibagby), gym strength (@leanbeefpatty), and bodybuilding (@cbum).',
      },
      {
        question: 'How should I inspect a workout creator recent clips?',
        answer:
          'Click any creator card to open their public profile page on TikProfilesViewer.com, where recent workout tutorials load cleanly inside your mobile or desktop browser.',
      },
      {
        question: 'Does viewing fitness profiles leave a profile view record?',
        answer:
          'No. Browsing public profiles through our web interface requires no login and does not register your account in TikTok visitor lists.',
      },
    ],
  },
  {
    slug: 'dance-music',
    name: 'Dance & Music',
    title: 'Dance & Music TikTok Creators: Choreographers & Singers',
    iconName: 'Music',
    shortDescription:
      'Explore public dance and music creators sharing choreography, beat-sync clips, and studio vocals.',
    seoDescription:
      'Explore public dance and music TikTok creators sharing synchronized choreography, beat-sync clips, studio vocals, and group routines.',
    introduction:
      'The Dance & Music directory brings together public choreographers, pop vocalists, and synchronized street-dance crews. Browse creator bios, compare snapshot milestones, and jump straight to live public videos or studio previews without signing in.',
    contentFormats: [
      'Upbeat solo choreography routines matched to trending pop and hip-hop beats',
      'Stabilized close-up facial-sync performances and pop single teasers',
      'One-take camera-tracking group routines filmed in public locations',
      'Recording-booth vocal harmonies and tour rehearsal behind-the-scenes clips',
    ],
    discoveryTips: [
      'Filter by Dance Trends vs. Pop Singles to focus on choreography creators or recording artists.',
      'Check verified status and exact @handle spelling before opening or sharing a creator profile.',
      'Explore Comedy & Entertainment for vocal beatboxers and crossover musical performers.',
    ],
    relatedCategorySlugs: ['comedy', 'beauty-fashion', 'fitness-sports', 'gaming'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'Which dance and music creators are listed in this category?',
        answer:
          'This directory includes choreographers and dancers such as Charli D’Amelio (@charlidamelio), Michael Le (@michael.le), and Addison Rae (@addisonre), alongside recording artists Bella Poarch (@bellapoarch) and Dixie D’Amelio (@dixiedamelio).',
      },
      {
        question: 'Can I watch choreography videos without installing TikTok?',
        answer:
          'Yes. Selecting any creator opens their public video grid directly in your browser so you can watch routines smoothly on phone or desktop.',
      },
      {
        question: 'Why do directory numbers use a fixed snapshot date?',
        answer:
          'Snapshot metrics from November 28, 2026 allow fair comparison and sorting inside the category directory, while opening a creator page lets you inspect live public figures.',
      },
    ],
  },
  {
    slug: 'beauty-fashion',
    name: 'Beauty & Fashion',
    title: 'Beauty & Fashion TikTok Creators: Makeup & Skincare',
    iconName: 'Sparkles',
    shortDescription:
      'Browse public beauty and fashion profiles covering makeup wear tests, skincare ingredients, and styling.',
    seoDescription:
      'Browse public beauty and fashion TikTok profiles covering foundation wear tests, skincare ingredient reviews, face paint, and styling.',
    introduction:
      'The Beauty & Fashion directory showcases public makeup artists, skincare educators, illusion face painters, and editorial fashion stylists. Use the filters to explore close-up cosmetic wear tests, plain-language ingredient breakdowns, or full-outfit styling challenges.',
    contentFormats: [
      'Ring-lit foundation wear tests comparing coverage, finish, and drugstore vs. luxury value',
      'Plain-language ingredient label breakdowns covering cleansers, acids, and daily SPF',
      'Time-lapse 3D optical illusion face painting and graphic editorial eyeshadow looks',
      'Themed runway styling challenges focusing on proportion, layering, and tailoring',
    ],
    discoveryTips: [
      'Select Skincare Ingredients or Makeup Reviews tags to separate educational skincare creators from glam artists.',
      'Check the Country filter to explore creators across the United States and the United Kingdom.',
      'Open any creator profile to check recent public product trials without needing an account.',
    ],
    relatedCategorySlugs: ['dance-music', 'travel-adventure', 'comedy', 'food-cooking'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'What sub-topics are represented in Beauty & Fashion?',
        answer:
          'Creators here span makeup wear tests (@mikaylanogueira), graphic editorial eyeshadow (@jamescharles), skincare ingredient education (@hyram), 3D illusion face paint (@abbyroberts), and high-fashion outfit styling (@wisdomkaye).',
      },
      {
        question: 'Can I view beauty creator profiles anonymously without an account?',
        answer:
          'Yes. You can open any public profile directly from this directory with no TikTok login and no visitor trace left on the creator account.',
      },
      {
        question: 'How do I check a beauty creator recent videos without logging in?',
        answer:
          'Click any creator card below to launch their live public viewer page, where recent posts and bio details load directly in your browser.',
      },
    ],
  },
  {
    slug: 'education-science',
    name: 'Education & Science',
    title: 'Education & Science TikTok Creators: STEM & Space',
    iconName: 'GraduationCap',
    shortDescription:
      'Discover public science communicators sharing biology Q&A, chemistry reactions, space news, and physics demos.',
    seoDescription:
      'Discover public science and STEM TikTok accounts explaining biology Q&A, chemistry lab reactions, space telescopes, and physics demos.',
    introduction:
      'The Education & Science directory highlights public STEM communicators, engineers, and lab chemists who break down astronomy discoveries, biology questions, tabletop physics demonstrations, and chemical synthesis in clear short videos. Filter by scientific field to explore topics cleanly.',
    contentFormats: [
      'Green-screen science Q&A explainers pairing viewer questions with research visuals',
      'Deep-space telescope imagery walkthroughs and planetary scale comparisons',
      'Macro laboratory glassware chemistry reactions with step-by-step safety context',
      'High-speed slow-motion engineering builds and tabletop physics props',
    ],
    discoveryTips: [
      'Use topic tags such as Space Telescopes, Chemistry Experiments, or Engineering Builds to pinpoint your field.',
      'Verify creator credentials and official handles directly via the Verified badge and profile bio.',
      'Explore Tech & AI for related hardware testing and engineering teardowns.',
    ],
    relatedCategorySlugs: ['tech-ai', 'travel-adventure', 'fitness-sports', 'food-cooking'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'Which STEM subjects are covered in Education & Science?',
        answer:
          'This category covers biology and general curiosity Q&A (@hankgreen), mechanical engineering builds (@markrober), laboratory chemistry (@nilered), astrophysics and space telescopes (@astro_alexandra), and physics/climate demonstrations (@billnye).',
      },
      {
        question: 'Are these official science communicator profiles?',
        answer:
          'Every listed handle is verified in our curated dataset with snapshot details from November 28, 2026 and links to the official public TikTok profile.',
      },
      {
        question: 'Can students or educators inspect these profiles without a TikTok account?',
        answer:
          'Yes. Any public profile in this directory opens directly in standard school or home web browsers without requiring a TikTok sign-in.',
      },
    ],
  },
  {
    slug: 'travel-adventure',
    name: 'Travel & Lifestyle',
    title: 'Travel & Lifestyle TikTok Creators: Guides & Drones',
    iconName: 'Compass',
    shortDescription:
      'Explore public travel profiles featuring cultural stories, street food diaries, drone reels, and solo itineraries.',
    seoDescription:
      'Explore public travel TikTok profiles featuring one-minute cultural stories, street food diaries, drone cinematography, and solo routes.',
    introduction:
      'The Travel & Lifestyle directory brings together public explorers, travel filmmakers, and cultural documentarians sharing country-by-country market tours, one-minute community stories, FPV drone transitions, and practical solo travel safety guides.',
    contentFormats: [
      '60-second on-location mini-documentaries spotlighting local innovators and traditions',
      'Handheld street-food and local neighborhood diaries across countries worldwide',
      'Color-graded vertical drone cinematography and seamless landscape transitions',
      'Actionable solo travel planning, packing checklists, and overland road itineraries',
    ],
    discoveryTips: [
      'Filter by topics like Solo Travel or Drone Cinematography depending on whether you want logistics tips or scenic reels.',
      'Pair travel creator profiles with Food & Cooking to explore international street food creators.',
      'Check creator bios on their profile page for country-specific context and recent trip clips.',
    ],
    relatedCategorySlugs: ['food-cooking', 'education-science', 'beauty-fashion', 'tech-ai'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'What styles of travel content appear in Travel & Lifestyle?',
        answer:
          'Creators here span one-minute global stories (@nasdaily), country-by-country street food vlogs (@drewbinsky), FPV drone filmmaking (@samkolder), spontaneous human-connection adventures (@yes_theory), and solo travel safety guides (@lexie.limitless).',
      },
      {
        question: 'Can I search travel creators by country or niche topic?',
        answer:
          'Yes. Use the interactive filter bar below to search by keyword, filter by snapshot country, or click topic tags.',
      },
      {
        question: 'Do I need an account to view travel creator profiles?',
        answer:
          'No. Clicking any profile opens their public bio and recent travel uploads directly in your browser without signing into TikTok.',
      },
    ],
  },
  {
    slug: 'pets-animals',
    name: 'Pets & Animals',
    title: 'Pets & Animals TikTok Creators: Dogs, Cats & Rescue',
    iconName: 'Heart',
    shortDescription:
      'Browse public pet accounts starring cooking cats, Golden Retriever taste tests, dog tricks, and rescue cats.',
    seoDescription:
      'Browse public pet TikTok accounts starring miniature cooking cats, Golden Retriever taste tests, agility tricks, and rescue stories.',
    introduction:
      'The Pets & Animals directory showcases public dog and cat accounts loved for wholesome family storytelling, miniature kitchen cat skits, expressive Golden Retriever taste tests, agile Pomeranian tricks, and shelter rescue updates.',
    contentFormats: [
      'Eye-level tabletop miniature cooking and craft skits starring an expressive cat',
      'Close-up dog taste-test reactions paired with inner-monologue subtitle storytelling',
      'Agile trick routines, seasonal pet costumes, and cozy pop-culture parodies',
      'Gentle rescue shelter adoption stories and everyday feline care moments',
    ],
    discoveryTips: [
      'Filter by Cat Cooking, Golden Retriever, or Rescue Cats to quickly find dogs or cats.',
      'All accounts in this category link directly to their public browser viewer page with zero login barriers.',
      'Note that pet accounts are modeled cleanly with non-human entity schemas matching their visible profiles.',
    ],
    relatedCategorySlugs: ['comedy', 'food-cooking', 'travel-adventure', 'fitness-sports'],
    snapshotDate: CREATOR_DIRECTORY_SNAPSHOT_DATE,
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
        question: 'Which well-known pet accounts are in this directory?',
        answer:
          'This directory features That Little Puff (@thatlittlepuff), Tucker Budzyn (@tuckerbudzyn), Jiffpom (@jiffpom), Doug The Pug (@itsdougthepug), and rescue feline Nala Cat (@nala_cat).',
      },
      {
        question: 'Can families watch these public pet clips without creating a TikTok login?',
        answer:
          'Yes. Opening any pet profile loads their public bio and recent family-friendly clips directly in your browser without signing up for TikTok.',
      },
      {
        question: 'How are pet creators sorted in the list?',
        answer:
          'By default, accounts are ordered descending by reference snapshot follower count as of November 28, 2026, with options to sort by snapshot likes or name.',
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

export function getRelatedCategories(
  categorySlug: string,
  limit = 4
): CategoryData[] {
  const current = getCategoryBySlug(categorySlug);
  const safeLimit = Math.max(1, limit);

  if (!current) {
    return CATEGORIES.slice(0, safeLimit);
  }

  const related: CategoryData[] = [];
  for (const slug of current.relatedCategorySlugs) {
    if (slug === current.slug) continue;
    const match = getCategoryBySlug(slug);
    if (match && !related.some((item) => item.slug === match.slug)) {
      related.push(match);
    }
    if (related.length >= safeLimit) {
      return related;
    }
  }

  for (const fallback of CATEGORIES) {
    if (
      fallback.slug !== current.slug &&
      !related.some((item) => item.slug === fallback.slug)
    ) {
      related.push(fallback);
    }
    if (related.length >= safeLimit) {
      break;
    }
  }

  return related;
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
  const categoryTitleSet = new Set<string>();
  const categoryDescSet = new Set<string>();
  const categoryIntroSet = new Set<string>();

  for (const cat of CATEGORIES) {
    if (!cat.slug || !/^[a-z0-9-]+$/.test(cat.slug)) {
      errors.push(`Invalid category slug: "${cat.slug}".`);
    }
    if (categorySlugSet.has(cat.slug)) {
      errors.push(`Duplicate category slug: "${cat.slug}".`);
    }
    categorySlugSet.add(cat.slug);
    categoryMap.set(cat.slug, cat);

    if (
      !cat.name.trim() ||
      !cat.title.trim() ||
      !cat.shortDescription.trim() ||
      !cat.seoDescription.trim() ||
      !cat.introduction.trim()
    ) {
      errors.push(`Category "${cat.slug}" has missing title, intro, or description fields.`);
    }
    if (cat.introduction.trim().length < 60) {
      errors.push(`Category "${cat.slug}" introduction is too short.`);
    }
    if (categoryTitleSet.has(cat.title.trim())) {
      errors.push(`Duplicate category title: "${cat.title}".`);
    }
    categoryTitleSet.add(cat.title.trim());

    if (categoryDescSet.has(cat.seoDescription.trim())) {
      errors.push(`Duplicate category seoDescription on "${cat.slug}".`);
    }
    categoryDescSet.add(cat.seoDescription.trim());

    if (categoryIntroSet.has(cat.introduction.trim())) {
      errors.push(`Duplicate category introduction on "${cat.slug}".`);
    }
    categoryIntroSet.add(cat.introduction.trim());

    if (!SNAPSHOT_DATE_PATTERN.test(cat.snapshotDate)) {
      errors.push(`Category "${cat.slug}" has invalid snapshotDate.`);
    }
    if (!Array.isArray(cat.contentFormats) || cat.contentFormats.length < 3) {
      errors.push(`Category "${cat.slug}" must include at least 3 contentFormats.`);
    }
    if (!Array.isArray(cat.discoveryTips) || cat.discoveryTips.length < 2) {
      errors.push(`Category "${cat.slug}" must include at least 2 discoveryTips.`);
    }
    if (!Array.isArray(cat.relatedCategorySlugs) || cat.relatedCategorySlugs.length < 2) {
      errors.push(`Category "${cat.slug}" must include at least 2 relatedCategorySlugs.`);
    }
    if (new Set(cat.relatedCategorySlugs).size !== cat.relatedCategorySlugs.length) {
      errors.push(`Category "${cat.slug}" has duplicate relatedCategorySlugs entries.`);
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

  for (const cat of CATEGORIES) {
    for (const relSlug of cat.relatedCategorySlugs) {
      if (relSlug === cat.slug) {
        errors.push(`Category "${cat.slug}" lists itself in relatedCategorySlugs.`);
      } else if (!categoryMap.has(relSlug)) {
        errors.push(
          `Category "${cat.slug}" references unknown relatedCategorySlug "${relSlug}".`
        );
      }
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