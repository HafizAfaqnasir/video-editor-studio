// Section stills of a scroll-animated site: scrolls step by step (so reveal animations fire), waits, screenshots.
// node vertex_sections.mjs <url> <outDir> <w> <h> <y1,y2,...>
import puppeteer from "puppeteer";
const [url, out, w, h, ys] = process.argv.slice(2);
const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: +w, height: +h, deviceScaleFactor: 2 } });
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 120000 });
  await new Promise((r) => setTimeout(r, 2000));
  // pre-scroll the whole page once so lazy images and reveal animations load
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 200) { await page.evaluate((v) => window.scrollTo(0, v), y); await new Promise((r) => setTimeout(r, 120)); }
  for (const y of ys.split(",").map(Number)) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await new Promise((r) => setTimeout(r, 1800));
    await page.screenshot({ path: `${out}/sec_${w}_${String(y).padStart(5, "0")}.png` });
    console.log("shot", y);
  }
} finally { await browser.close(); }
