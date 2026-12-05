import type { MetadataRoute } from 'next';
import { locales, pages, pageUrl, type Page } from '../data/site';
import { publicProjects } from '../data/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...(Object.keys(pages) as Page[]).map(page=>({page,slug:undefined})), ...publicProjects.map(project=>({page:'projects' as const,slug:project.slug}))];
  return routes.flatMap(({page,slug})=>{
    const english = pageUrl('en',page,slug);
    const arabic = pageUrl('ar',page,slug);
    const urls = {en:english,ar:arabic,'x-default':english};
    return locales.map(locale=>({url:urls[locale],alternates:{languages:urls}}));
  });
}
