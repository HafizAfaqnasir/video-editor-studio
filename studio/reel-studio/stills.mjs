// Usage: node stills.mjs <compId> <outDir> <frame,frame,...>
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';

const [comp, outDir, framesArg] = process.argv.slice(2);
const browserExecutable = 'F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe';
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions: { gl: 'angle' } });
for (const fr of framesArg.split(',').map(Number)) {
  await renderStill({ composition, serveUrl, frame: fr, output: path.join(outDir, `s_${String(fr).padStart(4, '0')}.jpg`),
    imageFormat: 'jpeg', jpegQuality: 85, browserExecutable, chromiumOptions: { gl: 'angle' } });
  console.log('still', fr);
}
