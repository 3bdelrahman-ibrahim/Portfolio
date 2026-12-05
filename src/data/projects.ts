import { t, type Copy } from './site';

export const categories = {
  mobile: t('Mobile Application', 'تطبيقات الجوال'), web: t('Web Application', 'تطبيقات الويب'),
  automation: t('AI & Automation', 'الذكاء الاصطناعي والأتمتة'), backend: t('Backend Systems', 'الأنظمة الخلفية'),
  experiments: t('Experiments', 'التجارب'),
};
export type Category = keyof typeof categories;
export const statuses = {
  published: t('Published', 'منشور'), completed: t('Completed', 'مكتمل'), development: t('In Development', 'قيد التطوير'),
  prototype: t('Prototype', 'نموذج أولي'), private: t('Private Client Project', 'مشروع خاص'), archived: t('Archived', 'مؤرشف'),
};

export interface Project {
  id: string; slug: string; name: Copy; description: Copy; overview: Copy; category: Copy; filters: Category[];
  platforms: string[]; technologies: string[]; features: Copy[]; icon?: string; coverImage?: string; screenshots: string[];
  status?: keyof typeof statuses; featured: boolean; published: boolean; googlePlayUrl?: string; appStoreUrl?: string;
  websiteUrl?: string; githubUrl?: string; demoUrl?: string; year?: number; client?: string; displayOrder: number;
  problem?: Copy; solution?: Copy; architecture?: Copy; challenges?: Copy; results?: Copy; identifiers?: { android?: string; ios?: string };
}
type Entry = Pick<Project, 'slug' | 'name' | 'description' | 'category' | 'filters'> & Partial<Project>;
function entry(displayOrder: number, details: Entry): Project {
  return { id: details.slug, displayOrder, overview: details.description, platforms: [], technologies: [], features: [], screenshots: [], featured: false, published: false, ...details };
}

const screenshots = (slug: string) => [1, 2, 3].map(index => '/images/' + slug + '/screen-' + index + '.webp');

export const projects: Project[] = [
  entry(1, {
    slug: 'salam-space', name: t('Salam Space', 'سلام سبيس'), category: t('Islamic mobile application', 'تطبيق إسلامي للجوال'), filters: ['mobile'],
    description: t('A daily companion for prayer, Quran reading, and connection with the Muslim community.', 'رفيق يومي للصلاة وقراءة القرآن والتواصل مع المجتمع المسلم.'),
    problem: t('Bring everyday worship tools and community resources into one mobile experience.', 'جمع أدوات العبادة اليومية وموارد المجتمع في تجربة واحدة على الجوال.'),
    solution: t('A bilingual Flutter app that brings prayer times, reading, remembrance, and community features together.', 'تطبيق Flutter ثنائي اللغة يجمع مواقيت الصلاة والقراءة والأذكار وميزات المجتمع.'),
    architecture: t('Flutter and Dart provide a shared mobile codebase with Arabic and English interfaces.', 'يوفر Flutter وDart قاعدة برمجية مشتركة بواجهات عربية وإنجليزية.'),
    results: t('The Android release is listed on Google Play under Abdelrahman Ibrahim.', 'إصدار أندرويد مدرج على Google Play باسم عبدالرحمن إبراهيم.'),
    platforms: ['Android', 'iOS'], technologies: ['Flutter', 'Dart'], featured: true, published: true, status: 'published',
    features: [t('Quran and daily Azkar', 'القرآن والأذكار اليومية'), t('Prayer times and Qibla', 'مواقيت الصلاة واتجاه القبلة'), t('Digital Tasbih', 'مسبحة رقمية'), t('Multiple visual themes', 'ثيمات متعددة'), t('Arabic and English', 'العربية والإنجليزية'), t('Local community events', 'فعاليات المجتمع المحلي')],
    icon: '/images/salam-space/icon.webp', screenshots: [1,2,3].map(index => '/images/salam-space/screen-' + index + '.webp'),
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.arab.salamspace', appStoreUrl: 'https://apps.apple.com/app/id6746654497', identifiers: { android: 'com.arab.salamspace', ios: '6746654497' },
  }),
  entry(2, {
    slug: 'drive-now', name: t('Drive Now', 'درايف ناو'), category: t('Transportation & ride-hailing', 'النقل وحجز الرحلات'), filters: ['mobile'],
    description: t('A ride-booking platform that connects passengers with local drivers.', 'منصة لحجز الرحلات تربط الركاب بالسائقين المحليين.'),
    problem: t('Make local trips easy to request and follow from pickup to arrival.', 'تسهيل طلب الرحلات المحلية ومتابعتها من نقطة الانطلاق إلى الوصول.'),
    solution: t('Riders can book a car or motorcycle, follow their route in real time, and choose a payment method.', 'يمكن للركاب حجز سيارة أو دراجة نارية ومتابعة مسارهم مباشرة واختيار وسيلة الدفع.'),
    results: t('The Android listing documents ride booking, live location tracking, and payment options.', 'توثّق صفحة أندرويد حجز الرحلات وتتبع الموقع مباشرة وخيارات الدفع.'),
    platforms: ['Android', 'iOS'], featured: true, published: true,
    features: [t('Car and motorcycle booking', 'حجز السيارات والدراجات النارية'), t('Live route tracking', 'تتبع المسار مباشرة'), t('Cash and electronic payments', 'دفع نقدي وإلكتروني'), t('Ratings and in-app support', 'التقييمات والدعم داخل التطبيق')],
    icon: '/images/drive-now/icon.webp', screenshots: [1,2,3].map(index => '/images/drive-now/screen-' + index + '.webp'),
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.drivenow.app', appStoreUrl: 'https://apps.apple.com/app/id6746598010', identifiers: { android: 'com.drivenow.app', ios: '6746598010' },
  }),
  entry(3, {
    slug: 'fahs-elriadah', name: t('Fahs Elriadah', 'فحص الريادة'), category: t('Automotive & IoT', 'السيارات وإنترنت الأشياء'), filters: ['mobile'],
    description: t('Live vehicle diagnostics from OBD-II hardware over Bluetooth Low Energy.', 'قراءة بيانات تشخيص المركبة لحظيًا من أجهزة OBD-II عبر البلوتوث منخفض الطاقة.'),
    problem: t('Make live vehicle data readable on a phone during a diagnostic session.', 'إتاحة قراءة بيانات المركبة مباشرة على الهاتف أثناء الفحص.'),
    solution: t('Pair with diagnostic hardware over BLE and surface vehicle readings in real time.', 'الاتصال بجهاز الفحص عبر BLE وعرض قراءات المركبة لحظيًا.'),
    architecture: t('ESP32 hardware bridges vehicle OBD-II data to the Flutter application over BLE.', 'ينقل جهاز ESP32 بيانات OBD-II إلى تطبيق Flutter عبر BLE.'),
    platforms: ['iOS'], technologies: ['Flutter', 'Dart', 'BLE', 'OBD-II', 'ESP32'], published: true, featured: true,
    icon: '/images/fahs-elriadah/icon.webp', screenshots: screenshots('fahs-elriadah'),
    appStoreUrl: 'https://apps.apple.com/app/id6748784700', identifiers: { ios: '6748784700' },
    features: [t('BLE device communication', 'الاتصال بالأجهزة عبر BLE'), t('Engine RPM and vehicle speed', 'سرعة دوران المحرك وسرعة المركبة'), t('Coolant temperature', 'درجة حرارة سائل التبريد'), t('Diagnostic trouble codes', 'رموز الأعطال التشخيصية')],
  }),
  entry(4,{slug:'mostaqel-assistant',name:t('Mostaqel Assistant','مساعد مستقل'),description:t('A productivity tool for discovering relevant freelance opportunities.','أداة إنتاجية لاكتشاف فرص العمل الحر المناسبة.'),category:t('Productivity & automation','الإنتاجية والأتمتة'),filters:['automation','experiments']}),
  entry(5, {
    slug: 'fooddash', name: t('FoodDash', 'فود داش'), category: t('Food delivery', 'توصيل الطعام'), filters: ['mobile'],
    description: t('A multi-restaurant ordering prototype that brings menus, offers, and shopping into one app.', 'نموذج أولي للطلب من مطاعم متعددة يجمع القوائم والعروض والتسوق في تطبيق واحد.'),
    features: [t('Restaurant and grocery browsing', 'تصفح المطاعم والبقالة'), t('Restaurant menus and offers', 'قوائم المطاعم والعروض'), t('Shopping cart', 'سلة التسوق')],
    screenshots: screenshots('fooddash'), status: 'prototype', published: true,
  }),
  entry(6,{slug:'misk-rahim',name:t('Misk / Rahim','مسك / رحيم'),description:t('A mobile product for essential Islamic tools.','منتج جوال للأدوات الإسلامية الأساسية.'),category:t('Islamic digital platform','منصة إسلامية رقمية'),filters:['mobile']}),
  entry(7, {
    slug: 'tranaqar', name: t('TranaQar', 'تران عقار'), category: t('Real estate', 'العقارات'), filters: ['mobile'],
    description: t('A real estate app for finding, listing, and managing properties in Saudi Arabia.', 'تطبيق عقاري للبحث عن العقارات وعرضها وإدارتها في السعودية.'),
    overview: t('Property seekers can browse listings and save favorites. Property owners can submit listings and manage inquiries.', 'يستطيع الباحثون تصفح العقارات وحفظ المفضلة، ويمكن للملاك إضافة العقارات وإدارة الاستفسارات.'),
    features: [t('Property search and filtering', 'البحث عن العقارات وتصفيتها'), t('Property details and saved listings', 'تفاصيل العقارات والمفضلة'), t('Listing review and contact requests', 'مراجعة الإعلانات وطلبات التواصل')],
    platforms: ['iOS'], technologies: ['Flutter', 'Dart', 'Firebase'], icon: '/images/tranaqar/icon.webp',
    screenshots: screenshots('tranaqar'), featured: true, published: true,
  }),
  entry(8, {
    slug: 'raqi-foods', name: t('RaqiFoods', 'راقي فودز'), category: t('Restaurant ordering', 'الطلب من المطاعم'), filters: ['mobile'],
    description: t('A branded mobile ordering app designed for an individual restaurant.', 'تطبيق جوال للطلبات مصمم بهوية مطعم واحد.'),
    features: [t('Branded menu and offers', 'قائمة وعروض بهوية المطعم'), t('Product discovery', 'استكشاف المنتجات')],
    coverImage: '/images/raqi-foods/cover.webp', published: true,
  }),
  entry(9, {
    slug: 'moulink', name: t('MouLink', 'مولينك'), category: t('Smart home & IoT', 'المنزل الذكي وإنترنت الأشياء'), filters: ['mobile', 'experiments'],
    description: t('A smart-home prototype that puts room controls and energy monitoring in a mobile dashboard.', 'نموذج أولي لمنزل ذكي يجمع التحكم في الغرف ومتابعة الطاقة في لوحة تحكم على الهاتف.'),
    overview: t('The project explores a mobile interface for controlling connected appliances and viewing home power usage.', 'يستكشف المشروع واجهة جوال للتحكم بالأجهزة المتصلة ومتابعة استهلاك الطاقة في المنزل.'),
    features: [t('Room-based device controls', 'التحكم في الأجهزة حسب الغرفة'), t('Home power dashboard', 'لوحة متابعة استهلاك الطاقة'), t('Custom PCB design', 'تصميم لوحة دوائر مطبوعة مخصصة')],
    technologies: ['IoT', 'Arduino'], coverImage: '/images/moulink/cover.webp', status: 'prototype', published: true,
  }),
  ...([
    ['rova','Rova','روفا','QR-based digital solution','حل رقمي قائم على رموز QR','web'],
    ['gathro','Gathro','غاثرو','','',''],
    ['talabytak','Talabytak','طلبيتك','B2B commerce platform','منصة تجارة بين الشركات','web'],
    ['pharmos-elite','PharmOS Elite','فارم أو إس إيليت','Pharmacy software','برنامج للصيدليات','web'],
    ['sawn-haqak','Sawn Haqak','صون حقك','Marketplace platform','منصة سوق إلكتروني','web'],
    ['mostaqel-monitor','Mostaqel Monitor','مراقب مستقل','Project monitoring and notifications','مراقبة المشاريع والإشعارات','backend'],
  ] as const).map(([slug,en,ar,category,arabic,filter],i)=>entry(i+10,{slug,name:t(en,ar),description:t(category,arabic),category:t(category,arabic),filters:filter?[filter]:[]})),
];

export const publicProjects = projects.filter(project => project.published).sort((a,b) => a.displayOrder - b.displayOrder);
