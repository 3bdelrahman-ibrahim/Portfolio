import type { MetadataRoute } from 'next';
import { publicPath, site } from '../data/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {rules:{userAgent:'*',disallow:process.env.SITE_URL ? '/api/' : '/'},sitemap:new URL(publicPath('/sitemap.xml'),site.origin).href};
}
