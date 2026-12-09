import type { MetadataRoute } from 'next';
import { publicPath, site } from '../data/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  const home = publicPath('/');

  return {
    name: `${site.name.en} (${site.name.ar})`,
    short_name: site.name.en,
    description: 'Portfolio of a Flutter and software developer based in Cairo, Egypt.',
    lang: 'en',
    start_url: home,
    scope: home,
    display: 'standalone',
    background_color: '#0b0f19',
    theme_color: '#0b0f19',
    icons: [{ src: publicPath('/icon.png'), sizes: '192x192', type: 'image/png' }],
  };
}
