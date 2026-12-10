// node fold.mjs <url> <out.png> <width> <height> [mobile]
import puppeteer from "puppeteer";
const [url, out, w, h, mob] = process.argv.slice(2);
const b = await puppeteer.launch({ headless: true });
const p = await b.newPage();
await p.setViewport({ width: +w, height: +h, ...(mob ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}) });
await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise(r => setTimeout(r, 1800));
const info = await p.evaluate(() => {
  const q = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return Math.round(r.bottom); };
  return { ctasBottom: q(".hero .ctas"), ledeBottom: q(".hero .lede"), h1Bottom: q(".hero h1"), vh: innerHeight };
});
await p.screenshot({ path: out });
console.log(JSON.stringify(info));
await b.close();
