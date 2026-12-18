# 91_STUDIO_reel-animation-styles - 20 five-second 9:16 reel animation styles (Remotion) - pick by name, e.g. map-route, paper-desk, stat-chart

> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

Contents: animate, map-route, headline, paper-desk, stat-chart, teardown, ink-wash, app-mockup, screen-zoom, timeline, kinetic-type, hologram, chat-thread, deep-time, ink-doodle, globe-arcs, terminal, pov-doodle, blue-grid, ui-cursor, split-screen



==================================================
# SKILL: animate
==================================================

---
name: animate
description: Shows the menu of the twenty reel animation styles in this project and helps pick one. Use when the user types /animate or asks which animation styles they can make.
---

# /animate: the style menu

Show the user this table, then ask which style fits their video (one short question). When they pick one, follow that style's skill (for example the `map-route` skill) from its step 1.

| Command | Style | What it makes |
|---|---|---|
| `/map-route` | 3D Map Route | A phone-maps style 3D city where a blue route draws through the streets to a red pin and a trip card pops up |
| `/teardown` | Exploded Teardown | A real 3D product that opens into labelled layers one beat at a time |
| `/ink-wash` | Ink Wash | A Chinese ink-painting landscape that paints itself onto rice paper with a vertical title and red seal |
| `/paper-desk` | Paper Desk | A top-down 'evidence on the desk' explainer: printed sheets land on a green cutting mat and get circled and highlighted |
| `/headline` | Headline Highlight | An invented news article flies in on a 3D tilt, the camera pushes in, a lime highlighter sweeps the key line and a quoted post pops in |
| `/stat-chart` | Stat Chart | A terminal-dark finance graphic: one huge number counts up as a line chart draws and turns orange at the key event |
| `/app-mockup` | App Mockup | A launch-film phone shot: a CSS 3D phone running a real-looking app screen swings into place while floating UI cards pop out |
| `/screen-zoom` | Screen-Recording Zoom | A polished tutorial shot: a dark app window floats on a mint backdrop and the camera zooms in as the cursor glides to a button and clicks |
| `/timeline` | Timeline | A timeline painted on a 3D floor: the camera walks the years while milestone cards hinge up and the blue NOW card lands last |
| `/kinetic-type` | Kinetic Type | Big words slam, stack and stretch on the beat with a hard colour flip on the key word |
| `/hologram` | Hologram | A glowing cyan 3D wireframe of an object projected from a disc, with scanlines and rare glitches |
| `/chat-thread` | Chat Thread | Chat bubbles pop in one by one with typing dots and a reaction on the punchline |
| `/deep-time` | Deep Time | A cinematic space/time pull-back with a giant rolling counter, ending on one line |
| `/ink-doodle` | Ink Doodle | Wobbly black ink lines draw a stick-figure scene on paper with flat colour fills |
| `/globe-arcs` | Globe Arcs | A dark dotted globe turns while orange arcs fly from one city to others |
| `/terminal` | Terminal | A sleek terminal types commands, output streams in and a success check pops |
| `/pov-doodle` | POV Doodle | Pencil-sketched first-person 'POV:' scene: drawn hands hold a phone and react |
| `/blue-grid` | Blue Grid | A blueprint drawing builds itself on a blue grid with dimensions and callouts |
| `/ui-cursor` | UI Cursor | A big cursor runs a multi-step walkthrough of a clean app UI with zooms |
| `/split-screen` | Split Screen | Before/after: a glowing divider wipes across and a result badge lands on the seam |

Recommend by what the video is about: places -> /map-route, a product's insides -> /teardown, a calm story opening -> /ink-wash, making a case with evidence -> /paper-desk, backing a claim with a source -> /headline, a result or growth number -> /stat-chart, showing an app -> /app-mockup, a click-by-click tutorial -> /screen-zoom, a journey over years -> /timeline, a hook or quote -> /kinetic-type, tech/futuristic -> /hologram, a conversation or skit -> /chat-thread, scale of history or space -> /deep-time, a faceless story beat -> /ink-doodle, global reach -> /globe-arcs, coding or AI agent demo -> /terminal, a 'POV:' relatable moment -> /pov-doodle, how something works -> /blue-grid, a multi-step product walkthrough -> /ui-cursor, before vs after -> /split-screen.

Each command takes the user's words after it, e.g. `/map-route Tip Top Cafe 12 min 3.4 km`, and can cut the clip into a video they attach.
The first nine come from github.com/rajshaikh-ai/claude-animation-styles (style recipes by Shaan Johari, @viashaan). The last eleven were written for this project in the same format and have no tested build yet: the first run of each writes its .tsx.



==================================================
# SKILL: map-route
==================================================

---
name: map-route
description: Builds the '3D Map Route' reel animation (a phone-maps style 3D city where a blue route draws through the streets to a red pin and a trip card pops up) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /map-route or asks for a map route, location, 'where we went', travel recap, venue or delivery animation.
---

# /map-route: 3D Map Route

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a phone-maps style 3D city where a blue route draws through the streets to a red pin and a trip card pops up.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/map-route` and from the conversation:
  - [YOUR PLACE] = destination name
  - [MINUTES] = travel minutes (number)
  - [DISTANCE] = e.g. 3.4 km
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the destination name ([YOUR PLACE]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `MapRoute`.

## 4. Build the style
- A tested build of this style is in `references/MapRoute.tsx`. If `reel-studio/src/styles/MapRoute.tsx` does not exist yet, copy it there and register it with the user's values as props; only change the code when the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/MapRoute.tsx`, registered as composition id `MapRoute`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts MapRoute out/map-route_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts MapRoute out/map-route.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/map-route.mp4 <their video name>_map-route.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: headline
==================================================

---
name: headline
description: Builds the 'Headline Highlight' reel animation (an invented news article flies in on a 3D tilt, the camera pushes in, a lime highlighter sweeps the key line and a quoted post pops in) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /headline or asks for a headline highlight, news article highlight, receipts shot, commentary article zoom.
---

# /headline: Headline Highlight

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes an invented news article flies in on a 3D tilt, the camera pushes in, a lime highlighter sweeps the key line and a quoted post pops in.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/headline` and from the conversation:
  - [MY MASTHEAD] = invented newspaper name
  - [MY HEADLINE] = three short lines
  - [MY PARAGRAPH] = the paragraph
  - [MY KEY SENTENCE] = the sentence to highlight (must appear in the paragraph)
  - [MY POST] = the quoted post text
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the headline ([MY HEADLINE]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `Headline`.

## 4. Build the style
- A tested build of this style is in `references/Headline.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/Headline.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/Headline.tsx`, registered as composition id `Headline`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts Headline out/headline_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts Headline out/headline.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/headline.mp4 <their video name>_headline.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: paper-desk
==================================================

---
name: paper-desk
description: "Builds the 'Paper Desk' reel animation (a top-down 'evidence on the desk' explainer: printed sheets land on a green cutting mat and get circled and highlighted) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /paper-desk or asks for a paper desk, evidence on the desk, Johnny Harris style, marker and highlighter explainer."
---

# /paper-desk: Paper Desk

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a top-down 'evidence on the desk' explainer: printed sheets land on a green cutting mat and get circled and highlighted.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/paper-desk` and from the conversation:
  - [MY STAT OR CHART] = the figure or simple chart on the first sheet
  - [MY QUOTE] = the quote sheet text
  - [MY LABEL] = cut-out label, e.g. THE HOOK
  - [MY NOTE] = short handwritten marker note
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the stat or quote being shown is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `PaperDesk`.

## 4. Build the style
- A tested build of this style is in `references/PaperDesk.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/PaperDesk.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/PaperDesk.tsx`, registered as composition id `PaperDesk`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts PaperDesk out/paper-desk_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts PaperDesk out/paper-desk.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/paper-desk.mp4 <their video name>_paper-desk.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: stat-chart
==================================================

---
name: stat-chart
description: "Builds the 'Stat Chart' reel animation (a terminal-dark finance graphic: one huge number counts up as a line chart draws and turns orange at the key event) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /stat-chart or asks for a stat chart, big number, growth chart, finance/business result animation."
---

# /stat-chart: Stat Chart

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a terminal-dark finance graphic: one huge number counts up as a line chart draws and turns orange at the key event.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/stat-chart` and from the conversation:
  - [MY COMPANY] = invented or the user's own company
  - [MY METRIC LABEL]
  - [MY MONTHLY VALUES] = invent a believable series if not given
  - [MY FINAL NUMBER]
  - [MY EVENT] and [MONTH YEAR]
  - [ONE-LINE IMPACT]
  - [MY % CHANGE]
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the final number ([MY FINAL NUMBER]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `StatChart`.

## 4. Build the style
- A tested build of this style is in `references/StatChart.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/StatChart.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/StatChart.tsx`, registered as composition id `StatChart`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts StatChart out/stat-chart_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts StatChart out/stat-chart.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/stat-chart.mp4 <their video name>_stat-chart.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: teardown
==================================================

---
name: teardown
description: Builds the 'Exploded Teardown' reel animation (a real 3D product that opens into labelled layers one beat at a time) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /teardown or asks for a exploded view, teardown, 'what's inside', product layers animation.
---

# /teardown: Exploded Teardown

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a real 3D product that opens into labelled layers one beat at a time.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/teardown` and from the conversation:
  - [YOUR PRODUCT] = the product to take apart (pick 4 to 6 believable layers)
  - [YOUR TITLE] = short sentence-case title, e.g. '21 keys, opened'
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the product ([YOUR PRODUCT]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `Teardown`.

## 4. Build the style
- A tested build of this style is in `references/Teardown.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/Teardown.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/Teardown.tsx`, registered as composition id `Teardown`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts Teardown out/teardown_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts Teardown out/teardown.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/teardown.mp4 <their video name>_teardown.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: ink-wash
==================================================

---
name: ink-wash
description: Builds the 'Ink Wash' reel animation (a Chinese ink-painting landscape that paints itself onto rice paper with a vertical title and red seal) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /ink-wash or asks for a ink wash, ink painting, calm title card, chapter card.
---

# /ink-wash: Ink Wash

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a Chinese ink-painting landscape that paints itself onto rice paper with a vertical title and red seal.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/ink-wash` and from the conversation:
  - [YOUR TITLE] = title, set vertically
  - [YOUR SUBTITLE] = one quiet italic line
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the title ([YOUR TITLE]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `InkWash`.

## 4. Build the style
- A tested build of this style is in `references/InkWash.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/InkWash.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/InkWash.tsx`, registered as composition id `InkWash`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts InkWash out/ink-wash_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts InkWash out/ink-wash.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/ink-wash.mp4 <their video name>_ink-wash.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: app-mockup
==================================================

---
name: app-mockup
description: "Builds the 'App Mockup' reel animation (a launch-film phone shot: a CSS 3D phone running a real-looking app screen swings into place while floating UI cards pop out) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /app-mockup or asks for a app mockup, app launch, SaaS ad, phone product shot."
---

# /app-mockup: App Mockup

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a launch-film phone shot: a CSS 3D phone running a real-looking app screen swings into place while floating UI cards pop out.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/app-mockup` and from the conversation:
  - [MY APP NAME]
  - [MY MAIN NUMBER] = the big number on the home screen
  - [MY 3 ROWS] = three activity/list rows
  - [MY BRAND COLOUR] = one accent (default green #0e9f6e)
  - [CARD 1], [CARD 2], [CARD 3] = notification, stat card, progress card
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the app name ([MY APP NAME]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `AppMockup`.

## 4. Build the style
- A tested build of this style is in `references/AppMockup.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/AppMockup.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/AppMockup.tsx`, registered as composition id `AppMockup`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts AppMockup out/app-mockup_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts AppMockup out/app-mockup.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/app-mockup.mp4 <their video name>_app-mockup.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: screen-zoom
==================================================

---
name: screen-zoom
description: "Builds the 'Screen-Recording Zoom' reel animation (a polished tutorial shot: a dark app window floats on a mint backdrop and the camera zooms in as the cursor glides to a button and clicks) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /screen-zoom or asks for a screen recording zoom, tutorial click, SaaS demo, 'click here' walkthrough."
---

# /screen-zoom: Screen-Recording Zoom

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a polished tutorial shot: a dark app window floats on a mint backdrop and the camera zooms in as the cursor glides to a button and clicks.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/screen-zoom` and from the conversation:
  - [DESCRIBE MY APP SCREEN] = what the window shows (rebuild as real UI)
  - [STEP NUMBER] · [MY STEP] = e.g. 2 · Click Publish
  - [MY BUTTON] = the target button
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the step and button ([MY STEP], [MY BUTTON]) is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `ScreenZoom`.

## 4. Build the style
- A tested build of this style is in `references/ScreenZoom.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/ScreenZoom.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/ScreenZoom.tsx`, registered as composition id `ScreenZoom`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts ScreenZoom out/screen-zoom_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts ScreenZoom out/screen-zoom.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/screen-zoom.mp4 <their video name>_screen-zoom.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: timeline
==================================================

---
name: timeline
description: "Builds the 'Timeline' reel animation (a timeline painted on a 3D floor: the camera walks the years while milestone cards hinge up and the blue NOW card lands last) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /timeline or asks for a timeline, my journey, company story, history milestones animation."
---

# /timeline: Timeline

Style recipe by Shaan Johari (@viashaan), packaged as a command. Makes a timeline painted on a 3D floor: the camera walks the years while milestone cards hinge up and the blue NOW card lands last.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/timeline` and from the conversation:
  - [MY STORY] / [MY HEADLINE] = headline, with the payoff phrase in blue
  - [MY NAME] · [START YEAR] TO NOW = kicker
  - 3 or 4 milestones: [YEAR, SHORT TITLE, ONE LINE]; the last is the NOW card
- Fill anything missing with sensible, believable values that fit their topic. Ask one short question only when the story and milestones is missing entirely and nothing in the conversation suggests it.
- If the user attached a video or gave a path to one, they want the clip edited into it (step 6). Otherwise deliver the standalone clip.
- The user is usually not technical: do the work, keep replies short, and never ask them to run commands.

## 2. Read the recipe
Read `references/card.md` in this skill's folder in full. Its **The look**, **How it moves** and **Never** sections are the spec: exact hex colours, the named free fonts, the layout, the timing and the things to avoid. The fenced prompt at the end is the brief. Follow the card over your own taste.

## 3. Set up the studio (first time only)
**This project (F:\video-editor):** use `F:\video-editor\studio\reel-studio` as the `reel-studio` folder. Before any npm/npx run `. F:\video-editor\tools\f-drive-env.ps1` (or at least `$env:npm_config_cache="F:\video-editor\cache\npm"`) so nothing lands on C:. Ask the user once before the first `npm i`. Use `python` (or `F:\video-editor\.venv\Scripts\python.exe`) for the edit script, and `--gl=angle` on Windows. Copy finished clips to `F:\video-editor\output` too.

Work in a writable folder named `reel-studio` (inside the current working directory, or the user's project when running locally). This skill's own folder may be read-only, so never build inside it. If `reel-studio/package.json` does not exist, run there:
```
npm init -y
npm i remotion@4 @remotion/cli@4 @remotion/three@4 @remotion/google-fonts@4 three@0.169 @react-three/fiber@8 react@18 react-dom@18
```
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `Timeline`.

## 4. Build the style
- A tested build of this style is in `references/Timeline.tsx` (it renders the example from the demo reel). If `reel-studio/src/styles/Timeline.tsx` does not exist yet, copy it there, swap its example text and data for the user's values (move them into props), and keep its layout, timing and motion unless the user asks for a different look or the check stills show a problem.
- Write it as `reel-studio/src/styles/Timeline.tsx`, registered as composition id `Timeline`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts Timeline out/timeline_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable, no fades). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts Timeline out/timeline.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=swangle` (Linux or cloud) or `--gl=angle` (Windows, Mac) to both the still and render commands. If Remotion cannot download its browser, add `--browser-executable=` with the path to an installed Chrome (for example `/usr/bin/google-chrome`). 3D styles take a few minutes to render on a machine with no GPU; run the render in the background if your tools allow it.
4. For 2D pieces that sit on 3D points (labels, pins), project the point with the same camera maths each frame and draw them as absolutely positioned HTML over the canvas.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder (use `python` instead of `python3` on Windows):
```
python3 <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/timeline.mp4 <their video name>_timeline.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`, so they stay visible below.
- `prepend` / `append`: clip before or after their video.
If they said where ("at 4 seconds", "at the start", "as a card over me"), use that. If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (with SendUserFile when that tool exists, otherwise give its path). Say in one line what was made, that it's a draft to watch before posting, and that a click or whoosh sound on each beat (in CapCut) makes it land. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: kinetic-type
==================================================

---
name: kinetic-type
description: "Builds the 'Kinetic Type' reel animation (animated typography for a hook or a quote: big words slam, stack and stretch on the beat with hard colour flips) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /kinetic-type or asks for kinetic typography, animated text, hook text, quote animation, type slam."
---

# /kinetic-type: Kinetic Type

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes animated typography for a hook or a quote: big words slam, stack and stretch on the beat with hard colour flips.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/kinetic-type` and from the conversation:
  - [MY LINE] = the hook or quote, 4 to 12 words
  - [KEY WORD] = the one word that gets the biggest hit (pick the strongest word if not given)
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `KineticType`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/KineticType.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/KineticType.tsx` and from then on start from that copy.
- Register it as composition id `KineticType`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts KineticType out/kinetic-type_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts KineticType out/kinetic-type.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/kinetic-type.mp4 <their video name>_kinetic-type.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: hologram
==================================================

---
name: hologram
description: "Builds the 'Hologram' reel animation (a glowing 3D wireframe hologram of an object or place projected above a dark base, with scanlines and glitch flickers) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /hologram or asks for hologram, holographic, wireframe 3D, sci-fi projection, glowing wireframe."
---

# /hologram: Hologram

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes a glowing 3D wireframe hologram of an object or place projected above a dark base, with scanlines and glitch flickers.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/hologram` and from the conversation:
  - [MY OBJECT] = what is rebuilt as a hologram (a product, a building, a brain, a car...)
  - [MY LABELS] = 2 to 3 short callouts with numbers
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `Hologram`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/Hologram.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/Hologram.tsx` and from then on start from that copy.
- Register it as composition id `Hologram`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts Hologram out/hologram_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts Hologram out/hologram.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/hologram.mp4 <their video name>_hologram.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: chat-thread
==================================================

---
name: chat-thread
description: "Builds the 'Chat Thread' reel animation (an animated messaging conversation: bubbles pop in one by one with typing dots, a reaction and a final punchline message) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /chat-thread or asks for chat animation, text message conversation, DM screenshot, iMessage/WhatsApp style chat, conversation bubbles."
---

# /chat-thread: Chat Thread

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes an animated messaging conversation: bubbles pop in one by one with typing dots, a reaction and a final punchline message.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/chat-thread` and from the conversation:
  - [MY MESSAGES] = 3 to 6 short messages, each marked me/them
  - [THEIR NAME] = the contact name in the header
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `ChatThread`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/ChatThread.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/ChatThread.tsx` and from then on start from that copy.
- Register it as composition id `ChatThread`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts ChatThread out/chat-thread_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts ChatThread out/chat-thread.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/chat-thread.mp4 <their video name>_chat-thread.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: deep-time
==================================================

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



==================================================
# SKILL: ink-doodle
==================================================

---
name: ink-doodle
description: "Builds the 'Ink Doodle' reel animation (hand-drawn storytelling: wobbly black ink lines draw a stick-figure scene on paper with flat colour fills) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /ink-doodle or asks for hand-drawn explainer, doodle animation, whiteboard style, stick figure story, sketch explainer."
---

# /ink-doodle: Ink Doodle

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes hand-drawn storytelling: wobbly black ink lines draw a stick-figure scene on paper with flat colour fills.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/ink-doodle` and from the conversation:
  - [MY SCENE] = the moment to draw (who is doing what)
  - [MY CAPTION] = the handwritten caption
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `InkDoodle`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/InkDoodle.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/InkDoodle.tsx` and from then on start from that copy.
- Register it as composition id `InkDoodle`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts InkDoodle out/ink-doodle_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts InkDoodle out/ink-doodle.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/ink-doodle.mp4 <their video name>_ink-doodle.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: globe-arcs
==================================================

---
name: globe-arcs
description: "Builds the 'Globe Arcs' reel animation (a dark 3D dotted globe turns while glowing arcs fly from one city to others, with a counter of countries or users) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /globe-arcs or asks for globe animation, global reach, connections around the world, worldwide users, international shipping."
---

# /globe-arcs: Globe Arcs

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes a dark 3D dotted globe turns while glowing arcs fly from one city to others, with a counter of countries or users.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/globe-arcs` and from the conversation:
  - [MY HOME] = the city the arcs start from
  - [MY PLACES] = 3 to 6 destination cities or countries
  - [MY STAT] = the number line, e.g. '42 countries'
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `GlobeArcs`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/GlobeArcs.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/GlobeArcs.tsx` and from then on start from that copy.
- Register it as composition id `GlobeArcs`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts GlobeArcs out/globe-arcs_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts GlobeArcs out/globe-arcs.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/globe-arcs.mp4 <their video name>_globe-arcs.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: terminal
==================================================

---
name: terminal
description: "Builds the 'Terminal' reel animation (an animated coding / CLI demo: a dark terminal window types commands, output streams in and a success result glows) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /terminal or asks for terminal animation, coding demo, CLI demo, command line, hacker typing, code typing animation."
---

# /terminal: Terminal

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes an animated coding / CLI demo: a dark terminal window types commands, output streams in and a success result glows.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/terminal` and from the conversation:
  - [MY COMMANDS] = 1 to 3 commands to type
  - [MY OUTPUT] = the output lines / result to show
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `Terminal`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/Terminal.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/Terminal.tsx` and from then on start from that copy.
- Register it as composition id `Terminal`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts Terminal out/terminal_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts Terminal out/terminal.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/terminal.mp4 <their video name>_terminal.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: pov-doodle
==================================================

---
name: pov-doodle
description: "Builds the 'POV Doodle' reel animation (hand-drawn first-person POV storytelling: sketchy hands, a phone or desk seen from the viewer's eyes, with a 'POV:' caption) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /pov-doodle or asks for POV animation, point of view doodle, first person sketch, 'POV: you...' reel, relatable skit drawing."
---

# /pov-doodle: POV Doodle

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes hand-drawn first-person POV storytelling: sketchy hands, a phone or desk seen from the viewer's eyes, with a 'POV:' caption.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/pov-doodle` and from the conversation:
  - [MY POV] = the 'POV: ...' situation
  - [MY DETAIL] = the thing the viewer is looking at (screen text, a note, an object)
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `PovDoodle`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/PovDoodle.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/PovDoodle.tsx` and from then on start from that copy.
- Register it as composition id `PovDoodle`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts PovDoodle out/pov-doodle_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts PovDoodle out/pov-doodle.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/pov-doodle.mp4 <their video name>_pov-doodle.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: blue-grid
==================================================

---
name: blue-grid
description: "Builds the 'Blue Grid' reel animation (a blueprint-style technical explainer: white line drawings construct themselves on a blue grid with dimensions and callouts) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /blue-grid or asks for blueprint animation, technical drawing, engineering explainer, how it works diagram, schematic."
---

# /blue-grid: Blue Grid

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes a blueprint-style technical explainer: white line drawings construct themselves on a blue grid with dimensions and callouts.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/blue-grid` and from the conversation:
  - [MY SUBJECT] = the machine, building, product or system to draw
  - [MY CALLOUTS] = 2 to 4 labelled parts or measurements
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `BlueGrid`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/BlueGrid.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/BlueGrid.tsx` and from then on start from that copy.
- Register it as composition id `BlueGrid`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts BlueGrid out/blue-grid_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts BlueGrid out/blue-grid.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/blue-grid.mp4 <their video name>_blue-grid.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: ui-cursor
==================================================

---
name: ui-cursor
description: "Builds the 'UI Cursor' reel animation (an interactive-looking product walkthrough: a big cursor moves through a clean app UI, hovers, clicks and drags while the view zooms) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /ui-cursor or asks for UI walkthrough, product demo animation, cursor click animation, SaaS walkthrough, app feature demo."
---

# /ui-cursor: UI Cursor

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes an interactive-looking product walkthrough: a big cursor moves through a clean app UI, hovers, clicks and drags while the view zooms.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/ui-cursor` and from the conversation:
  - [MY PRODUCT] = product name and what screen shows
  - [MY STEPS] = 2 to 4 actions the cursor performs (click X, drag Y, type Z)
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `UiCursor`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/UiCursor.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/UiCursor.tsx` and from then on start from that copy.
- Register it as composition id `UiCursor`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts UiCursor out/ui-cursor_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts UiCursor out/ui-cursor.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/ui-cursor.mp4 <their video name>_ui-cursor.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.



==================================================
# SKILL: split-screen
==================================================

---
name: split-screen
description: "Builds the 'Split Screen' reel animation (a before-and-after comparison: the frame splits, a divider wipes across and labels plus a stat show the difference) as a 5-second 9:16 Remotion video, and can cut it into the user's own video. Use when the user types /split-screen or asks for before and after, split screen, comparison animation, vs animation, transformation reveal."
---

# /split-screen: Split Screen

Style recipe written for this project in the same format as the other animation-style skills (`paper-desk`, `headline`, ...). Makes a before-and-after comparison: the frame splits, a divider wipes across and labels plus a stat show the difference.

## 1. Read the request
- Fill the recipe's placeholders from what the user typed after `/split-screen` and from the conversation:
  - [BEFORE] = what the left/top side shows (text, image or clip path)
  - [AFTER] = what the right/bottom side shows
  - [MY RESULT] = the difference in one line or number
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
Then create `src/index.ts` (`registerRoot(Root)`) and `src/Root.tsx`. `Root.tsx` holds one `<Composition>` per style; keep the ones already there and add or replace only `SplitScreen`.

## 4. Build the style
- There is no tested build of this style yet. Write `reel-studio/src/styles/SplitScreen.tsx` from the card (look at `../paper-desk/references/PaperDesk.tsx` or `../headline/references/Headline.tsx` for the code pattern). Once a render passes the checks, copy the file to this skill's `references/SplitScreen.tsx` and from then on start from that copy.
- Register it as composition id `SplitScreen`: 1080x1920, 30 fps, 150 frames (5 s) unless the user asks for another length.
- Take every piece of user text as props (with the user's values as `defaultProps`), so new words only need a new render, not new code.
- Load fonts with `@remotion/google-fonts/<FontName>` and call `loadFont()`.
- Drive every motion from `useCurrentFrame()` with `spring()` / `interpolate()` and easing curves. Seed any randomness so frames are repeatable. No CSS transitions, no opacity fades unless the card allows them.
- Where the card says real 3D, use `@remotion/three` (`ThreeCanvas`) with real meshes, lights and shadows, never flat cut-outs.

## 5. Check, then render
1. Render 4 stills spread across the clip (one early, two mid-motion, one in the final hold):
   `npx remotion still src/index.ts SplitScreen out/split-screen_f60.png --frame=60`
   Look at each PNG yourself against the card's **Never** list and layout (bottom fifth calm, nothing cut off, text readable). Fix and re-check before the full render.
2. Render: `npx remotion render src/index.ts SplitScreen out/split-screen.mp4`
3. If a still or render fails with a WebGL context error, add `--gl=angle` (Windows) to both commands. If Remotion cannot download its browser, add `--browser-executable=` with the Chrome in `F:\video-editor\cache\puppeteer`. 3D styles take a few minutes to render on this laptop (no GPU); run the render in the background.

## 6. Edit it into the user's video (when they gave one)
Run the script in this skill's `scripts/` folder:
```
python <this skill's folder>/scripts/edit_video.py <their video> reel-studio/out/split-screen.mp4 <their video name>_split-screen.mp4 --mode insert --at <seconds>
```
- `insert` (default): cuts to the clip at `--at`, then their video resumes; their audio keeps playing underneath.
- `pip`: shows the clip as a rounded card in the top half over their video from `--at`.
- `prepend` / `append`: clip before or after their video.
If they gave no placement, ask one short question with those choices. The output keeps their video's resolution and audio.

## 7. Deliver
Send the finished MP4 to the user (SendUserFile) and copy it to `F:\video-editor\output`. Say in one line what was made and that it's a draft to watch before posting; offer the `sfx` skill for a hit on each beat. For changes, reuse the card's "How it moves" and "Never" wording, edit, and re-render.

