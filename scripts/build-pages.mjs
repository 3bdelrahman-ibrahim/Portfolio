import { spawnSync } from 'node:child_process';
import { readdir, unlink, writeFile } from 'node:fs/promises';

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
await writeFile('out/index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0;url=./en/">
  <title>Abdelrahman Ibrahim | Flutter &amp; Mobile App Developer</title>
  <meta name="description" content="Abdelrahman Ibrahim’s software development portfolio in English and Arabic.">
  <link rel="canonical" href="./en/">
  ${verification ? `<meta name="google-site-verification" content="${verification}">` : ''}
</head>
<body>
  <h1>Abdelrahman Ibrahim</h1>
  <p>Flutter and mobile app development portfolio.</p>
  <a href="./en/" lang="en">English portfolio</a>
  <a href="./ar/" lang="ar">ملف أعمال عبدالرحمن إبراهيم</a>
</body>
</html>
`);
