import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true });
const pg = await b.newPage(); await pg.setViewport({ width: 1200, height: 630 });
await pg.goto('http://127.0.0.1:8010/og-src.html', { waitUntil: 'networkidle0' }); await pg.evaluate(() => document.fonts.ready);
await pg.screenshot({ path: 'F:/video-editor/web/salmankhan-services/assets/og.png' }); await b.close();
