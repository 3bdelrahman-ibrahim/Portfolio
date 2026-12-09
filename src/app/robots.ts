import type { MetadataRoute } from 'next';
import { publicPath, site } from '../data/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: process.env.SITE_URL
      ? { userAgent: '*', allow: '/', disallow: publicPath('/api/') }
      : { userAgent: '*', disallow: '/' },
    sitemap: new URL(publicPath('/sitemap.xml'), site.origin).href,
  };
}
