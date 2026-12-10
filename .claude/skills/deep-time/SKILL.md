---
name: deep-time
description: "Builds the 'Deep Time' reel animation (a cinematic space and time scene: the camera pulls back from Earth through the solar system or across eons while a giant year counter rolls) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /deep-time or asks for deep time, cosmic timeline, space scene, billions of years, scale of the universe, cinematic space intro."
---

# /deep-time: Deep Time

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes a cinematic space and time scene: the camera pulls back from Earth through the solar system or across eons while a giant year counter rolls.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/deep-time` and from the conversation:
  - [MY START] = where/when it starts (e.g. 'today', 'Earth')
  - [MY END] = where/when it ends (e.g. '4.5 billion years ago', 'the edge of the galaxy')
  - [MY CAPTION] = the line on screen
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the core content is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio`. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `DeepTime`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/DeepTime.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/DeepTime.tsx` and from then on start from that copy.
- Register it as composition id `DeepTime`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts DeepTime out/deep-time_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts DeepTime out/deep-time.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/deep-time.mp4 <their video name>_deep-time.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.
