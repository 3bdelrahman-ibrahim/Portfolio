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

const screenshots = (slug: string) => [1, 2, 3].map(index => `/images/${slug}/screen-${index}.webp`);

export const projects: Project[] = [
  entry(1, {
    slug: 'salam-space', name: t('Rahim', 'رحيم'), category: t('Islamic mobile application', 'تطبيق إسلامي للجوال'), filters: ['mobile'],
    description: t('A daily companion for Muslims', 'رفيق المسلم اليومي'),
    platforms: ['Android', 'iOS'], technologies: ['Flutter', 'Dart'], featured: true, published: true,
    features: [t('Quran and daily Azkar', 'القرآن والأذكار اليومية'), t('Prayer times and Qibla', 'مواقيت الصلاة واتجاه القبلة'), t('Digital Tasbih', 'مسبحة رقمية')],
    coverImage: '/images/salam-space/cover.webp',
    icon: '/images/salam-space/icon.webp', screenshots: screenshots('salam-space'),
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.arab.salamspace', appStoreUrl: 'https://apps.apple.com/app/id6746654497', identifiers: { android: 'com.arab.salamspace', ios: '6746654497' },
  }),
  entry(2, {
    slug: 'drive-now', name: t('Drive Now', 'درايف ناو'), category: t('Transportation & ride-hailing', 'النقل وحجز الرحلات'), filters: ['mobile'],
    description: t('A ride-booking and smart transportation app', 'تطبيق حجز الرحلات والنقل الذكي'),
    problem: t('Make local trips easy to request and follow from pickup to arrival.', 'تسهيل طلب الرحلات المحلية ومتابعتها من نقطة الانطلاق إلى الوصول.'),
    solution: t('Riders can book a car or motorcycle, follow their route in real time, and choose a payment method.', 'يمكن للركاب حجز سيارة أو دراجة نارية ومتابعة مسارهم مباشرة واختيار وسيلة الدفع.'),
    results: t('The Android listing documents ride booking, live location tracking, and payment options.', 'توثّق صفحة أندرويد حجز الرحلات وتتبع الموقع مباشرة وخيارات الدفع.'),
    platforms: ['Android', 'iOS'], featured: true, published: true,
    features: [t('Car and motorcycle booking', 'حجز السيارات والدراجات النارية'), t('Live route tracking', 'تتبع المسار مباشرة'), t('Cash and electronic payments', 'دفع نقدي وإلكتروني'), t('Ratings and in-app support', 'التقييمات والدعم داخل التطبيق')],
    coverImage: '/images/drive-now/cover.webp', icon: '/images/drive-now/icon.webp', screenshots: screenshots('drive-now'),
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.drivenow.app', appStoreUrl: 'https://apps.apple.com/app/id6746598010', identifiers: { android: 'com.drivenow.app', ios: '6746598010' },
  }),
  entry(3, {
    slug: 'school', name: t('Schoolify', 'سكوليفاي'), category: t('Education', 'التعليم'), filters: ['mobile'],
    description: t('An AI-powered school attendance management system', 'نظام إدارة الحضور المدرسي بالذكاء الاصطناعي'),
    platforms: ['Android', 'iOS'], featured: true, published: true,
    features: [t('QR attendance check-in', 'تسجيل الحضور برمز QR'), t('Class attendance reports', 'تقارير حضور الفصول')],
    coverImage: '/images/school/cover.webp', icon: '/images/school/icon.webp', screenshots: screenshots('school'),
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.arab.schoolify',
    appStoreUrl: 'https://apps.apple.com/app/id6748784700',
  }),
  entry(4, {
    slug: 'akl-mantqaty', name: t('Akl Mantqaty', 'أكل منطقتي'), category: t('Food delivery', 'توصيل الطعام'), filters: ['mobile'],
    description: t('A complete platform for ordering food from nearby restaurants and having it delivered', 'منصة متكاملة لطلب الطعام وتوصيله من المطاعم القريبة'),
    platforms: ['Android', 'iOS'], featured: true, published: true,
    features: [t('Explore nearby restaurants and menus', 'استكشاف المطاعم القريبة وقوائمها'), t('Track your delivery', 'متابعة توصيل الطلب')],
    coverImage: '/images/akl-mantqaty/cover.webp', icon: '/images/akl-mantqaty/icon.webp', screenshots: screenshots('akl-mantqaty'),
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.abdlerahman.akl-mantqaty',
    appStoreUrl: 'https://apps.apple.com/app/id6748784700',
  }),
];

export const publicProjects = projects.filter(project => project.published).sort((a,b) => a.displayOrder - b.displayOrder);
