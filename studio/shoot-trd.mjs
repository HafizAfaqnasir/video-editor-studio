// Capture theraredrop.pk for the walkthrough film: mobile 430x932 @3x (fold + full) and desktop 1440 fold.
// node shoot-trd.mjs <outDir>
import puppeteer from "puppeteer";
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const B = "https://theraredrop.pk";
const wait = ms => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({ headless: true });
const mob = { width: 430, height: 932, isMobile: true, hasTouch: true, deviceScaleFactor: 3 };
const desk = { width: 1440, height: 900, deviceScaleFactor: 1.5 };

async function settle(page) {
  await wait(1500);
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate(y => window.scrollTo(0, y), y); await wait(150); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(900);
  // hide floating chat bubble + cookie banners so frames stay clean
  await page.addStyleTag({ content: ".wd-sticky-social, .joinchat, [class*='whatsapp'], #cookie-notice, .wd-cookies-popup{display:none!important}" }).catch(() => {});
}

async function shoot(page, url, name, { full = true, vp = mob } = {}) {
  await page.setViewport(vp);
  await page.goto(B + url, { waitUntil: "networkidle2", timeout: 90000 });
  await settle(page);
  await page.screenshot({ path: path.join(out, `${name}-fold.png`) });
  if (full) await page.screenshot({ path: path.join(out, `${name}-full.png`), fullPage: true });
  console.log("ok", name);
}

const page = await browser.newPage();
const pages = [
  ["/", "home"], ["/shop/", "shop"], ["/product-category/perfumes/", "perfumes"], ["/product-category/watches/", "watches"],
  ["/product/tissot-prx/", "p-prx"], ["/product/delina/", "p-delina"], ["/product/bleu-de-chanel/", "p-bleu"],
  ["/send-request/", "request"], ["/about-us/", "about"], ["/brand/tom-ford/", "brand-tf"],
];
for (const [u, n] of pages) { try { await shoot(page, u, n); } catch (e) { console.log("fail", n, e.message); } }

// desktop folds
for (const [u, n] of [["/", "home"], ["/product/tissot-prx/", "p-prx"], ["/shop/", "shop"]]) {
  try { await shoot(page, u, "d-" + n, { full: n === "home", vp: desk }); } catch (e) { console.log("fail d", n, e.message); }
}

// mobile menu open
try {
  await page.setViewport(mob);
  await page.goto(B + "/", { waitUntil: "networkidle2", timeout: 90000 });
  await settle(page);
  await page.click("a[href='#']:has(.wd-tools-text), .mobile-nav-icon a, .wd-header-mobile-nav a").catch(() => {});
  await wait(1200);
  await page.screenshot({ path: path.join(out, "menu-open.png") });
  console.log("ok menu");
} catch (e) { console.log("fail menu", e.message); }

// cart + checkout (session cart only - no order is placed)
try {
  await page.setViewport(mob);
  await page.goto(B + "/?add-to-cart=31540", { waitUntil: "networkidle2", timeout: 90000 });
  await page.goto(B + "/?add-to-cart=31491", { waitUntil: "networkidle2", timeout: 90000 });
  await shoot(page, "/cart/", "cart");
  await shoot(page, "/checkout/", "checkout");
  const fields = await page.evaluate(() => [...document.querySelectorAll("label")].map(l => l.textContent.trim().replace(/\s+/g, " ")).filter(Boolean));
  const pay = await page.evaluate(() => [...document.querySelectorAll(".wc_payment_method label, #shipping_method label")].map(l => l.textContent.trim().replace(/\s+/g, " ")));
  fs.writeFileSync(path.join(out, "checkout.json"), JSON.stringify({ fields, pay }, null, 1));
} catch (e) { console.log("fail cart", e.message); }

const logo = await page.evaluate(() => [...document.querySelectorAll("header img")].map(i => i.currentSrc || i.src));
fs.writeFileSync(path.join(out, "logo.json"), JSON.stringify(logo));
await browser.close();
