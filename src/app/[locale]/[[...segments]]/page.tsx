import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { href, isLocale, pages, pageUrl, publicPath, site, t, type Page } from '../../../data/site';
import { publicProjects } from '../../../data/projects';
import { CaseStudy, Home, Interior, Links } from '../../../components/sections';

const descriptions = {
  home:site.introduction,
  projects:t('Explore mobile and software products built by Abdelrahman Ibrahim, tech founder and mechatronics engineer.','استكشف منتجات الجوال والبرمجيات التي بناها عبدالرحمن إبراهيم، مؤسس تقني ومهندس ميكاترونيات.'),
  about:t('Meet Abdelrahman Ibrahim: tech founder, software builder, and mechatronics engineer helping startups turn ideas into products.','تعرّف على عبدالرحمن إبراهيم: مؤسس تقني ومطور برمجيات ومهندس ميكاترونيات يساعد الشركات الناشئة على تحويل الأفكار إلى منتجات.'),
  services:t('Startup MVPs, mobile apps, backend systems, AI automation, and mechatronics prototypes from idea to launch.','نسخ أولية للشركات الناشئة وتطبيقات جوال وأنظمة خلفية وأتمتة بالذكاء الاصطناعي ونماذج ميكاترونيات، من الفكرة إلى الإطلاق.'),
  experience:t('Software development experience, mechatronics education, and experiments in connected products and automation.','خبرة في تطوير البرمجيات وتعليم في هندسة الميكاترونيات وتجارب في المنتجات المتصلة والأتمتة.'),
  links:t('Connect with Abdelrahman Ibrahim, tech founder, software builder, and mechatronics engineer.','تواصل مع عبدالرحمن إبراهيم، مؤسس تقني ومطور برمجيات ومهندس ميكاترونيات.'),
  contact:t('Discuss your startup idea, software MVP, or connected product with Abdelrahman Ibrahim.','ناقش فكرتك الناشئة أو نسختك البرمجية الأولية أو منتجك المتصل مع عبدالرحمن إبراهيم.'),
};

const mergedRoutes = {
  resume: 'about',
  lab: 'experience',
} as const;

function route(segments: string[] = []) {
  if (segments.length === 0) return {page:'home' as const};
  if (segments.length === 1 && Object.hasOwn(mergedRoutes, segments[0])) {
    const section = segments[0] as keyof typeof mergedRoutes;
    return {page:mergedRoutes[section], section};
  }
  if (segments.length === 1 && segments[0] !== 'home' && Object.hasOwn(pages,segments[0])) return {page:segments[0] as Exclude<Page,'home'>};
  if (segments.length === 2 && segments[0] === 'projects') {
    const project = publicProjects.find(value=>value.slug===segments[1]);
    if (project) return {page:'projects' as const,project};
  }
  notFound();
}

export function generateStaticParams() {
  return [{segments:[]},...[...Object.keys(pages), ...Object.keys(mergedRoutes)].filter(page=>page!=='home').map(page=>({segments:[page]})),...publicProjects.map(project=>({segments:['projects',project.slug]}))];
}

type Props = PageProps<'/[locale]/[[...segments]]'>;
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {locale,segments} = await params;
  if (!isLocale(locale)) notFound();
  const {page,project} = route(segments);
  const title = page === 'home'
    ? site.name[locale] + ' | ' + site.title[locale]
    : (project?.name[locale] || pages[page][locale]) + ' — ' + site.name[locale];
  const description = project?.description[locale] || descriptions[page][locale];
  const canonical = pageUrl(locale,page,project?.slug);
  const english = pageUrl('en',page,project?.slug);
  const arabic = pageUrl('ar',page,project?.slug);
  const socialImage = {url:publicPath('/portfolio-social.jpeg'),width:1915,height:821,alt:site.name[locale]};
  return {metadataBase:new URL(site.origin),title,description,
    alternates:{canonical,languages:{en:english,ar:arabic,'x-default':english}},
    verification:process.env.GOOGLE_SITE_VERIFICATION ? {google:process.env.GOOGLE_SITE_VERIFICATION} : undefined,
    robots:process.env.SITE_URL ? {index:true,follow:true,googleBot:{'max-image-preview':'large'}} : {index:false,follow:false},
    openGraph:{type:'website',siteName:site.name[locale],title,description,url:canonical,locale:locale==='ar'?'ar_EG':'en_US',alternateLocale:[locale==='ar'?'en_US':'ar_EG'],images:[socialImage]},
    twitter:{card:'summary_large_image',title,description,images:[socialImage]},
  };
}

export default async function PortfolioPage({params}:Props) {
  const {locale,segments} = await params;
  if (!isLocale(locale)) notFound();
  const {page,project,section} = route(segments);
  if (section) {
    const destination = href(locale,page);
    if (process.env.GITHUB_PAGES_BUILD !== '1') permanentRedirect(destination + '#' + section);
    const exportedDestination = publicPath(destination) + '/#' + section;
    return <meta httpEquiv="refresh" content={'0;url=' + exportedDestination}/>;
  }
  const schema = project && (project.googlePlayUrl || project.appStoreUrl) ? {
    '@context':'https://schema.org','@type':'SoftwareApplication',name:project.name[locale],description:project.description[locale],
    operatingSystem:project.platforms.join(', '),installUrl:project.googlePlayUrl || project.appStoreUrl,
  } : page === 'home' || page === 'about' ? {
    '@context':'https://schema.org','@type':'ProfilePage',url:pageUrl(locale,page),inLanguage:locale,
    isPartOf:{
      '@type':'WebSite',name:site.name.en,alternateName:site.name.ar,
      url:new URL(publicPath('/'),site.origin).href,inLanguage:['en','ar'],
    },
    mainEntity:{
      '@type':'Person','@id':pageUrl('en')+'#abdelrahman-ibrahim',name:site.name[locale],
      alternateName:locale==='ar'?[site.name.en,'عبد الرحمن إبراهيم']:[site.name.ar,'عبد الرحمن إبراهيم','عبدالرحمن ابراهيم','Abdel Rahman Ibrahim'],
      jobTitle:site.title[locale],description:descriptions.home[locale],url:pageUrl(locale),
      image:new URL(publicPath(site.portrait),site.origin).href,knowsLanguage:['ar','en'],
      sameAs:site.socials.filter(link=>link.href).map(link=>link.href),
    },
  } : null;
  return <>{schema && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}
    {project ? <CaseStudy locale={locale} project={project}/> : page === 'home' ? <Home locale={locale}/> : page === 'links' ? <Links locale={locale}/> : <Interior locale={locale} page={page}/>}</>;
}
