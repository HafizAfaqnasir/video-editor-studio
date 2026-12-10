import puppeteer from 'puppeteer-core';
const W = +(process.argv[2] || 1440), Hh = +(process.argv[3] || 900), tag = process.argv[4] || 'd';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
const pg = await b.newPage(); await pg.setViewport({ width: W, height: Hh, isMobile: W < 800, hasTouch: W < 800 });
const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
await pg.goto('http://127.0.0.1:8010/index.html', { waitUntil: 'load', timeout: 60000 });
await new Promise(r => setTimeout(r, 3500));
console.log('live', await pg.evaluate(() => document.querySelector('.story').classList.contains('live')));
const vh = Hh;
for (const [i, y] of [[0, 0], [1, 1.0], [2, 2.0], [3, 2.75], [35, 3.2], [4, 4.1], [5, 4.6]]) {
  await pg.evaluate(y => scrollTo(0, y), Math.round(y * vh)); await new Promise(r => setTimeout(r, 2600));
  await pg.screenshot({ path: `shots/m-${tag}-${i}.png` });
}
console.log(errs.slice(0, 8).join('\n') || 'no errors');
await b.close();
