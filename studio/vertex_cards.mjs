// Screenshot each service card of thevertexvision.com as its own PNG (2x).
// node vertex_cards.mjs <outDir>
import puppeteer from "puppeteer";
const out = process.argv[2];
const titles = ["Branding", "Google Ads", "Website Dev", "UI/UX Design", "WordPress", "Shopify"];
const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 } });
try {
  const page = await browser.newPage();
  await page.goto("https://thevertexvision.com/", { waitUntil: "load", timeout: 120000 });
  await new Promise((r) => setTimeout(r, 2500));
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 200) { await page.evaluate((v) => window.scrollTo(0, v), y); await new Promise((r) => setTimeout(r, 100)); }
  for (const t of titles) {
    const box = await page.evaluate((t) => {
      const h = [...document.querySelectorAll("h1,h2,h3,h4,h5,span,p,div")].find((e) => e.childElementCount === 0 && e.textContent.trim() === t);
      if (!h) return null;
      let e = h;
      while (e && e.parentElement) {
        const r = e.getBoundingClientRect();
        const br = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0;
        if (r.width > 300 && r.height > 250 && br >= 8) break;
        e = e.parentElement;
      }
      e.scrollIntoView({ block: "center" });
      e.setAttribute("data-vv", t);
      return true;
    }, t);
    if (!box) { console.log("missing", t); continue; }
    await new Promise((r) => setTimeout(r, 1500));
    const el = await page.$(`[data-vv="${t}"]`);
    const name = t.toLowerCase().replace(/[^a-z]+/g, "_");
    await el.screenshot({ path: `${out}/card_${name}.png`, omitBackground: true });
    console.log("card", t);
  }
} finally { await browser.close(); }
