import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const base = process.env.VERIFY_URL || 'http://127.0.0.1:3000';
const output = process.env.SCREENSHOT_DIR;
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', headless: true });
try {
  const page = await browser.newPage({ reducedMotion:'reduce' });
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if (message.type()==='error') errors.push(message.text());});
  const paths = ['', '/projects','/about','/services','/experience','/lab','/contact','/resume',
    '/projects/salam-space','/projects/drive-now','/projects/school','/projects/akl-mantqaty'];
  for (const locale of ['en','ar']) {
    for (const path of paths) {
      const response = await page.goto(base + '/' + locale + path);
      assert.equal(response.status(),200);
      assert.equal(await page.locator('main h1').count(),1);
      assert.equal(await page.locator('html').getAttribute('dir'),locale==='ar'?'rtl':'ltr');
      await page.locator('footer').scrollIntoViewIfNeeded();
      for (const image of await page.locator('main img:visible').all()) {
        await image.scrollIntoViewIfNeeded();
        assert(await image.evaluate(img=>img.decode().then(()=>true,()=>false)),path + ' has a broken image');
      }
    }
  }
  if (output) await mkdir(output,{recursive:true});
  for (const locale of ['en','ar']) {
    for (const width of [320,375,390,430,768,1024,1440,1920]) {
      await page.setViewportSize({width,height:900});
      for (const path of ['', '/projects/salam-space', '/contact']) {
        await page.goto(base + '/' + locale + path);
        await page.evaluate(()=>document.fonts.ready);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),locale + path + ' overflows at ' + width);
      }
      if (output && [390,768,1440].includes(width)) {
        await page.goto(base + '/' + locale);
        await page.locator('#work').scrollIntoViewIfNeeded();
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:output + '/' + locale + '-' + width + '.png',fullPage:true});
      }
    }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base + '/en');
  await page.getByRole('link',{name:'Explore my work'}).click();
  await page.waitForFunction(()=>scrollY > 0);
  await page.locator('header .wordmark:visible').click();
  await page.waitForFunction(()=>scrollY === 0);
  assert.equal(await page.locator('main .socials').getByRole('link',{name:'Facebook'}).getAttribute('href'),'https://www.facebook.com/3bdelrahman.ibrahim');
  await page.goto(base + '/en/contact');
  assert.deepEqual(await page.locator('.inquiry :is(input:not([name=website]), textarea, select)').evaluateAll(fields=>fields.map(field=>field.name)),['name','email','phone','message']);
  assert(await page.getByRole('textbox',{name:'Send message'}).isVisible());
  assert.equal(await page.locator('.inquiry input[required]').count(),1);
  assert.equal(await page.getByRole('heading',{name:'Direct contact'}).count(),0);
  await page.locator('header .wordmark:visible').click();
  await page.waitForURL('**/en#top');
  await page.waitForFunction(()=>scrollY === 0);
  await page.goto(base + '/en');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');
  for (let index=0; index<3; index++) await page.keyboard.press('Tab');
  assert(await page.locator('.menu-trigger').evaluate(button=>button===document.activeElement));
  await page.keyboard.press('Enter');
  const menu = page.getByRole('dialog',{name:'Navigation menu'});
  await menu.getByRole('link',{name:'Projects',exact:true}).click();
  await page.waitForURL('**/en/projects');
  await page.getByRole('button',{name:'Web'}).click();
  assert(await page.getByText('No public projects in this category yet.').isVisible());
  await page.getByRole('button',{name:'Mobile Application',exact:true}).click();
  assert.equal(await page.locator('.project-card').count(),4);
  await page.locator('.project-card').filter({hasText:'Drive Now'}).click();
  await page.waitForURL('**/en/projects/drive-now');
  await page.getByRole('button',{name:'App screenshot 1'}).click();
  const gallery = page.getByRole('dialog',{name:'Screenshot gallery'});
  await page.keyboard.press('ArrowRight');
  assert(await gallery.getByText('2 / 3').isVisible());
  await page.keyboard.press('Escape');
  assert(!(await gallery.isVisible()));
  await page.getByRole('button',{name:'Open menu'}).click();
  await menu.getByRole('button',{name:'Switch color theme'}).click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  await menu.getByRole('link',{name:'Switch to Arabic'}).click();
  await page.waitForURL('**/ar/projects/drive-now', {waitUntil:'load'});
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  if (output) await page.screenshot({path:output + '/case-ar-light.png',fullPage:true});
  const request = page.request;
  const post = (data,origin=base) => request.post(base + '/api/contact',{data,headers:{origin}});
  assert.equal((await post({})).status(),400);
  assert.equal((await post({},'https://example.com')).status(),403);
  const data = {name:'Verification User',message:'This is a local endpoint verification.',website:''};
  assert.equal((await post({...data,website:'example.com'})).status(),200);
  if (!process.env.VERIFY_LIVE_DELIVERY) assert.equal((await post(data)).status(),503);
  for (const path of ['/sitemap.xml','/robots.txt','/icon.png','/portfolio-social.jpeg','/documents/abdelrahman-ibrahim-cv.pdf']) assert((await request.get(base + path)).ok(),path);
  assert.deepEqual(errors,[]);
  console.log('Passed: 24 localized routes, 48 responsive checks, image decoding, keyboard navigation, mobile menu, filters, gallery, persistent theme, locale switching, contact API, and public assets.');
} finally {
  await browser.close();
}
