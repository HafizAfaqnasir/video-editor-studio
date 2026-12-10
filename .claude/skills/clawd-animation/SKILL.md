---
name: clawd-animation
description: Make hand-painted cartoon character animations in code (p5.js + p5.brush) with the Claude Animation Base kit - the Clawd character, 31 acted emotions, views, hats, dances, brush-wipe transitions - storyboarded, rendered headless to MP4. Use when the user wants a hand-painted / cartoon / watercolour character animation, a Clawd video, or "Claude Animation Base".
---

# Claude Animation Base (hand-painted Clawd)

Kit: `F:\video-editor\repos\ClaudeAnimationBase` (MIT, by John Heibel, cloned 2026-12-07). Work with cwd there.

## Steps
1. Read `ANIMATION_GUIDE.md` there in full: the rules (handmade, alive, one piece, no text, transitions always, something happens in every scene), the workflow and the API (`src/clawd.js`, `src/core.js`, `src/timeline.js`, `src/config.js`).
2. Storyboard first, show it to the user, then write the scene in `src/scenes/<name>.js` (copy the pattern of `src/scenes/demo.js`).
3. Setup is done (`npm install` 2026-12-07; test sheet rendered OK, ~0.4-5 s/frame).
4. Render: `node render.mjs --clip --out=out/video.mp4 --chrome=F:\video-editor\cache\puppeteer\chrome\win64-158.0.8127.88\chrome-win64\chrome.exe`. Check contact sheets (`--sheet=...`) with the Read tool between shots.
5. Copy the finished MP4 to `work/<job>/` and hand it to our pipeline (graphics/sfx/music/export) or `scripts/edit_video.py`-style insert.

## This laptop (Intel UHD 620, no dedicated GPU)
- p5.brush watercolour fills are slow (seconds per frame). Prefer flat 2D fills and brush strokes instead of watercolour unless the user wants it and accepts a long render.
- If WebGL fails, retry with `--soft-gl`.

The Clawd character is Anthropic's mascot drawn by the kit author: fine for personal/fun videos; for client ads swap in the client's own character (the guide shows how).
