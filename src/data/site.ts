export type Locale = 'en' | 'ar';
export type Copy = Record<Locale, string>;
export const t = (en: string, ar: string): Copy => ({ en, ar });
export const locales = ['en', 'ar'] as const;
export const isLocale = (locale: string): locale is Locale => locale === 'en' || locale === 'ar';

export const site = {
  name: t('Abdelrahman Ibrahim', 'عبدالرحمن إبراهيم'),
  title: t('Software Developer & Digital Product Builder', 'مطور برمجيات ومنتجات رقمية'),
  introduction: t('I build modern mobile applications, scalable backend systems, and intelligent digital experiences that turn ideas into real products.', 'أطوّر تطبيقات جوال حديثة وأنظمة خلفية قابلة للتوسع وحلولًا رقمية ذكية تحوّل الأفكار إلى منتجات حقيقية.'),
  origin: process.env.SITE_URL || 'http://localhost:3000',
  availability: false,
  portrait: '/images/profile/portrait-color.webp',
  cv: '/documents/abdelrahman-ibrahim-cv.pdf',
  email: '3bdelrahman.ibrahim@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/3bdelrahman-ibrahim' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/3bdelrahman-ibrahim' },
    { label: 'Facebook', href: 'https://www.facebook.com/3bdelrahman.ibrahim' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@3bdelrahman_ibrahim' },
    { label: 'Instagram', href: '' },
    { label: 'Mostaql', href: '' },
    { label: 'WhatsApp', href: 'https://wa.me/201091602558' },
  ],
};

export const pages = {
  home: t('Home', 'الرئيسية'), projects: t('Projects', 'المشاريع'), about: t('About', 'نبذة عني'),
  services: t('Services', 'الخدمات'), contact: t('Contact', 'تواصل'), experience: t('Experience', 'الخبرة'),
  lab: t('The Lab', 'المختبر'), resume: t('CV', 'السيرة الذاتية'),
};
export type Page = keyof typeof pages;
export const href = (locale: Locale, page: Page = 'home') => '/' + locale + (page === 'home' ? '' : '/' + page);

export const biography = [
  t("I'm Abdelrahman Ibrahim, a Software Developer based in Cairo, Egypt, specializing in building modern mobile applications and scalable digital solutions.", 'أنا عبدالرحمن إبراهيم، مطور برمجيات متخصص في تطوير تطبيقات الهواتف الذكية والحلول الرقمية المتكاملة.'),
  t('I combine my engineering background with software development expertise to create reliable, intuitive, and high-performance products. My work spans mobile applications, backend systems, real-time platforms, artificial intelligence, and workflow automation.', 'أجمع بين خلفيتي الهندسية وخبرتي في تطوير البرمجيات لبناء تطبيقات احترافية تتميز بسهولة الاستخدام، والأداء العالي، وقابلية التوسع.'),
  t('From the initial idea to design, development, testing, and deployment, I help businesses and entrepreneurs transform their ideas into meaningful digital products.', 'أعمل على تحويل الأفكار إلى منتجات رقمية متكاملة، بداية من تحليل المتطلبات وتصميم تجربة المستخدم، مرورًا بالتطوير والاختبار، وصولًا إلى النشر والتشغيل.'),
];

export const skills = [
  { name: t('Mobile development', 'تطوير الجوال'), items: ['Flutter', 'Dart', 'Android', 'iOS', 'Riverpod', 'Bloc', 'GoRouter', 'Dio'] },
  { name: t('Backend & data', 'الأنظمة الخلفية والبيانات'), items: ['Firebase', 'Firestore', 'Supabase', 'PostgreSQL', 'REST APIs', 'Authentication', 'Cloudflare R2'] },
  { name: t('AI & automation', 'الذكاء الاصطناعي والأتمتة'), items: ['OpenAI API', 'Google Gemini', 'n8n', 'AI Agents', 'Webhooks', 'Telegram Bot API'] },
  { name: t('Engineering tools', 'أدوات التطوير'), items: ['Git', 'GitHub', 'Android Studio', 'Xcode', 'VS Code', 'Cursor', 'Figma', 'Postman'] },
  { name: t('Architecture', 'هندسة البرمجيات'), items: ['Clean Architecture', 'SOLID', 'Repository Pattern', 'Dependency Injection', 'State Management', 'Offline-first', 'Modular Architecture'] },
];

export const services = [
  { id: 'mobile', name: t('Mobile Application Development', 'تطوير تطبيقات الجوال'), intro: t('Flutter applications for Android and iOS, from the first build to store release.', 'تطبيقات Flutter لأندرويد وآيفون، من أول إصدار تجريبي حتى النشر في المتاجر.'), items: t('Flutter;Android and iOS;Responsive interfaces;Performance optimization;Store deployment', 'Flutter;أندرويد وآيفون;واجهات متجاوبة;تحسين الأداء;النشر في المتاجر') },
  { id: 'backend', name: t('Backend Development', 'تطوير الأنظمة الخلفية'), intro: t('APIs and data systems that support your product as it grows.', 'واجهات برمجية وأنظمة بيانات تدعم نمو منتجك.'), items: t('REST APIs;Database architecture;Authentication and roles;Firebase and Supabase;Real-time updates;Cloud storage', 'واجهات REST;تصميم قواعد البيانات;المصادقة والصلاحيات;Firebase وSupabase;تحديثات فورية;تخزين سحابي') },
  { id: 'ai', name: t('AI & Intelligent Automation', 'الذكاء الاصطناعي والأتمتة'), intro: t('Integrate AI where it helps users or takes repetitive work off your team.', 'دمج الذكاء الاصطناعي لخدمة المستخدمين وتخفيف الأعمال المتكررة عن الفريق.'), items: t('OpenAI and Gemini;AI agents;Workflow automation with n8n;Telegram bots;Notifications and reports', 'OpenAI وGemini;وكلاء الذكاء الاصطناعي;أتمتة العمل عبر n8n;بوتات تيليجرام;الإشعارات والتقارير') },
  { id: 'product', name: t('Digital Product Development', 'تطوير المنتجات الرقمية'), intro: t('Scope an MVP, prototype an idea, or improve a product already in use.', 'تحديد نطاق النسخة الأولية، أو اختبار فكرة بنموذج أولي، أو تحسين منتج قائم.'), items: t('Technical consultation;Requirements analysis;Software architecture;MVPs and prototypes;Maintenance and support', 'استشارات تقنية;تحليل المتطلبات;هندسة البرمجيات;النسخ الأولية والنماذج التجريبية;الصيانة والدعم') },
  { id: 'ui', name: t('UI Implementation', 'تنفيذ واجهات المستخدم'), intro: t('Translate Figma designs into responsive Flutter interfaces that work in Arabic and English.', 'تحويل تصاميم Figma إلى واجهات Flutter متجاوبة بالعربية والإنجليزية.'), items: t('Figma to Flutter;Design systems;Light and dark themes;RTL interfaces;Custom animations', 'من Figma إلى Flutter;أنظمة التصميم;الوضع الفاتح والداكن;واجهات من اليمين إلى اليسار;حركات مخصصة') },
];

export const processSteps = [
  [t('Discovery', 'الاكتشاف'), t('Understand the business, users, requirements, and objectives.', 'فهم النشاط والمستخدمين والمتطلبات والأهداف.')],
  [t('Planning & architecture', 'التخطيط والهندسة'), t('Define the architecture, database, and delivery milestones.', 'تحديد البنية وقاعدة البيانات ومراحل التسليم.')],
  [t('Design & development', 'التصميم والتطوير'), t('Build usable, maintainable interfaces and services.', 'بناء واجهات وخدمات سهلة الاستخدام والصيانة.')],
  [t('Testing & optimization', 'الاختبار والتحسين'), t('Check stability, security, and real-world usage.', 'اختبار الاستقرار والأمان وحالات الاستخدام الواقعية.')],
  [t('Launch & support', 'الإطلاق والدعم'), t('Prepare deployment, hand over documentation, and provide agreed support.', 'تجهيز النشر وتسليم التوثيق وتقديم الدعم المتفق عليه.')],
];

export const experience = [
  { period: t('Software development', 'تطوير البرمجيات'), title: site.title, detail: site.introduction },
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
