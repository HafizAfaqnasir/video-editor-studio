---
name: motion-graphics
description: Build the motion graphics from the approved beat map - text cards, counters, stamps, lists, lower thirds, highlighted keywords - as transparent overlays (HyperFrames HTML, Remotion React or Kinetograph) matched to presets/styleguide.md, then composite them over the edit with FFmpeg. Use after storyboard-plan approval or when the user wants animated text/graphics beyond the built-in ASS captions.
---

Project folder: F:\video-editor. Node workspace: `F:\video-editor\studio` (remotion, @remotion/cli, hyperframes, puppeteer, kinetograph installed there).
Always keep the npm cache on F: before npm/npx: PowerShell `$env:npm_config_cache="F:\video-editor\cache\npm"`.

# Motion graphics

Input: approved `work/<job>/beatmap.json`, `presets/styleguide.md`, cut length from `work/<job>/cut.mov`.
Simple word-pop captions are already done by `graphics` (ASS). Use this skill for everything else.

## Which engine
| Need | Engine |
|---|---|
| HTML/CSS/GSAP cards, stamps, counters, 3D (Three.js) - default | **HyperFrames** (`npx hyperframes ...`; load the `hyperframes` skills if installed) |
| React components, data-driven layouts, live preview in Remotion Studio | **Remotion** (`studio/src`, `npm run remotion` -> http://localhost:3000) |
| Fast browser-free render of Remotion/HyperFrames projects | **Kinetograph** (`kinetograph` skill) - currently crashes on this laptop, skip it |

## Steps
1. One composition per job in `studio/jobs/<job>/`, sized to the edit (1920x1080, or 3840x2160 for 4K), fps 23.976, length = cut length. Each beat in `beatmap.json` = one timed element. **Everything is a pure function of time** (no Math.random, no setTimeout).
2. Only styleguide fonts/colours (fonts in `assets/fonts/`, logos/overlays in `assets/logos/`).
3. Before rendering: stills at each beat's middle frame, look at them (readable, inside safe zone, nothing over the face).
4. Render with alpha:
   - Remotion: `npx remotion render src/index.ts <Comp> ..\work\<job>\gfx.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le`
   - HyperFrames: transparent `.webm`/`.mov` (see `npx hyperframes render --help`), or full-frame with the A-roll as background.
5. Composite (keeps the edit's audio):
   ```powershell
   ffmpeg -i work\<job>\<graded>.mov -i work\<job>\gfx.mov -filter_complex "[0:v][1:v]overlay=0:0:format=auto" -c:a copy work\<job>\with_gfx.mov
   ```
   Full-screen beats are opaque in the overlay, so they cover the A-roll.
6. SFX hit for every beat (`sfx` skill, beat start times), then continue (music -> review).

Feedback such as "animation slow karo" -> change timing values in the preset/styleguide via `learn-preset`, not one-off hacks.
