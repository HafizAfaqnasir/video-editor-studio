// Web screenshots / screen recordings for B-roll (Puppeteer, headless Chrome).
// Usage (from F:\video-editor\studio):
//   node web_capture.mjs shot   <url> <out.png>  [--w 1920 --h 1080 --full]
//   node web_capture.mjs record <url> <out.mp4>  [--w 1920 --h 1080 --sec 8 --scroll]
// Recording grabs frames (default --fps 30) and encodes them with ffmpeg. --scroll scrolls the page slowly while recording.
import puppeteer from "puppeteer";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [mode, url, out, ...rest] = process.argv.slice(2);
if (!mode || !url || !out) {
  console.error("usage: node web_capture.mjs shot|record <url> <out> [--w N --h N --sec N --full --scroll]");
  process.exit(1);
}
const opt = (k, d) => { const i = rest.indexOf(`--${k}`); return i >= 0 ? Number(rest[i + 1]) : d; };
const flag = (k) => rest.includes(`--${k}`);
const width = opt("w", 1920), height = opt("h", 1080), sec = opt("sec", 8);

const browser = await puppeteer.launch({ headless: true, defaultViewport: { width, height } });
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1000));
  if (mode === "shot") {
    await page.screenshot({ path: out, fullPage: flag("full") });
  } else if (mode === "record") {
    // Frame-by-frame capture (works for static pages too), encoded with ffmpeg at a fixed rate.
    const fps = opt("fps", 30);
    const steps = Math.max(1, Math.round(sec * fps));
    const total = flag("scroll")
      ? await page.evaluate(() => document.body.scrollHeight - window.innerHeight) : 0;
    const dir = mkdtempSync(join(process.env.TEMP || tmpdir(), "webcap-"));
    for (let i = 0; i < steps; i++) {
      if (total > 0) await page.evaluate((y) => window.scrollTo(0, y), Math.round((total * i) / steps));
      await page.screenshot({ path: join(dir, `f_${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
    }
    const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(dir, "f_%05d.jpg"),
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", out], { stdio: "inherit" });
    rmSync(dir, { recursive: true, force: true });
    if (r.status !== 0) throw new Error("ffmpeg failed");
  } else {
    throw new Error(`unknown mode ${mode}`);
  }
  console.log(`saved ${out}`);
} finally {
  await browser.close();
}
