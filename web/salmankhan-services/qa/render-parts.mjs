import puppeteer from 'puppeteer-core';
const OUT = 'F:/video-editor/web/salmankhan-services/assets/parts/';
import fs from 'node:fs'; fs.mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const jobs = [['machine', 1600, 1300], ['hopper', 1000, 1000], ['leak', 1200, 1000], ['tray', 1200, 1000]];
for (const [name, w, h] of jobs) {
  const pg = await b.newPage(); await pg.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://127.0.0.1:8010/index.html?part=' + name, { waitUntil: 'load' });
  await pg.addStyleTag({ content: 'html,body,.story{background:transparent!important} .topbar,.story-steps,.tags,.meter,.drop-btn,.progress,main>section:not(.story),footer{display:none!important} .machine-poster{display:none!important}' });
  await pg.waitForFunction(() => document.documentElement.classList.contains('poster-ready'), { timeout: 30000 });
  await new Promise(r => setTimeout(r, 300));
  const el = await pg.$('#machine');
  await el.screenshot({ path: OUT + name + '.png', omitBackground: true });
  console.log('ok', name); await pg.close();
}
await b.close();
