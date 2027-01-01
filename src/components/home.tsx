import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Check, Cpu, Layers3, Mail, MapPin, Smartphone, Sparkles, Workflow } from 'lucide-react';
import { biography, href, processSteps, publicPath, site, skills, type Locale } from '../data/site';
import { publicProjects } from '../data/projects';
import { Artwork, ProjectIcon } from './controls';
import { InquiryForm } from './inquiry-form';
import { CareerAccordion, CvPreview, PortfolioGuide, RotatingWord, ServicesDeck } from './showcase';

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="showcase-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>;
}

export function Home({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const l = (en: string, arabic: string) => ar ? arabic : en;
  const featured = publicProjects.filter(project => project.featured);
  const spotlight = featured[0];
  const technology = ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Android', 'iOS', 'OpenAI', 'n8n'];
  const orbit = [
    [Smartphone, 'Flutter & Dart'], [Workflow, 'AI & Automation'], [Cpu, 'Mechatronics'], [Layers3, 'Product Thinking'],
  ] as const;
  return <div className="showcase-home">
    <section className="showcase-hero" aria-labelledby="hero-title">
      <div className="hero-aura" aria-hidden="true"/>
      <div className="hero-floats" aria-hidden="true">{featured.map((project, index) => <div className={'hero-float float-' + index} key={project.id}>
        {project.coverImage && <Image src={publicPath(project.coverImage)} alt="" width={340} height={192} sizes="240px"/>}
      </div>)}</div>
      <div className="shell hero-content">
        <p className="hero-badge"><span className="status-dot"/>{site.availability ? l('Available for new projects', 'متاح لمشاريع جديدة') : l('A founder’s mindset. An engineer’s craft.', 'رؤية مؤسس. وحِرفة مهندس.')}</p>
        <h1 id="hero-title">{l('Ideas into', 'أفكار تتحوّل إلى')}<span className="hero-word-break"/> <RotatingWord locale={locale}/><br/>{l('Built for real life.', 'تصنع فرقًا.')}</h1>
        <p className="hero-description">{l('Software, automation, and a little engineering curiosity.', 'برمجيات وأتمتة وفضول هندسي لا يتوقف.')}<br/>{l('From the first “what if” to something people actually use.', 'من أول «ماذا لو؟» إلى منتج يستخدمه الناس فعلًا.')}</p>
        <div className="hero-actions"><a className="button primary" href="#work">{l('Explore my work', 'استكشف أعمالي')}<span className="button-circle"><ArrowDown size={20}/></span></a><CvPreview locale={locale}/></div>
        <div className="product-strip"><p><span/>{l('Ideas that made it to the real world', 'أفكار أصبحت منتجات حقيقية')}<span/></p><div>{featured.map(project => <Link key={project.id} href={href(locale, 'projects') + '/' + project.slug}><ProjectIcon project={project}/><span>{project.name[locale]}</span></Link>)}</div></div>
        <a className="hero-scroll" href="#latest"><span>{l('Keep exploring', 'تابع الاستكشاف')}</span><ArrowDown size={14}/></a>
      </div>
    </section>

    <div className="skill-ribbons" aria-hidden="true" dir="ltr">{[technology, ['Mobile Products', 'Backend Systems', 'MVP Development', 'AI Automation', 'Connected Devices', 'Product Design']].map((items, row) => <div className={'skill-ribbon ribbon-' + row} key={row}><div>{[...items, ...items].map((item, index) => <span key={index}>{item}<i>✳</i></span>)}</div></div>)}</div>

    <section className="shell showcase-section latest-section" id="latest">
      <Heading eyebrow={l('In the spotlight', 'تحت الضوء')} title={l('Small rituals. A meaningful product.', 'تفاصيل صغيرة. وأثر يستمر.')}/>
      {spotlight && <div className="spotlight-layout"><div className="spotlight-project"><Link className="spotlight-image" href={href(locale, 'projects') + '/' + spotlight.slug}><Artwork locale={locale} project={spotlight}/><span className="spotlight-image-label"><Sparkles size={15}/>{l('Built with purpose', 'بُني بهدف')}</span></Link><div className="spotlight-copy"><span className="micro">{spotlight.category[locale]}</span><h3>{spotlight.name[locale]}</h3><p>{l('A daily companion that brings Quran, prayer times, Azkar, and Tasbih into one thoughtful mobile experience.', 'رفيق يومي يجمع القرآن ومواقيت الصلاة والأذكار والتسبيح في تجربة جوال متكاملة.')}</p><Link className="text-link" href={href(locale, 'projects') + '/' + spotlight.slug}>{l('Discover the product', 'اكتشف المنتج')}<ArrowUpRight size={18}/></Link></div></div><PortfolioGuide locale={locale}/></div>}
    </section>

    <section className="shell showcase-section about-section" id="about">
      <Heading eyebrow={l('The person behind the products', 'من وراء المنتجات')} title={l('Curious by nature. Builder by choice.', 'فضول يقودني. وبناء يشبهني.')}/>
      <div className="profile-universe">
        {orbit.map(([Icon, label], index) => <span className={'orbit-tag orbit-' + index} key={label}><span><Icon size={20}/></span>{label}</span>)}
        <article className="profile-card"><div className="profile-topline"><span><span className="status-dot"/>{l('Software × Mechatronics', 'برمجيات × ميكاترونيات')}</span><Sparkles size={17}/></div><div className="profile-image"><Image src={publicPath('/images/profile/portrait-color.webp')} alt={site.name[locale]} width={640} height={640} sizes="(max-width: 600px) 85vw, 360px"/></div><div className="profile-caption"><h3>{site.name[locale]}</h3><p>{l('Tech founder & software builder', 'مؤسس تقني ومطور برمجيات')}</p><span><MapPin size={14}/>{l('Egypt · Working remotely', 'مصر · أعمل عن بُعد')}</span></div><div className="profile-stats"><span><strong>~4</strong>{l('Years building', 'سنوات خبرة')}</span><span><strong>{featured.length}</strong>{l('Featured products', 'منتجات مختارة')}</span><span><strong>2</strong>{l('Mobile platforms', 'منصتا جوال')}</span></div><Link className="button primary" href={href(locale, 'about')}>{l('A little more about me', 'المزيد عني')}<ArrowUpRight size={17}/></Link></article>
      </div>
      <div className="about-statement"><span className="micro">{l('A little context', 'نبذة سريعة')}</span><p>{l('I bring ideas to life by connecting the dots between ', 'أحوّل الأفكار إلى واقع عبر الربط بين ')}<em>{l('people, software, and the physical world.', 'الناس والبرمجيات والعالم من حولنا.')}</em></p><div><p>{biography[0][locale]}</p><Link className="text-link" href={href(locale, 'about')}>{l('Meet Abdelrahman', 'تعرّف على عبدالرحمن')}<ArrowUpRight size={17}/></Link></div></div>
    </section>

    <section className="shell technology-section"><Heading eyebrow={l('My toolkit', 'أدواتي')} title={l('Different tools. One connected system.', 'أدوات مختلفة. ونظام متكامل.')}/><div className="technology-cloud" dir="ltr">{skills.flatMap(skill => skill.items.slice(0, 4)).map((item, index) => <span key={item} className={index % 5 === 0 ? 'technology-highlight' : ''}>{index % 5 === 0 && <Sparkles size={14}/>} {item}</span>)}</div></section>

    <section className="shell showcase-section" id="services"><Heading eyebrow={l('What I can help with', 'كيف أساعدك')} title={l('The right expertise for your next step.', 'الخبرة المناسبة لخطوتك القادمة.')}/><ServicesDeck locale={locale}/></section>

    <section className="shell showcase-section" id="process"><Heading eyebrow={l('From idea to iteration', 'من الفكرة إلى التحسين')} title={l('Good products start with good questions.', 'المنتج الجيد يبدأ بسؤال جيد.')}/><ol className="method-grid">{processSteps.map(([title, description], index) => <li key={title.en}><span className="method-number">0{index + 1}<ArrowUpRight size={20}/></span><h3>{title[locale]}</h3><p>{description[locale]}</p></li>)}</ol></section>

    <section className="shell showcase-section work-section" id="work"><Heading eyebrow={l('Selected work', 'أعمال مختارة')} title={l('Built to be used. Made to matter.', 'منتجات تُستخدم. وتجارب تترك أثرًا.')}/><div className="featured-projects">{featured.map((project, index) => <article className={'feature-project feature-' + index} key={project.id}><Link className="feature-art" href={href(locale, 'projects') + '/' + project.slug} aria-label={project.name[locale]}><Artwork locale={locale} project={project}/><div className="feature-art-meta"><span>{l('Mobile product', 'منتج جوال')}</span><span>{String(index + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}</span></div><span className="feature-art-arrow"><ArrowUpRight size={30}/></span></Link><div className="feature-copy"><ProjectIcon project={project}/><p className="feature-category">{project.category[locale]}</p><h3>{project.name[locale]}</h3><p>{project.solution?.[locale] || project.description[locale]}</p><ul className="feature-points">{project.features.slice(0, 3).map(feature => <li key={feature.en}><Check size={14}/>{feature[locale]}</li>)}</ul><div className="feature-platforms">{project.platforms.map(platform => <span key={platform}><Smartphone size={14}/>{platform}</span>)}{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><Link className="button dark-button" href={href(locale, 'projects') + '/' + project.slug}>{l('Explore the project', 'استكشف المشروع')}<ArrowUpRight size={18}/></Link></div></article>)}</div><div className="center-action"><Link className="button secondary" href={href(locale, 'projects')}>{l('The full collection', 'كل المشاريع')}<ArrowUpRight size={18}/></Link></div></section>

    <section className="impact-section"><div className="shell"><Heading eyebrow={l('A few numbers', 'بعض الأرقام')} title={l('The work, at a glance.', 'نظرة على الرحلة.')}/><dl className="impact-grid">{[
      ['~4', l('Years of experience', 'سنوات خبرة'), l('Software & product development', 'تطوير البرمجيات والمنتجات')],
      [String(featured.length).padStart(2, '0'), l('Featured products', 'منتجات مختارة'), l('Everyday problems, useful solutions', 'مشكلات يومية وحلول مفيدة')],
      ['02', l('Mobile platforms', 'منصتا جوال'), 'Android & iOS'],
      ['AR/EN', l('Languages supported', 'لغتان مدعومتان'), l('Built for both directions', 'تجارب تعمل في الاتجاهين')],
    ].map(([value, title, note]) => <div key={title}><dd>{value}</dd><dt>{title}<small>{note}</small></dt></div>)}</dl></div></section>

    <section className="shell showcase-section" id="experience"><Heading eyebrow={l('The journey so far', 'الرحلة حتى الآن')} title={l('Learning. Building. Connecting.', 'أتعلّم. أبني. وأربط الأشياء.')}/><CareerAccordion locale={locale}/></section>

    <section className="shell showcase-section credentials-section" id="credentials"><div><p className="eyebrow">{l('The foundations', 'الأساس الذي أبني عليه')}</p><h2>{l('Engineering meets software.', 'حين تلتقي الهندسة بالبرمجيات.')}</h2><p>{l('A mechatronics foundation and focused Flutter training shape how I approach systems, interfaces, and everything in between.', 'أساس هندسي في الميكاترونيات وتدريب متخصص في Flutter يشكّلان طريقتي في بناء الأنظمة والواجهات وما يربط بينهما.')}</p></div><div className="credential-list"><article><Cpu size={25}/><div><span className="micro">2019 — 2024</span><h3>{l('Mechatronics Engineering', 'هندسة الميكاترونيات')}</h3><p>{l('Bachelor’s degree · Canadian International College', 'بكالوريوس · الكلية الكندية الدولية')}</p></div></article><article><Smartphone size={25}/><div><span className="micro">{l('Professional training', 'تدريب مهني')}</span><h3>{l('Flutter Development', 'تطوير تطبيقات Flutter')}</h3><p>{l('Route Academy', 'أكاديمية Route')}</p></div></article></div></section>

    <section className="shell showcase-section contact-section" id="contact"><Heading eyebrow={l('Let’s connect', 'لنتواصل')} title={l('Your next idea starts here.', 'فكرتك القادمة تبدأ هنا.')}/><div className="contact-layout"><div className="contact-copy"><p>{l('A new product, a technical challenge, or an idea on a napkin. Tell me what you have in mind.', 'منتج جديد، تحدٍ تقني، أو فكرة لا تزال على ورقة. أخبرني بما تفكر فيه.')}</p><a className="contact-channel" href={'mailto:' + site.email}><span className="channel-icon"><Mail size={23}/></span><span><small>{l('Write to me', 'راسلني')}</small><strong dir="ltr">{site.email}</strong></span><ArrowUpRight size={20}/></a>{site.socials.filter(link => ['WhatsApp', 'LinkedIn'].includes(link.label)).map(link => <a className="contact-channel" key={link.label} href={link.href}><span className="channel-icon">{link.label === 'WhatsApp' ? <Image src={publicPath('/icons/social/whatsapp.svg')} width={23} height={23} alt="" unoptimized/> : <Image src={publicPath('/icons/social/linkedin.svg')} width={23} height={23} alt="" unoptimized/>}</span><span><small>{link.label}</small><strong>{link.label === 'WhatsApp' ? l('Start a conversation', 'ابدأ محادثة') : l('Connect professionally', 'لنتواصل مهنيًا')}</strong></span><ArrowUpRight size={20}/></a>)}<div className="contact-signature"><Image src={publicPath(site.portrait)} alt="" width={46} height={46}/><div><strong>{site.name[locale]}</strong><span>{l('Let’s build something useful.', 'لنبنِ شيئًا مفيدًا.')}</span></div></div></div><div className="contact-form-wrap"><h3>{l('Tell me about your project', 'أخبرني عن مشروعك')}</h3><p>{l('A little context goes a long way.', 'بعض التفاصيل تصنع فرقًا.')}</p><InquiryForm locale={locale} endpoint={process.env.GITHUB_PAGES_BUILD === '1' ? process.env.CONTACT_ENDPOINT : '/api/contact'}/></div></div></section>
  </div>;
}
