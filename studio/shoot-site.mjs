// Screenshot pages of a site at desktop 1440 and phone 390, plus hover pairs and reduced motion.
// node shoot-site.mjs <baseUrl> <outDir> <path1> <path2> ...
import puppeteer from "puppeteer";
import fs from "node:fs";
import path from "node:path";

const [base, out, ...paths] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ["--autoplay-policy=no-user-gesture-required"] });
const report = {};
const slug = p => (p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replace(/\//g, "_"));

async function settle(page) {
  await new Promise(r => setTimeout(r, 1200));
  // scroll through to trigger reveals / lazy media, then back to top
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate(y => window.scrollTo(0, y), y); await new Promise(r => setTimeout(r, 120)); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 800));
}

for (const p of paths) {
  const s = slug(p);
  const r = (report[s] = {});
  for (const [tag, vp, reduced] of [["d", { width: 1440, height: 900 }, false], ["m", { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, false], ["r", { width: 1440, height: 900 }, true]]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    if (reduced) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    const errors = [];
    page.on("pageerror", e => errors.push(String(e)));
    const t0 = Date.now();
    await page.goto(base + p, { waitUntil: "networkidle2", timeout: 60000 });
    r[tag + "_loadMs"] = Date.now() - t0;
    await settle(page);
    await page.screenshot({ path: path.join(out, `${s}-${tag}-fold.png`) });
    if (tag !== "r") await page.screenshot({ path: path.join(out, `${s}-${tag}-full.png`), fullPage: true });
    r[tag + "_metrics"] = await page.evaluate(() => {
      const vw = innerWidth;
      const over = [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > vw + 1).slice(0, 5).map(e => e.tagName + "." + e.className);
      const small = [...document.querySelectorAll("a,button")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.width < 24 || b.height < 24); }).length;
      return { overflow: document.documentElement.scrollWidth > vw, over, smallTargets: small, height: document.body.scrollHeight };
    });
    r[tag + "_errors"] = errors;
    if (tag === "d") {
      // keyboard: first 6 tab stops
      const stops = [];
      for (let i = 0; i < 6; i++) {
        await page.keyboard.press("Tab");
        stops.push(await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { el: e.tagName + " " + (e.textContent || "").trim().slice(0, 30), outline: cs.outlineStyle + " " + cs.outlineWidth + " " + cs.outlineColor, shadow: cs.boxShadow.slice(0, 40) }; }));
      }
      r.keyboard = stops;
      await page.keyboard.press("Tab");
      await page.screenshot({ path: path.join(out, `${s}-k-focus.png`) });
      // hover pairs on primary targets
      const targets = await page.$$("a.btn, nav a, a.case, .card a, a.next");
      r.hover = [];
      for (const [i, t] of targets.slice(0, 6).entries()) {
        const box = await t.boundingBox();
        if (!box || box.y > 3000) continue;
        await t.scrollIntoView();
        const b2 = await t.boundingBox();
        const clip = { x: Math.max(0, b2.x - 12), y: Math.max(0, b2.y - 12), width: b2.width + 24, height: b2.height + 24 };
        await page.mouse.move(5, 5);
        await new Promise(r => setTimeout(r, 300));
        const before = await page.screenshot({ clip, encoding: "base64" });
        await page.hover("body"); await t.hover();
        await new Promise(r => setTimeout(r, 500));
        const after = await page.screenshot({ clip, encoding: "base64" });
        fs.writeFileSync(path.join(out, `${s}-h${i}-rest.png`), Buffer.from(before, "base64"));
        fs.writeFileSync(path.join(out, `${s}-h${i}-hover.png`), Buffer.from(after, "base64"));
        r.hover.push({ i, text: (await t.evaluate(e => e.textContent.trim().slice(0, 30))), changed: before !== after });
      }
    }
    await page.close();
  }
}
fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 1));
await browser.close();
console.log("done", Object.keys(report));
