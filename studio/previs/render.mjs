// Previs: render every camera in a blockout scene to PNG, or open the interactive viewer.
// Usage (from F:\video-editor\studio):
//   node previs\render.mjs render <scene.json> <outDir> [--w 1920 --h 1080]
//   node previs\render.mjs view   <scene.json> [--port 5199]
// render writes <camera>.png, <camera>_depth.png (white = near) and shots.txt (camera lines for the video prompt).
import puppeteer from "puppeteer";
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const [mode, sceneArg, ...args] = process.argv.slice(2);
const outDir = mode === "render" ? args[0] : null;
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? Number(args[i + 1]) : d; };
if (!["render", "view"].includes(mode) || !sceneArg || (mode === "render" && (!outDir || outDir.startsWith("--")))) {
  console.error("usage: node previs/render.mjs render <scene.json> <outDir> [--w N --h N] | view <scene.json> [--port N]");
  process.exit(1);
}
const scenePath = resolve(sceneArg);
if (!existsSync(scenePath)) { console.error(`scene not found: ${scenePath}`); process.exit(1); }

const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json" };
const roots = { "/previs/": here, "/three/": resolve(here, "../node_modules/three") };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const send = (file) => {
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
    createReadStream(file).pipe(res);
  };
  if (path === "/") return send(join(here, "index.html"));
  if (path === "/scene.json") {
    try { JSON.parse(readFileSync(scenePath, "utf8")); return send(scenePath); }
    catch (e) { res.writeHead(200, { "content-type": types[".json"] }); return res.end(JSON.stringify({ error: `scene JSON: ${e.message}` })); }
  }
  for (const [prefix, root] of Object.entries(roots)) {
    const file = path.startsWith(prefix) && resolve(root, path.slice(prefix.length));
    if (file && file.startsWith(root + sep) && existsSync(file) && statSync(file).isFile()) return send(file);
  }
  res.writeHead(404); res.end();
});
await new Promise((ok, bad) => server.once("error", bad).listen(mode === "view" ? opt("port", 5199) : 0, "127.0.0.1", ok));
const url = `http://127.0.0.1:${server.address().port}/`;

if (mode === "view") {
  console.log(`viewer: ${url}  (edit the scene JSON and reload the page; Ctrl+C to stop)`);
} else {
  const w = opt("w", 1920), h = opt("h", 1080);
  if (!(w > 0 && h > 0)) { console.error("--w and --h must be positive"); process.exit(1); }
  // Software GL so headless rendering does not depend on the Intel driver.
  const browser = await puppeteer.launch({ headless: true, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage();
    let pageError;
    page.on("pageerror", (e) => { pageError ??= e; });
    await page.goto(`${url}?export`, { waitUntil: "load", timeout: 60000 });
    const ready = () => page.evaluate(() => window.previsReady === true);
    for (let i = 0; i < 600 && !pageError && !(await ready()); i++) await new Promise((r) => setTimeout(r, 100));
    if (pageError) throw pageError;
    if (!(await ready())) throw new Error("viewer did not load within 60 s");
    mkdirSync(outDir, { recursive: true });
    const { name, cameras } = await page.evaluate(() => ({ name: previs.name, cameras: previs.cameras }));
    const lines = [`${name} (${w}x${h})`];
    for (const c of cameras) {
      for (const pass of c.type === "overhead" ? ["beauty"] : ["beauty", "depth"]) {
        const png = await page.evaluate((id, w, h, pass) => previs.shot(id, w, h, pass), c.id, w, h, pass);
        const file = join(outDir, pass === "depth" ? `${c.id}_depth.png` : `${c.id}.png`);
        writeFileSync(file, Buffer.from(png, "base64"));
        console.log(`saved ${file}`);
      }
      lines.push(`${c.id}: ${await page.evaluate((id, w, h) => previs.describe(id, w, h), c.id, w, h)}`);
    }
    writeFileSync(join(outDir, "shots.txt"), lines.join("\n") + "\n");
  } catch (e) {
    console.error(`previs failed: ${e.message}`);
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
}
