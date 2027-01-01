export type Locale = 'en' | 'ar';
export type Copy = Record<Locale, string>;
export const t = (en: string, ar: string): Copy => ({ en, ar });
export const locales = ['en', 'ar'] as const;
export const isLocale = (locale: string): locale is Locale => locale === 'en' || locale === 'ar';

export const site = {
  name: t('Abdelrahman Ibrahim', 'عبدالرحمن إبراهيم'),
  title: t('Tech Founder, Software Builder & Mechatronics Engineer', 'مؤسس تقني ومطور برمجيات ومهندس ميكاترونيات'),
  introduction: t('I help startups turn ideas into working products through software, automation, and mechatronics. From the first prototype to launch, I bring a founder’s focus and an engineer’s approach.', 'أساعد الشركات الناشئة على تحويل أفكارها إلى منتجات عملية من خلال البرمجيات والأتمتة والميكاترونيات. من النموذج الأولي إلى الإطلاق، أجمع بين رؤية المؤسس ومنهجية المهندس.'),
  origin: process.env.SITE_URL || 'http://localhost:3000',
  availability: false,
  cv: '/documents/abdelrahman-ibrahim-cv.pdf',

  portrait: '/images/profile/portrait.webp', 
  email: '3bdelrahman.ibrahim@gmail.com',

  socials: [
    { label: 'GitHub', href: 'https://github.com/3bdelrahman-ibrahim' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/3bdelrahman-ibrahim' },
    { label: 'Facebook', href: 'https://www.facebook.com/3bdelrahman.ibrahim' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@3bdelrahman_ibrahim' },
    { label: 'Instagram', href: '' },
    { label: 'Mostaql', href: 'https://mostaql.com/u/abdelrahmanibr' },
    { label: 'WhatsApp', href: 'https://wa.me/201091602558' },
  ],
};

export const pages = {
  home: t('Home', 'الرئيسية'), projects: t('Projects', 'المشاريع'), about: t('About', 'نبذة عني'),
  services: t('Services', 'الخدمات'), contact: t('Contact', 'تواصل'), experience: t('Experience', 'الخبرة'), links: t('Links', 'الروابط'),
};
export type Page = keyof typeof pages;
export const href = (locale: Locale, page: Page = 'home') => '/' + locale + (page === 'home' ? '' : '/' + page);

export const biography = [
  t("I'm Abdelrahman Ibrahim, a tech founder, software builder, and mechatronics engineer. I help startup founders shape ideas into products they can test, launch, and improve.", 'أنا عبدالرحمن إبراهيم، مؤسس تقني ومطور برمجيات ومهندس ميكاترونيات. أساعد مؤسسي الشركات الناشئة على تحويل أفكارهم إلى منتجات قابلة للاختبار والإطلاق والتحسين.'),
  t('My work brings together mobile apps, backend systems, AI automation, and the connection between software and physical devices. My mechatronics background helps me think about the whole system, from the user interface to the hardware it connects to.', 'يجمع عملي بين تطبيقات الجوال والأنظمة الخلفية وأتمتة الذكاء الاصطناعي والربط بين البرمجيات والأجهزة. تساعدني خلفيتي في الميكاترونيات على فهم النظام ككل، من واجهة المستخدم إلى الأجهزة المتصلة به.'),
  t('I work with founders to define a practical first version, make technical decisions, and build toward real user feedback. The goal is a useful product with a clear path to its next stage.', 'أعمل مع المؤسسين لتحديد نسخة أولى عملية، واتخاذ القرارات التقنية، وبناء المنتج واختباره مع المستخدمين. الهدف منتج مفيد وخطوة تالية واضحة لتطويره.'),
];

export const skills = [
  { name: t('Mobile development', 'تطوير الجوال'), items: ['Flutter', 'Dart', 'Android', 'iOS', 'Riverpod', 'Bloc', 'GoRouter', 'Dio'] },
  { name: t('Backend & data', 'الأنظمة الخلفية والبيانات'), items: ['Firebase', 'Firestore', 'Supabase', 'PostgreSQL', 'REST APIs', 'Authentication', 'Cloudflare R2'] },
  { name: t('AI & automation', 'الذكاء الاصطناعي والأتمتة'), items: ['OpenAI API', 'Google Gemini', 'n8n', 'AI Agents', 'Webhooks', 'Telegram Bot API'] },
  { name: t('Development tools', 'أدوات التطوير'), items: ['Git', 'GitHub', 'Android Studio', 'Xcode', 'VS Code', 'Cursor', 'Figma', 'Postman'] },
  { name: t('Architecture', 'هندسة البرمجيات'), items: ['Clean Architecture', 'SOLID', 'Repository Pattern', 'Dependency Injection', 'State Management', 'Offline-first', 'Modular Architecture'] },
];

export const services = [
  { id: 'mobile', name: t('Mobile Apps for Startups', 'تطبيقات الجوال للشركات الناشئة'), intro: t('Build and launch your first mobile product with Flutter for Android and iOS.', 'بناء أول منتج جوال لشركتك وإطلاقه باستخدام Flutter لأندرويد وآيفون.'), items: t('Flutter;Android and iOS;Responsive interfaces;Performance optimization;Store deployment', 'Flutter;أندرويد وآيفون;واجهات متجاوبة;تحسين الأداء;النشر في المتاجر') },
  { id: 'backend', name: t('Backend & Product Infrastructure', 'الأنظمة الخلفية والبنية التقنية'), intro: t('Give your startup a foundation for user accounts, data, APIs, and connected services.', 'تأسيس البنية التقنية لشركتك: حسابات المستخدمين والبيانات والواجهات البرمجية والخدمات المتصلة.'), items: t('REST APIs;Database architecture;Authentication and roles;Firebase and Supabase;Real-time updates;Cloud storage', 'واجهات REST;تصميم قواعد البيانات;المصادقة والصلاحيات;Firebase وSupabase;تحديثات فورية;تخزين سحابي') },
  { id: 'ai', name: t('AI & Intelligent Automation', 'الذكاء الاصطناعي والأتمتة'), intro: t('Help small teams do more with practical AI features and automated operations.', 'مساعدة الفرق الصغيرة على إنجاز المزيد بميزات ذكاء اصطناعي عملية وأتمتة العمليات.'), items: t('OpenAI and Gemini;AI agents;Workflow automation with n8n;Telegram bots;Notifications and reports', 'OpenAI وGemini;وكلاء الذكاء الاصطناعي;أتمتة العمل عبر n8n;بوتات تيليجرام;الإشعارات والتقارير') },
  { id: 'product', name: t('MVPs & Technical Direction', 'النسخ الأولية والتوجيه التقني'), intro: t('Turn a startup idea into a focused MVP with clear priorities and a practical technical plan.', 'تحويل فكرة شركتك الناشئة إلى نسخة أولية محددة النطاق، بأولويات واضحة وخطة تقنية عملية.'), items: t('Technical consultation;Requirements analysis;Software architecture;MVPs and prototypes;Maintenance and support', 'استشارات تقنية;تحليل المتطلبات;هندسة البرمجيات;النسخ الأولية والنماذج التجريبية;الصيانة والدعم') },
  { id: 'ui', name: t('Product Interfaces', 'واجهات المنتجات'), intro: t('Build clear, responsive interfaces that help your first users get value in Arabic and English.', 'بناء واجهات واضحة ومتجاوبة تساعد مستخدميك الأوائل على الاستفادة من المنتج بالعربية والإنجليزية.'), items: t('Figma to Flutter;Design systems;Light and dark themes;RTL interfaces;Custom animations', 'من Figma إلى Flutter;أنظمة التصميم;الوضع الفاتح والداكن;واجهات من اليمين إلى اليسار;حركات مخصصة') },
  { id: 'mechatronics', name: t('Mechatronics & Connected Products', 'الميكاترونيات والمنتجات المتصلة'), intro: t('Explore how your physical product can connect to software, mobile controls, and live data.', 'استكشاف ربط منتجك المادي بالبرمجيات والتحكم عبر الجوال والبيانات الفورية.'), items: t('System requirements;Connected-device prototypes;BLE and IoT integration;Device dashboards;Hardware–software integration', 'متطلبات الأنظمة;نماذج الأجهزة المتصلة;تكامل BLE وإنترنت الأشياء;لوحات متابعة الأجهزة;تكامل الأجهزة والبرمجيات') },
];

export const processSteps = [
  [t('Understand the opportunity', 'فهم الفرصة'), t('Identify the problem, the first users, and the assumptions worth testing.', 'تحديد المشكلة والمستخدمين الأوائل والافتراضات التي تحتاج إلى اختبار.')],
  [t('Define the first version', 'تحديد النسخة الأولى'), t('Choose the essential features, technical approach, and delivery milestones.', 'اختيار الميزات الأساسية والمنهج التقني ومراحل التسليم.')],
  [t('Prototype & build', 'النمذجة والبناء'), t('Build the software and explore device integrations where the product needs them.', 'بناء البرمجيات واستكشاف تكامل الأجهزة عندما يحتاج المنتج إليها.')],
  [t('Test with real use', 'الاختبار العملي'), t('Check usability, reliability, and how the parts work together.', 'اختبار سهولة الاستخدام والاعتمادية وتكامل أجزاء النظام.')],
  [t('Launch & iterate', 'الإطلاق والتحسين'), t('Release the product, learn from feedback, and plan the next improvements.', 'إطلاق المنتج والتعلم من ملاحظات المستخدمين وتحديد التحسينات التالية.')],
];

export const experience = [
  { period: t('Product building & engineering', 'بناء المنتجات والهندسة'), title: site.title, detail: site.introduction },
  { period: t('Professional training', 'التدريب المهني'), title: t('Flutter Development', 'تطوير تطبيقات Flutter'), detail: t('Route Academy', 'أكاديمية Route') },
  { period: t('2019–2024', '٢٠١٩–٢٠٢٤'), title: t('Bachelor’s in Mechatronics Engineering', 'بكالوريوس هندسة الميكاترونيات'), detail: t('Canadian International College (CIC)', 'الكلية الكندية الدولية (CIC)') },
];

export interface Testimonial {
  client: string; project: string; review: Copy; country?: Copy; photo?: string; rating?: number; source?: string;
}
export const testimonials: Testimonial[] = [];

export const publicPath = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH || '') + path;

export function pageUrl(locale: Locale, page: Page = 'home', projectSlug?: string) {
  const path = href(locale, page) + (projectSlug ? '/' + projectSlug : '');
  return new URL(publicPath(path) + (process.env.GITHUB_PAGES_BUILD === '1' ? '/' : ''), site.origin).href;
}
