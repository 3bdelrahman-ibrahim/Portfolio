import { spawnSync } from 'node:child_process';
import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/Portfolio';
const origin = process.env.SITE_URL || 'https://3bdelrahman-ibrahim.github.io';
const existingPortfolio = origin === 'https://3bdelrahman-ibrahim.github.io' && basePath === '/Portfolio';
// Preserve the verification token already published by this GitHub Pages site.
const verification = process.env.GOOGLE_SITE_VERIFICATION ?? (existingPortfolio ? 'XVud6-PKmwSqxKBFSzk9TYPXhGc-bAXyASk9xFbzPkA' : '');
if (verification && !/^[A-Za-z0-9_-]+$/.test(verification)) throw new Error('Invalid Google Search Console verification token');

const result = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    GITHUB_PAGES_BUILD: '1',
    NEXT_PUBLIC_BASE_PATH: basePath,
    SITE_URL: origin,
    GOOGLE_SITE_VERIFICATION: verification,
  },
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const exportedFiles = await readdir('out', { recursive: true });
await Promise.all(exportedFiles.filter(file => file.split('/').at(-1) === '.DS_Store')
  .map(file => unlink('out/' + file)));
await writeFile('out/.nojekyll', '');
const portfolioUrl = new URL(basePath + '/en/', origin).href;
const socialImageUrl = new URL(basePath + '/portfolio-social.jpeg', origin).href;
// Short shareable address: /links/ opens the visitor's language.
await mkdir('out/links', { recursive: true });
await writeFile('out/links/index.html', `<!doctype html><meta charset="utf-8"><title>Links | Abdelrahman Ibrahim</title>
<script>const saved = document.cookie.match(/(?:^|; )portfolio-locale=(ar|en)(?:;|$)/)?.[1];
location.replace('../' + (saved || (navigator.language.startsWith('ar') ? 'ar' : 'en')) + '/links/' + location.search);</script>
<noscript><meta http-equiv="refresh" content="0;url=../en/links/"></noscript>`);
await writeFile('out/index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <script>
    let savedLocale;
    try {
      savedLocale = document.cookie.match(/(?:^|; )portfolio-locale=(ar|en)(?:;|$)/)?.[1];
    } catch {}
    const deviceLocale = (navigator.languages?.length ? navigator.languages : [navigator.language])
      .map(language => language?.toLowerCase().split('-')[0])
      .find(language => language === 'ar' || language === 'en');
    location.replace('./' + (savedLocale || deviceLocale || 'en') + '/' + location.search + location.hash);
  </script>
  <noscript><meta http-equiv="refresh" content="0;url=./en/"></noscript>
  <title>Abdelrahman Ibrahim | Tech Founder, Software Builder &amp; Mechatronics Engineer</title>
  <meta name="description" content="Abdelrahman Ibrahim helps startups turn ideas into working products through software, automation, and mechatronics.">
  <link rel="canonical" href="${portfolioUrl}">
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="icon" href="./icon.png" type="image/png" sizes="192x192">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Abdelrahman Ibrahim">
  <meta property="og:description" content="Tech Founder, Software Builder &amp; Mechatronics Engineer">
  <meta property="og:url" content="${portfolioUrl}">
  <meta property="og:image" content="${socialImageUrl}">
  <meta property="og:image:alt" content="Abdelrahman Ibrahim">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${socialImageUrl}">
  <style>@media (prefers-color-scheme: dark) { html { background: #0b0f19; } }</style>
  ${verification ? `<meta name="google-site-verification" content="${verification}">` : ''}
</head>
<body></body>
</html>
`);
