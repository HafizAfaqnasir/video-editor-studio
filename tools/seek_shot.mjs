// Freeze a standalone HTML animation at given times (?t=N) and screenshot each, with the project's own Chrome.
// Dot-source tools/f-drive-env.ps1 first. Usage: node tools/seek_shot.mjs anim.html 0 1.5 3
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
const require = createRequire("F:/video-editor/repos/pdf-skills/node/package.json");
const { chromium } = require("playwright");
const [html, ...t] = process.argv.slice(2);
if (!html) { console.error("usage: node tools/seek_shot.mjs <file.html> [t1 t2 ...]"); process.exit(1); }
const b = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROME, args: ["--use-gl=angle"] });
const p = await b.newPage();
for (const s of t.length ? t : ["0", "1.5", "3"]) {
  await p.goto(`${pathToFileURL(path.resolve(html))}?t=${s}`);
  await p.waitForTimeout(600);
  await p.screenshot({ path: `frame-${s}.png` });
  console.log(`t=${s}s -> frame-${s}.png`);
}
await b.close();
