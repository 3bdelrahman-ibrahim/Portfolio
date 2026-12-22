import { ArrowDown, ArrowDownToLine, ArrowUpRight, Boxes, Code2, Cpu, Database, FlaskConical, Languages, PanelsTopLeft, Smartphone, Workflow } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { publicProjects, statuses, type Project } from '../data/projects';
import { biography, experience, href, pages, processSteps, publicPath, services, site, skills, testimonials, type Locale, type Page } from '../data/site';
import { Artwork, Gallery, Preferences, PrintButton, ProjectCard, ProjectGrid, ProjectIcon, ScrollToTop, Wordmark } from './controls';
import { InquiryForm } from './inquiry-form';

const language = (locale:Locale) => (en:string, ar:string) => locale === 'ar' ? ar : en;
const serviceIcons = [Smartphone,Database,Workflow,Boxes,PanelsTopLeft];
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

function Stats({locale}: {locale:Locale}) {
  const l = language(locale);
  const stats = [
    [Code2,l('+4 years','نحو ٤ سنوات'),l('Software development','تطوير البرمجيات')],
    [Smartphone,'Android & iOS',l('Cross-platform apps','تطبيقات متعددة المنصات')],
    [Boxes,l('End-to-end','من الفكرة إلى الإطلاق'),l('Product development','تطوير المنتجات')],
    [Languages,l('Arabic & English','العربية والإنجليزية'),l('Bilingual interfaces','واجهات ثنائية اللغة')],
  ] as const;
  return <div className="stats">{stats.map(([Icon,label,detail]) => <div key={label}><Icon size={19}/><div><strong>{label}</strong><small>{detail}</small></div></div>)}</div>;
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
  return <section className="cta"><div><p className="eyebrow">{l('PROJECT INQUIRIES','طلبات المشاريع')}</p><h2>{l('Let’s build something great.','لنبنِ شيئًا مميزًا.')}</h2><p>{l('Tell me what you’re working on and where you’d like to take it.','أخبرني عن مشروعك وإلى أين تريد الوصول به.')}</p></div><Link className="button primary" href={href(locale,'contact')}>{l('Let’s work together','لنعمل معًا')} <ArrowUpRight size={18}/></Link></section>;
}

export function Home({locale}: {locale:Locale}) {
  const l = language(locale);
  return <>
    <section className="hero"><div className="hero-grid"/><div className="shell hero-inner">
      <p className="eyebrow">{l('HELLO, I’M','مرحبًا، أنا')}</p>
      <Portrait locale={locale}/>
      <h1>{site.name[locale]}<span>.</span></h1>
      <p className="hero-title">{site.title[locale]}</p>
      <p className="hero-description">{site.introduction[locale]}</p>
      {site.availability && <p className="availability">{l('Available for freelance projects','متاح للعمل على مشاريع مستقلة')}</p>}
      <div className="hero-actions">
        <div className="hero-main-actions">
          <Link className="button primary" href={href(locale,'contact')}>{l('Let’s work together','لنعمل معًا')} <ArrowUpRight size={17}/></Link>
          <a className="button secondary" href="#footer">{l('Contact','تواصل')} <ArrowDown size={17}/></a>
        </div>
      </div>
      <div className="socials" aria-label={l('Contact and apps','التواصل والتطبيقات')}>
        <a className="icon" href={'mailto:' + site.email} aria-label="Gmail">
          <Image src={publicPath('/icons/social/gmail.svg')} alt="" width={19} height={15} unoptimized/>
        </a>
        <StoreButtons locale={locale} iconOnly googlePlayUrl="https://play.google.com/store/apps/dev?id=8463049699541095936" appStoreUrl="https://apps.apple.com/us/developer/abdelrahman-ibrahim/id1817224462"/>
      </div>
      <Stats locale={locale}/>
    </div></section>
    <div className="shell">
      <section className="section home-work" id="work">
        <div className="section-heading">
          <SectionTitle
            eyebrow={l('PORTFOLIO', 'ملف الأعمال')}
            title={l('Selected work', 'أعمال مختارة')}
            description={l('Mobile applications, web applications, and AI automation built for real-world use.', 'تطبيقات الجوال والويب وحلول الذكاء الاصطناعي والأتمتة المصممة للاستخدام الفعلي.')}
          />
        </div>
        <ProjectGrid locale={locale} projects={publicProjects.filter(project => project.featured)}/>
        <div className="home-work-more">
          <Link className="button secondary" href={href(locale, 'projects')}>
            {l('Show more', 'عرض المزيد')} <ArrowUpRight size={16}/>
          </Link>
        </div>
      </section>
      <section className="section"><div className="section-heading"><SectionTitle eyebrow={l('SERVICES','الخدمات')} title={l('What I build','ما أعمل على بنائه')}/><Link href={href(locale,'services')} className="button secondary">{l('View services','عرض الخدمات')}</Link></div><ServiceList locale={locale} compact/></section>
      {testimonials.length > 0 && <section className="section"><SectionTitle title={l('Client feedback','آراء العملاء')}/><div className="testimonials">{testimonials.map(item => <figure key={item.client + item.project}><blockquote>{item.review[locale]}</blockquote><figcaption>{item.photo && <Image src={/^https?:/.test(item.photo) ? item.photo : publicPath(item.photo)} alt="" width={40} height={40}/>} {item.client} · {item.project}{item.country && ' · ' + item.country[locale]}{item.rating ? ' · ' + item.rating + '/5' : null}{item.source && <>{' · '}<a href={item.source}>{l('Read review','قراءة التقييم')}</a></>}</figcaption></figure>)}</div></section>}
      <Cta locale={locale}/>
    </div>
  </>;
}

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
  {Icon:Cpu, title:{en:'BLE & IoT', ar:'البلوتوث منخفض الطاقة وإنترنت الأشياء'}, body:{en:'Device communication and real-time data in mobile interfaces.', ar:'الاتصال بالأجهزة وعرض البيانات الفورية في واجهات الجوال.'}},
  {Icon:FlaskConical, title:{en:'Flutter experiments', ar:'تجارب Flutter'}, body:{en:'Prototyping interactions, localization patterns, and mobile interfaces.', ar:'نمذجة التفاعلات وأنماط الترجمة وواجهات الجوال.'}},
  {Icon:Code2, title:{en:'Developer tools & open source', ar:'أدوات المطورين والمصدر المفتوح'}, body:{en:'Utilities and productivity ideas for everyday development.', ar:'أدوات وأفكار إنتاجية لعمليات التطوير اليومية.'}},
];

export function Interior({locale,page}: {locale:Locale;page:Exclude<Page,'home'>}) {
  const l = language(locale);
  return <div className="shell interior">
    {page === 'projects' && <><Intro eyebrow={l('PORTFOLIO','ملف الأعمال')} title={l('Selected work','أعمال مختارة')} description={l('Explore mobile applications and software built for real-world use.','استكشف تطبيقات الجوال والبرمجيات المصممة لحالات استخدام واقعية.')}/><ProjectGrid locale={locale} projects={publicProjects}/><Cta locale={locale}/></>}
    {page === 'about' && <><Intro eyebrow={pages.about[locale]} title={site.name[locale]} description={site.title[locale]}/>
      <section className="about-layout"><Portrait locale={locale} large/><div className="prose">{biography.map(para=><p key={para.en}>{para[locale]}</p>)}<p>{l('My engineering background shapes how I approach product work: start with the problem, understand the tradeoffs, and build for the people who will use it.','تؤثر خلفيتي الهندسية في طريقتي لتطوير المنتجات: أبدأ بالمشكلة، وأفهم المفاضلات، وأبني لمن سيستخدم المنتج.')}</p><p>{l('I work on freelance, remote, and contract projects in Saudi Arabia, the UAE, and internationally.','أعمل على مشاريع مستقلة وعن بُعد وبعقود في السعودية والإمارات وأسواق دولية.')}</p></div></section>
      <section className="section prose"><SectionTitle title={l('Development philosophy','فلسفتي في التطوير')}/><p>{l('I start by understanding the problem. Clean architecture, practical engineering, and intuitive interfaces help me build products people can rely on and teams can keep improving.','أبدأ بفهم المشكلة. تساعدني الهندسة العملية والبنية النظيفة والواجهات الواضحة على بناء منتجات يعتمد عليها المستخدمون ويطوّرها الفريق باستمرار.')}</p><p>{l('My goal is to take more products from their earliest requirements through release and ongoing improvement.','هدفي تطوير المزيد من المنتجات بدءًا من المتطلبات الأولى وصولًا إلى الإطلاق والتحسين المستمر.')}</p></section>
      <section className="section" id="resume">
        <SectionTitle title={l('CV','السيرة الذاتية')}/>
        <div className="resume-actions no-print"><PrintButton locale={locale}/>{site.cv && <a className="button quiet" href={publicPath(site.cv)} download><ArrowDownToLine size={17}/>{l('Download CV','تنزيل السيرة الذاتية')}</a>}</div>
        <section className="section prose">
          <SectionTitle title={l('Professional summary','الملخص المهني')}/>
          <p>{l('Software developer with approximately four years of experience and a background in mechatronics engineering. I build cross-platform mobile apps with Flutter and Dart, integrate backend services and automation, and take products from requirements through testing and deployment.', 'مطور برمجيات بخبرة تقارب أربع سنوات وخلفية في هندسة الميكاترونيات. أطوّر تطبيقات جوال متعددة المنصات باستخدام Flutter وDart، وأدمج الخدمات الخلفية والأتمتة، وأتابع تطوير المنتجات من تحديد المتطلبات حتى الاختبار والنشر.')}</p>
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
    {page === 'services' && <><Intro eyebrow={pages.services[locale]} title={l('From idea to release','من الفكرة إلى الإطلاق')} description={l('Development services for teams building mobile apps, backend systems, and automated workflows.','خدمات تطوير للفرق التي تبني تطبيقات الجوال والأنظمة الخلفية وسير العمل المؤتمت.')}/><ServiceList locale={locale}/><Process locale={locale}/><Cta locale={locale}/></>}
    {page === 'experience' && <><Intro eyebrow={pages.experience[locale]} title={l('Experience & education','الخبرة والتعليم')} description={l('Mechatronics engineering, professional Flutter training, and software development across industries.','هندسة الميكاترونيات، وتدريب مهني في Flutter، وتطوير البرمجيات في قطاعات متعددة.')}/><Timeline locale={locale}/><Skills locale={locale}/>
      <section className="section" id="lab">
        <SectionTitle title={l('The Lab','المختبر')}/>
        <p>{l('A space for experiments, developer tools, automation workflows, and ideas in progress.','مساحة للتجارب وأدوات المطورين وسير العمل المؤتمت والأفكار قيد التطوير.')}</p>
        <div className="lab-list">
          {labItems.map(({Icon,title,body}) => <article key={title.en}><Icon size={24}/><h3>{title[locale]}</h3><p>{body[locale]}</p></article>)}
        </div>
      </section></>}
    {page === 'contact' && <><Intro eyebrow={pages.contact[locale]} title={l('Let’s build something great.','لنبنِ شيئًا مميزًا.')} description={l('Have an idea for an app, digital platform, or automation? Tell me what you’d like to build.','هل لديك فكرة لتطبيق أو منصة رقمية أو حل للأتمتة؟ أخبرني بما ترغب في بنائه.')}/><InquiryForm locale={locale} endpoint={process.env.GITHUB_PAGES_BUILD === '1' ? process.env.CONTACT_ENDPOINT : '/api/contact'}/></>}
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

function StoreButtons({locale, googlePlayUrl, appStoreUrl, iconOnly=false}: {locale:Locale; googlePlayUrl?:string; appStoreUrl?:string; iconOnly?:boolean}) {
  const l=language(locale);
  return <>
      {googlePlayUrl && <a className={iconOnly ? "icon" : "store"} href={googlePlayUrl} aria-label={iconOnly ? "Google Play" : undefined}>
        <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#00D1FF" d="M3 2.5c-.5.4-.8 1-.8 1.7v15.6c0 .7.3 1.3.8 1.7l9.5-9.5Z"/>
          <path fill="#78E34C" d="M3 2.5c.5-.5 1.3-.6 2-.2l11.4 6.1-3.9 3.6Z"/>
          <path fill="#FFCE00" d="m16.4 8.4 4.5 2.4a1.4 1.4 0 0 1 0 2.4l-4.5 2.4-3.9-3.6Z"/>
          <path fill="#FF3B65" d="m12.5 12 3.9 3.6L5 21.7c-.7.4-1.5.3-2-.2Z"/>
        </svg>
        {!iconOnly && <span><small>{l('GET IT ON','متاح على')}</small>Google Play</span>}
      </a>}
      {appStoreUrl && <a className={iconOnly ? "icon" : "store"} href={appStoreUrl} aria-label={iconOnly ? "App Store" : undefined}>
        <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.05 12.54c-.03-2.79 2.28-4.15 2.39-4.22-1.31-1.91-3.34-2.17-4.05-2.19-1.71-.18-3.36 1.02-4.23 1.02-.89 0-2.24-1-3.69-.97-1.87.03-3.62 1.11-4.58 2.79-1.98 3.43-.5 8.47 1.4 11.24.95 1.36 2.06 2.88 3.51 2.83 1.42-.06 1.95-.9 3.67-.9 1.7 0 2.2.9 3.68.87 1.52-.02 2.48-1.37 3.4-2.74 1.1-1.56 1.54-3.1 1.56-3.18-.04-.01-2.99-1.14-3.02-4.55ZM14.27 4.34c.76-.95 1.28-2.24 1.13-3.55-1.1.05-2.48.76-3.27 1.69-.7.82-1.33 2.16-1.17 3.42 1.24.09 2.51-.62 3.31-1.56Z"/>
        </svg>
        {!iconOnly && <span><small>{l('DOWNLOAD ON THE','تنزيل من')}</small>App Store</span>}
      </a>}
  </>;
}

export function Footer({locale}: {locale:Locale}) {
  const l=language(locale);
  return <footer className="footer" id="footer">
    <div className="shell">
      <div className="footer-main">
        <div>
          <Wordmark locale={locale} showPortrait/>
          <p dir={locale === 'ar' ? 'rtl' : 'ltr'}>{site.title[locale]}</p>
          <Socials locale={locale}/>
          <div className="store-actions footer-stores" aria-label={l('My apps','تطبيقاتي')}>
            <StoreButtons locale={locale} googlePlayUrl="https://play.google.com/store/apps/dev?id=8463049699541095936" appStoreUrl="https://apps.apple.com/us/developer/abdelrahman-ibrahim/id1817224462"/>
          </div>
        </div>
        <nav dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-label={l('Footer navigation','روابط التذييل')}>
          {(['projects','about','services','experience','contact'] as const).map(page =>
            <Link key={page} href={href(locale,page)}>{pages[page][locale]}</Link>
          )}
        </nav>
      </div>
      <div className="footer-bottom">
        <Preferences locale={locale}/>
        <small>© {new Date().getFullYear()} {site.name[locale]}. {l('All rights reserved.','جميع الحقوق محفوظة.')}</small>
      </div>
    </div>
    <ScrollToTop locale={locale}/>
  </footer>;
}
