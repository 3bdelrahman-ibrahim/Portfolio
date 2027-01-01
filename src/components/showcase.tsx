'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDownToLine, ArrowUpRight, Check, ChevronDown, Code2, Cpu, Database, ExternalLink, FileText, Layers3, MessageCircle, Smartphone, Sparkles, Workflow, X } from 'lucide-react';
import { experience, href, publicPath, services, site, type Locale } from '../data/site';

export function CvPreview({ locale }: { locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const ar = locale === 'ar';
  return <>
    <button className="button secondary" onClick={() => { setLoaded(true); dialog.current?.showModal(); }}><FileText size={18}/>{ar ? 'السيرة الذاتية' : 'View CV'}</button>
    <dialog ref={dialog} className="cv-preview" aria-label={ar ? 'السيرة الذاتية' : 'Curriculum vitae'}>
      <div className="cv-toolbar"><strong>{site.name[locale]}</strong><div>
        <a className="icon" href={publicPath(site.cv)} download aria-label={ar ? 'تنزيل السيرة الذاتية' : 'Download CV'}><ArrowDownToLine size={18}/></a>
        <a className="icon" href={publicPath(site.cv)} target="_blank" rel="noreferrer" aria-label={ar ? 'فتح ملف PDF' : 'Open PDF'}><ExternalLink size={18}/></a>
        <button className="icon" onClick={() => dialog.current?.close()} aria-label={ar ? 'إغلاق السيرة الذاتية' : 'Close CV'}><X size={20}/></button>
      </div></div>
      <div className="cv-page">{loaded && <Image src={publicPath('/documents/abdelrahman-ibrahim-cv-preview.png')} alt={ar ? 'معاينة السيرة الذاتية لعبدالرحمن إبراهيم؛ نسخة PDF متاحة للفتح أو التنزيل' : 'CV preview for Abdelrahman Ibrahim; the original PDF is available to open or download'} width={1273} height={1800} sizes="(max-width: 700px) 95vw, 970px" loading="eager"/>}</div>
      <p>{ar ? 'يمكنك أيضًا' : 'You can also'} <a href={publicPath(site.cv)} download>{ar ? 'تنزيل ملف PDF' : 'download the PDF'}</a>.</p>
    </dialog>
  </>;
}

export function RotatingWord({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const words = locale === 'ar' ? ['منتجات', 'تطبيقات', 'تجارب'] : ['products', 'apps', 'experiences'];
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % 3), 3600);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="rotating-word" data-width-label={locale === 'ar' ? 'تطبيقات' : 'experiences'}><span className="sr-only">{words[0]}</span><span aria-hidden="true" key={index}>{words[index]}</span></span>;
}

const serviceIcons = [Smartphone, Database, Workflow, Layers3, Code2, Cpu];

export function ServicesDeck({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const service = services[active];
  const Icon = serviceIcons[active];
  const ar = locale === 'ar';
  const tabs = useRef<HTMLDivElement>(null);
  return <div className="services-deck">
    <div className="service-tabs" role="tablist" aria-label={ar ? 'الخدمات التقنية' : 'Technical services'} ref={tabs}>
      {services.map((item, index) => <button key={item.id} id={'service-tab-' + item.id} role="tab" aria-selected={active === index} aria-controls="service-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => {
        let next = index;
        if (event.key === 'ArrowDown' || event.key === (ar ? 'ArrowLeft' : 'ArrowRight')) next = (index + 1) % services.length;
        else if (event.key === 'ArrowUp' || event.key === (ar ? 'ArrowRight' : 'ArrowLeft')) next = (index + services.length - 1) % services.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = services.length - 1;
        else return;
        event.preventDefault();
        setActive(next);
        (tabs.current?.children[next] as HTMLButtonElement | undefined)?.focus();
      }}><span>{String(index + 1).padStart(2, '0')}</span>{item.name[locale]}<ArrowUpRight size={16}/></button>)}
    </div>
    <div className="service-stack">
      <div id="service-panel" role="tabpanel" aria-labelledby={'service-tab-' + service.id} className="service-active" tabIndex={0}>
        <div className="service-copy" key={service.id}>
          <span className="service-number">{String(active + 1).padStart(2, '0')}<Icon size={32}/></span>
          <h3>{service.name[locale]}</h3><p>{service.intro[locale]}</p>
          <ul>{service.items[locale].split(';').slice(0, 4).map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
          <a className="button dark-button" href={publicPath(href(locale, 'contact'))}>{ar ? 'ناقش مشروعك' : 'Let’s make it happen'}<ArrowUpRight size={18}/></a>
        </div>
        <div className="service-visual" aria-hidden="true">
          <div className="visual-toolbar"><i/><i/><i/><span>build.with.purpose</span></div>
          <div className="visual-canvas"><span className="visual-node"><Smartphone size={28}/><small>APP</small></span><span className="visual-connector"/><span className="visual-core" key={active}><Icon size={62}/></span><span className="visual-connector"/><span className="visual-node"><Database size={28}/><small>DATA</small></span></div>
          <div className="visual-code"><span>01 <b>idea</b>.connect();</span><span>02 <b>product</b>.build();</span><span>03 <b>ready</b>.forRealLife();</span></div>
          <div className="visual-status"><span className="status-dot"/> {ar ? 'كل جزء متصل بالآخر' : 'Every part. Working together.'}<Sparkles size={15}/></div>
        </div>
      </div>
    </div>
  </div>;
}

export function CareerAccordion({ locale }: { locale: Locale }) {
  return <div className="career-list">{experience.map((event, index) => <details className="career-item" key={event.title.en} open={index === 0}>
    <summary><span className="career-index">0{index + 1}</span><span><small>{event.period[locale]}</small><h3>{event.title[locale]}</h3></span><span className="career-toggle"><ChevronDown size={20}/></span></summary>
    <div className="career-detail"><p>{event.detail[locale]}</p>{index === 0 && <a href={publicPath(href(locale, 'about'))}>{locale === 'ar' ? 'المزيد عن منهجي' : 'More about my approach'}<ArrowUpRight size={16}/></a>}</div>
  </details>)}</div>;
}

export function PortfolioGuide({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const ar = locale === 'ar';
  const answers = ar ? [
    ['ماذا تبني؟', 'أبني تطبيقات Flutter وأنظمة خلفية وأتمتة ذكية. وأربط البرمجيات بالأجهزة عندما يحتاج المنتج إلى ذلك.', 'استكشف الخدمات', '#services'],
    ['أرني أعمالك', 'من تطبيق أثر إلى درايف ناو وسكوليفاي وأكل منطقتي: منتجات جوال لمواقف حقيقية واحتياجات يومية.', 'شاهد المشاريع', '#work'],
    ['لدي فكرة مشروع', 'لنبدأ بالمشكلة والمستخدمين والنسخة الأولى المفيدة. أخبرني بمرحلتك الحالية وما تريد بناءه.', 'أخبرني عن فكرتك', '#contact'],
  ] : [
    ['What do you build?', 'Flutter apps, backend systems, and useful automation. When a product needs it, I connect the software to physical devices too.', 'Explore my services', '#services'],
    ['Show me your work', 'Ather, Drive Now, Schoolify, and Akl Mantqaty. Mobile products built around everyday needs, from daily rituals to getting across town.', 'See the projects', '#work'],
    ['I have an idea', 'Let’s start with the problem, the people, and the smallest useful first version. Tell me where you are and what you want to build.', 'Tell me about it', '#contact'],
  ];
  return <div className="portfolio-guide"><div className="guide-heading"><span className="guide-avatar"><MessageCircle size={23}/></span><div><strong>{ar ? 'تعرّف على عملي' : 'A quick introduction'}</strong><small>{ar ? 'اختر ما تريد استكشافه' : 'A few things you might be wondering'}</small></div><span className="status-dot"/></div>
    <div className="guide-answer" role="status"><p>{answers[active][1]}</p><a href={answers[active][3]}>{answers[active][2]}<ArrowUpRight size={16}/></a></div>
    <div className="guide-questions" role="group" aria-label={ar ? 'استكشف ملف الأعمال' : 'Explore the portfolio'}>{answers.map(([question], index) => <button key={question} aria-pressed={active === index} onClick={() => setActive(index)}>{question}<span>↗</span></button>)}</div>
  </div>;
}
