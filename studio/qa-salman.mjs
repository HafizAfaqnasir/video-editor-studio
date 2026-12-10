// Browser QA for the built site (site/ served on :8010).
// Usage (from F:\video-editor\studio so puppeteer resolves):  node ..\web\salmankhan-services\qa\qa.mjs [page ...]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'shots');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://127.0.0.1:8010/';
const CHROME = 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe';
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['index.html', 'work.html', 'services.html', 'about.html', 'contact.html'];
const views = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--hide-scrollbars', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const report = [];
for (const p of pages) {
  for (const v of views) {
    for (const reduced of [false, true]) {
      if (reduced && v.name === 'desktop') continue; // reduced motion checked on mobile size
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push('pageerror: ' + e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
      page.on('requestfailed', r => { if (!r.url().includes('fonts.g')) errors.push('failed: ' + r.url()); });
      await page.setViewport({ width: v.width, height: v.height, deviceScaleFactor: 1, isMobile: v.mobile, hasTouch: v.mobile });
      if (reduced) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      let res; for (let k = 0; k < 3; k++) { try { res = await page.goto(BASE + p, { waitUntil: 'load', timeout: 45000 }); break; } catch (e) { if (k === 2) throw e; } }
      await new Promise(r => setTimeout(r, 1800));
      const tag = `${p.replace('.html', '')}-${v.name}${reduced ? '-reduced' : ''}`;
      await page.screenshot({ path: path.join(OUT, tag + '-fold.png') });
      // walk the page so reveals/counters fire, then full-page shot
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += Math.round(v.height * 0.7)) { await page.evaluate(y => window.scrollTo(0, y), y); await new Promise(r => setTimeout(r, 160)); }
      await new Promise(r => setTimeout(r, 1600));
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise(r => setTimeout(r, 400));
      const info = await page.evaluate(() => ({
        title: document.title,
        docW: document.documentElement.scrollWidth, vw: innerWidth,
        hidden: [...document.querySelectorAll('.reveal:not(.in)')].length,
        h1: !!document.querySelector('h1'),
        imgsNoAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
      }));
      if (!reduced) await page.screenshot({ path: path.join(OUT, tag + '-full.png'), fullPage: true });
      report.push({ page: p, view: v.name, reduced, http: res.status(), ...info, errors });
      console.log(`${res.status()} ${tag}: docW ${info.docW}/${info.vw}${info.docW > info.vw ? ' OVERFLOW' : ''}, unrevealed ${info.hidden}, errors ${errors.length}`);
      errors.forEach(e => console.log('   ', e));
      await page.close();
    }
  }
}
await browser.close();
fs.writeFileSync(path.join(HERE, 'report.json'), JSON.stringify({ base: BASE, chrome: '158.0.8127.88 headless', date: new Date().toISOString(), results: report }, null, 2));
