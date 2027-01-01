import { ArrowDownToLine, ArrowUpRight, Boxes, Code2, Cpu, Database, FlaskConical, PanelsTopLeft, Smartphone, Workflow } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { publicProjects, statuses, type Project } from '../data/projects';
import { biography, experience, href, pages, processSteps, publicPath, services, site, skills, type Locale, type Page } from '../data/site';
import { Artwork, Gallery, Preferences, PrintButton, ProjectCard, ProjectGrid, ProjectIcon, ScrollToTop, Wordmark } from './controls';
import { InquiryForm } from './inquiry-form';

const language = (locale:Locale) => (en:string, ar:string) => locale === 'ar' ? ar : en;
const serviceIcons = [Smartphone,Database,Workflow,Boxes,PanelsTopLeft,Cpu];
const skillIcons = [Smartphone,Database,Workflow,Code2,Boxes];
const socialOrder = ['Facebook', 'LinkedIn', 'TikTok', 'WhatsApp'];
const links = [
  {label:'Email',href:site.email && 'mailto:' + site.email},
  ...socialOrder.map(label => site.socials.find(link => link.label === label)),
].filter(link => link !== undefined).filter(link => link.href !== '');
const socialMarks: Record<string, string> = {
  LinkedIn: 'linkedin', Facebook: 'facebook', WhatsApp: 'whatsapp',
};

function Socials({locale}: {locale:Locale}) {
  return <div className="socials">{links.map(link => {
    const isEmail = link.label === 'Email';
    const mark = socialMarks[link.label];
    const label = isEmail ? (locale === 'ar' ? 'البريد الإلكتروني عبر Gmail' : 'Gmail') : link.label;
    return <a key={link.label} href={link.href} aria-label={label} className="icon">
      {isEmail ? <Image src={publicPath('/icons/social/gmail.svg')} alt="" width={19} height={15} unoptimized/> :
        link.label === 'TikTok' ? <Image className="social-tiktok" src={publicPath('/icons/social/tiktok.svg')} alt="" width={19} height={20} unoptimized/> :
        mark ? <span className="social-mark" data-brand={mark} aria-hidden="true" style={{ maskImage: 'url(' + publicPath('/icons/social/' + mark + '.svg') + ')' }}/> :
        <ArrowUpRight size={17} aria-hidden="true"/>}
    </a>;
  })}</div>;
}

function Portrait({locale,large=false}: {locale:Locale;large?:boolean}) {
  return <div className={'portrait' + (large?' large-portrait':'')}>{site.portrait ? <Image src={publicPath(site.portrait)} alt={site.name[locale]} width={640} height={640} sizes={large ? '320px' : '176px'} loading={large ? 'lazy' : 'eager'}/> : <Image src={publicPath('/icon.png')} alt={site.name[locale]} width={192} height={192} unoptimized/>}</div>;
}

export function Intro({eyebrow,title,description}: {eyebrow:string;title:string;description?:string}) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="lede">{description}</p>}</div>;
}

function SectionTitle({eyebrow,title,description}: {eyebrow?:string;title:string;description?:string}) {
  return <div className="section-title">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function ServiceList({locale, compact=false}: {locale:Locale;compact?:boolean}) {
  return <div className="service-list">{(compact ? services.slice(0,3) : services).map((service,index) => {
    const Icon = serviceIcons[index % serviceIcons.length];
    return <article key={service.id} id={service.id}><Icon size={24}/><div><h3>{service.name[locale]}</h3><p>{service.intro[locale]}</p>
      {!compact && <ul className="chips">{service.items[locale].split(/[;؛]/).map(item => item.trim()).filter(Boolean).map(item => <li key={item}>{item}</li>)}</ul>}</div>
      {compact && <Link className="icon service-link" aria-label={service.name[locale]} href={href(locale,'services') + '#' + service.id}><ArrowUpRight size={18}/></Link>}
    </article>;
  })}</div>;
}

function Process({locale}: {locale:Locale}) {
  const l = language(locale);
  return <section className="section"><SectionTitle title={l('How I work','كيف أعمل')}/><ol className="process">{processSteps.map(([title,description],index) => <li key={title.en}><span className="micro">{String(index + 1).padStart(2,'0')}</span><div><h3>{title[locale]}</h3><p>{description[locale]}</p></div></li>)}</ol></section>;
}

function Cta({locale}: {locale:Locale}) {
  const l = language(locale);
  return <section className="cta"><div><p className="eyebrow">{l('PROJECT INQUIRIES','طلبات المشاريع')}</p><h2>{l('Let’s build your next product.','لنبنِ منتجك القادم.')}</h2><p>{l('From software MVPs to connected products, let’s find a practical way to bring your idea to life.','من النسخ البرمجية الأولية إلى المنتجات المتصلة، لنحدد طريقًا عمليًا لتحويل فكرتك إلى واقع.')}</p></div><Link className="button primary" href={href(locale,'contact')}>{l('Let’s work together','لنعمل معًا')} <ArrowUpRight size={18}/></Link></section>;
}

export { Home } from './home';

function Timeline({locale}: {locale:Locale}) {
  return <div className="timeline">{experience.map(event => <article key={event.period.en + event.title.en}><span className="micro">{event.period[locale]}</span><h3>{event.title[locale]}</h3><p>{event.detail[locale]}</p></article>)}</div>;
}

function Skills({locale}: {locale:Locale}) {
  const l = language(locale);
  return <section className="section"><SectionTitle title={l('Technical skills','المهارات التقنية')}/><div className="skill-list">{skills.map((skill,index) => {
    const Icon = skillIcons[index % skillIcons.length];
    return <div key={skill.name.en}><h3><Icon size={18}/>{skill.name[locale]}</h3><ul className="chips">{skill.items.map(item => <li key={item} dir="ltr">{item}</li>)}</ul></div>;
  })}</div></section>;
}

const labItems = [
  {Icon:Workflow, title:{en:'AI agents & n8n', ar:'الوكلاء الذكيون وn8n'}, body:{en:'Exploring ways to connect AI features, notifications, and routine workflows.', ar:'استكشاف طرق ربط ميزات الذكاء الاصطناعي والإشعارات وسير العمل المتكرر.'}},
  {Icon:Cpu, title:{en:'BLE & IoT', ar:'البلوتوث منخفض الطاقة وإنترنت الأشياء'}, body:{en:'Exploring how mobile apps, physical devices, and real-time data can work together.', ar:'استكشاف تكامل تطبيقات الجوال والأجهزة المادية والبيانات الفورية.'}},
  {Icon:FlaskConical, title:{en:'Flutter experiments', ar:'تجارب Flutter'}, body:{en:'Prototyping interactions, localization patterns, and mobile interfaces.', ar:'نمذجة التفاعلات وأنماط الترجمة وواجهات الجوال.'}},
  {Icon:Code2, title:{en:'Developer tools & open source', ar:'أدوات المطورين والمصدر المفتوح'}, body:{en:'Utilities and productivity ideas for everyday development.', ar:'أدوات وأفكار إنتاجية لعمليات التطوير اليومية.'}},
];

export function Links({locale}: {locale:Locale}) {
  const l = language(locale);
  const social = (label:string) => site.socials.find(link => link.label === label)?.href || '';
  const items = [
    ['Portfolio', l('Startup products, software & mechatronics','منتجات الشركات الناشئة والبرمجيات والميكاترونيات'), publicPath(href(locale)) + (process.env.GITHUB_PAGES_BUILD === '1' ? '/' : '')],
    ['Google Play', l('My Android apps','تطبيقاتي على أندرويد'), 'https://play.google.com/store/apps/dev?id=8463049699541095936'],
    ['App Store', l('My developer page on Apple','صفحة المطور على Apple'), 'https://apps.apple.com/us/developer/abdelrahman-ibrahim/id1817224462'],
    ['GitHub', l('Code and projects','الكود والمشاريع'), social('GitHub')],
    ['LinkedIn', l('Professional profile','الملف المهني'), social('LinkedIn')],
    ['Mostaql', l('Work with me on your product','تعاون معي لبناء منتجك'), social('Mostaql')],
    ['TikTok', l('Follow me','تابعني'), social('TikTok')],
    ['Facebook', l('Follow me','تابعني'), social('Facebook')],
    ['WhatsApp', l('The fastest way to reach me','أسرع طريقة توصلني'), social('WhatsApp')],
    ['Email', site.email, 'mailto:' + site.email],
  ].filter(([,,url]) => url);
  return <div className="links-page">
    <div className="links-top"><Preferences locale={locale}/></div>
    <Portrait locale={locale}/>
    <h1>{site.name[locale]}</h1>
    <p>{site.title[locale]}</p>
    <ul>{items.map(([title,note,url],index) => <li key={title} style={{animationDelay: index * 60 + 'ms'}}><a href={url}><span><strong>{title}</strong><small>{note}</small></span><ArrowUpRight size={18} aria-hidden="true"/></a></li>)}</ul>
    <small>© {new Date().getFullYear()} {site.name[locale]}</small>
  </div>;
}

export function Interior({locale,page}: {locale:Locale;page:Exclude<Page,'home'>}) {
  const l = language(locale);
  return <div className="shell interior">
    {page === 'projects' && <><Intro eyebrow={l('PORTFOLIO','ملف الأعمال')} title={l('Selected work','أعمال مختارة')} description={l('A selection of mobile and software products, from practical problems to working solutions.','مجموعة من منتجات الجوال والبرمجيات، من مشكلات عملية إلى حلول قابلة للاستخدام.')}/><ProjectGrid locale={locale} projects={publicProjects}/><Cta locale={locale}/></>}
    {page === 'about' && <><Intro eyebrow={pages.about[locale]} title={site.name[locale]} description={site.title[locale]}/>
      <section className="about-layout"><Portrait locale={locale} large/><div className="prose">{biography.map(para=><p key={para.en}>{para[locale]}</p>)}<p>{l('I bring a mechatronics perspective to product decisions: understand the system, test the assumptions, and make the software and devices work together.','أطبق منظور الميكاترونيات في قرارات المنتج: فهم النظام واختبار الافتراضات وتحقيق التكامل بين البرمجيات والأجهزة.')}</p><p>{l('I collaborate with startup founders and teams remotely, helping them move from an early idea to a practical plan and a working product.','أتعاون عن بُعد مع مؤسسي الشركات الناشئة وفرقها للانتقال من الفكرة الأولية إلى خطة عملية ومنتج يعمل.')}</p></div></section>
      <section className="section prose"><SectionTitle title={l('How I think about products','كيف أفكر في المنتجات')}/><p>{l('Start with a real problem and build the smallest useful solution. I balance the needs of users, the business, and the engineering work so a first version can lead to a better next version.','أبدأ بمشكلة حقيقية وأبني أصغر حل مفيد لها. أوازن بين احتياجات المستخدمين والعمل والجوانب الهندسية، حتى تكون النسخة الأولى أساسًا لنسخة أفضل.')}</p><p>{l('Whether the idea is an app, an automated workflow, or a connected device, I focus on what we can test, learn, and improve next.','سواء كانت الفكرة تطبيقًا أو سير عمل مؤتمتًا أو جهازًا متصلًا، أركز على ما يمكن اختباره والتعلم منه وتحسينه في الخطوة التالية.')}</p></section>
      <section className="section" id="resume">
        <SectionTitle title={l('CV','السيرة الذاتية')}/>
        <div className="resume-actions no-print"><PrintButton locale={locale}/>{site.cv && <a className="button quiet" href={publicPath(site.cv)} download><ArrowDownToLine size={17}/>{l('Download CV','تنزيل السيرة الذاتية')}</a>}</div>
        <section className="section prose">
          <SectionTitle title={l('Professional summary','الملخص المهني')}/>
          <p>{l('Tech founder, software builder, and mechatronics engineer with approximately four years of software development experience. I help startups define MVPs, build mobile apps and backend systems, and explore automation and connected-device integrations from prototype to launch.', 'مؤسس تقني ومطور برمجيات ومهندس ميكاترونيات بخبرة تقارب أربع سنوات في تطوير البرمجيات. أساعد الشركات الناشئة على تحديد النسخ الأولية وبناء تطبيقات الجوال والأنظمة الخلفية واستكشاف الأتمتة وتكامل الأجهزة المتصلة، من النموذج الأولي إلى الإطلاق.')}</p>
        </section>
        <section className="section">
          <SectionTitle title={l('Selected projects','مشاريع مختارة')}/>
          <ul>{publicProjects.map(project=><li key={project.id}><strong>{project.name[locale]}</strong> · {project.description[locale]}</li>)}</ul>
        </section>
        <Skills locale={locale}/>
        <section className="section">
          <SectionTitle title={l('Experience & education','الخبرة والتعليم')}/>
          <Timeline locale={locale}/>
        </section>
      </section>
      <Cta locale={locale}/></>}
    {page === 'services' && <><Intro eyebrow={pages.services[locale]} title={l('Technical help for your next stage','دعم تقني لمرحلتك القادمة')} description={l('Hands-on product building for startups: MVPs, mobile apps, backend systems, automation, and mechatronics prototypes.','بناء عملي لمنتجات الشركات الناشئة: نسخ أولية وتطبيقات جوال وأنظمة خلفية وأتمتة ونماذج ميكاترونيات.')}/><ServiceList locale={locale}/><Process locale={locale}/><Cta locale={locale}/></>}
    {page === 'experience' && <><Intro eyebrow={pages.experience[locale]} title={l('Experience & education','الخبرة والتعليم')} description={l('The software experience and mechatronics foundation behind my approach to building startup products.','الخبرة البرمجية والأساس الهندسي في الميكاترونيات اللذان يشكلان منهجي في بناء منتجات الشركات الناشئة.')}/><Timeline locale={locale}/><Skills locale={locale}/>
      <section className="section" id="lab">
        <SectionTitle title={l('The Lab','المختبر')}/>
        <p>{l('A space to explore startup ideas, connected devices, automation, and software prototypes before they become products.','مساحة لاستكشاف أفكار الشركات الناشئة والأجهزة المتصلة والأتمتة والنماذج البرمجية قبل تحويلها إلى منتجات.')}</p>
        <div className="lab-list">
          {labItems.map(({Icon,title,body}) => <article key={title.en}><Icon size={24}/><h3>{title[locale]}</h3><p>{body[locale]}</p></article>)}
        </div>
      </section></>}
    {page === 'contact' && <><Intro eyebrow={pages.contact[locale]} title={l('Let’s build your next product.','لنبنِ منتجك القادم.')} description={l('Tell me about your startup, software idea, or mechatronics product. Share your current stage and what you want to build next.','أخبرني عن شركتك الناشئة أو فكرتك البرمجية أو منتج الميكاترونيات الذي تعمل عليه. شاركني مرحلتك الحالية وما تريد بناءه بعد ذلك.')}/><InquiryForm locale={locale} endpoint={process.env.GITHUB_PAGES_BUILD === '1' ? process.env.CONTACT_ENDPOINT : '/api/contact'}/></>}
  </div>;
}

export function CaseStudy({locale,project}: {locale:Locale;project:Project}) {
  const l = language(locale);
  const sections = [
    [l('Overview','نظرة عامة'),project.overview], [l('Problem & objectives','المشكلة والأهداف'),project.problem],
    [l('Solution & implementation','الحل والتنفيذ'),project.solution], [l('Technical architecture','البنية التقنية'),project.architecture],
    [l('Development challenges','تحديات التطوير'),project.challenges], [l('Results','النتائج'),project.results],
  ] as const;
  const related = publicProjects.filter(other=>other.id!==project.id).slice(0,2);
  return <article className="shell interior case-study">
    <nav className="breadcrumbs" aria-label={l('Breadcrumbs','مسار التنقل')}><Link href={href(locale,'projects')}>{pages.projects[locale]}</Link><span>/</span><span aria-current="page">{project.name[locale]}</span></nav>
    <div className="case-heading"><ProjectIcon project={project}/><Intro eyebrow={project.category[locale]} title={project.name[locale]} description={project.description[locale]}/></div>
    <div className="case-meta tags">{project.status && <span>{statuses[project.status][locale]}</span>}{project.platforms.map(item=><span key={item}>{item}</span>)}{project.year && <span>{project.year}</span>}</div>
    <div className="store-actions">
      <StoreButtons locale={locale} googlePlayUrl={project.googlePlayUrl} appStoreUrl={project.appStoreUrl}/>
    {([['Website',l('Website','الموقع'),project.websiteUrl],['GitHub','GitHub',project.githubUrl],['Demo',l('Demo','العرض التجريبي'),project.demoUrl]] as const).map(([id,label,url])=>url && <a className="button secondary" key={id} href={url}>{label}</a>)}</div>
    <Artwork project={project} locale={locale} full/>
    {project.screenshots.length > 0 && <Gallery project={project} locale={locale}/>}
    <div className="case-content"><div className="prose">{sections.map(([title,copy])=>copy && <section key={title}><h2>{title}</h2><p>{copy[locale]}</p></section>)}</div><aside>
      {project.features.length > 0 && <section><h2>{l('Key features','الميزات الرئيسية')}</h2><ul>{project.features.map(feature=><li key={feature.en}>{feature[locale]}</li>)}</ul></section>}
      {project.technologies.length > 0 && <section><h2>{l('Technology','التقنيات')}</h2><ul className="chips">{project.technologies.map(item=><li key={item} dir="ltr">{item}</li>)}</ul></section>}
    </aside></div>
    {related.length > 0 && <section className="section"><SectionTitle title={l('Related projects','مشاريع ذات صلة')}/><div className="project-grid">{related.map(other=><ProjectCard key={other.id} project={other} locale={locale}/>)}</div></section>}<Cta locale={locale}/>
  </article>;
}

function StoreButtons({locale, googlePlayUrl, appStoreUrl}: {locale:Locale; googlePlayUrl?:string; appStoreUrl?:string}) {
  const l=language(locale);
  return <>
      {googlePlayUrl && <a className="store" href={googlePlayUrl}>
        <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#00D1FF" d="M3 2.5c-.5.4-.8 1-.8 1.7v15.6c0 .7.3 1.3.8 1.7l9.5-9.5Z"/>
          <path fill="#78E34C" d="M3 2.5c.5-.5 1.3-.6 2-.2l11.4 6.1-3.9 3.6Z"/>
          <path fill="#FFCE00" d="m16.4 8.4 4.5 2.4a1.4 1.4 0 0 1 0 2.4l-4.5 2.4-3.9-3.6Z"/>
          <path fill="#FF3B65" d="m12.5 12 3.9 3.6L5 21.7c-.7.4-1.5.3-2-.2Z"/>
        </svg>
        <span><small>{l('GET IT ON','متاح على')}</small>Google Play</span>
      </a>}
      {appStoreUrl && <a className="store" href={appStoreUrl}>
        <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.05 12.54c-.03-2.79 2.28-4.15 2.39-4.22-1.31-1.91-3.34-2.17-4.05-2.19-1.71-.18-3.36 1.02-4.23 1.02-.89 0-2.24-1-3.69-.97-1.87.03-3.62 1.11-4.58 2.79-1.98 3.43-.5 8.47 1.4 11.24.95 1.36 2.06 2.88 3.51 2.83 1.42-.06 1.95-.9 3.67-.9 1.7 0 2.2.9 3.68.87 1.52-.02 2.48-1.37 3.4-2.74 1.1-1.56 1.54-3.1 1.56-3.18-.04-.01-2.99-1.14-3.02-4.55ZM14.27 4.34c.76-.95 1.28-2.24 1.13-3.55-1.1.05-2.48.76-3.27 1.69-.7.82-1.33 2.16-1.17 3.42 1.24.09 2.51-.62 3.31-1.56Z"/>
        </svg>
        <span><small>{l('DOWNLOAD ON THE','تنزيل من')}</small>App Store</span>
      </a>}
  </>;
}

export function Footer({locale}: {locale:Locale}) {
  const l = language(locale);
  const whatsapp = site.socials.find(link => link.label === 'WhatsApp');
  return <footer className="footer" id="footer">
    <div className="shell">
      <div className="footer-invitation"><p className="eyebrow">{l('What’s next?', 'ما الخطوة القادمة؟')}</p><h2>{l('Let’s make something', 'لنبنِ شيئًا')}<br/><em>{l('worth building.', 'يستحق أن يُبنى.')}</em></h2><p>{l('A useful product begins with a good conversation.', 'كل منتج مفيد يبدأ بمحادثة جيدة.')}</p><div className="hero-actions"><Link className="button primary" href={href(locale,'contact')}>{l('Start a conversation','لنبدأ الحديث')}<span className="button-circle"><ArrowUpRight size={19}/></span></Link><a className="button secondary" href={'mailto:' + site.email}>{l('Say hello', 'قل مرحبًا')}<ArrowUpRight size={17}/></a></div></div>
      <div className="footer-main"><div className="footer-brand"><Wordmark locale={locale}/><p>{site.title[locale]}</p><Socials locale={locale}/></div><div><h3>{l('Explore', 'استكشف')}</h3><nav aria-label={l('Footer navigation','روابط التذييل')}>{(['about','services','projects','experience','contact'] as const).map(page => <Link key={page} href={href(locale,page)}>{pages[page][locale]}</Link>)}</nav></div><div className="footer-connect"><h3>{l('Find me here', 'تجدني هنا')}</h3><a href={'mailto:' + site.email} dir="ltr">{site.email}</a><Link href={href(locale,'links')}>{l('All my links', 'كل روابطي')}<ArrowUpRight size={15}/></Link><a href={publicPath(site.cv)} download>{l('Download CV', 'تنزيل السيرة الذاتية')}<ArrowDownToLine size={15}/></a><div className="store-actions footer-stores"><StoreButtons locale={locale} googlePlayUrl="https://play.google.com/store/apps/dev?id=8463049699541095936" appStoreUrl="https://apps.apple.com/us/developer/abdelrahman-ibrahim/id1817224462"/></div></div></div>
      <div className="footer-name" aria-hidden="true">{l('Abdelrahman.', 'عبدالرحمن.')}</div>
      <div className="footer-bottom"><small>© {new Date().getFullYear()} {site.name[locale]}</small><span>{l('Built with curiosity. Made with care.', 'بفضولٍ نبني. وباهتمامٍ نتقن.')}</span><a href="#top">{l('Back to top', 'العودة للأعلى')} ↑</a></div>
    </div>
    {whatsapp && <a className="floating-whatsapp no-print" href={whatsapp.href} aria-label={l('Chat on WhatsApp', 'تواصل عبر واتساب')}><Image src={publicPath('/icons/social/whatsapp.svg')} alt="" width={27} height={27} unoptimized/></a>}
    <ScrollToTop locale={locale}/>
  </footer>;
}
