import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true, args: ['--use-angle=d3d11','--enable-gpu'] });
const pg = await b.newPage(); await pg.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await pg.goto('http://127.0.0.1:8010/index.html', { waitUntil: 'load' });
await pg.evaluate(() => scrollTo(0, 844)); await new Promise(r => setTimeout(r, 1500));
console.log(await pg.evaluate(() => [...document.querySelectorAll('.beat')].map(b => { const r = b.getBoundingClientRect(), c = b.querySelector('.card'); const cr = c && c.getBoundingClientRect(); return [b.className, Math.round(r.top), Math.round(r.height), c && c.className, cr && Math.round(cr.top), cr && getComputedStyle(c).opacity]; })));
await b.close();
