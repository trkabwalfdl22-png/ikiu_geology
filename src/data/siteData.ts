// ============================================================================
// فایل داده‌های رسمی وب‌سایت انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)
// برای ویرایش متن‌ها، اسامی اعضا، اساتید، اخبار، اردوها و لینک‌ها کافی است مقادیر این فایل را تغییر دهید.
// ============================================================================

export type SectionRoute =
  | 'home'
  | 'members'
  | 'professors'
  | 'mineralogy'
  | 'paleontology'
  | 'resources'
  | 'news'
  | 'trips'
  | 'media'
  | 'contact';

export const SITE_INFO = {
  mainTitle: 'سایت انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)',
  shortTitle: 'انجمن علمی زمین‌شناسی IKIU',
  tagline: 'پنجره‌ای به دنیای شگفت‌انگیز علوم زمین',
  universityName: 'دانشگاه بین‌المللی امام خمینی (ره) قزوین',
  associationName: 'انجمن علمی زمین‌شناسی',
  // در صورت داشتن فایل تصویر لوگو در پوشه public یا src/assets، نشانی آن را اینجا قرار دهید:
  universityLogoUrl: '',
  associationLogoUrl: '/assets/aistudio/IMG_20261118_012421_182_80c2edc0.jpg',
  heroSummary:
    'انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره) قزوین، به‌عنوان کانون دانشجویی علمی و پژوهشی گروه علوم زمین، در راستای ترویج دانش زمین‌شناسی، برگزاری اردوهای صحرایی، نشست‌های تخصصی، کارگاه‌های نرم‌افزاری و تولید محتوای علمی فعالیت می‌کند.',
  contact: {
    address: 'قزوین، بلوار دانشگاه، دانشگاه بین‌المللی امام خمینی (ره)، دانشکده علوم پایه، گروه زمین‌شناسی',
    email: 'geo.association@ikiu.ac.ir (قابل ویرایش)',
    phone: '۰۲۸-۳۳۹۰۱۱۰۰ (داخلی گروه علوم زمین — قابل ویرایش)',
    officeHours: 'شنبه تا چهارشنبه · ساعت ۹:۰۰ تا ۱۵:۳۰',
  },
  socials: {
    telegram: 'https://t.me/',
    instagram: 'https://instagram.com/',
    youtube: 'https://www.youtube.com/',
    linkedin: 'https://linkedin.com/',
  },
};

export interface SectionCardItem {
  id: Exclude<SectionRoute, 'home'>;
  title: string;
  description: string;
  iconKey:
    | 'landmark'
    | 'users'
    | 'graduationCap'
    | 'globe'
    | 'gem'
    | 'shell'
    | 'pickaxe'
    | 'bookOpen'
    | 'newspaper'
    | 'mountain'
    | 'podcast'
    | 'mail';
  tone: 'navy' | 'blue' | 'sky' | 'gold' | 'teal' | 'slate';
}

export const HOME_SECTIONS: SectionCardItem[] = [
  {
    id: 'professors',
    title: 'معرفی اساتید گروه زمین‌شناسی',
    description: 'صفحه رسمی اعضای هیئت علمی، مرتبه علمی، سوابق تحصیلی و اطلاعات تماس دانشگاهی.',
    iconKey: 'graduationCap',
    tone: 'sky',
  },
  {
    id: 'members',
    title: 'اعضای انجمن',
    description: 'معرفی استاد مشاور، اعضای شورای مرکزی و همکاران فعال دوره جاری.',
    iconKey: 'users',
    tone: 'blue',
  },
  {
    id: 'mineralogy',
    title: 'کانی‌شناسی و سنگ‌شناسی',
    description: 'بررسی کانی‌های سیلیکاته، کوارتز و پیریت، گوهرها و سنگ‌های آذرین، رسوبی و دگرگونی.',
    iconKey: 'gem',
    tone: 'gold',
  },
  {
    id: 'paleontology',
    title: 'دیرینه‌شناسی و فسیل‌شناسی',
    description: 'مطالعه فسیل‌های شاخص ایران، آمونیت‌های مزوزوئیک و تاریخ حیات در لایه‌های رسوبی.',
    iconKey: 'shell',
    tone: 'slate',
  },
  {
    id: 'resources',
    title: 'منابع و جزوات آموزشی',
    description: 'بانک جزوات دانشگاهی، کتب مرجع، راهنمای نرم‌افزارهای تخصصی و نمونه سؤالات.',
    iconKey: 'bookOpen',
    tone: 'blue',
  },
  {
    id: 'news',
    title: 'اخبار و اطلاعیه‌ها',
    description: 'تازه‌ترین رویدادهای دانشگاهی، اطلاعیه‌های آموزشی، همایش‌ها و گزارش‌های انجمن.',
    iconKey: 'newspaper',
    tone: 'sky',
  },
  {
    id: 'trips',
    title: 'اردوها و بازدیدهای علمی',
    description: 'برنامه‌ها و گزارش‌های پیمایش صحرایی در البرز مرکزی، الموت، طارم و معادن.',
    iconKey: 'mountain',
    tone: 'teal',
  },
  {
    id: 'media',
    title: 'رسانه و پادکست انجمن',
    description: 'پادکست‌های علمی صدای زمین، مجموعه تصویری ژئونگار، ویدئوها و گفت‌وگوها.',
    iconKey: 'podcast',
    tone: 'gold',
  },
  {
    id: 'contact',
    title: 'ارتباط با انجمن',
    description: 'نشانی دفتر انجمن، پست الکترونیک، شبکه‌های اجتماعی و راه‌های همکاری دانشجویی.',
    iconKey: 'mail',
    tone: 'slate',
  },
];

// --- استاد مشاور انجمن (قابل ویرایش مستقیم) ---
export interface AdvisorProfile {
  name: string;
  role: string;
  term: string;
  bio: string;
  photoUrl: string;
}

export const ADVISOR_DATA: AdvisorProfile = {
  name: 'دکتر افسانه ده بزرگی',
  role: 'استاد مشاور انجمن علمی زمین‌شناسی',
  term: 'دوره ۱۴۰۵–۱۴۰۶',
  bio: 'هدایت علمی، مشاوره پژوهشی و پشتیبانی از برنامه‌ها و فعالیت‌های دانشجویی انجمن علمی زمین‌شناسی.',
  photoUrl: '/assets/aistudio/InShot_20261014_183225727_dacaf840.png',
};

// --- اعضای انجمن (قابل ویرایش مستقیم) ---
export interface MemberProfile {
  id: number;
  name: string;
  role: string;
  degree: string;
  term: string;
  bio: string;
  interests: string;
  photoUrl: string;
}

export const MEMBERS_DATA: MemberProfile[] = [
  {
    id: 1,
    name: 'ابوالفضل ترک',
    role: 'دبیر انجمن علمی زمین‌شناسی',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'هماهنگی فعالیت‌های شورای مرکزی، برنامه‌ریزی اردوهای علمی و ارتباط رسمی با دانشکده علوم پایه.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/InShot_20261014_183000849_6a0c1bc1.png',
  },
  {
    id: 2,
    name: 'شمیم شعبانی',
    role: 'مسئول کمیته آموزش',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'برنامه‌ریزی دوره‌های نرم‌افزاری QGIS و زمین‌شناسی مهندسی و گردآوری بانک جزوات درسی.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/InShot_20261014_183455128_0878c4be.png',
  },
  {
    id: 3,
    name: 'فاطمه خلیلی',
    role: 'مسئول کمیته پژوهش',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'هدایت هسته‌های پژوهشی دانشجویی، نشست‌های علمی و هماهنگی سمینارهای تخصصی.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/InShot_20261014_183642508_ea40fa46.png',
  },
  {
    id: 4,
    name: 'پریسا قلی پور',
    role: 'روابط عمومی',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'اطلاع‌رسانی برنامه‌ها، مدیریت شبکه‌های اجتماعی انجمن و تعامل با سایر انجمن‌های علمی.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/InShot_20261014_183954492_0509a9e5.png',
  },
  {
    id: 5,
    name: 'ریحانه محمودی',
    role: 'مسئول محتوای علمی',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'تدوین مقالات دانشنامه زمین‌شناسی، انتشار مجموعه ژئونگار و تولید محتوای پادکست صدای زمین.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/1791978198031_e974d2ac.jpg',
  },
  {
    id: 6,
    name: 'مبینا ذولقدر',
    role: 'عضو کمکی انجمن',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'همکاری در اجرای بازدیدهای صحرایی، مستندسازی تصویری و پشتیبانی اجرایی برنامه‌ها.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/InShot_20261014_184222510_09e5ff18.png',
  },
  {
    id: 7,
    name: 'محدثه کریمی',
    role: 'عضو کمکی انجمن',
    degree: 'دانشجوی علوم زمین — دوره جاری',
    term: 'دوره ۱۴۰۵–۱۴۰۶',
    bio: 'همکاری در اجرای برنامه‌های علمی، بازدیدهای صحرایی و پشتیبانی فعالیت‌های دانشجویی انجمن.',
    interests: 'تحصیل در زمین شناسی عمومی',
    photoUrl: '/assets/aistudio/InShot_20261014_184603146_7329b7bd.png',
  },
];

// --- اساتید گروه زمین‌شناسی (بدون جعل مدرک یا مقاله، آماده تکمیل رسمی) ---
export interface EducationRecord {
  degree: string;
  university: string;
  field: string;
}

export interface ProfessorProfile {
  id: number;
  name: string;
  rank: string;
  departmentRole?: string;
  academicStatus: string;
  faculty: string;
  department: string;
  lastUpdated?: string;
  education?: EducationRecord[];
  phone?: string;
  phoneHref?: string;
  email?: string;
  photoUrl: string;
}

export const PROFESSORS_DATA: ProfessorProfile[] = [
  {
    id: 1,
    name: 'دکتر سیدرضا مهرنیا',
    rank: 'دانشیار',
    departmentRole: 'مدیر گروه',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره دکتری',
        university: 'دانشگاه شهید بهشتی',
        field: 'رشته و گرایش: علوم زمین – زمین‌شناسی اقتصادی',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۱۶',
    phoneHref: 'tel:02833901316',
    email: 'mehrnia@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/______-_______737af1ac.jpg',
  },
  {
    id: 2,
    name: 'دکتر عباس آسیابانها رضائی',
    rank: 'دانشیار',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره دکتری',
        university: 'دانشگاه تربیت مدرس',
        field: 'رشته و گرایش: زمین‌شناسی – پترولوژی',
      },
      {
        degree: 'دوره کارشناسی ارشد',
        university: 'دانشگاه تهران',
        field: 'رشته و گرایش: زمین‌شناسی – پترولوژی',
      },
      {
        degree: 'دوره کارشناسی',
        university: 'دانشگاه اصفهان',
        field: 'رشته: زمین‌شناسی',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۶۵',
    phoneHref: 'tel:02833901365',
    email: 'asiabanha@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/IMG_________________2eb6c05e.jpg',
  },
  {
    id: 3,
    name: 'دکتر محسن نصرآبادی',
    rank: 'دانشیار',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره دکتری',
        university: 'دانشگاه تربیت معلم تهران',
        field: 'رشته و گرایش: زمین‌شناسی – پترولوژی',
      },
      {
        degree: 'دوره کارشناسی ارشد',
        university: 'دانشگاه تربیت معلم تهران',
        field: 'رشته و گرایش: زمین‌شناسی – پترولوژی',
      },
      {
        degree: 'دوره کارشناسی',
        university: 'دانشگاه: اعلام نشده',
        field: 'رشته: زمین‌شناسی',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۶۰',
    phoneHref: 'tel:02833901360',
    email: 'nasrabady@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/IMG_________________24e005ab.jpg',
  },
  {
    id: 4,
    name: 'دکتر افسانه ده‌بزرگی',
    rank: 'استادیار',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره دکتری',
        university: 'دانشگاه تهران',
        field: 'رشته و گرایش: زمین‌شناسی – دیرینه‌شناسی',
      },
      {
        degree: 'دوره کارشناسی ارشد',
        university: 'دانشگاه تهران',
        field: 'رشته و گرایش: زمین‌شناسی – دیرینه‌شناسی',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۶۳',
    phoneHref: 'tel:02833901363',
    email: 'dehbozorgi@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/InShot_20261014_183225727_dacaf840.png',
  },
  {
    id: 5,
    name: 'دکتر زینب داودی',
    rank: 'استادیار',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره دکتری',
        university: 'دانشگاه تربیت مدرس',
        field: 'رشته و گرایش: زمین‌شناسی – زمین‌ساختاری و تکتونیک',
      },
      {
        degree: 'دوره کارشناسی ارشد',
        university: 'دانشگاه تربیت مدرس',
        field: 'رشته و گرایش: زمین‌شناسی – زمین‌ساختاری و تکتونیک',
      },
      {
        degree: 'دوره کارشناسی',
        university: 'دانشگاه تربیت معلم تهران',
        field: 'رشته: زمین‌شناسی',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۶۳',
    phoneHref: 'tel:02833901363',
    email: 'z.davoodi@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/IMG_________________a3cc64a0.jpg',
  },
  {
    id: 6,
    name: 'دکتر شهریار صادقی',
    rank: 'استادیار',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره دکتری',
        university: 'دانشگاه تربیت مدرس',
        field: 'رشته و گرایش: زمین‌شناسی – زمین‌ساختاری و تکتونیک',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۱۷',
    phoneHref: 'tel:02833901317',
    email: 'shsadeghi@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/IMG_________________1efad275.jpg',
  },
  {
    id: 7,
    name: 'دکتر علیرضا طالب بیدختی',
    rank: 'استادیار',
    academicStatus: 'عضو هیئت علمی',
    faculty: 'علوم پایه',
    department: 'زمین‌شناسی',
    lastUpdated: '۱۴۰۵/۰۹/۱۱',
    education: [
      {
        degree: 'دوره کارشناسی ارشد',
        university: 'دانشگاه بوعلی سینا همدان',
        field: 'گرایش: زمین‌شناسی مهندسی',
      },
      {
        degree: 'دوره کارشناسی ارشد',
        university: 'دانشگاه بوعلی سینا همدان',
        field: 'گرایش: زمین‌شناسی کاربردی',
      },
      {
        degree: 'دوره کارشناسی',
        university: 'دانشگاه فردوسی مشهد',
        field: 'رشته: زمین‌شناسی',
      },
    ],
    phone: '۰۲۸۳۳۹۰۱۳۶۵',
    phoneHref: 'tel:02833901365',
    email: 'beydokhti@sci.ikiu.ac.ir',
    photoUrl: '/assets/aistudio/IMG_________________9f02d334.jpg',
  },
];

// --- کانی‌شناسی و سنگ‌شناسی ---
export const MINERALOGY_DATA = [
  {
    id: 1,
    title: 'کوارتز و پیریت در رگه‌های گرمابی',
    group: 'کانی‌شناسی سیستم بلوری',
    formula: 'SiO2 · FeS2',
    description:
      'کوارتز از رده تکتوسیلیکات‌ها با سختی ۷ موهس و شبکه سه‌بعدی پایدار است که در رگه‌های هیدروترمال هم‌زمان با بلورهای مکعبی پیریت (رنگ خاکه سیاه مایل به سبز، سختی ۶ تا ۶.۵) متبلور می‌شود.',
    imageUrl: '/src/assets/images/mineral_quartz_pyrite_1796667280171.jpg',
  },
  {
    id: 2,
    title: 'گوهرشناسی فیروزه نیشابور و لاجورد',
    group: 'کانی‌های قیمتی و گوهرشناسی',
    formula: 'CuAl6(PO4)4(OH)8·4H2O',
    description:
      'فیروزه فسفات آبدار مس و آلومینیوم است که در زون‌های اکسیدان و هوازدگی تشکیل می‌شود، در حالی که لاجورد سنگی دگرگونی متشکل از کانی لازوریت، کلسیت و رگه‌های طلایی پیریت است.',
    imageUrl: '/src/assets/images/gemology_turquoise_lapis_1796667280615.jpg',
  },
  {
    id: 3,
    title: 'مطالعه مقاطع نازک آذرین، رسوبی و دگرگونی',
    group: 'سنگ‌شناسی آزمایشگاهی',
    formula: 'میکروسکوپ پلاریزان (PPL / XPL)',
    description:
      'تشخیص بافت سنگ‌های آذرین (پورفیری، گرانولار)، رده‌بندی کربناته‌های دانهام و کانی‌های شاخص رخساره‌های دگرگونی بارووی در مقاطع ۳۰ میکرونی.',
    imageUrl: '/src/assets/images/university_geo_lab_1796667281912.jpg',
  },
];

// --- دیرینه‌شناسی و فسیل‌شناسی ---
export const PALEONTOLOGY_DATA = [
  {
    id: 1,
    title: 'آمونیت‌ها؛ فسیل‌های شاخص دریاهای مزوزوئیک',
    era: 'دونین تا پایان کرتاسه (اوج تنوع در ژوراسیک)',
    description:
      'آمونیت‌ها از رده سرپایان (Cephalopoda) به دلیل سرعت تکامل بالا، پراکندگی جهانی و خطوط درز پیچیده (Suture Lines) یکی از دقیق‌ترین ابزارهای زیست‌چینه‌نگاری در تطابق سازندهای آهکی ایران نظیر دلیچای و لار هستند.',
    imageUrl: '/src/assets/images/fossil_ammonite_specimen_1796667280750.jpg',
  },
  {
    id: 2,
    title: 'مرور دوران‌های زمین‌شناسی و زیست‌چینه‌نگاری ایران',
    era: 'پالئوزوئیک · مزوزوئیک · سنوزوئیک',
    description:
      'از تریلوبیت‌های کامبرین و مرجان‌های دونین تا آمونیت‌های ژوراسیک، رودیست‌های کرتاسه و روزنه‌داران شاخص سازند آسماری در الیگومیوسن زاگرس.',
    imageUrl: '/src/assets/images/hero_alborz_geology_1796667280894.jpg',
  },
];

// --- منابع و جزوات آموزشی ---
export const RESOURCES_DATA = [
  {
    id: 1,
    title: 'جزوه جامع کانی‌شناسی نوری و میکروسکوپ پلاریزان',
    type: 'جزوه دانشگاهی',
    category: 'کانی‌شناسی و پترولوژی',
    details: '۶۸ صفحه · مباحث شکست مضاعف، پلئوکرئیسم و جدول تشخیص کانی‌ها',
    url: '',
  },
  {
    id: 2,
    title: 'راهنمای گام‌به‌گام برداشت صحرایی و کار با کمپاس کلینومتر',
    type: 'فایل راهنمای PDF',
    category: 'زمین‌شناسی ساختمانی',
    details: '۴۲ صفحه · ثبت دفترچه صحرایی و رسم نیمرخ عرضی زمین‌شناسی',
    url: '',
  },
  {
    id: 3,
    title: 'آرشیو نمونه سؤالات امتحانی زمین‌شناسی ایران و چینه‌شناسی',
    type: 'نمونه سؤالات',
    category: 'زمین‌شناسی ایران',
    details: '۶ دوره امتحانی · به همراه مرور سازندهای شاخص البرز و زاگرس',
    url: '',
  },
  {
    id: 4,
    title: 'آموزش کاربردی QGIS برای نقشه‌کشی زمین‌شناسی و تحلیل DEM',
    type: 'آموزش نرم‌افزار تخصصی',
    category: 'GIS و سنجش از دور',
    details: '۶ جلسه کاربردی · زمین‌مرجع‌سازی نقشه‌های ۱:۱۰۰۰۰۰ و استخراج خطواره‌ها',
    url: '',
  },
  {
    id: 5,
    title: 'معرفی کتاب مرجع «زمین‌شناسی ایران» دکتر سید علی آقانباتی',
    type: 'کتاب مرجع',
    category: 'کتاب‌شناسی تخصصی',
    details: 'منبع اصلی پهنه‌های ساختاری و چینه‌شناسی ایران',
    url: '',
  },
];

// --- اخبار و اطلاعیه‌ها ---
export interface NewsItem {
  id: number;
  title: string;
  type: string;
  date: string;
  summary: string;
  body: string;
  imageUrl: string;
}

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: 'شروع به کار نسخه جدید وب‌سایت رسمی انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)',
    type: 'اطلاعیه رسمی',
    date: '۱۴۰۴/۰۸/۲۰',
    summary:
      'وب‌سایت اطلاع‌رسانی و علمی انجمن با بخش‌های معرفی اساتید و اعضا، بانک جزوات، تازه‌ترین اخبار و گزارش اردوهای صحرایی در دسترس دانشجویان قرار گرفت.',
    body:
      'انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره) قزوین با هدف دسترسی سریع دانشجویان علوم زمین به منابع درسی، معرفی فعالیت‌های پژوهشی گروه، اطلاعیه‌های کارگاه‌ها و مستندات اردوهای صحرایی، وب‌سایت رسمی جدید خود را منتشر کرد.',
    imageUrl: '/src/assets/images/hero_alborz_geology_1796667280894.jpg',
  },
  {
    id: 2,
    title: 'برگزاری کارگاه آشنایی با گوهرشناسی و کانی‌های قیمتی ایران در دانشکده علوم پایه',
    type: 'خبر علمی',
    date: '۱۴۰۴/۰۷/۲۸',
    summary:
      'مروری بر ویژگی‌های نوری و خاستگاه زمین‌شناسی فیروزه نیشابور، لاجورد و عقیق با حضور دانشجویان علاقه‌مند.',
    body:
      'در این نشست علمی مبانی شناسایی کانی‌های قیمتی و نیمه‌قیمتی، روش‌های آزمایشگاهی تشخیص نمونه‌های طبیعی و ظرفیت‌های گوهرسنگ‌های فلات ایران بررسی شد.',
    imageUrl: '/src/assets/images/gemology_turquoise_lapis_1796667280615.jpg',
  },
  {
    id: 3,
    title: 'فراخوان ارسال گزارش‌های صحرایی و عکس‌های زمین‌شناسی برای مجموعه ژئونگار',
    type: 'اطلاعیه دانشجویی',
    date: '۱۴۰۴/۰۷/۱۴',
    summary:
      'دانشجویان علاقه‌مند می‌توانند تصاویر پدیده‌های زمین‌شناسی و توضیحات علمی آن‌ها را برای انتشار در بخش رسانه انجمن ارسال کنند.',
    body:
      'کمیته محتوای علمی انجمن از دانشجویان مقاطع مختلف دعوت می‌کند عکس‌های باکیفیت خود از چین‌خوردگی‌ها، گسل‌ها، کانی‌ها و فسیل‌ها را همراه با موقعیت جغرافیایی و شرح کوتاه علمی به ایمیل انجمن ارسال نمایند.',
    imageUrl: '/src/assets/images/mineral_quartz_pyrite_1796667280171.jpg',
  },
];

// --- اردوها و بازدیدهای علمی ---
export const TRIPS_DATA = [
  {
    id: 1,
    title: 'اردوی علمی پیمایش زمین‌شناسی مسیر قزوین – الموت شرقی',
    location: 'گردنه قسطین‌لار و دره الموت (استان قزوین)',
    date: 'برنامه فصلی صحرایی',
    summary:
      'بررسی رخنمون‌های سازند کرج، اندازه‌گیری امتداد و شیب یال‌های تاقدیس با کمپاس کلینومتر و مطالعه گسل‌های راندگی البرز مرکزی.',
    highlights: '۵ ایستگاه صحرایی · آموزش برداشت دفترچه میدانی · نمونه‌برداری سنگ‌شناسی',
    imageUrl: '/src/assets/images/field_expedition_geology_1796667280810.jpg',
  },
  {
    id: 2,
    title: 'بازدید تخصصی از کانسارها و توده‌های نفوذی پهنه طارم سفلی',
    location: 'محور قزوین – منجیل – طارم',
    date: 'برنامه زمین‌شناسی اقتصادی و پترولوژی',
    summary:
      'آشنایی میدانی با دگرسانی‌های گرمابی، رگه‌های کوارتز-سولفیدی و روابط توده‌های آذرین درونی در زون البرز غربی.',
    highlights: 'پترولوژی صحرایی · کانی‌زایی گرمابی · تحلیل رگه‌ها',
    imageUrl: '/src/assets/images/hero_alborz_geology_1796667280894.jpg',
  },
  {
    id: 3,
    title: 'کارگاه عملی آماده‌سازی مقطع نازک و بررسی میکروسکوپی سنگ‌ها',
    location: 'آزمایشگاه سنگ‌شناسی دانشکده علوم پایه',
    date: 'کارگاه آزمایشگاهی',
    summary:
      'آموزش مراحل برش، صیقل‌کاری و مطالعه مقاطع نازک زیر نور پلاریزان برای دانشجویان کارشناسی.',
    highlights: 'آزمایشگاه پترولوژی · نور PPL و XPL',
    imageUrl: '/src/assets/images/university_geo_lab_1796667281912.jpg',
  },
];

// --- رسانه و پادکست انجمن ---
export const MEDIA_DATA = [
  {
    id: 1,
    title: 'پادکست علمی «صدای زمین» — قسمت اول: خوانش تاریخ زمین از روی سنگ‌های البرز',
    format: 'پادکست صوتی',
    duration: '۲۴ دقیقه',
    summary:
      'گفت‌وگویی شنیدنی درباره چگونگی بازسازی تاریخچه کوهزایی البرز و نقش پیمایش‌های دانشجویی در شناخت زمین‌شناسی ایران.',
    imageUrl: '/src/assets/images/hero_alborz_geology_1796667280894.jpg',
    mediaUrl: '',
  },
  {
    id: 2,
    title: 'مجموعه تصویری «ژئونگار» — شماره ۱: زیبایی‌شناسی بلورهای کوارتز و پیریت',
    format: 'مجموعه ژئونگار',
    duration: 'مستند تصویری',
    summary:
      'معرفی ویژگی‌های بلورشناسی و شرایط تشکیل هم‌زمان کانی‌های گرمابی همراه با عکاسی ماکرو.',
    imageUrl: '/src/assets/images/mineral_quartz_pyrite_1796667280171.jpg',
    mediaUrl: '',
  },
  {
    id: 3,
    title: 'ویدئوی آموزشی: مقدمه‌ای بر کار با میکروسکوپ پلاریزان در آزمایشگاه پترولوژی',
    format: 'ویدئوی آموزشی',
    duration: '۱۸ دقیقه',
    summary:
      'مرور بخش‌های اصلی میکروسکوپ، تنظیم آنالایزر و تشخیص کانی‌های اصلی سازنده سنگ‌ها.',
    imageUrl: '/src/assets/images/university_geo_lab_1796667281912.jpg',
    mediaUrl: '',
  },
];
