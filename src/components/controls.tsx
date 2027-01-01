'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import { href, pages, publicPath, type Locale, type Page } from '../data/site';
import { categories, statuses, type Project } from '../data/projects';

export const primary: Page[] = ['about', 'services', 'projects', 'experience', 'contact'];

export function Wordmark({ locale, onClick, showPortrait = false }: { locale: Locale; onClick?: () => void; showPortrait?: boolean }) {
  return <a className="wordmark" href={publicPath(href(locale)) + '#top'} onClick={onClick} aria-label={pages.home[locale]}>{showPortrait && <Image className="wordmark-portrait" src={publicPath('/icon.png')} width={42} height={42} alt="" unoptimized/>}<b>{locale === 'ar' ? 'عبدالرحمن' : 'Abdelrahman'}<em>.</em></b></a>;
}

export function Preferences({ locale }: { locale: Locale }) {
  const path = usePathname();
  const other = locale === 'en' ? 'ar' : 'en';
  function toggle() {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }
  return <div className="preferences">
    <a className="icon language" href={publicPath(path.replace(/^\/(en|ar)(?=\/|$)/, '/' + other))} onClick={() => {
      document.cookie = 'portfolio-locale=' + other + '; Path=' + publicPath('/') + '; Max-Age=31536000; SameSite=Lax';
    }} hrefLang={other} aria-label={locale === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}>
      <span aria-hidden="true">{other === 'ar' ? '🇪🇬' : '🌐'}</span><span>{other.toUpperCase()}</span>
    </a>
    <button className="icon theme" type="button" onClick={toggle} aria-label={locale === 'en' ? 'Switch color theme' : 'تغيير المظهر'}><Sun className="sun" size={17}/><Moon className="moon" size={17}/></button>
  </div>;
}

export function ScrollToTop({ locale }: { locale: Locale }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      setPercent(Math.round(progress * 100));
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);

  const progress = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en', { style: 'percent' }).format(percent / 100);
  const label = locale === 'ar' ? 'العودة للأعلى' : 'Back to top';

  return <a className="button secondary scroll-to-top no-print" href="#top" aria-label={label + ' · ' + progress}>
    <ArrowUp size={16} aria-hidden="true"/>
    <span>{progress}</span>
  </a>;
}

export function Header({ locale }: { locale: Locale }) {
  const path = usePathname();
  const home = path.replace(/\/$/, '') === href(locale);
  const menu = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState('');
  const nav = [
    { id: 'about', page: 'about', label: pages.about[locale] },
    { id: 'services', page: 'services', label: pages.services[locale] },
    { id: 'work', page: 'projects', label: pages.projects[locale] },
    { id: 'experience', page: 'experience', label: pages.experience[locale] },
    { id: 'credentials', page: null, label: locale === 'ar' ? 'المؤهلات' : 'Credentials' },
    { id: 'contact', page: 'contact', label: pages.contact[locale] },
  ] as const;
  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const sections = ['about', 'services', 'work', 'experience', 'credentials', 'contact'];
        const visible = sections.filter(id => {
          const element = document.getElementById(id);
          return element && element.getBoundingClientRect().top <= 180;
        });
        setSection(visible.at(-1) || '');
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
  }, [home, path]);
  const render = () => nav.map(item => {
    const url = home ? '#' + item.id : item.page ? href(locale, item.page) : href(locale) + '#' + item.id;
    const current = home ? section === item.id : item.page && path.startsWith(href(locale, item.page));
    return <Link key={item.id} href={url} aria-current={current ? (home ? 'location' : 'page') : undefined} onClick={() => menu.current?.close()}>{item.label}</Link>;
  });
  return <header className="header"><div className="header-inner">
    <Wordmark locale={locale}/>
    <nav className="desktop-nav" aria-label={locale === 'en' ? 'Main navigation' : 'القائمة الرئيسية'}>{render()}</nav>
    <div className="header-actions"><Preferences locale={locale}/>
      <Link className="button hire" href={home ? '#contact' : href(locale,'contact')}>{locale === 'en' ? 'Let’s talk' : 'لنتحدث'}</Link>
      <button className="icon menu-trigger" onClick={() => menu.current?.showModal()} aria-label={locale === 'en' ? 'Open menu' : 'فتح القائمة'} aria-haspopup="dialog"><Menu size={20}/></button>
    </div>
    <dialog ref={menu} className="mobile-menu" aria-label={locale === 'en' ? 'Navigation menu' : 'قائمة التنقل'}>
      <div className="menu-top"><Wordmark locale={locale} onClick={() => menu.current?.close()}/><Preferences locale={locale}/><button className="icon" onClick={() => menu.current?.close()} aria-label={locale === 'en' ? 'Close menu' : 'إغلاق القائمة'}><X size={20}/></button></div>
      <nav>{render()}</nav><Link className="button primary" href={href(locale,'contact')} onClick={() => menu.current?.close()}>{locale === 'en' ? 'Start a conversation' : 'لنبدأ الحديث'}<ArrowUpRight size={18}/></Link>
    </dialog>
  </div></header>;
}

export function ProjectIcon({ project }: { project: Project }) {
  if (!project.icon) return <span className="app-icon app-icon-placeholder" aria-hidden="true"><ImageIcon size={24}/></span>;
  return <span className="app-icon" aria-hidden="true" style={{ backgroundImage: `url("${publicPath(project.icon)}")` }}/>;
}

export function Artwork({ project, locale, full = false }: { project: Project; locale: Locale; full?: boolean }) {
  if (project.coverImage) return <div className="artwork project-cover"><Image src={publicPath(project.coverImage)} alt={project.name[locale]} fill sizes="(max-width: 760px) 95vw, 60vw"/></div>;
  if (!project.screenshots.length) return null;
  return <div className={'artwork ' + project.slug} aria-hidden="true">
    {project.icon && <span className="artwork-watermark" style={{ backgroundImage: 'url("' + publicPath(project.icon) + '")' }}/>}
    <div className="devices">{project.screenshots.slice(0,3).map(src => <div className="device" key={src}><Image src={publicPath(src)} alt="" width={300} height={650} sizes={full ? '(max-width: 680px) 29vw, 265px' : '(max-width: 680px) 28vw, (max-width: 1250px) 14vw, 172px'}/></div>)}</div>
  </div>;
}

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  return <Link className={'project-card ' + (project.screenshots.length || project.coverImage ? '' : 'project-compact')} href={href(locale,'projects') + '/' + project.slug}>
    <Artwork project={project} locale={locale}/>
    <div className="project-body">
      <div className="project-title">
        <ProjectIcon project={project}/>
        <div><div className="micro">{project.category[locale]}{project.status === 'prototype' && ' · ' + statuses.prototype[locale]}</div><h3>{project.name[locale]}</h3></div>
        <span className="icon project-arrow" aria-hidden="true"><ArrowUpRight size={19}/></span>
      </div>
      <p>{project.description[locale]}</p>
      <div className="tags">{[...project.platforms,...project.technologies].map(item => <span key={item} dir="ltr">{item}</span>)}</div>
    </div>
  </Link>;
}

export function ProjectGrid({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const filters = ['mobile', 'web'] as const;
  const [filter,setFilter] = useState<(typeof filters)[number] | 'all'>('all');
  const visible = filter === 'all' ? projects : projects.filter(project => project.filters.includes(filter));
  return <>
    <div className="filters" role="group" aria-label={locale === 'en' ? 'Filter projects' : 'تصفية المشاريع'}>
      <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{locale === 'en' ? 'All' : 'الكل'}</button>
      {filters.map(id => <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{categories[id][locale]}</button>)}
    </div>
    <div className="project-grid" aria-live="polite">{visible.map(project => <ProjectCard key={project.id} project={project} locale={locale}/>)}
    {!visible.length && <p className="empty">{locale === 'en' ? 'No public projects in this category yet.' : 'لا توجد مشاريع منشورة في هذه الفئة بعد.'}</p>}</div>
  </>;
}

export function Gallery({ project, locale }: { project: Project; locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index,setIndex] = useState(0);
  const size = project.screenshots.length;
  const ar = locale === 'ar';
  const step = (delta: number) => setIndex(current => (current + delta + size) % size);
  const label = (position: number) => ar ? 'لقطة الشاشة ' + (position + 1) : 'App screenshot ' + (position + 1);
  return <section className="gallery-section"><h2>{ar ? 'لقطات من التطبيق' : 'App screenshots'}</h2>
    <div className="gallery">{project.screenshots.map((src,position) => <button key={src} onClick={() => { flushSync(() => setIndex(position)); dialog.current?.showModal(); }} aria-label={label(position)}><Image src={publicPath(src)} alt={label(position)} width={300} height={650} sizes="(max-width: 600px) 65vw, 240px"/></button>)}</div>
    <dialog className="lightbox" ref={dialog} aria-label={ar ? 'معرض الصور' : 'Screenshot gallery'} onKeyDown={event => {
      if (event.key === 'ArrowLeft') step(ar ? 1 : -1);
      if (event.key === 'ArrowRight') step(ar ? -1 : 1);
    }}>
      <button className="icon lightbox-close" onClick={() => dialog.current?.close()} aria-label={ar ? 'إغلاق' : 'Close'}><X/></button>
      <div className="lightbox-content">
        {size > 1 && <button className="icon" aria-label={ar ? 'السابقة' : 'Previous'} onClick={() => step(-1)}>{ar ? <ChevronRight/> : <ChevronLeft/>}</button>}
        <Image src={publicPath(project.screenshots[index])} alt={label(index)} width={620} height={1348} sizes="(max-width: 600px) 68vw, 400px"/>
        {size > 1 && <button className="icon" aria-label={ar ? 'التالية' : 'Next'} onClick={() => step(1)}>{ar ? <ChevronLeft/> : <ChevronRight/>}</button>}
      </div><p aria-live="polite">{index + 1} / {size}</p>
    </dialog>
  </section>;
}

export function PrintButton({ locale }: { locale: Locale }) {
  return <button className="button secondary no-print" onClick={() => window.print()}>{locale === 'ar' ? 'طباعة أو حفظ PDF' : 'Print or save as PDF'}</button>;
}
