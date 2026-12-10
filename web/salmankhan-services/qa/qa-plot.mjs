import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://127.0.0.1:8010/index.html', { waitUntil: 'networkidle0' });
const top = await p.evaluate(() => { const s = document.querySelector('.plot-scroll'); return s.getBoundingClientRect().top + scrollY; });
const span = await p.evaluate(() => { const s = document.querySelector('.plot-scroll'); return s.offsetHeight - innerHeight; });
for (const f of [0.05, 0.45, 0.95]) {
  await p.evaluate(y => window.scrollTo(0, y), Math.round(top + span * f));
  await new Promise(r => setTimeout(r, 500));
  const v = await p.evaluate(() => [document.querySelector('[data-roas]').textContent, document.querySelector('[data-spend]').textContent]);
  console.log(f, v.join(' '));
  await p.screenshot({ path: `shots/plot-${Math.round(f * 100)}.png` });
}
await b.close();
