import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe', headless: true, args: ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] });
const pg = await b.newPage(); await pg.setViewport({ width: 1440, height: 900 });
pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto('http://127.0.0.1:8010/index.html?debug', { waitUntil: 'load' });
for (let i = 0; i < 4; i++) { await new Promise(r => setTimeout(r, 1500)); console.log(await pg.evaluate(() => { const m = window.__m; return m && { n: m.coins.length, leakers: m.coins.filter(c => c.leak).length, falling: m.coins.filter(c => c.falling).length, lost: m.lost, s: m.state.s.toFixed(2), lp: m.state.leakProb, fps: 0 }; })); }
const fps = await pg.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); (function f() { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r(n); })(); }));
console.log('fps', fps);
await b.close();
