import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { href, isLocale, pages, pageUrl, publicPath, site, t, type Page } from '../../../data/site';
import { publicProjects } from '../../../data/projects';
import { CaseStudy, Home, Interior } from '../../../components/sections';

const descriptions = {
  home:t(`${site.name.en} (${site.name.ar}) is a Flutter developer. Explore his mobile apps, backend development, and AI automation projects.`,`${site.name.ar}، مطور تطبيقات Flutter. استكشف تطبيقاته لأندرويد وآيفون ومشاريعه في تطوير الأنظمة الخلفية وأتمتة الذكاء الاصطناعي.`),
  projects:t('Explore mobile applications and software projects by Abdelrahman Ibrahim.','استكشف تطبيقات الجوال والمشاريع البرمجية لعبدالرحمن إبراهيم.'),
  about:t('Meet Abdelrahman Ibrahim and explore his engineering background, development philosophy, and CV.','تعرّف على عبدالرحمن إبراهيم وخلفيته الهندسية وفلسفته في التطوير، واطّلع على سيرته الذاتية.'),
  services:t('Flutter development, backend systems, AI integration, and digital product development.','تطوير Flutter والأنظمة الخلفية ودمج الذكاء الاصطناعي وتطوير المنتجات الرقمية.'),
  experience:t('Explore software development experience, engineering education, Flutter training, and experiments from The Lab.','استكشف خبرة تطوير البرمجيات والتعليم الهندسي والتدريب على Flutter وتجارب المختبر.'),
  contact:t('Get in touch with Abdelrahman Ibrahim to discuss your software project.','تواصل مع عبدالرحمن إبراهيم لمناقشة مشروعك البرمجي.'),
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
    ? t('Abdelrahman Ibrahim | Flutter & Software Developer', 'عبدالرحمن إبراهيم | مطور برمجيات وتطبيقات Flutter')[locale]
    : (project?.name[locale] || pages[page][locale]) + ' — ' + site.name[locale];
  const description = project?.description[locale] || descriptions[page][locale];
  const canonical = pageUrl(locale,page,project?.slug);
  const english = pageUrl('en',page,project?.slug);
  const arabic = pageUrl('ar',page,project?.slug);
  const socialImage = {url:publicPath('/portfolio-social.jpeg'),width:1610,height:692,alt:site.name[locale]};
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
    {project ? <CaseStudy locale={locale} project={project}/> : page === 'home' ? <Home locale={locale}/> : <Interior locale={locale} page={page}/>}</>;
}
