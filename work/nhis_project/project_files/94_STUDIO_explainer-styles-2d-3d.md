# 94_STUDIO_explainer-styles-2d-3d - Explainer formats: 2D space explainer, 3D low-poly cutaways, motion-graphics documentary, Vox collage, UI redline, anatomy, cinemagraph

> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

Contents: orbit-space-videos, 3d-editing-style, engineering-failures-video, vox-collage-explainer, ui-redline-walkthrough, anatomy, cinemagraph, bp110-style-video-production, video-editing-skill



==================================================
# SKILL: orbit-space-videos
==================================================

---
name: orbit-space-videos
description: Makes faceless "What Would Kill You First On ___" space explainer videos: researches 10 topic ideas, writes and fact-checks the script, makes a free voiceover (or uses yours), animates it in a dark space style with a tiny astronaut "YOU", adds real NASA images, and renders the MP4. Use when someone wants a space, planet, moon, star or black hole explainer video, or says "space video", "Orbit", or "what would kill you first on".
---

# Orbit: space explainer videos

Orbit turns a space topic into a narrated 2D video. Every picture is drawn in code (planets, the astronaut, gauges, captions), so there is no stock footage to license. Real NASA images can be dropped in as "evidence" shots.

**The format.** The viewer is the tiny astronaut, marked with a red "YOU" arrow. They fall toward or into a place, and the dangers arrive in order, each one bigger than the last: a chapter card, one picture per idea, a number that counts up, a verdict stamp. It ends on a twist. Titles use the "What Would Kill You First On ___" pattern.

Folder map:
- `engine/`: the renderer (`engine.js`) and its page. Fonts are in `assets/fonts` (Anton and Inter, both OFL).
- `scripts/render.mjs`: scene JSON → MP4, or a set of stills for checking.
- `scripts/voice.py`: free offline voiceover (Kokoro, Apache-2.0).
- `scripts/timestamps.py`: word timings from the voiceover (Whisper).
- `scripts/sound.py`: music and sound effects synthesised from the scene, mixed under the voice.
- `scripts/nasa.py`: searches and downloads NASA images with their credit lines.
- `references/elements.md`: every element type and its fields. **Read it before writing scene JSON.**
- `references/style.md`: shot grammar, colours and pacing. **Read it before planning.**
- `references/script.md`: the script formula (cold open that breaks a "rule", a planted callback, question transitions, a comparison for every number, the survival game, the reversal). **Read it before writing any script.**
- `examples/venus.json`: a complete 2-minute film to copy from.

## 0. Setup (do this yourself; the user should not have to)
Before you start, tell the user in one line: "Setting Orbit up now. The first time takes a few minutes while it installs." Then run `bash setup.sh` (macOS/Linux) or `powershell -ExecutionPolicy Bypass -File setup.ps1` (Windows) from this folder. It installs whatever is missing (Node packages, Chromium for Playwright, Python packages, ffmpeg) and renders a 3-second test.
- If Node or Python is missing, tell the user the one link printed by the script, wait, then run it again.
- The free voice is not installed here. It installs itself the first time `voice.py` runs, and only if the user picks it.
- If word timing still fails to install (very new Python versions), install Python 3.12 from python.org for the user's account and rerun setup with it, or tell the user that one link.
- Don't ask the user to create folders or type commands. Make a project folder yourself, for example `~/Orbit/<topic>/`.

## 1. Ten topic ideas
Unless the user already named a topic, research before suggesting anything:
- Search the web for what people currently ask about space. Use recent NASA/ESA news, missions in the news, and "what would happen if" questions people search. Prefer topics with built-in danger and a measurable number (temperature, pressure, gravity, radiation, speed, time survived).
- Give **10 ideas**, numbered. For each one give:
  1. A title using the "What Would Kill You First On ___" pattern (or close to it).
  2. A one-line "you" hook.
  3. The killer facts in order, with their numbers.
  4. The twist ending.
  5. Why people would click now (news hook or evergreen curiosity).
- Never invent trend data. Say "evergreen" when there's no news hook.
- Ask the user to pick one, and to say their target length (default 8–10 minutes for channel videos, 2–3 minutes for a short demo).

## 2. Script
- Follow `references/script.md` beat by beat. Write in the second person ("you"), with short spoken sentences, at about 150 words a minute (a 9-minute video is about 1,350 words).
- Shape: the rule, then the break → correct the misconception → the promise → killers in order, each one worse, every number with an everyday comparison, a question opening each section and a light joke after each scare → "picture it again" → a true story with a date → recent research → the survival game → the reversal → a closing callback to the rule.
- **Fact-check every number** against NASA, ESA, JPL or another primary source, and write the sources into `sources.md` in the project folder (not in the narration). If sources disagree, use the safer round number and say "about". Don't present a hypothesis as fact ("may still be erupting", not "is erupting").
- Before showing the script, run it through the humanizer skill if one is available: no em dashes, no "not just X but Y", no filler.
- Write numbers as words the way they should be spoken ("four hundred and sixty-five degrees") so the voice reads them correctly.
- Show the script and wait for the user's OK.

## 3. Voice
When the script is approved, ask once with two options: **"Use the free voice"** or **"I'll attach my own MP3"**. Don't word it as "Approve, free voice"; the user should see both choices at the same time.
- **Free voice:** `python3 scripts/voice.py script.txt vo.wav --voice am_michael`. The first run downloads the voice model (~350 MB). Other good voices: `bm_george` (British), `am_fenrir`, `af_heart`, `bf_emma`. `--list` shows all of them. If it exits saying the voice can't be installed on this computer, tell the user plainly and ask for their own MP3 instead.
- **Their own voice file** (for example from ElevenLabs, which gives the most natural results): ask them to export the script as MP3 and attach it. Use it as `vo.mp3`.

Then run `python3 scripts/timestamps.py vo.wav words.json`. It prints every word with its start time; every cue in the scene comes from these times.

## 4. NASA images and clips (recommended)
- Choose 3–6 proof moments for real images (`evidence`) or short videos (`clip`): a radar map, a rover photo, launch or mission footage. Use `python3 scripts/nasa.py search "..." --video` for videos.
- Search with `python3 scripts/nasa.py search "venus magellan"` and download with `python3 scripts/nasa.py get <nasa_id> media/`. The credit line is saved next to each file. Never use a result flagged THIRD-PARTY.
- If the network blocks NASA, the script prints links. Give the user the links and the exact file names you need, and ask them to save the images into the project's `media/` folder.
- Rules (NASA media guidelines): always show the credit, never imply NASA made or endorses the video, keep the NASA logo off thumbnails, and skip images of identifiable astronauts in promotional use. Soviet, ESA and JAXA images are **not** NASA's: skip them unless their own licence allows it.

## 5. Scene JSON
Read `references/style.md` and `references/elements.md` first, then write `scene.json`:
- **Hold the stage and build inside it** (see the editing lessons in `references/style.md`): fewer, longer shots (usually 8–15 s), with new elements appearing every 1.5–3 s. Cut only when the place or the idea changes.
- **Every joke gets a gag prop** (`receipt`, `doc`, `loading` + CANCEL stamp, `stick`, `eyes`, `meters`…), and the survival game uses `options`.
- Use `label` for most on-screen text, and save `caption`/`big` for the 3–5 biggest moments.
- One shot per place or idea. A shot's `start` and `end` come from the word times. Element `t0` is **relative to its shot** and should land on the stressed word.
- Each danger opens with a `chapter` card ("KILLER #2 / ACID CLOUDS").
- One new thing on screen every 1.5–3 s: a caption, a number, a pill, a stamp, a gauge or an image.
- The astronaut is "YOU": use the `you` arrow in the first shot. Keep the astronaut in most world shots, and vary its size and spin.
- The last shot ends 0.8 s after the last word. The renderer fades in and out by itself.
- Building the JSON from a small Python script (see `examples/build_venus.py`) is easier than writing it by hand.

## 6. Check, then render
1. Stills first: `node scripts/render.mjs scene.json x.mp4 --stills 2,8,15,... --dir stills`. Use one still in the middle of every shot, then look at them. Check that text is readable, nothing overlaps, numbers are right, and every shot has something happening. Fix anything wrong and check again.
2. Sound (music sits well under the voice; if the user says the music is too loud, add `--music-gain 0.5`): `python3 scripts/sound.py scene.json vo.wav mix.wav --mood dread` (also `tense` or `wonder`). Add `--music track.mp3` to use their own music instead.
3. Render: `node scripts/render.mjs scene.json final.mp4 --audio mix.wav`. A 2-minute video takes a few minutes.
4. Pull 6–8 frames from the finished MP4 and check them before sending.

Deliver the MP4, `sources.md`, and a suggested title, description (with the NASA credits) and 3 thumbnail ideas. The thumbnail should show the tiny "YOU" astronaut against the huge danger, with 2–3 words in Anton font: one white, one red.

## Extending
- New planet look: add an entry to `PRESET` in `engine.js` (base colour, palette, atmosphere colour, style: `bands`, `venus`, `mars`, `earth` or `cratered`).
- New element: add `E.name` (drawn in the world, moves with the camera) or `O.name` (fixed on screen) and document it in `references/elements.md`.



==================================================
# SKILL: 3d-editing-style
==================================================

---
name: 3d-editing-style
description: Edit a vertical talking-head video word by word into a short where the speaker's words happen in a low-poly 3D world - transcribe it, map every word to a shot, storyboard it, check the plan, build it in HyperFrames with a character that acts the script out (a mascot such as the person's own icon, a desk set, a maze), burned-in captions styled from a reference video, a sound for every action, the right loudness for Reels/TikTok/Shorts, and a final MP4 that must pass a PASS/FAIL verdict. Use this whenever someone gives a talking-head or presenter clip plus a transcript or script and wants it edited, storyboarded, captioned, made "more engaging", matched to a reference video's style, given 3D animation, B-roll, cutaways or a character, even if they only say "edit this video word by word", "make a storyboard for this", "study this reference and write a style guide", "do it like last time" or "turn this into a sitcom-style short".
---

# 3D editing style - talking head → word-by-word 3D story edit

A person speaks to camera. Their footage and voice are the spine; on exact words the edit cuts away to a small 3D world where a
character acts out what they are saying. Captions carry every word. The look comes from a reference the person liked.

**The test of a finished film:** a viewer with the sound off can say what happened in the story.

Three things hold in every film; everything else - world, character, look, captions - is chosen per film:
- **Words become actions.** Every line that names an action, a feeling or a change is shown happening in the world, never written.
- **The film keeps moving.** Every cut changes distance (speaker / close / world); the speaker never holds the screen more than
  ~3.5 s; every beat in the world starts with a visible trigger.
- **Nothing ships unchecked.** The plan passes before building, the person approves the board and the preview, and the final file
  passes its verdict.

Claude cannot hear and does not watch in real time: sound is placed by the plan's numbers and levelled by measurement; motion is
judged on snapshots. Every hand-over says so. `<skill>` below means this skill's folder (`~/.claude/skills/3d-editing-style`).

## Before you start

- This builds on the **HyperFrames** skills. Load `/hyperframes` before writing any composition (it holds the render contract),
  `/hyperframes-cli` for commands, `/media-use` for sound.
- Read `references/lessons.md` and `references/proof.md` (the fault list) now, and the person's `<workspace>/reels.md` if it exists
  (their taste, approved looks and past notes; the template is `references/reels-log-template.md`).
- Work in a project folder beside the person's other files, e.g. `<workspace>/<video-name>/`. Keep tools in `<workspace>/tools/`,
  never in the scratchpad (it is wiped between sessions).
- The person often speaks by dictation: expect missing words and dropped attachments. If something they mention did not arrive,
  say so plainly and ask once; meanwhile build what does not depend on it.

## The stations

A film passes ten stations in order. Four are **gates**: work stops until the gate is passed.

| # | Station | Leaves with | Gate |
|---|---|---|---|
| 1 | **Brief** | the ten points of `references/briefs.md`, asked in ONE round or decided and stated | |
| 2 | **Tools** | `<workspace>/tools/` ready, the shell prefix printed | |
| 3 | **Reference** | `docs/style_guide.md` with a quick spec (or the reused look named) | |
| 4 | **Footage** | proxy `assets/aroll.mp4`, `assets/transcript.json` fixed against the script, the word table | |
| 5 | **Story and storyboard** | `SPEC.md`, `STORYBOARD.md`, `shots.json`, `captions.json`, `boards/storyboard.html` | **the person approves the board** |
| 6 | **Plan check** | `check_plan.py` output | **`check_plan.py` says PASS** |
| 7 | **Build** | `index.html`, `compositions/world.html`, `compositions/captions.html`, `assets/sfx/` | |
| 8 | **Look and preview** | `hyperframes check` clean, snapshot sheets read, the preview open | **the person approves the preview** |
| 9 | **Render and level** | `renders/<film>.mp4` → `renders/<film>-final.mp4` at -14 LUFS | |
| 10 | **Verdict and hand-over** | verdict lines, three proof frames, notes in `reels.md` | **`verdict.py` says PASS** |

A person who says "just make it" has passed gates 5 and 8 by saying so; the plan check and the verdict are never skipped. A change
after approval goes back to the earliest station it touches (a new word in the script is station 4; a new shot is station 5).

### 1. Brief

Read the request against `references/briefs.md`. Ask for what is missing in one numbered round, or decide and say so. Always ask
once for a reference if none came: "Do you have a reference video or still for the look? It makes the result far better." Go on
without one only when they say so, and say the result will be more generic. Note the rights situation (`references/rights.md` § 1)
when a real brand, mascot or person is involved.

### 2. Tools

```bash
bash <skill>/scripts/setup_tools.sh "<workspace>/tools" "<workspace>"
```

Installs (user-level only) Node via nvm, static ffmpeg/ffprobe, Three.js r158 and Inter Tight, the HyperFrames skills and the
Parakeet transcriber, and prints a line to prefix every later shell command with (nvm + PATH). Shell state does not persist.

### 3. Reference

```bash
bash <skill>/scripts/analyze_reference.sh "<ref.mp4>" "<workspace>/refs"
```

Read every contact sheet, then one or two full-size frames for type and texture. Sample exact colours with
`scripts/sample_colors.py` (`--brightest` on caption text). Check one cut and one caption change frame by frame. Write
`docs/style_guide.md` with every dimension in `references/looks.md` § 2 and a quick-spec block at the end.
`references/style_guide_sitcom.md` is the finished one for the sitcom look; reuse it when the person points at that look. Take the
look from a reference, never its characters, logos, text or footage.

### 4. Footage

- Probe it (size, fps, length, codec) and make a 1 fps contact sheet.
- Transcode a proxy: H.264 1080x1920, `-g 30`, into `<project>/assets/aroll.mp4` (command in `references/lessons.md`).
- Transcribe word by word: `npx hyperframes transcribe <file> --language en --json` → `assets/transcript.json`.
- Print the timing table and the footage's own cuts and pauses:
  `python3 -I <skill>/scripts/word_table.py assets/transcript.json --video <footage> --fix "I=AI"`.
- Compare with the person's script: fix mis-heard words by position, keep the script's punctuation, and say clearly if the clip stops
  before the script does. The film ends where the talking ends.

### 5. Story and storyboard, then stop

Read `references/story-grammar.md`. Build ONE story world for all the cutaways from the script's strongest image. Mark the verbs and
strong nouns: those are the cutaways. Give each beat a visible trigger. Plan set-ups and pay-offs. Alternate distances; cut on the
first frame of a word.

Write in the project:
- `SPEC.md`: the look as numbers (palette, caption font/size/position, light, lens, what may move), the rights situation, every
  object the story needs, motion rules, sound, banned defaults, QA times.
- `STORYBOARD.md`: frontmatter (format, duration, message, arc, set-ups and pay-offs), a **word → shot → caption** table with every
  word's time, then one `## Frame N - Title (in-out s)` section per shot with scene, trigger, duration, voiceover, sound and poster.
- `shots.json`: `{"film_seconds", "shots": [{"n", "a", "b", "kind": "A"|"3D", "title", "scene", "sound", "punch"?, "allow"?}]}`.
- `captions.json`: `[{"start", "text"}]` - groups of 3-5 words, one line, starting on spoken words (`references/labels-captions.md`).
- `boards/storyboard.html`: one card per shot (`class="frame"`, title, time, words) with a still - a real frame for the speaker's shots,
  a reference frame or a simple top-down SVG sketch for 3D shots - images embedded as data URIs.

Show the board and stop. List anything you need from the person (a character icon, a paper or screenshot for an insert).

### 6. Plan check

```bash
python3 -I <skill>/scripts/check_plan.py .
```

Fails on gaps or overlaps between shots, shots outside 0.4-4.5 s (3D over 3.5 s), the speaker holding the screen over 3.5 s, a cut
inside a word, a shot with no scene or sound written, caption groups over 5 words / under 0.3 s / not on a word, and a film running
past the last word. Fix and re-run until PASS. A deliberate exception is written on the shot with its reason:
`"allow": {"cut": "lands on the stressed syllable for the joke"}` - the check then lists it instead of failing.

### 7. Build

1. **Root**: copy `templates/index.html`, replace `__FILM_SECONDS__` with the clip's length (frames ÷ 30), set the punch-in times and
   `transform-origin`. It loads GSAP and `assets/lib/three.min.js` (copy from `<workspace>/tools/node_modules/three/build/`), plays the
   footage with its sound, and mounts the 3D world and the captions.
2. **Captions**: `python3 -I <skill>/scripts/make_captions.py captions.json compositions/captions.html --end <seconds>`. Copy the font
   to `assets/fonts/` (Inter Tight is in `tools/node_modules/@fontsource/inter-tight/files/`). Defaults: Inter Tight 700, 52 px, white on
   a 60 % black pill, centred at y = 1240 - clear of every platform's UI.
3. **3D world**: copy `templates/world.html` to `compositions/world.html`. Its header says which parts are reusable (renderer and
   lights, the mascot rig with eight expressions, the desk set, the seeded maze with its sealed goal, dead ends, red ring and trails, the
   claw, the countdown, the neural network) and which are per film (`SHOTS`, `PRESSURE`, `LIFT`, the `switch` cases, the end time).
   Match the character to the person's icon: proportions, colours, eyes. **Each shot is a pure function of time** in `render(t)`:
   nothing carries over between frames, no `Math.random()` while drawing (seeded noise of an index instead). Labels, stamps and
   honesty notes: `references/labels-captions.md` §§ 3-4.
4. **Sound**: one cue per action from `references/sound.md` § 2 - this skill's CC0 set in `<skill>/assets/sfx/` and the HyperFrames
   library (`.agents/skills/media-use/audio/assets/sfx/`, with its `CREDITS.md`). Copy used files to `assets/sfx/`. One `<audio>` per
   cue on its own track, volume 0.18-0.42 under the voice; no file twice in a row.

### 8. Look and preview, then stop

- `npx hyperframes check --json` until no errors (expected warnings: dense captions track, large world file, Three.js deprecations).
- `npx hyperframes snapshot --at <a time inside every 3D shot, each cut, first and last frame> --no-end --describe false -o <scratch>/snap`
  and read every sheet with the questions in `references/proof.md`. Fix and snapshot again (usual fixes: `references/lessons.md`).
- `npx hyperframes preview --background`, open its URL in the browser pane, and tell the person they can keep editing in the
  HyperFrames desktop app (**Edit with Framey**). Stop and wait for approval.

### 9. Render and level

```bash
npx hyperframes render -q delivery -o renders/<film>.mp4 --skill hyperframes
```
```bash
python3 -I <skill>/scripts/finish_loudness.py renders/<film>.mp4 renders/<film>-final.mp4
```

Run the render in the background. `finish_loudness.py` brings the mix to -14 LUFS (one gain, balance kept, peaks ≤ -1.5 dBTP) and
copies the picture untouched.

### 10. Verdict and hand-over

```bash
python3 -I <skill>/scripts/verdict.py renders/<film>-final.mp4 --project .
```

Fails on the wrong size, rate or length, missing or short audio, loudness more than 1 LU off -14, peaks above -1 dBTP, a frozen
stretch over 1.5 s, black frames, or a fade at the end. Nothing is handed over on a FAIL. Then:
1. **Read** a 1 fps contact sheet of the final file against the storyboard, plus full frames at the first frame, each cut into the
   world and the last frame.
2. **Hand over**, short: the film shot by shot in one line each; the verdict lines; the sound cues ("placed and measured, not
   listened to"); credits files; the rights situation; three proof frames (hook, middle, end). Stop the preview
   (`npx hyperframes preview --stop`). New versions are new files.
3. **Notes for next time**: one entry in `<workspace>/reels.md`; a new kind of fault into `references/proof.md` in general words, and
   into `check_plan.py` or `verdict.py` when a machine can catch it.

For a later change ("start the clip on 'feel'"): edit only that shot's times and cues, update the storyboard table, run
`check_plan.py` and `hyperframes check`, snapshot both edges of the change, and wait for the go before re-rendering.

## Files this skill ships

| Path | What it is |
| --- | --- |
| `scripts/setup_tools.sh` | Node, ffmpeg/ffprobe, Three.js, Inter Tight, HyperFrames skills, Parakeet |
| `scripts/analyze_reference.sh` | Reference video → frames every 0.5 s, cuts, soft changes, contact sheets |
| `scripts/sample_colors.py` | Exact hex from image regions (average or brightest pixels) |
| `scripts/word_table.py` | Transcript → word timing table, plus the footage's cuts and pauses |
| `scripts/check_plan.py` | **Plan gate**: shots, cuts, caption groups and timing against the words - PASS/FAIL |
| `scripts/make_captions.py` | Caption groups → `compositions/captions.html` (hard-cut pill captions) |
| `scripts/finish_loudness.py` | Final mix to -14 LUFS / -1.5 dBTP, picture copied untouched |
| `scripts/verdict.py` | **Final gate**: size, rate, length, audio, loudness, freezes, black frames, fade - PASS/FAIL |
| `templates/index.html` | Root composition: footage + punch-ins + world + captions hosts |
| `templates/world.html` | The Three.js world: mascot rig, desk set, maze, claw, countdown, network |
| `assets/sfx/` | 55 generated sound effects in 12 roles, CC0 |
| `references/briefs.md` | The ten-point brief, starter prompts, a worked brief |
| `references/story-grammar.md` | Distances, acting out, triggers, cuts, set-ups and pay-offs, hook and end, the shots.json format |
| `references/labels-captions.md` | Caption styles, platform safe zones, callouts and stamps in 3D, honesty notes |
| `references/looks.md` | Where a look comes from, its dimensions, portrait-frame rules, making a new look |
| `references/sound.md` | Sound roles and volumes, rules, loudness, sign-off |
| `references/proof.md` | The gate sequence, the snapshot questions, the fault list |
| `references/rights.md` | Brands, mascots, people, numbers, assets; the pre-publish pass |
| `references/lessons.md` | Faults met on the first film and their fixes; read before building |
| `references/style_guide_sitcom.md` | Style guide of the sitcom reference (palette, type, cuts, captions) |
| `references/reels-log-template.md` | The `reels.md` notes format, with the first film's entry |



==================================================
# SKILL: engineering-failures-video
==================================================

---
name: engineering-failures-video
description: Make a roughly ten-minute documentary about an engineering failure using U.S. archives, original diagrams, narration, and captions. Use for bridge, transport, or industrial investigations.
---

# Engineering Failures Video

Build a 1920×1080 documentary around a real case and its documented chain of failure. The visual style uses a navy grid, white evidence boxes, handwritten notes and arrows, neon diagrams, and word-highlight captions. The renderer is HyperFrames with FFmpeg. Every script is Python and runs the same on Windows (PowerShell, no WSL), macOS and Linux. Treat this folder as the skill root in every command, and use `python` on Windows and `python3` elsewhere.

Work only inside the creator's project folder (for example `~/Documents/key-bridge-doc`). If the session was opened somewhere else, ask for the project folder or use the one created in Stage 1, and save every file there.

**Style rule:** video footage always plays full screen; evidence boxes, notes and arrows are for photos, documents and figures only (see scenes.md).

## The five stages (do one at a time, then stop for the creator)

1. **Set up** → Run `scripts/check.py` with the project folder. Install what it reports missing, asking before each install, and run the check again until everything except word timing is OK. Stop there. Do not render the 16-second demo unless the creator asks for it or a later render fails and you need to isolate the problem. If the creator says not to use Homebrew, use the official installers or static builds instead.
2. **Tentative script** → Open [sourcing.md](reference/sourcing.md) (for Baltimore, the [case starter](reference/baltimore.md)). Read the primary report and deliver a ten-minute outline and a draft narration marked TENTATIVE, plus a shot wish-list: the footage, stills and figures each beat needs. The video is faceless and fully automated, so the wish-list may only contain free archive footage and stills (Wikimedia Commons, U.S. agencies, Internet Archive), report photos and figures, and original diagrams or animations this skill draws (see scenes.md). Never plan original filming, macro inserts, interviews, re-enactments or news footage. Save the plan inside the project folder.
3. **Gather the assets (no accounts needed)** → Source everything yourself from places that allow free download without a login, in this order: (a) Wikimedia Commons, searched with `scripts/commons.py "<case> " --video` and `--image` (it shows only public-domain, CC0 and CC BY/BY-SA files and can add them to `assets.json` with `--add PROJECT`). Commons mirrors most U.S. Coast Guard, Army and Navy footage from DVIDS as direct downloads. (b) Direct agency files: NTSB/CSB report PDFs and figures, USGS, NASA, NOAA. (c) Internet Archive public-domain films. Prune `assets.json` to items that really show the case, then run `scripts/fetch.py PROJECT`. It downloads everything into `real/` and `media/` and writes `CREDITS.md` and `inventory.md`. Never ask the creator to register anywhere; only if an essential item exists nowhere else, mark it `manual` and explain it is optional. Extract a few frames from each clip and note what it really shows and its usable in/out points.
4. **Final script** → Rewrite the narration around `inventory.md`: every beat must point to a file that exists, a report figure, or an original diagram. Cut or redraw beats whose footage did not arrive. Deliver the final narration, a plain voiceover copy for the voice tool, and claim-to-source notes. Then stop while the creator records or generates `vo/vo.mp3`.
5. **Build the video** → Open [production.md](reference/production.md) and [scenes.md](reference/scenes.md). Time the voiceover, write `shots.py`, check stills, render and assemble the opening chapter as a preview, and only after the creator approves it render the full MP4. Deliver the MP4 path, duration, CREDITS.md and a short YouTube description.

## Research and story

1. Prefer a completed U.S. investigation with an identifiable physical mechanism. Start with NTSB, CSB, NHTSA, Coast Guard, or another agency with firsthand evidence. Find at least two distinct usable moving sequences, a still or figure, and a primary report before treating a case as ready to script. Open the report and verify dates, quantities, technical claims, and findings against exact sections or pages.
2. Classify every visual as incident footage, aftermath, test, official reconstruction, illustration, or original diagram. Caption footage with what it actually depicts. Keep documented findings, disputed accounts, and our interpretation distinct. If event footage is unavailable, use verified scene footage with a labeled schematic.
3. Target about ten minutes. Draft roughly 1,350–1,550 spoken words, then time the actual narration. Suggested beats are a short visual cold open, normal operation, initiating fault, chain of failure, investigation, and what changed. Build the hook around a concrete detail the video will explain. Use original narration and diagrams that fit this case. Treat injuries and deaths factually. Keep graphic images out of the video.
4. Record or supply an MP3 and align the edit to its word timings. Source footage is silent by default. Music and sound effects are optional. For a first render, a recorded voice with cleared assets is enough.
5. Deliver the MP4 only after assembly and review. Include source credits, a short YouTube description, and the final duration. Report unresolved asset rights, missing voiceover, or failed steps accurately and leave a concrete next action.

Cloud chat can handle research and scripting if its tools are enabled. Full local rendering needs access to the project files, Chrome, and the software in [production.md](reference/production.md). If the environment cannot run them, hand off the project and remaining commands for Claude Code or another local execution environment.



==================================================
# SKILL: vox-collage-explainer
==================================================

---
name: vox-collage-explainer
description: Turn any topic into a short Vox-style animated explainer video, end to end. Claude researches the topic, writes a fact-checked voiceover script, generates the narration and archival-style collage images, then renders a hand-made mixed-media animation (black-and-white halftone cut-outs, yellow paint blocks, ink notes drawn with p5.brush, grid paper, newspaper clippings, ransom-note type, stop-motion feel) to an MP4 with Remotion. Use this whenever someone asks for a Vox-style video, an explainer animation, a collage or paper-cut-out style video, a short science, history or "why does X happen" video, an animated reel or short about a topic, or says "make a video about" some subject, even if they don't say "Vox" or name any tool.
---

# Vox-style collage explainer

The user gives a topic or voiceover. You deliver a finished MP4 (H.264/AAC) in the house collage style, plus the script and sources.

> **MANDATORY STEP 0 — ALWAYS ASK FORMAT & ASPECT RATIO FIRST:**
> Whenever this skill is tapped or invoked, **before generating or building anything**, you **MUST first ask the user** whether the video is:
> - **Short-form vertical (`9:16`, 1080×1920)** — Reels, Shorts, TikTok
> - **Long-form horizontal (`16:9`, 1920×1080)** — YouTube, widescreen explainer
> Never assume the aspect ratio. Always confirm `9:16` vs `16:9` (short-form vs long-form) on the very first turn.

## The look & visual rules (why it works)

It is a paper collage animated by hand. On a dull warm-white board, a black-and-white photo or engraving is cut out with a thin white edge and a newspaper halftone dot screen, and slapped down on a painted yellow block. Black felt-pen notes circle and point at things, yellow highlighter swipes sit under key words, a grid panel and a clipped newspaper column sit behind, and big serif titles type on. The last beat lands on a ransom-note word. Everything moves "on twos", while the textures and line jitter move slowly, so it feels handmade rather than jittery. Yellow (#EDBD2E) is the only accent colour. Don't add orange or red, and don't use a dark background.

### Core Visual Storytelling Principles
1. **Literal Visuals Over Abstract Graphs (Fewer Charts, More Images & Drawings):**
   - **Avoid defaulting to `chart` beats.** Only use a `chart` beat when the script is explicitly discussing a mathematical trend or dataset (at most 1 chart in a whole video, or 0 if illustrations tell the story better).
   - **Show the literal object spoken in the voiceover:** When the narrator says *"saves energy, stops shrinkage, and keeps colors bright"*, show an actual **T-shirt / garment cut-out** with visual annotations for energy, shrinkage arrows, and brightness rays—never an abstract line graph. When the narrator talks about fats dissolving, dirt catching, or detergent sludge locking into outfits, show **copperplate engravings, microscopic cutaways, and real garment/object cut-outs** being coated and trapped.
2. **Real Camera Zoom-Ins (`zoom`) for Visual Focus:**
   - Every `subject` and `diagram` beat should use dynamic camera zoom-ins (`"zoom": { "at": "point_name", "scale": 1.38, "cue": "word" }`) to punch in on the specific part of the image or drawing as the narrator talks about it (e.g., zooming into the T-shirt fabric weave, zooming into the congealed fat globule, zooming into the residue stain on the outfit).

## Workflow

Paths below use `SKILL_DIR` for this skill's folder and `VOX` for `python3 "$SKILL_DIR/scripts/vox.py"`.

### 0. Confirm Aspect Ratio (`9:16` Short-Form vs `16:9` Long-Form)

Ask the user right away whether they want **Short-form (`9:16`, 1080×1920)** or **Long-form (`16:9`, 1920×1080)**, and set `"aspect": "9:16"` or `"aspect": "16:9"` at the top level of `storyboard.json`.

### 1. Set up (first run only)

Run `VOX doctor`. If anything is missing, run `VOX setup`. It installs the engine (Remotion, p5.brush, headless Chrome) and a Python venv into `~/.vox-collage-explainer` and takes about a minute. It needs Node 18+ and ffmpeg. If those are missing, install them (on macOS `brew install node ffmpeg`) and re-run.

### 2. Research the topic

Use web search to find how the thing actually works. Aim for 3–5 solid sources: primary papers, university or agency pages, reputable journalism. Pick **one** surprising, concrete mechanism or fact that fits in the time. A good explainer answers a question the viewer already half-wonders about ("why can't you tickle yourself?"). Save notes with links to `<project>/research.md`. Every claim in the script must trace to a source. If a fact is contested, either say so or pick a different fact.

### 3. Write the script

- About 2.6 spoken words per second: 10 s ≈ 25 words in 4 beats, 20 s ≈ 50 words in 6–7 beats, 30 s ≈ 75 words in 9–10 beats. Default to 10 s unless the user asks for another length.
- One beat = one short sentence (one breath). Use a hook, then the mechanism, then a payoff that echoes the hook.
- Plain words. Name the key term once if it matters ("the cerebellum"). The final card credits the main source.
- Show the user the script in one line before generating anything paid. Don't wait for approval unless they asked to review it.

### 4. Storyboard

Create the project with `VOX new <project> --title "<title>"`, then write `<project>/storyboard.json`. Read `references/storyboard.md` now for the beat types, every field and a complete example. In short:

| beat type | use it for | centre of the frame |
|---|---|---|
| `subject` | the hook, a person or object doing the thing | a cut-out photo on a yellow block, title column on the right |
| `diagram` | how it works inside (anatomy, machine, map) | an engraving on a yellow disc, with ink arrows, circles and labels |
| `chart` | a signal, a trend, before/after numbers | graph paper with a yellow highlight series and an ink series |
| `stat` | one striking number | ransom-note number on a yellow block, caption |
| `closer` | the payoff, usually last | a cut-out on yellow, beige sheet with headline + ransom word + source |

Each beat's `line` must be exactly its sentence of the script, in order, because timings come from matching those words. Cues like `"cue": "cerebellum"` fire when that word is spoken. Images are listed per beat and generated next.

### 5. Voiceover

Use the ElevenLabs connector if it is available (`creative_list_voices`, then `creative_generate_speech` with `eleven_v4`). Pick a warm, conversational narrator (search "narrator", use case `informative_educational`). Generate 1 take, or 2 if you want to choose. Light direction tags such as `[curious]` and `[matter-of-fact]` help. Use `...` for a beat pause. Keep the spoken words identical to the storyboard lines (tags aren't spoken). Get the file URL with `creative_get_flow_run_status` and download it to `<project>/public/audio/vo.mp3`.

Without ElevenLabs, use any TTS tool you have. As a last resort, `VOX say <project>` uses the operating system's voice.

### 6. Images

Read `references/image-prompts.md` for prompt templates that cut out cleanly. Typically you need 1–2 **photos** (people, waist-up, plain grey studio backdrop), 1 **engraving** (the "inside" diagram) and 1 **props** sheet (2–3 small objects for decoration). Generate them with the ElevenLabs connector (`creative_generate_image`, model `gpt-image-2.5-sunburst`, `generations_count: 1`) or any image tool available. Download each to `<project>/work/src/<name>.png`.

For each image:
1. Run `VOX grid <image>` and **look at the `_grid.jpg`** to read the source-pixel coordinates of the points you will annotate (face, hands, the part of a diagram you circle, where arrows start and end).
2. Cut it out:
   - `VOX cutout <project> <name> <image> --kind photo`. Add `--wiggle x0,y0,x1,y1 --pivot px,py` to cut a hand or small part as a separate piece that wiggles.
   - `--kind engraving` for illustrations on plain paper.
   - `--kind props --names a,b,c` for a sheet of objects, named left to right.
3. Put the points in the storyboard (source px, as read from the grid).

If no image generator is available, use public-domain archival images (Wikimedia Commons, Library of Congress, Smithsonian Open Access) **after asking the user** before downloading.

### 7. Render and check

Run `VOX make <project>`. It aligns the timings, lays out the scene, renders the p5.brush layers (cached, so only changed layers re-render) and writes the video. Use `--draft` for a fast half-resolution pass while iterating. Then **look at `<project>/out/contact.jpg`** and check:
- nothing important overlaps (titles vs subject, notes vs arrows), and no text runs off the frame;
- arrows and circles land on the right spot, and notes read in order with the voice;
- the yellow, black and warm-white palette holds.

Fix by editing points, cues or text in the storyboard and running `make` again. `VOX sheet <project> <frames…>` shows specific frames. Expect one or two passes.

### 8. Deliver

Give the user:
- the final MP4 from `<project>/out/<slug>.mp4` (send the file if a file-sending tool exists);
- the script;
- 2–4 source links;
- what was generated, with an approximate credit cost. Rough guide on ElevenLabs: a voice take is ~200 credits, an image ~190 (a reference-image edit ~430), a sound effect ~17.

Offer an obvious next step, such as another length, a different voice, or a music bed. Music costs ~1,650 credits, so ask first.

## Good judgment calls

- **Fewer, bigger ideas.** One mechanism per video. If the research is rich, save the rest for a follow-up rather than cramming it in.
- **Real copy only.** Clipping text, labels and numbers must be true and sourced. Never invent a statistic to fill a `stat` beat. Use one from the research, or pick another beat type.
- **People and likeness.** Generated "archival" people are fictional. Don't generate images of real, identifiable people or brand logos. For a real historical figure, use a genuine public-domain photo (ask before downloading), or show their work or objects instead.
- **Points come from looking.** Always read coordinates off the grid image rather than guessing. A circle that misses the face looks broken.
- **When something looks off,** prefer changing the storyboard over editing engine code. The beat layouts are tuned. If you do change the engine, the source is in `engine/`, and `VOX setup` copies it into place.

## Files

- `scripts/vox.py`: the CLI for everything above (`VOX -h`).
- `scripts/layout.py`: beat layouts, mapping storyboard to scene.
- `scripts/render_brush.mjs`: p5.brush layer renderer.
- `engine/`: the Remotion project that draws scenes.
- `references/storyboard.md`: the storyboard format with a full example (read before step 4).
- `references/image-prompts.md`: image prompt templates (read before step 6).
- `examples/tickle/`: a complete worked example (research, script, storyboard).
- `assets/sfx/`: paper, marker, typewriter and scribble sounds, cued automatically.



==================================================
# SKILL: ui-redline-walkthrough
==================================================

---
name: ui-redline-walkthrough
description: Turn before/after screenshots of a product UI into a polished animated redline walkthrough video. Hand-drawn red ink circles, arrows and handwritten notes mark each problem on the real interface, then the UI morphs into the fix one step at a time, ending on the clean redesigned state, exported as MP4. Use this whenever someone wants to animate a UI redesign, show before-and-after design changes, make a design review or changelog clip, a "redline" or annotated design walkthrough, or a launch video of UI improvements, even if they only say "animate these two screenshots" or "show what changed".
---

# UI redline walkthrough

Build a short video that walks a viewer through a UI redesign the way a designer would mark up a printout: red ink calls out a problem, the interface changes to fix it, the ink moves on. Every frame shows the real product, rebuilt from the screenshots, so the viewer never wonders whether the after state is real.

The output is a single self-contained HTML file that animates as a pure function of time, plus an MP4 rendered from it frame by frame.

## What you need from the user

- A **before** and an **after** screenshot of the same screen, same zoom level. Small content differences between them are fine; ask which version of the content to use.
- A numbered list of the improvements to show, ideally with a one-line reason each.

If either is missing, ask for it before anything else.

## Workflow

Follow these steps in order. Each step names the reference file to read when you reach it; read it then, not before.

### 1. Intake: ask before building

Read `references/intake.md` and ask the user its questions in one message. Many of them have defaults listed; offer those so a quick reply settles everything. Do not start building until the answers are in. Users of this skill tend to be designers with strong opinions about framing, copy and pacing, and every answer you get up front saves a revision round later.

### 2. Measure the screenshots

Read `references/measuring.md`. Work in the screenshot's own pixel coordinates (the "world"). Use `scripts/measure.py` to pull exact boxes, colors, text extents and corner radii, and `scripts/extract_icons.py` to cut icons out with clean transparency. Decide for each element whether it stays a raster crop (static, complex content such as a chart or slide) or becomes live DOM (anything that moves, changes, truncates, or whose text the user may edit).

### 3. Plan the beats

Read `references/choreography.md`. Write the beat list before any code: one beat per improvement, grouped by screen region, bracketed by a context push-in and a pull-out. Each beat has a mark phase (ink and note), a morph phase, and an optional callout phase. Share the beat list with the user only if they asked to see the plan; otherwise build.

### 4. Build from the template

Copy `assets/template.html` and edit it. It contains a working demo (a generic app window whose title moves into a panel and whose Export button becomes Publish) so you can see every engine feature in use. Replace the demo UI markup, CSS and `renderUI(P)` with the real product, then rewrite `BEATS`. The engine section is marked; leave it alone unless you need a new mark shape.

Ground rules that keep the result exportable:

- Everything is computed from the time `t`. No CSS transitions, no `setTimeout`, no `Math.random()` at render time. The export script seeks to arbitrary frames and they must match playback.
- UI state lives in numeric progress values (`P.k1`, `P.k2`...) that run 0 to 1. Each beat sets its own value and inherits the finished values of every earlier beat, so each beat starts exactly where the last one ended.
- Place everything in world coordinates. The camera scales the whole world, so ink and notes stay pinned to the UI they mark.

### 5. Check your own work

Run `python scripts/export_mp4.py film.html --stills 0.5,2,4.5,...` with one time inside each beat's mark phase and one after each morph, then look at every still. Check alignment, overlaps, ink placement and that text reads cleanly. Fix what you find before showing the user anything. Then read `references/review-checklist.md` and go through it; it lists the corrections users of this kind of video ask for most often.

### 6. Review with the user

Share the HTML (it autoplays and loops in a browser) and say in a line or two what you made and anything you assumed, such as placeholder copy. Apply feedback in place: pacing changes go through the global `SPEED` setting or the beat durations, layout changes through the measured coordinates.

### 7. Export

```bash
python scripts/export_mp4.py film.html --out film.mp4            # native size, 60 fps
python scripts/export_mp4.py film.html --out film.mp4 --pad 16:9  # letterbox for social or slides
```

Requires Python with Playwright (`pip install playwright && playwright install chromium`) and ffmpeg. The script renders every frame through headless Chromium and encodes H.264 at high quality. See `--help` for frame rate, scale and quality flags.

## Principles worth keeping

- **Fidelity first.** Rebuild the product precisely from measurements and real icon crops. A redline only persuades if the viewer believes both states are real.
- **One change per beat.** Mark, then morph, then move on. Never show two unrelated changes at once.
- **Finish a region before leaving it.** Do all the header changes, then all the canvas changes, so the camera and the viewer's eye travel as little as possible.
- **Short, plain notes.** Handwritten notes say what changes and why in a few words, lowercase, like a designer's margin note.
- **Brisk pacing.** Viewers read faster than you expect. Start at roughly 2 to 3 seconds per beat; slowing down is a rarer request than speeding up.
- **Never invent data.** If the UI shows sources, figures or names that must change, use content the user supplies, or clearly flag your placeholders when you deliver.



==================================================
# SKILL: anatomy
==================================================

---
name: anatomy
description: Build crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical object (a test rig, a dial gauge, a cabinet of drawers, a plotter, a lock), with many small precise solid parts, four-tone shading, correct painter's order, a framed card with title, hint and live readout, and calm eased motion. Use this whenever someone wants an isometric illustration, an explanatory diagram or figure for docs, a blog post, a landing page or an article, a "Linear-style" or "premium" technical drawing, an interactive explainer, or an SVG that shows how a system, algorithm or component works, even if they never say "isometric". Works framework-free (TypeScript/JS that writes SVG and HTML) and in React/Next.js, and can add realistic WebGL shaders (fire, exhaust, water, caustics, lamp light) that live inside the drawing in the same isometric perspective. Also publishes a finished figure to the Anatomy community gallery when asked.
license: MIT
compatibility: Written for Claude Code; also runs in OpenCode and Codex. Needs Node.js 20.10+, and Chrome or Chromium for the checks.
metadata:
  opencode/slash: "true"
---

# Anatomy

This skill makes figures like a small instrument on a bench: a heavy base on feet, rails with tick rulers, a carriage on bushings, knurled knobs, coil springs, a dial gauge whose needle moves, screws as tiny dots. The reader understands the idea because they recognise the machine. Every number the figure shows comes from the same model that moves its parts.

Eight complete examples ship with the skill. Open the closest one before you start. Each framework-free example is built with `node examples/<name>/build.mjs`, which writes a standalone HTML page next to the script; add `--light` for the light theme.

- `examples/dial-indicator/` is the smallest: a dial gauge on a stand, about 300 lines in all.
- `examples/desk-computer/` is framework-free SVG: a desk computer with a keyboard you can type on. The typed line appears on a CRT screen drawn in the plane of the case front, and the picture collapses to a line and a dot when you switch it off. It has about 85 solids and 850 paths.
- `examples/arcade-cabinet/` is an upright arcade cabinet with its side panel off, a Hero of about 240 solids and 15 cables. A quarter flies into the slot, rolls down the coin chute at the speed a rolling disc reaches on a 30° slope, trips the coin-switch wire and drops into the cash box; the switch's pulse runs chunk by chunk along its cable to the board, and the CRT warms up, self-tests and runs an attract mode drawn in the plane of the tilted monitor. The stick tilts and closes a microswitch under the panel. It shows how to place a camera so a cutaway's mechanism stays in view, a concave board drawn as a prism along any axis, moving parts rebuilt in the page from the same module the build uses, and live coins and a wire drawn in reserved slots of the settled order. `node build.mjs --audit` proves the geometry.
- `examples/raptor-engine/` is a rocket engine hanging in a test stand. Its round parts come from `kit/lathe.mjs` and its pipes and harness from `kit/tube.mjs`. It comes apart into 11 assemblies with staggered springs and per-frame depth re-sorting. Every part records its true shape, and `node build.mjs --audit` (`kit/audit.mjs`) proves, at rest, apart and in every replayed frame of the explode, that nothing passes through anything, that every end sits on a real mount, that no bend pinches, folds or lands on another line, that no curved profile's slope wobbles, and that every overlap is drawn in depth order. A WebGL plume, shock, splash and steam render between the back and front SVG. It is the reference for dense pipework, smooth shading and fades.
- `examples/ripple-tank/` is a school ripple tank on tall legs over a paper screen, seen from 44° up. Two WebGL layers (lamp light, shadows and caustics on the paper, and the water's reflections and glass) are registered to the isometric planes and driven by a pure dispersion and optics model (`model.mjs`); a frequency change travels out from the dippers through a history texture.
- `examples/test-rig/` is a production figure from a real site (React/Next): a glass button on a spring-mounted carriage, a finger probe on a rail that presses and pulls, and a dial gauge reading the lean. It has 53 solids and about 470 paths.
- `examples/spot-plate/` is a second production figure from the same site: six pairs of glass drops on a spot plate, each pair drawn from one distance field, so a pair closer than `merge` runs together into one piece of glass. A fan of feeler blades sets `merge`, one blade per gap. It is the reference for shapes that morph into each other and for one control driving many parts.
- `examples/turning-dial/` is the optional 3D mode: a combination dial that turns in true 3D with a small robot hand on it. It has about 90 live parts in metal materials, a second turn group, a hinge, a three-hinge finger that lifts and a pod that breaks off as a free body. A WebGL LED, its light pool and sparks follow the moving parts. `stress.mjs` beside it is a dense hand of about 380 parts in a cluttered workshop, used to measure performance.

The test rig is the quality bar for the drawing itself. The Raptor is the bar for shader work: a WebGL effect has to reach its standard of world-space, no-pop, seamless rendering.

## The one idea that matters

**The object is the explanation.** Don't draw boxes, arrows and labels. Invent a real, well-made physical thing whose working *is* the concept. Here is how earlier figures mapped:

| Concept | Object |
|---|---|
| One shared GPU context serving many canvases | A gantry plotter: one print head visiting 16 wells |
| A cache key that skips work when nothing changed | A pin-tumbler lock: when every pin matches, the plug turns and nothing is redrawn |
| Seven render targets with different bytes per texel | A chest of seven drawers, each as deep as its bytes |
| A separable blur (49 × 49 taps vs 49 + 49) | A bed-of-nails stamp beside two combs on rails |
| A spring that presses and leans | A test rig with springs, a probe and a dial gauge |
| A height profile | A profile (contour) gauge pressed against the edge |
| Light that depends on facing | A small photo studio: key and fill lamps around a turntable |

Two ways this fails, both seen in practice:

- **Too abstract.** Stacked plates, floating slabs or labelled boxes don't read as anything.
- **Too flat and bland.** One big slab with a few lines on it has no volume, no parts and nothing to discover.

The fix for both is the same: a recognisable machine, built from many small, precise, purposeful parts.

**Every creation is highly detailed.** This holds for every figure, however small the idea or the request: a quick explainer is still a dense, real machine, never a few slabs. What scales with the size (workflow step 1) is how far you push it: a Figure gets the 4× sweep over its subject and mechanism, a Hero or an Epic over the whole drawing.
- **Read the real thing.** Build it the way the real object is built: every screw, seam, bevel, bushing, label plate, cable with its connector, scale with its ticks, and the parts that hold the parts.
- **Two looks.** At 1× it reads as one clear machine. At 4× every region still has something true to find; a bare face or an empty corner is unfinished work, not calm.
- **Purposeful, never noise.** Detail comes from parts that belong to the mechanism. Each one sits on another part, ends on an edge, and fades rather than stops.
- **Check it last.** Before you finish, zoom to 4× (over the subject and mechanism for a Figure, the whole drawing for a Hero or an Epic) and add the real parts that are missing wherever a region is plain.

## Workflow

Work in this order. Write the concept and the parts list before any geometry. Most of the quality is decided there.

1. **Size it before you start.** Tell the user which size the request is and roughly how long it will take, before any other work.
   - **Figure**: one mechanism, 40–80 parts, SVG with at most one WebGL layer. About 30–90 minutes. Build it without asking.
   - **Hero**: a dense object, several WebGL layers or one 3D subject, 80–150 parts. About 2–4 hours. Say so, then build it unless the user asked for something quick.
   - **Epic**: a whole vehicle, building or plant with many moving systems, or the 3D mode on more than one subject. 6 hours or more. Do not start it. Give the estimate, propose a Hero version that keeps the core of the idea, and list what the full version would add. Build the Epic only when the user chooses it.
   - Whatever the size, have a working page that opens in the browser within the first hour, and deepen it from there. Run `date` at the start and at each step, and when a step runs past twice its share of the estimate, tell the user where it stands and what is left.
2. **Truth first.** Collect the real numbers and behaviour of the thing being explained: sizes, counts, thresholds, curves. The readout, motion and caption must all be true. If you can, write the model as a small pure module, like `rig.ts` in the test-rig example, and drive everything from it.
3. **Invent the object.** Pick a machine, tool, instrument or piece of furniture whose mechanism maps one-to-one onto the concept. Say in one sentence what moves and what that motion means. Never copy a reference image: take its finish, not its object.
4. **Parts list.** Write at least 40 parts (40–80 for a Figure, 80–150 for a Hero, more for an Epic), grouped: base (plate, feet, groove, corner screws, label plate, ruler strip), structure (posts, rails, frame bars, end stops), mechanism (carriage, bushings, springs, plunger, needle), controls (knurled knob, thumb screw, crown) and the subject itself, which is the one lit part. Each part sits on another part. `references/craft.md` has a vocabulary of parts with recipes.
5. **Plan the world.** Use world units of about 1 px of the real thing: x and y on the floor, z up. Lay out plans as rounded rectangles `{x, y, w, d, r}` and circles. Choose the camera: azimuth 45° by default, 35–60° to show the long side, elevation 30° (higher, like the ripple tank's 44°, to look into something open). Then fit with `fitProjection(points, width, height, { pad, azimuth })`.
6. **Build geometry once.** Precompute every static path in a geometry module with the kit: `slabOf`, `cylinder`, `extrude`, `planOutline`, `topTicks`, `knurl`, `coil`, `radialTicks` and so on. Round parts on any axis (bells, flanges, valves, actuators) come from `kit/lathe.mjs`, and pipes and cables from `kit/tube.mjs`. Moving parts are built once at a rest position and moved with `translateAlong`. Only parts whose shape changes are rebuilt per frame.
7. **Paint back to front, bottom to top.** Sort repeated parts with `depthOf`. Split anything that wraps another part into a back half and a front half: the springs around a rod, the bars of a frame around a carriage. A moving part is drawn in the slot where it physically sits. See "Painter's order" in `references/craft.md`. Once a figure has pipes, cables and round parts, stop tuning keys by eye: record each item's shape as you put it into `A.recorder(P, { order, spring })`, let `A.settle(R, P)` measure true depth wherever two items overlap and set the keys, and end the build with `A.auditOrExit(R, P)`. Route pipes before you draw them: real ports at both ends, legs along the structure, crossings on straights, collars gapping the pipe (`references/craft.md`, section 8). Record the true shape of what you draw: a stand-in shape that silences the audit is a bug, and the audit fails one. A rod that slides out of a gland is one rod from `G.rodOut`, recorded with `A.slide`.
8. **Frame it.** Put the figure in a card: `Fig n` at top left, a short title at top right, the interaction hint at bottom left and the live readout at bottom right. Legend keys and a true caption go under the card, and words stay out of the drawing apart from at most one tiny engraved label.
9. **Make it live.** Use calm time-based motion: exponential follow or real springs. An idle tour loops when nobody touches it. The figure responds to pointer and keyboard, stops when offscreen, and goes still under reduced motion. Write attributes on refs and don't re-render per frame. See `references/motion.md`.
10. **Verify like a critic.** The owner finds faults by zooming in, so you zoom in first. Read every PNG you make.
   - Capture desktop, phone (390 wide), hover and several moments of motion with `scripts/capture.mjs`; use `scripts/drive.mjs` for sequences, the apart pose and the `--no-webgl` fallback.
   - **Run the audit to zero.** With pipes, cables or round parts, `node build.mjs --audit` must end `audit passed`, every failing line at 0: clearance at rest, apart and in mid-flight, terminals, loose ends, folds, self-overlap, crowding (against slender solids too), stand-in shapes, support, wobble, saddles and depth order. Fix an interlock in the geometry, never with a key bias.
   - **Run the line check to zero.** The audit never sees line markup. `node scripts/lines.mjs page.html --out shots/lines.png` (and on the `-light` page, and in every resting pose with `drive.mjs`'s `["lines"]` action) must print `line ends: 0`: every seam, rule, rib, tick and pointer ends on a stroke, a dot or an outline. Read the ringed PNG.
   - **4× close-ups of every junction in both themes** (build `--light` too), assembled and apart: every flange, tee, elbow, clamp, valve, bellows, band, saddle, ball joint and crossing, every curved body (no tone staircase), every place a texture ends (on an edge or fading), flat box faces with their seams, every textured hose at a chunk joint, every sliding rod at rest and at full stroke, and every window with text or shader content in it.
   - **Shaders:** a contact sheet slowed with `["slow", 0.05]` across every transition; nothing pops, no colour switch, edges read 0. In light, also log ink per frame through each transition (it must follow the light monotonically) and crop where the ink meets strokes at 8–16× (`references/verify.md`, "Light-theme shaders").
   - Put your PNG next to the examples and ask: is it instantly a real object, rich in small parts with volume, with every line ending on something? Is it highly detailed at 1× and still rewarding at 4×, with no bare face or empty corner? Iterate until yes. Checklist: `references/verify.md`.

## Setup

The kit is in `kit/`:

| File | Use it for |
|---|---|
| `kit/iso-kit.ts` | The whole core in one file: camera, solids, a parts library, an SVG string renderer, card and page builders, and the CSS (`ISO_CSS`). Copy it into a TypeScript project. |
| `kit/iso-kit.mjs` | The same core compiled to plain ESM, for Node scripts. Import it directly. |
| `kit/iso.css` | `ISO_CSS` written out. Import it once and put `class="iso"` (plus `data-theme="light"` for light) on a wrapper or `<body>`. |
| `kit/react/draw.tsx` | Server-safe React components: `Solid`, `Line`, `Wire`, `Dots`, `FaceText`, `IsoFigure`, `Plate`. |
| `kit/react/live.tsx` | `"use client"` hooks: `useReadout`, `useLoop`, `useEased`, `useInView`, `useStillness`, plus `spring` and `follow`. |
| `kit/lathe.mjs` | Round parts along any axis: `frameAlong`, `lathe` (smooth shading switches on by itself for any profile with a smooth knot), `solidOf`, `disc`, `ringBand`, `sphereOf`, `saddleOf`, `bandsOf` (one curved body cut into depth-sortable bands that share one surface, with one outline from `sidesOf`), visible arcs, ribs and bolt circles on round surfaces (`ribsOf` and `dotsOf` take `fade`, `ribsOf` takes `seams`), `rodOut` for a rod that slides out of a gland, and `fillet` for pipe routes. |
| `kit/tube.mjs` | `tubePieces` splits a 3D pipe or cable into depth-sortable chunks (with `breaks`, `gaps` under collars and clamps, elliptical end caps, and `rings` for a braid, corrugation or wrap that follows the cross-section through every joint), and `tubeSvg` draws one; `crossingsOf` finds where a route passes through a clamp, `runsOf` the drawn runs. Its `.tb-*` fills are in `ISO_CSS`. |
| `kit/audit.mjs` | Proves the geometry. `recorder(P, { order, spring })` collects items, shapes (turned bodies, slabs, prisms, boxes, balls, tubes, pads cut by their host) and routes as the helpers draw them; `settle(R, P)` ray-casts every overlapping pair for true depth, at rest, apart and in the replayed explode, and sets the painter's keys (`overlapsOf`, `orderKeys`); `auditOrExit(R, P)` is the `--audit` hook that runs every check (`clearances`, `solidClearances`, `terminals`, `looseEnds`, `supports`, `folds`, `selfOverlaps`, `crowding` with slender solids as lines, `coverage` for stand-in shapes, `wobble`, `seats`, `depthOrder`) and exits non-zero on any problem. `A.slide` records a rod that slides out of a gland. `references/kit.md`, section 12. |
| `kit/gl.mjs` | The WebGL layer for shaders inside the drawing: `GLSL_ISO` (the camera in GLSL, including `rayOf` and `pixelOf`), `glCamera(P)`, `glLayer(...)`, and the JS envelopes `smooth`, `burst` and `settle`. For 3D figures, `GLSL_TURN` and `glslPose(name)` bring world points into a moving group and mask a front canvas with `coverOf`. |
| `kit/turn.mjs`, `kit/turn-build.mjs`, `kit/turn-audit.mjs` | The optional 3D mode. `turn-build.mjs` has `turning(P, { recorder })`: groups (turn, slide, hinge, free), live layers, convex parts with materials, and `T.build`. `turn.mjs` is the runtime: `TURN.mount`, the controller, `TURN.cover`, `TURN.poseUniforms` and `TURN_CSS`. `turn-audit.mjs` has `orbitOrExit`, the orbit audit over every turn angle and motion clip. `references/3d.md`. |
| `scripts/capture.mjs` | Headless Chrome screenshots, close-ups and console checks, with WebGL on. Run with `node`. |
| `scripts/drive.mjs` | Scripted headless Chrome with WebGL: move, click, key, slow motion, wait-until, eval, shots and contact sheets that catch pops; `--no-webgl` and `--preload`. |
| `scripts/lines.mjs` | The line-end check on a built page, in headless Chrome: every texture line must end on a stroke, a dot or an outline. Rings the failures with `--out`; exits 1 on any. |
| `scripts/inline-kit.mjs` | `kitScript()`, `glScript()` and `turnScript()` return the kit, the WebGL layer and the 3D runtime as source to inline into a standalone page. |
| `scripts/turn-check.mjs`, `scripts/turn-bench.mjs` | 3D figures: fidelity against the kit builders, a z-buffer order check, pixel pops, line ends at 24 angles and frame timing in the browser; Node CPU time per part kind. |

Pick the path that fits the project:

- **Standalone HTML, a static SVG, a blog post or any non-React site.** Write a Node build script like `examples/dial-indicator/build.mjs`. It imports `kit/iso-kit.mjs`, assembles strings with `solidSvg`, `lineSvg`, `dotsSvg`, `wireSvg` and `faceTextSvg`, wraps them with `figureSvg` and `plateHtml`, and writes the page with `pageHtml({ script: kitScript() + live })`, or `kitScript() + glScript() + live` when it has a shader. For a lone `.svg` file use `figureSvg({ standalone: "dark" | "light" })`, which embeds the styles.
- **React or Next.js.** Copy `kit/` into the project (for example `components/iso/`). Keep geometry in plain `.ts` modules, build the static art in a server component with the `draw.tsx` components, and pass it as element props to one `"use client"` live component that moves things. `references/react.md` explains the split and a trap with large pages.

## Craft rules (short form)

These are the rules that separate a crafted figure from a diagram. `references/craft.md` gives the full reasoning and recipes.

- **Solids, not wireframes.** Every part is filled in paper colour and painted in order, so things in front hide things behind. No see-through edges and no dashed hidden lines.
- **Let the kit shade.** `extrude` returns four side tones by facing plus a lighter top. Keep it for anything with height, and use `flat` only for floors and inlays thinner than 1 unit.
- **Tone hierarchy.** Base and feet are `lo`, structure is `mid` and the subject is `hi`. Exactly one accent is `lit` (white in dark, black in light): the part the reader should watch. Grooves are `faint`, minor ticks `lo`, major ticks `mid` and the zero mark `hi`. Use colour only when colour is the subject, such as red, green and blue channels.
- **Small precise detail, never noise.** Use bevels of 0.4–1.6, grooves inset 3–5 from an edge, screws as 0.4–0.55 dots with a ring at the corners of plates, knurls on knobs, ruler ticks every 4–5 units with a major every 5th, and a label plate with three rule lines. Each detail belongs to a part.
- **Lines resolve.** Every line ends on something: a face, another line or a terminal dot. Connectors are `Wire`s whose terminal dots land on objects. There are no leader lines, balloons, dimension arrows or labels floating in the air.
- **No pipe or cable passes through anything.** Not through another pipe, cable or solid, at rest, apart or in any frame of the explode. Keep about 1.5 radii of clearance to everything but a line's own connection, run lines beside the structure rather than across the subject's face, and gap a pipe wherever a flange, band, bellows, clamp or valve wraps it. Parts meet flush, tangent or rim-on-surface, never sunk in: a flange's back face lands on its port (on a saddle pad, `G.saddleOf`, when the port is curved), a branch leaves from a ball tee, and every end, apart too, finishes on a flange, coupling, connector shell or terminal dot.
- **Every crossing is drawn in true depth order.** Where two items overlap on screen, the nearer is drawn on top, proved by `A.settle` and the audit, not tuned by eye. Lines cross on straights, well apart in depth: a bend, end or clamp that lands on another line's outline reads as a joint (a rod, tie rod, post or rail counts as a line: a pipe's last leg never runs along one on screen), a leg that points at the viewer and then turns pinches to a V (leave such a port through an elbow ball), and a route never doubles back on screen. A pair that can't be ordered interlocks, and the fix is a cut or a tangent contact, never a bias.
- **Curved surfaces shade smoothly, never in a staircase.** Mark curved knots smooth (`[s, r, 1]`) and `lathe` shades them from one monotone curve that also draws the outline; give any curved body larger than a fitting an analytic profile with `smooth: { slope }`, cut long bodies with `G.bandsOf`, and use `G.sphereOf` for balls. Tone bands taper to nothing instead of ending on a straight cut, and seams go under the outline (`inner`).
- **A texture ends on a real edge or fades.** Ribs, bolt circles, rule lines, seams and grooves never stop in the middle of a surface, flat or curved: `ribsOf` and `dotsOf` take `fade` (draw faded ribs with `fadedSvg`), a rib row ends on its seams (`ribsOf(…, { seams: true })`), a seam or weld on a box wraps its corners (`k.sideSeam`, as the slab's `inner`), a line on one face runs edge to edge, vents are closed slots, ticks hang from a ruler strip's edge, a single line that must stop ramps out with `fadeLineSvg`, and a row whose features face up (holes on top of a ring) is seen all round (`all: true`). A texture on a pipe (braid, corrugation, wrap) follows its cross-section and runs through every chunk joint: `tubePieces(…, { rings })`, never a dashed stroke down the centreline. A pipe's shine and shade run onto its end caps and through every chunk joint. Only rule lines that stand for printed text, a needle's tail and a pointer's tip may stop on a bare face, marked `free`.
- **Shaders never pop or cut off.** Every uniform rides an envelope with an attack and a decay, phase changes are crossfades driven by the physical quantity, every term reaches zero before any bound or canvas edge, and the effect lives in world space in the figure's own camera (see below).
- **Things on faces fit them.** Text a machine displays fits its window at its widest string and is clipped to it; content seen through an opening is clipped by the opening as well as by its own plane, with the recess walls drawn.
- **Volume.** Give things real thickness, make them stand on other things, and put a soft halo under the base and under anything lifted.
- **Composition.** Centre the figure and let it fill about 55–65% of the card. Keep a consistent scale across a set of figures, and make sure it still reads at 390 px wide.

## WebGL inside the drawing

Use a shader only for what lines can't draw: fire and exhaust, water and caustics, real lamp light, glow, steam. The parts stay SVG. The core rules come from the first shader figure, whose colour change between phases looked cut rather than crossfaded:

- **Three layers.** A back SVG holds what the effect covers, the canvas holds the effect (`pointer-events: none`), and a front SVG holds what covers it. Split a part, or the effect, when it is on both sides.
- **World space, same camera.** Build every shader point from `onFloor`, `onWallX` and `onWallY`, or march the pixel's ray `rayOf(vb) + t·towardViewer()`. Size everything in world units times `uK`. Anything lying on a plane registers exactly with that plane's SVG lines.
- **Nothing pops.** Every uniform follows an envelope with an attack and a decay (the kit's `burst` for events, `settle` for levels). Phase changes are crossfades where colour shifts continuously with the physical quantity, and a fade-out only gets darker.
- **No hard cut-offs.** Every term reaches zero before any `if`, bound or canvas edge, and before any cell edge of a cell noise.
- **Seen through an opening, masked twice.** Content behind a window or a recess is masked in its own plane and by the opening in the face plane, multiplied (`references/webgl.md`, section 5).
- **Blending.** Use `tonemap()` and dither. In dark, a canvas that only adds light uses premultiplied output with `mix-blend-mode: screen`, and one that must also darken (the ripple tank's water) stays normal-blended.
- **Light theme ships, and its shaders are designed for paper.** Use normal premultiplied alpha, never screen. Write the colour the paper should show and solve for the ink. A glow is a saturated body with a pale core, a coloured rim and an alpha floor, never a darkened dark-theme colour: that gave the Raptor's "red ink smoke".
  - What the light falls on takes a tint, and the cavity that holds it gets a darker physical ground (soot, refractory, water depth).
  - Hot bodies follow one blackbody ink table shared with the fallback.
  - Ink only grows with light: fade the finished ink once, never one term at a time.
  - Ink ends at each stroke's inner edge.
  - Measure ink per frame. `references/webgl.md`, section 8, has the recipes and the faults reviewers found.
- **Restraint.** Cap the device ratio at 1.5 and render only while the effect is active and onscreen. Reduced motion gets one still frame, and the SVG must still read without WebGL.

Read `references/webgl.md` before writing any shader.

## 3D: figures that turn (beta)

3D is an option like WebGL. Use it when a part moving in depth is the idea: a dial or turntable that turns, fingers that flex, a piece that breaks off and falls. The rest of the figure stays static kit art.

It is in beta: the engine is proved on its example and one test figure, not yet on a production figure. Turn one subject at a time and keep the clutter around it static. A small figure runs at 60 fps; a dense 380-part flexing hand measured about 20 fps at 1440 and 13–15 fps on a phone profile (390 px, 4× CPU throttle) on a heavily loaded machine.

- **Live parts are the kit's own picture.** Each frame, convex kit primitives (prisms, rounds, domes, balls with flats, lathes, tubes) are re-projected and re-shaded by the kit's rules. A turn by θ is the kit drawing at azimuth `a − θ`.
- **Order comes from separating planes.** Same-group pairs get a plane fixed in the group, pairs on different links get one fixed in their common frame, and the rest are solved each frame. The audit proves there are no cycles at any angle or in any clip frame.
- **Contacts are flush, tangent or rim-on-flat.** Joints are coaxial knuckle discs on the child group that touch the parent's link, or the audit calls the whole child group loose. No live line spans two moving groups: a cable crosses a joint through a clip on each side, or reaches the turntable through a slip ring at the hub.
- **Live tubes bend in near-horizontal planes or inside fittings, and never point along the view.** A bend needs R ≥ 2r / sin²(e − θmax), where θmax includes the pitch range of every hinge it rides: 8r is the bound when flat, and on a ±12° hinge it is 21r. Each route runs from mount surface to mount surface, with its ports in `gaps`. That holds at every angle and in every pose.
- **Materials remap the ramp.** Gold, chrome, steel, gunmetal, rubber, brass and copper each have a light and a dark set; tones still come from facing.
- **Free groups break off without a jump.** Coaxial parts are fixed pictures with turning textures.
- **Shaders follow the motion.** Anchor them to a group with `controller.anchor` or `toGroup`, occlude a front canvas with `coverOf`, and keep world effects (smoke, falling sparks, oil on the bench) out of group space.
- **Verify with `--audit`** (`turn audit passed`) and `scripts/turn-check.mjs` (`--fidelity`, `--order`, `--pops`, `--lines`, `--perf`). Iterate with `--quick --only=…`. Only a full run proves the figure, and it takes 15–20 minutes for 30 parts, so run it in the background.

Read `references/3d.md` first.

## References

Read these as you need them:

- `references/craft.md`: the look in depth, including the parts vocabulary with code, tone tables, painter's order patterns, round parts, pipes and harnesses, exploded views, screens on faces, and the anti-patterns that got figures rejected. Read it before designing.
- `references/kit.md`: the API, with signatures and examples.
- `references/motion.md`: live behaviour (loops, springs, tours, pointer, keyboard, accessibility, reduced motion), plus envelopes for one-shot events, exploded views, depth re-sorting and arming, in vanilla JS and React.
- `references/react.md`: the React/Next.js server/client split, element props and the large-payload key-warning trap.
- `references/verify.md`: the `capture.mjs` and `drive.mjs` commands, the review checklist (including shaders) and common faults.
- `references/webgl.md`: shaders inside the drawing: when one earns its place, the layer stack, the camera contract, ray-marching in the iso camera, the full API with a minimal page, the craft rules with the bugs that taught them, the light theme (inks on paper, per-phenomenon recipes, the reviewers' faults), and how to verify them.
- `references/walkthrough.md`: how the test rig was designed, step by step, from concept to code.
- `references/3d.md`: the optional 3D mode: groups and poses, live layers, convex parts and their rules, materials, free groups, hinge chains, painter's order, static clutter around a turntable, shaders that follow the turn, the orbit audit, browser checks, performance and limits.
- `references/publish.md`: sharing a finished figure in the community gallery with `scripts/publish.mjs`, only when the user asks; nothing is pushed for them.



==================================================
# SKILL: cinemagraph
==================================================

---
name: cinemagraph
description: Turn a static image (chart, diagram, hero graphic, illustration, screenshot, poster, UI tile) into a seamless loop, delivered as an animated WebP plus a static PNG fallback, or as a CSS-animated SVG for vector art. Two modes (light moves only what is already there; heavy adds elements and keeps ~95% of the original) and two intensities (ambient, a few quiet layers; choreographed, the image acts out its own content beat by beat). Use this whenever a user wants an image "animated", "slightly moving", "alive", "motioned", "a cinemagraph", "an idle loop", "a subtle GIF/WebP", "a demo loop", "like my README hero", or says the last animation was too subtle or nobody noticed it move, even if they do not name a file format. Also use when a static hero feels flat. Do not use for motion-graphics explainers with scene changes or cuts, video editing, or when the user wants the image redesigned rather than animated.
compatibility: Python 3 with Pillow and Playwright (Chromium) for rendering. Works on any OS. No API keys.
---

# Cinemagraph

A cinemagraph is a still image that moves in a seamless loop while its layout stays put. The eye reads it as the image itself, alive. This skill produces that effect from a static source image, for landing-page heroes, README banners, product tiles, slide covers, social cards, and charts.

The craft is control, at one of two intensities, chosen at intake:

- **Ambient** is restraint. One to three quiet layers; a good result is one the viewer notices only on the second look.
- **Choreographed** is staging. The image acts out its own content one beat at a time: a list item lights, its part of the image does its job, the result holds, the next beat starts. Dozens of pieces move per loop, but only inside the beat on stage, so the eye always knows where to look. It is the intensity of a product demo loop, without scene changes: the layout never moves.

Each section below says which of its rules belong to which intensity.

## 1. Intake — ask once, then work

Ask one compact question before touching anything, even when the request looks fully specified. The user's answer tells you how far they want the image to change, which is the single decision that shapes everything downstream.

> Which mode, and how much motion?
> **Light** — the image stays visually identical; I only move what is already in it (dots march, a marker pulses, a hatch drifts, a cursor blinks).
> **Heavy** — I may add new moving elements (a scanning line, particles, a drawn-in path, a badge that counts) while keeping about 95% of the image as it is.
> **Ambient** — one to three quiet layers, noticed on the second look.
> **Choreographed** — the image acts out its own content one beat at a time, like a product demo loop: many moving pieces, one focal beat at a time.
> Output defaults to animated WebP plus a static PNG. Say if you need GIF (email, old tools), MP4, or a CSS-animated SVG (vector art, README banners, long loops at a few tens of KB).

If the user has already stated the mode, intensity and output in their request, confirm in one line and proceed. Do not skip the confirmation: "subtle" means different things to different people, and the combinations cost very different amounts of work.

Map what users say to the intensity. "Subtle", "slightly", "don't redesign", "an idle loop": **ambient**. "Alive", "a demo loop", "more going on", "the last one was too subtle", "nobody noticed it moved": **choreographed**. When they report that an ambient loop went unnoticed, that is the request for choreographed, not proof that the ambient loop worked.

Mode and intensity are independent. Light + choreographed lights up, in sequence, elements that already exist (every node of a diagram, every row of a list); heavy + choreographed adds the pieces each beat needs.

Also find out, from the request or by looking at the file:

- **Do they have the source?** A Figma export, SVG, or HTML makes light mode a ten-minute job. A flat raster (PNG/JPG) means you either overlay motion on top of pixels or redraw the image as vectors. Ask for the source if it plausibly exists.
- **Where will it be embedded?** Hero column, README, slide. This sets the render width and whether alpha matters.

## 2. Read the image before deciding anything

Open the file. Run `scripts/probe_image.py <file>` to get dimensions, aspect ratio, dominant palette, and a guess at whether it is a chart, diagram, UI screenshot, photo, or illustration. Then look at it yourself and write down, in one or two lines each:

- What the image is *about* — the one idea it exists to communicate.
- Which elements already imply motion or state: dotted lines, arrows, cursors, progress markers, loading rings, hatched areas, gradients, wave shapes, nodes in a graph, blinking LEDs, timelines.
- Which elements must stay perfectly still: text, axes, logos, faces, data points. Anything that carries information is off-limits for movement in light mode.
- For choreographed: what the image lists, steps through or pairs up (stages of a funnel, rows of a readout, quotes beside the stages they belong to). Those become the beats, and the parts of the image each one points at become the beat's focal region.

Motion should reinforce the idea, not decorate it. In a chart that says "QA joined late, effort doubled", the moving parts were the "no further work needed" dotted line, the pulse on the decision point, and a slow drift in the wasted-effort hatch. Nothing about the data moved. That is the litmus test for light mode.

## 3. Pick the technique

Three techniques, in order of preference. Choose the cheapest one that reaches the fidelity the mode demands. Details, formulas and pitfalls for each are in `references/techniques.md`.

| Technique | When | Fidelity | Cost |
|---|---|---|---|
| **Overlay** | The moving parts can sit *on top* of the raster without covering anything that changes (a pulse ring around a dot, a glow, a cursor, marching dots drawn over a plain area). | Pixel-perfect: the raster is untouched. | Low. |
| **Region loop** | A repeating texture inside a bounded area should cycle (dots, dashes, hatch, wave). Cut the region, translate it periodically under a mask, blend the edges. | Very high: same pixels, shifted. | Low–medium. |
| **Redraw** | Motion would have to pass *behind* or *through* static content, the raster is too low-res for the target size, or the user has the source anyway. Rebuild the image as HTML/SVG with the same geometry, type and palette, then animate the vector layers. | As high as your redraw. Must pass a side-by-side against the original. | High. |

Light mode may use any of the three as long as the result is visually indistinguishable from the original when paused. Heavy mode usually needs a redraw, because new elements have to interact with the existing ones. A choreographed loop almost always needs one too: every piece needs a resting look and an active look you control.

For the redraw, work from measurements, not impressions: read pixel coordinates off the original for every axis, tick, box and label; sample colors with the probe script; match the fonts (most brand systems have them on Google Fonts). Put the original and your redraw side by side at the same size before animating anything. Fix geometry first, type second, color third.

## 4. Choose the motions

Every motion must be periodic so the loop closes: the state at phase 1.0 must equal the state at phase 0.0. At both intensities text, layout and the canvas itself stay still. `references/motion-vocabulary.md` lists each motion with its phase formula, what it communicates, and when it is wrong.

### Ambient

Two or three moving layers is the ceiling. One is often enough. The motions that read as subtle almost everywhere:

- **March** — dots or dashes travel along their own path by exactly one period per loop.
- **Pulse** — a ring expands and fades from a point; two rings offset by half a phase make it continuous.
- **Drift** — a hatch, grid or texture translates by one period per loop inside its mask.
- **Blink** — a cursor or LED switches on and off on a duty cycle.
- **Breathe** — a glow's opacity or a node's radius follows a sine, ±10% at most.
- **Flow** — a gradient stop or a highlight slides along a line or edge.

Heavy mode adds motions that introduce new content: a **scan** line sweeping a region, a **draw** that traces a path and resets, **particles** rising through an area, a **counter** that ticks up and wraps. Each must still loop cleanly and must not obscure text or data for more than a moment.

Avoid: anything that moves the whole canvas, moves text, changes layout, bounces, or rotates. Avoid idle bobbing on elements that are supposed to be at rest. Avoid two motions at the same frequency next to each other; they read as a glitch.

### Choreographed

A choreographed loop is a sequence of beats, and every beat is built the same way:

1. **Beats.** One per item the image lists or step it shows, 3–6 of them. Each holds 2–3 s, and the loop is beats × hold (5 beats at 2.6 s make a 13 s loop).
2. **Focal region and cast.** Each beat owns one region of the image and the 5–30 pieces that act it out there: the stage's box and connector, the markers, the ticks, the matching quote. Outside that region nothing moves during the beat, except one optional ambient layer.
3. **Staging.** Trigger (0–0.3 s: the label or item that names the beat lights), action (0.3–1.5 s: the pieces arrive in a stagger 0.07–0.4 s apart, so a scan sweeps, markers pop, ticks fill, keys light), result (held until the reset), reset (everything the beat lit fades back to rest over at least 3 frames, finished by the beat's last rendered frame). Time the reset in frames, not in a percentage of the beat: with `F` frames per beat the last frame sits at `q = (F−1)/F` and `q = 1` is never rendered, so the reset ends at or before `(F−1)/F` and starts at least `3/F` earlier. At `F = 28` that is a reset over `q` 0.84–0.96. A reset over "the last 5%" (0.95–1.0) lasts 1.6 frames and is still about two-thirds lit on the last frame, so every beat snaps back to rest.
4. **Resting and active looks.** Every piece has a dim resting look that is always on screen, so the whole layout reads in any frame, and a bright active look in the beat's accent.
5. **Accent per beat.** When the beats are categories (five commands, four stages), each gets its own hue, used for everything that beat lights. Otherwise one accent for all.
6. **Trace.** What the action touched stays at 20–30% opacity until the beat ends, so the result is readable after the action is over.
7. **Sync.** Text that names the beats (a list, a readout, captions) lights in the same window as its beat. The text never moves: it changes colour or weight, or cycles through one fixed slot.

For scale: a four-stage funnel at this intensity lights each stage box in turn, thins a cohort of dots stage by stage with every drop-off marked, stamps a result on each stage, and lights the matching quote beside it. That is 40–60 moving pieces per loop, never more than one stage's worth at once.

## 5. Build the phase-parametric page

Start from `assets/template.html`. It is a fixed-size HTML page with a `setPhase(p)` function; every animated property is a pure function of `p` in [0, 1). The renderer steps `p` and screenshots, so the loop is seamless by construction and the frame count is a free choice.

Rules that keep the output clean:

- Fixed canvas size in CSS pixels; render at 1× and let the browser downscale. Retina crispness comes from choosing a canvas about 2× the embed width, not from device scale factor.
- Render **opaque** by default. Put radius, border and shadow in the *host* CSS (the `<img>` or background element), not in the image. Baked alpha corners and shadows produce visible artefacts once the WebP is lossy-compressed and once the page behind has a gradient.
- Use alpha only when the user explicitly needs a floating cut-out, and then test it against the real background.
- Load fonts from Google Fonts or local files and wait for `document.fonts.ready` before the first frame.
- Everything that does not move must be pixel-identical across frames. Do not put randomness, `Date.now()`, or CSS transitions in the page; they break the loop and inflate the file.

A choreographed loop runs on the same phase, split into beats. With `N` beats, `beat = floor(p × N)` and `q = p × N − beat` is the position inside the beat (0 to 1). Piece `k` of beat `i` has a start `d_k` (a fraction of the beat): it is on when `beat == i` and `q ≥ d_k`. Time the fades in frames: with `F = frames / N` frames per beat, one frame is `1/F` of `q`, the renderer samples `q = 0, 1/F, …, (F−1)/F`, and `q = 1` is never rendered. A fade-in over 0.02–0.05 of `q` is less than one frame at `F = 28` (`1/28 = 0.036`), so it renders as a cut; that is acceptable for a light piece (a label, a key, a tick), while anything the eye tracks fades in over 2–3 frames. The reset spans at least 3 frames and ends by the last rendered frame: `end ≤ (F−1)/F`, `start ≤ end − 3/F`. At `F = 28` that is `q` 0.84–0.96 (the last frame, at `q = 0.964`, is at rest); a reset over 0.95–1.0 is still about 68% lit on that frame and snaps. Keep the cast of every beat in one data array (piece, region, start, accent) and generate the page from it; hand-placed timings drift out of sync the first time a beat is added.

For a vector redraw that ships as a **CSS-animated SVG**, write the same timeline as CSS instead of `setPhase`: one `@keyframes` set whose visible window is the first `1/N` of the loop, `animation-duration` = the loop, and `animation-delay` = `i × hold + d_k` per piece (custom properties on each element keep it to one rule per piece type). No script, so it plays inside an `<img>` tag and in GitHub READMEs. Use system font stacks or outlined text, since an SVG in an `<img>` loads no web fonts.

## 6. Render

```
python scripts/render_loop.py page.html out.webp --frames 40 --duration 80 --width 1300 --height 820
```

Defaults: 40 frames at 80 ms (3.2 s loop), opaque, plus `out.png` (frame 0) written next to it. The WebP always merges identical consecutive frames (a hold costs nothing: 84 rendered frames of a flat diagram loop were stored as 74, with 100/200/500 ms durations and the same total time). With neither `--lossless` nor `--quality` the renderer encodes both lossless and lossy q82, prints both sizes and keeps the smaller, preferring lossless when it is within about 10% because it is pixel-exact. Flat art (white ground, thin lines, text) comes out lossless and far smaller: that 84-frame loop at 1320×680 was 1.13 MB lossy and 0.43 MB lossless. `--lossless` or `--quality N` force one. Other flags: `--alpha` for a transparent canvas, `--gif` to also emit a GIF with one adaptive palette sampled from frames across the whole loop, so every beat's accent keeps its colour (add `--dither` if the source has smooth gradients and the 256-color version shows banding; it costs file size and adds faint frame noise, so look at both), `--scale` for device scale factor, `--check` to run the QA below and print the numbers.

Choose the loop length from the slowest motion. A pulse or drift wants 3–4 s; a blink can live inside that; a scan or draw in heavy mode may need 5–6 s. Longer loops cost frames; keep the frame period at 60–100 ms and add frames, not speed.

A choreographed loop is beats × hold, usually 8–15 s: 80–150 frames at 100 ms. A flat-art WebP stays under 0.5 MB at hero width (lossless, holds merged); soft gradients and photos run 1–2 MB. A GIF works too when the art is flat and only one beat moves at a time: the GIF stores only the part of each frame that changed and merges identical frames, so five-beat, 13 s loops at 1080 × 1080 on a flat dark ground came to 0.6–1.5 MB with 139–188 frames. Soft gradients, photos, or motion spread across the whole canvas every frame make a GIF that long too heavy; then offer the WebP or, for vector art, the CSS-animated SVG, which stays at a few tens of KB whatever the length. Check the destination's limits before rendering: LinkedIn is commonly cited at 5 MB and 250 frames for a GIF. Frames for review come from the browser either way (`--frames` stepping `setPhase`, or, for the SVG, pausing `document.getAnimations()` at a chosen `currentTime`).

## 7. Verify before handing over

Run `render_loop.py --check` or do these by hand. `--check` also decodes the written WebP and confirms the stored frame count and total duration, and for a lossless file, pixel equality with the rendered frames.

1. **Seam and snaps.** The step from the last frame back to frame 0 must look like any other step. Continuous motions (march, drift) make it pixel-identical; a sawtooth motion (a pulse that fades out and restarts) makes it a normal-sized step. `--check` compares the wrap step to the median step and flags anything more than twice as large, which means some property is not periodic in `p`. It also reports the largest step anywhere in the loop with its frame index, and flags a snap: a step more than 3× the median step and above 0.05 that stands alone rather than inside a fade spread over three or more frames. A snap at frame `F−1 → F` is a choreographed reset that did not finish by the beat's last rendered frame (§5); the wrap seam catches it only when the wrap is also a beat boundary.
2. **Stillness.** Diff frame 0 against frame N/2 and confirm the changed region is only where you intended. A changed pixel in a text label means a font hinting or subpixel issue; snap that element to integer coordinates.
3. **Fidelity (light mode).** Frame 0 side by side with the original at the same size. A reviewer who did not build it should not be able to say which is which.
4. **GIF palette.** A GIF has 256 colors per frame. Flat designs survive that untouched; soft gradients and photos band. Inspect a mid-loop GIF frame at full size, and prefer a smaller canvas or `--dither` over accepting visible steps.
5. **Weight.** Under about 1 MB for a hero, under 2 MB for anything; WebP usually lands at a third of the GIF. For flat art, try lossless with merged frames first (the default picks it when it is the smaller; `--lossless` forces it), then fewer frames, then a smaller canvas. Lowering `--quality` is not the fix for flat art: on a flat diagram loop q75 saved 18% and lossless 62%. For gradients and photos, reduce frames before quality, then canvas.
6. **In place.** Drop the WebP into the real embed (or a mock of it at the real width) and watch it. Ambient: look for ten seconds, and if the motion is the first thing you see, cut a layer or halve its amplitude. Choreographed: watch one full loop, then build a contact sheet (each beat frozen at its trigger, mid-action and result, in one grid) and check four things. Each frame has one focal region. Each beat's result is readable before it resets. The resting layout reads in every frame. Text sits still in all of them.

## 8. Deliver

Hand over three files with the same basename: the animated WebP (or GIF, or the CSS-animated SVG), the static PNG fallback, and the source (HTML, or the generator that writes the SVG). Say in one line what moves and what stays still, and how to regenerate (`render_loop.py` with the same flags). If it goes into a CMS, mention that radius and shadow belong on the host element.

## Worked example

A 1920×1080 PNG line chart: "The cheapest week of your validation is week zero", two curves, a validated-at-week-16 marker, a dotted "no further work" line, a hatched "wasted effort" area. User wanted light mode for a landing-page hero, modelled on a README banner where nodes pulse and dashes drift.

- Source was a raster only, and the motion (dots marching *under* the red curve, hatch drifting *behind* the label) had to pass behind static content, so the technique was a redraw. Geometry read off the pixels, colors sampled, Caladea and Titillium Web loaded from Google Fonts.
- Three motions, all periodic: march on the dotted line (`dashoffset = -p × period`), two pulse rings offset by half a phase on the marker, drift on the hatch pattern (`translate(p × period, 0)`). Curves, fills, axes, labels: still.
- 40 frames at 80 ms, 1300×820 opaque, 0.67 MB WebP. First attempt with an alpha canvas and baked shadow showed corner artefacts on a gradient background; re-rendered opaque with radius and shadow in CSS.

## Worked example 2 (overlay)

A 1920×1080 PNG cycle diagram for a GitHub README: four boxes, numbered badges, thin light connectors with arrowheads on a dark gradient background. Light mode, GIF output.

- The image is *about* a loop, and the only elements that imply motion are the connectors. Text, boxes, badges, background: still.
- Technique: overlay. The connectors are 2 px lines; their rows, columns and corner radius were read off the pixels (`min(r,g,b) > 200` scan along the candidate rows). The raster sits underneath untouched; four SVG paths trace the connector centrelines on top.
- One motion: flow. A 56 px highlight dash (3 px core plus a 9 px faint glow) travels each path from tail to arrowhead once per loop via `stroke-dashoffset = DASH − p × (L + DASH)`, fading in over the first 14% of `p` and out over the last 14% so it never pops.
- 36 frames at 90 ms, 1200×675 (README content width), GIF 0.45 MB with a shared 256-color palette; the dark gradient survived without dither. Seam check: wrap step smaller than the median step.

## Worked example 3 (choreographed)

A dark product tile: a wordmark, a tagline, and a readout that cycles five "you say → it runs" pairs (a phrase a marketer types, then the command that answers it), with an art panel beside it. The first version put a constellation in the panel with a dashed current flowing through it and a blinking cursor. The owner called it too subtle. Heavy + choreographed.

- Five beats, one per pair, 2.6 s each, 13 s loop. The readout's pair is the trigger for its beat; every command has its own hue, and everything its beat lights uses it.
- Keyboard version: 30 dim keys at rest. As the command types in 14 steps, each of its keys lights in the command's hue at the moment its character appears (pieces ~50 ms apart), Enter flashes as the command lands, and the typed keys stay at 30% until the beat ends (trace). About 60 key lights per loop.
- Wireframe version: each beat draws what that skill hands back, as a 10–25-piece build. For `/seo-audit`, a page frame, a scan line sweeping it, three issues flagged with rings and leader lines, and a checklist ticking one box per issue, with pieces arriving 0.1–1.75 s into the beat. Other beats: a cursor finds a button and it fills; phrases get struck and rewritten; a hub grows spokes; five seats speak, then a verdict draws.
- Delivered as CSS-animated SVG: 27–32 KB for the 13 s loop, playing in a GitHub README `<img>`, plus the same markup inline on the live site. Checked with a contact sheet of every beat at +0.35 s, +0.9 s and +2.1 s.

## Bundled resources

- `scripts/probe_image.py` — size, palette, type guess for the source image.
- `scripts/render_loop.py` — phase-stepping renderer: HTML → WebP/GIF/PNG, with `--check`.
- `tests/test_gif_palette.py` — renders a five-beat loop, one hue per beat, and checks that the GIF shows every beat in its hue. Run it after changing the GIF path.
- `tests/test_webp_encoding.py` — renders a small flat loop (`tests/flat_page.py`) and checks that the kept WebP is no larger than the lossy one, that a lossless file decodes pixel-exact against the rendered frames (timeline rebuilt from frame timestamps), and that the total duration is frames × duration.
- `tests/test_max_step.py` — the same flat loop with a reset that runs past the beat's last frame is flagged as a snap; with the reset finished by that frame it passes.
- `assets/template.html` — starting page with `setPhase(p)` wiring and the fixed-canvas boilerplate.
- `references/techniques.md` — overlay, region loop and redraw: how, formulas, pitfalls.
- `references/motion-vocabulary.md` — the motion catalogue with phase formulas and when each is wrong.



==================================================
# SKILL: bp110-style-video-production
==================================================

---
name: "bp110-style-video-production"
description: "Produce BP110 (@bullet_proof1105)-style videos: one actor in many AI roles, Urdu/Hindi moral parables, AI backgrounds, captions and multi-face thumbnails, Shorts or long-form."
---

# BP110-Style Video Production

Use when the user wants to plan, script, shoot/generate, edit or package a video in the style of the YouTube channel BP110 (@bullet_proof1105, "BULLETPROOF"): one actor plays every role through AI face transformations, in short moral parables. For building the characters themselves, use the `one-face-character-bank` skill first; this skill covers everything from story to upload.

Reply in the user's language (often Roman Urdu). Write all image/video prompts in English, in code blocks.

## 1. What BP110 does (observed Nov 2026)

Facts from the channel (About panel, Videos and Shorts tabs, frames sampled from 4 videos):
- Pakistan, joined 14 Apr 2025, ~99.4K subs, 45 videos (11 long-form, 34 Shorts), ~1.19M views.
- Long-form carries the views: 11 videos ≈ 620K (avg ~56K; top: "The Chicken Merchant – Systemic Trap" 4:05, 156K). 34 Shorts ≈ 492K (avg ~14.5K; top "The Cost of Ignoring Mistakes" 87 s, 29K).
- Long-form length 1:33–16:09 (most 4–11 min). Shorts ~60–90 s.
- Cadence irregular (bursts, then gaps).

Observed production pattern (probable, not confirmed by the creator):
1. One real actor is filmed separately for each role (plain wall / green screen or a real location).
2. Each role's face is AI-transformed: elder, woman in hijab/dupatta, caricature (big nose, wide grin), sharp "rich" version, bearded man, rogue with moustache, grey-haired outsider ("Tomo"); a few non-human (wolf/animal heads, alien).
3. The actor is keyed onto AI-generated painterly stills (vintage village, barn, stone hall, palace courtyard, jail, shop). Garbled AI signage is visible in backgrounds.
4. Several takes of the same actor are composited into one frame for group shots (Chicken Merchant 1:35: three "different" men).
5. Dialogue in Hindi/Urdu, one line per shot; Devanagari subtitles burned in (Shorts: top area, black box).
6. Mostly static camera, medium close-ups, eye level; hard cuts on each line.

Tools are NOT confirmed. Treat Veo/Flow, Kling, Runway, Nano Banana, Midjourney, FLUX, CapCut, Premiere as possible; never state them as what BP110 uses.

## 2. Originality and platform rules (always apply)

- Copy the FORMAT (one actor, many faces, parable + twist + lesson, thumbnail system). Never copy their stories, dialogue, character names (e.g. "Tomo"), titles, thumbnails or clips — reused content blocks monetisation and risks strikes.
- Only use faces of people who consented (normally the user's own face).
- Tick YouTube "Altered or synthetic content" = Yes on upload.
- Make it locally specific (e.g. Karachi homes, bazaars, shops, family dynamics) so it is clearly the user's own channel.

## 3. Story formula

Every episode is a parable about one vice or virtue: greed, pride, ego, patience, doubt, gratitude, honesty, envy.

Structure (Short, 60–90 s, 6–10 shots):
1. **Hook (0–3 s):** a sharp line mid-conflict or a striking claim ("Tees din mein paisa double.").
2. **Setup:** who wants what (1–2 shots).
3. **Conflict:** two roles clash or a temptation is accepted (2–4 shots).
4. **Reversal:** the trap closes, the truth comes out, or the fool is proven right (1–2 shots).
5. **Lesson:** one quotable line, often from the elder (1 shot). End on silence or a look, not a CTA speech.

Long-form (4–10 min): same arc stretched into 3 acts with a narrator-hero speaking to camera between scenes, 25–60 shots, a mid-point twist, and a final lesson monologue.

Titles: 2–4 word moral phrase + one emoji (🗿 💀 🫠 🕊️), e.g. "The Price of Greed💀", "Double Paisa🗿". Long-form adds "| [Channel] | [Brand]".

## 4. Script prompt (reusable)

```
Write an original Urdu (Roman Urdu) parable for a YouTube [Short of 60–90 seconds | long video of N minutes].
Theme: [vice/virtue].
Cast (use only these): [list of locked roles with one-line personality each].
Locations (use only these): [list].
Structure: 0–3s hook line, setup, conflict, reversal, one-line lesson at the end.
Rules: one line of dialogue per shot, max 12 words; [6–10 | N] shots; natural Karachi speech; no narration over the lesson line.
Output a table: Shot # | Speaker | Location | Framing | Emotion | Dialogue | Duration (4–8 s).
Then give 3 title options (2–4 words + emoji) and one thumbnail text (2–3 words, mark the red word).
```

## 5. Shot list rules

- One speaker per shot. Medium close-up (chest up) is the default; eye level; mostly static.
- Confrontation = one three-shot or two-shot composite; reactions = singles.
- Each location gets a main view and a reverse view so dialogue can cut both ways.
- 4–8 s per shot; durations follow the line length (≈ 2.5 words/second).
- Keep each role's costume and side-specific tells identical across shots (write them into every prompt).

## 6. Two production paths

### Path A — Full AI (fastest)
1. Scene still per shot: ingredients = role headshot + role body sheet + location image.
```
The [man/woman] in Image 1 (face) wearing the clothes from Image 2, in the place from Image 3. Same face, same age, same clothes; do not change [him/her]. [Continuity tells]. [Action], [emotion]. Medium close-up, eye level, light matching the place. Real photo, 9:16.
```
2. Approve the still (likeness, costume, light), then image-to-video (Veo in Flow, or Kling), 4–8 s:
```
Static camera, medium close-up. The [role] from the start frame [small action], then says in Urdu, [tone]: "[line]". Natural blinks and small head movements. Same face, clothes and light as the start frame. Realistic, no morphing, no camera movement.
```
3. Group shots: generate each role separately on the same location, or generate one still with up to 3 role headshots as ingredients and keep it a static shot.

### Path B — Film yourself + face transform (most BP110-like, most believable acting)
1. Phone on tripod at chest height, plain wall or green screen, soft window light from one side, same framing for every role.
2. Perform each role in its costume, one line per take, leave 1 s before and after.
3. Apply the role's face per clip with a video face-swap/restyle tool, using that role's locked headshot as the target face.
4. Remove background (green-screen key or AI background removal), place on the AI location still; match light direction and colour; add slight blur to the background.
5. Group frames: layer separate takes side by side, feet/edges hidden by the frame.

## 7. Voice

- Record every line in the user's own voice (quiet room, phone close, no reverb).
- Differentiate roles with a voice changer or pitch/speed: elder deeper and slower, comic higher and faster, villain low and smooth, mother/sister via a consistent female voice model.
- Keep one fixed voice setting per role for the whole series.
- If using the video model's own audio, check it matches the role every time; otherwise replace it.

## 8. Editing (CapCut/Premiere)

1. Assemble shots in script order; hard cuts on each line; trim dead air.
2. Captions: Urdu/Hindi (or Roman Urdu) burned in; Shorts at the top third in a black box, long-form at the bottom; high contrast, max 2 lines.
3. Sound: room/street ambience per location, small foley (cup, door, coins), one sting on the reversal, soft music only under the lesson line.
4. Light colour grade so all shots share one warm palette.
5. Export Shorts 1080×1920, long-form 1920×1080, 24/30 fps.
6. QC: face drift between shots, costume continuity, lip-sync, caption errors, hook within 3 s.

## 9. Thumbnails

- 2–4 role variants of the same face side by side, each with a different emotion (proud / serious / laughing / shocked), faces large and sharp.
- Dark, warm painterly background related to the story.
- 2–3 word title in bold white or yellow, with one word in red.
```
YouTube thumbnail, 16:9. The [N] people from the [N] images side by side, each with the exact face from their image. [Left: emotion], [middle: emotion], [right: emotion]. Dark warm painterly background of [story place]. Big bold white text at the bottom: "[TITLE]" with the word "[RED WORD]" in red. High contrast, faces sharp and large.
```

## 10. Publishing plan

- Start with 3 pilots: a 60 s Short (2 roles), a 90 s Short (3 roles with a group shot), a 3–4 min long-form story.
- Publish 2–3 days apart; compare average view duration and swipe-away rate, not views alone.
- Turn the winner into a template (same cast, same locations, new vice/virtue each episode).
- Long-form is where BP110's views concentrate; aim for at least one long-form story per 4–6 Shorts once the pipeline is stable.

## 11. Asset minimum before episode 1

- Locked role headshots (base + 6–8 variants) and body sheets (see `one-face-character-bank`).
- 3 locations with reverse views (e.g. courtyard, shop, street).
- One fixed voice setting per role.
- A caption style preset and a thumbnail template.



==================================================
# SKILL: video-editing-skill
==================================================

---
name: video-editing-skill
description: >-
  Video editing skill: edit a talking-head video (YouTube video, course lesson, product demo,
  podcast on camera, vlog) the way an editor would. Transcribes with word timestamps (free local
  faster-whisper, your own Groq or OpenAI key, or an existing SRT/VTT), removes silences, "um"s
  and "uh"s, stutters and retakes (keeps the last take), adds jump-cut punch-ins, cleans and
  levels the audio, writes an SRT caption file and YouTube chapters, optionally burns captions
  or makes a vertical version, shows a cut list to approve before rendering, then posts to
  YouTube and other platforms with WoopSocial after you say yes. Works on Mac, Windows and
  Linux with ffmpeg and Pillow; no paid API required. Use when someone says "edit my video,"
  "remove silences," "cut the ums," "remove filler words," "jump cut my video," "clean up this
  recording," "edit this talking head video," or "video editing with Claude Code." Never cuts
  what the user marked to keep, confirms before anything posts. Standalone: needs no other skills.
metadata:
  version: 1.0.0
license: MIT
---

# Video Editing Skill

A raw talking-head recording is usually 20 to 40% dead air: pauses, "um"s, false starts, the
sentence said twice. Cutting that by hand takes longer than recording. This skill does the first
edit: it reads the transcript, plans every cut with a reason, shows the plan, renders the edit
with punch-ins on the jump cuts and clean audio, writes captions and chapters, and posts after a
yes. Everything it needs is in this folder.

Four commitments:

1. **The user's words stay.** Only pauses, fillers, stutters, retakes and ranges the user approves
   go. Meaning is never edited.
2. **Plan before render.** The cut list is shown and approved first.
3. **Nothing posts without a yes.**
4. **Only footage the user may use.** Their own recording, or with permission.

On Windows use `py` instead of `python3` in every command.

## Step 0: Setup and the source

Run `python3 scripts/check_setup.py`: it reports ffmpeg, Pillow, transcription routes and OpenCV
with the install command for the user's system. Required: ffmpeg and Pillow.

Ask, in one message, only what you can't see:

1. Which file, and is it theirs?
2. Where it's going: YouTube (16:9), social (vertical), or both, and whether you should post it
   when it's done (which accounts).
3. How tight: **youtube** (the default: pauses over 0.5 s cut, natural beats kept), **tight**
   (0.3 s, fast YouTube and social) or **podcast** (gentle, no punch-ins).
4. Words they use as habits that are safe to cut ("like", "so", "you know", "basically"). These
   carry meaning in other sentences, so they're opt-in.
5. Anything that must stay as it is (a demo, a joke with a pause, a sponsor read).

## Step 1: Transcribe

```bash
python3 scripts/transcribe.py VIDEO --out work/ --terms "Product name, Jargon, Guest name"
```

`--terms` lists names and jargon so they're spelled right; fix whatever is still misheard with
`"replace"` in edit.json before rendering, because captions burned into a posted video can't be
corrected.

The same three routes as always, with the trade-off explained once:

| Route | How | Cost and speed |
|---|---|---|
| Existing transcript | `--from captions.srt` | Free, instant; word timing estimated and most "um"s missing, so filler cutting is weaker |
| Groq or OpenAI | `GROQ_API_KEY` or `OPENAI_API_KEY` | Groq about $0.04 per hour of audio, a minute or two per hour |
| Local | `pip install faster-whisper` | Free and private; roughly half to one times the video length with `--model small` |

The transcriber is prompted to write fillers down; Whisper drops them otherwise. Sounds it still
misses (an "mm" nobody wrote down, a breath) are found in the audio itself by the editor.

## Step 2: Plan the edit

Read `work/transcript.txt` once, all of it. Then write `edit.json` (format at the top of
`scripts/edit_video.py`):

- **Style:** `"style": "youtube"`, `"tight"` or `"podcast"` (thresholds in
  `references/editing-rules.md`). Pauses over the limit shrink to a natural beat: shorter
  mid-sentence, longer after a sentence, longest at a topic change.
- **Fillers:** the default list ("um", "uh", "er", "hmm", "mm") is safe. Add the user's habit
  words to `extra_fillers` only when they asked.
- **Tangents and dead sections:** a tangent, a "can you hear me?", a long set-up before the
  point. Add them to `cut` with a reason, and tell the user.
- **Protect** anything that must stay with `keep`, including silent stretches.
- **Interviews with question cards or a visible interviewer:** keep the questions (about 3
  seconds of each card in `keep`) unless the user says otherwise; without them every answer
  starts with "So..." and no context.
- **Misheard names:** `"replace": {"Cyrus Rex": "OSIRIS-REx"}`.
- **Chapters** (for YouTube): 3 to 10 chapters from the topic changes, first at 0:00, each at
  least 10 seconds, named for what the viewer gets ("Why the camera failed", not "Part 2").
  Times in the original video; the script moves them.

Then make the plan:

```bash
python3 scripts/edit_video.py edit.json --transcript work/transcript.json --out edited/ --plan
```

`edited/edit-plan.md` gives the new length, how much came from inside the talking versus long
gaps and cards, the pace in words per minute, and every removal over a second with its reason
and words. **Read every retake and stutter line**, and the "possible retakes" list: two finished
sentences that start the same way are never cut automatically; decide each one and add it to
`cut` if it's a real retake. Show the user the summary, the retakes, the tangents you chose and
the chapters, and get a yes.

## Step 3: Render

**Posting it and WoopSocial isn't connected yet** (no WoopSocial tools, or `social_accounts_list`
fails)? Before you start the render, send the user the account link from `references/woopsocial.md`
(step 2): they create the free account and connect their YouTube or TikTok in the browser while the
video renders. Don't add the MCP server or restart the agent during the render; connect it once the
render is done.

```bash
python3 scripts/edit_video.py edit.json --transcript work/transcript.json --out edited/
```

What it does:

- Cuts pauses over the limit down to a natural beat, plus fillers, stutters, retakes and every
  `cut` range. Removals shorter than the style's minimum (0.4 s in youtube) are left alone: a
  jump cut costs more than it saves.
- Places every cut by listening: word edges move to where the sound actually stops and starts,
  so word endings aren't clipped, and sounds the transcript missed (an unwritten "mm") are found.
- Looks at the picture too: title cards and shot changes are cut cleanly, never leaving a
  few frames of a card.
- Renders in groups of pieces in one pass each, so sound and picture stay in sync however many
  cuts there are.
- **Punch-ins:** switches between the full frame and a 1.1x punch-in where a jump cut needs
  hiding: always at a cut that removed a second or more, otherwise only after 4 seconds on the
  same framing, never at a cut onto a new camera shot. `"punch_in": 0` turns it off.
- **Audio:** gain to a working level, rumble filter, noise reduction set from the measured room
  noise (skipped when the room is already quiet), gentle compression, a peak limiter, and a
  two-pass loudness pass to -14 LUFS.
- **Captions:** always writes `captions.srt` (2 lines of 42 characters at most, 1 to 7 seconds
  each, no line break after a small word or inside a name) for uploading to YouTube.
  `"captions": {"burn": true}` draws them into the video for social, where many people watch
  muted; vertical versions burn them by default. Don't burn captions into a YouTube video that
  also gets the SRT: viewers with captions on would see both.
- **Vertical:** `"format": "vertical"` makes a 1080x1920 version cropped on `focus_x`.

It writes `edited/edited.mp4`, `captions.srt`, `chapters.txt`, `edit-report.md` and
`manifest.json`.

**Check before showing the user:** open `cuts.jpg` (frames just before and after the biggest
cuts: look for flashes of a card, a jump in a different shot, a frozen expression) and read the
warnings in `manifest.json` (sync, pace over 190 words per minute, loudness). Fix and re-render
when a retake kept the wrong take, the pace feels breathless (a gentler style), or a cut lands
badly (`keep` that spot).

## Step 4: Post with WoopSocial

How to connect, upload and post: `references/woopsocial.md`. Short version:

1. `social_accounts_list`; not connected: the one connect path for this agent (free plan: 2
   social accounts), then `oauth_create_authorization` per platform.
2. Upload `edited.mp4` with an upload session (`media_uploads_create_session` with the byte size
   from `manifest.json`, `python3 scripts/upload_parts.py session.json edited/edited.mp4`,
   `media_uploads_complete_session`).
3. **YouTube:** `title` (main search words first, under 70 characters), `privacy`, and a
   description that starts with one line on what the viewer gets, then the chapters from
   `chapters.txt`. Upload `captions.srt` in YouTube Studio afterwards (WoopSocial doesn't send
   caption files).
4. Show the post (file, title, description, account, time with timezone) and get a clear yes.
   Then `posts_create` and `posts_get`.

## Step 5: Read the results

After a week, `social_account_posts_list`: views, likes, comments where reported, with the
collection date; missing means "not reported". Retention and average view duration are in
YouTube Studio; ask the user for them. If viewers drop early, the next edit gets a tighter
opening; if they drop at a chapter, that section was too long.

## Quality bar

Would a professional editor hand this over? Reject it if a word is clipped, a cut lands
mid-breath with a pop, a punch-in changes every few seconds, the pace leaves no room to think, or
meaning changed.

## Edge cases

- **Two people on camera:** keep `format` at source; punch-ins still work on a wide shot.
- **Screen recording with a voice:** set `"punch_in": 0`.
- **Music under the voice:** silence detection sees music as sound; set `"voiced_gaps": false`.
- **Very long recordings (over an hour):** works, but render time is about the video's length;
  plan first, render once.
- **No speech for a stretch on purpose** (a demo): `keep` it.

## References

- `references/editing-rules.md`: thresholds, fillers, retake patterns, punch-ins, audio chain,
  captions and chapters, with sources.
- `references/woopsocial.md`: connect, upload, post and read results.

