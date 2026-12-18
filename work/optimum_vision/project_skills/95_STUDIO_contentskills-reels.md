# 95_STUDIO_contentskills-reels - ContentSkills vertical reels engine: themed reels, collage, AI generation, QC, repurpose, brand brief, post writing/grading

> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

Contents: cs-make-video, cs-collage, cs-generate, cs-quality-check, cs-repurpose, cs-brand-brief, cs-content-coach, cs-post-writer, cs-post-grader



==================================================
# SKILL: cs-make-video
==================================================

---
name: cs-make-video
description: Use when making or editing short vertical videos in this repo — writing or changing a storyboard, editing a talking-head clip (cut, transcribe, layouts, zooms, captions, effects, transitions, sounds), choosing or building theme pieces, re-rendering one section, or acting on the user's review marks.
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Making videos: the working playbook

`docs/REFERENCE.md` is the reference (every storyboard field, every tool). `CLAUDE.md` holds the standing rules.
The person you are working for is described in `settings/user.json` (name, handle, loudness, caption line) and
`style/profile.json` (their look and learnt tastes): read both before writing a storyboard, and write lasting preferences
there, never into code or a piece (AGENTS.md, "The user's settings").
This file is how to get a good video out quickly and change it without wasting the user's time.

Carry a job on your own up to an approved-ready storyboard, without asking questions between stages. Then **stop**:
send the user the storyboard page (the link `npm run link <name>` prints; it starts the server if needed)
with a short beat-by-beat summary, and end your turn. There the user plays it, leaves a note per scene, or presses
"Approve & make video" (which approves and makes it for you). Notes: `npm run review <name>` lists them as STORYBOARD
NOTEs; apply, `--done` each, tell the user, stop. If they approve in chat instead: `npm run approve <name>`, then
`npm run make <name>`. `make` refuses without a current approval; any storyboard change after it needs a new one.
Also stop for things that cost money or publish something, or when the brief is truly ambiguous.

**Storyboard rounds must be fast (the user's rule).** At the storyboard stage do not render the video: no
`make --section`, no `qa --preview`, no `frames --scenes`, no frame sheets for every beat. Edit the storyboard, `npm run
check`, `npm run sketch` if needed, send the link. One still only for a face-placement question. Python picture effects
(cut-outs, poster, fly-through, 3D behind the speaker, grades) are rendered by `make`, after approval.

## 1. Pick the workflow

| You are given | Workflow | Storyboard has |
| --- | --- | --- |
| A topic or a script, no footage | **Shot storyboard**: one shot per spoken line, narrated locally | `"shots": [...]` |
| A recorded clip (a talking head) | **Footage edit**: the clip runs throughout, graphics on top | `"footage": {...}` |

A project is `projects/<name>/` (lowercase letters, digits, dashes). Everything it needs lives there.

### When the user gives a reference

A reference (a video, an image, a link, "make it like X") sets the **look** as well as the pacing. Analyze it visually
before choosing a theme or writing a storyboard. Reading its script or notes is not enough.

- **A video:** go through it frame by frame. Make contact sheets that cover the whole video, at least 2 frames a
  second, plus every shot change:
  `ffmpeg -i ref.mp4 -vf "fps=2,scale=270:-1,tile=6x4" ref-sheet-%02d.jpg`, and add
  `select='gt(scene,0.3)'` to catch the cuts. Open every sheet. Step through fast beats one frame at a time.
- **An image:** open it at full size.
- **Write down what you see**, beat by beat, in `projects/<name>/reference.md`:
  - backgrounds and colours;
  - type (font, weight, case, size, placement);
  - the caption style and how keywords are highlighted;
  - layouts (full frame, cards, split, takeovers);
  - each graphic and what it shows;
  - transitions and effects, and where they land;
  - the cut rate.
- **Measure its pace** with `npm run pace -- <ref.mp4>` (words per second, first word, visual hits per second, the
  longest still stretch) and write the numbers into `reference.md`. A contact sheet shows the look, not the pace: step
  through the first 6 s at 6 frames a second (`fps=6,tile=12x3`) and note what lands on which word.
- **Pick the theme that matches.** Then say in one line which theme or UI kit matches and what differs. If none
  matches, adapt or build one; do not fall back on the default (`editorial`).
- **Compare before reporting.** Put the reference's sheet beside your own (`npm run frames ... -- --sheet`) at the same
  beats and fix what does not match. Then render a section of ours and run `npm run pace` on it: our visual hits per
  second and longest still stretch must be within about 20% of the reference's before the storyboard goes to the user.

## 2. Themes

- One **base theme** per video (`"theme": "gta6"`); every graphic, caption, effect and transition comes from it. The
  table of looks is in `docs/REFERENCE.md`; the dashboard (`/dashboard/?theme=<theme>`) shows every piece moving.
- A **second theme only as an accent**, only when the user asks, on a handful of beats: an overlay, effect, transition
  or caption-track entry carries `"theme": "gta6"`. Two styles must never compete in one frame.
- Build a new piece only when nothing in the library fits. It draws with the theme's kit, follows the piece contract
  (`seek(t)` depends only on `t`), gets a `catalog.json` entry, and you look at it before using it
  (`library/themes/BUILDING-A-THEME.md`).
- **The Claude app look** (`library/ui/claude/`, a UI kit, not a theme) works in any video, over any base theme: an
  overlay with `"theme": "ui/claude"`. Use it whenever a video shows Claude doing the work. Pieces (`overlays/…`):
  `composer` (clip attached, slash command typed on the keyboard with autocomplete; `menu` + `hold` show the
  slash-command list), `chat` (command pill, "Editing with…" spark; put the clip in a card layout x 30, y 545,
  632 x 1125 for the result; or `reply` for a streamed answer), `stamp` ("Edited by Claude" pill on a result),
  `greeting` (new chat, a keyword typed and sent), `endcard` (comment-keyword end card with a grid of results).
  Full-screen pieces paint the whole app, so use them as cutaway moments, not over the face. To restyle
  the app, edit `library/ui/claude/ui.js` (colours, top bar, keyboard, icons): every piece draws with it.

## 3. The storyboard standard

1. **Lots of visuals by default.** Unless the user asks for a minimal or text-led video, most beats show a picture that
   explains the line (chart, 3D scene, lottie, drawing, UI), never only the sentence in big type. If the theme has nothing
   that draws the subject (an animal, a place, an object), build a piece in the theme. `check` fails a shot storyboard
   with fewer than half picture shots, and a plan with fewer than a third picture beats; `"visuals": "minimal"` (only on
   the user's word) waives it. A video that already exists keeps the counts it was made under.
2. **Start from the ideas, not the library.** Write the visual plan first (AGENTS.md, "The visual plan"): for each
   beat, its kind (big text, just talking, or a picture that explains), then the theme piece that draws it, or a new
   piece built in the theme. Keep it varied; the key ideas get explanatory visuals; plan the story sounds (risers into reveals, hits on the big
   line, silence before a punchline). `check` enforces it on new projects.
3. **Audition 2–4 candidates and pick by looking.** Put the real content in, render stills side by side, keep the one
   that reads fastest on a phone. Record what was tried and why the winner won (`auditions.md` in the project).
4. **Every beat has a job** — hook, proof, demo, contrast, turn, payoff, ask. If a visual does not make the spoken
   point land faster than the words alone, cut it.
5. **Contrast between neighbours**: consecutive beats differ in layout, scale, colour or direction of motion.
   Strongest visual on the strongest line.
6. **Pace**: something changes every half second to a second, on stressed words; nothing sits still for more than
   about a second. In a shot video (no footage) this means **one shot per phrase, not per sentence** (about 1-1.5 s),
   hard cuts inside a sentence (no transition) and a short punch between sentences, **timed beats inside every shot**
   (a stamp, strike, chip, tick or counter on the key word, from the word times), and `"lead": 0` in the storyboard
   so each shot opens on its first word instead of 0.1 s of silence (cut the take mid-pause, a hair after each last
   word). One scene per sentence at 2.4 s a shot reads as much slower than a fast-cut reference.
7. **True data.** Numbers come from the script or from the project itself (`"use": "project"` pieces read the edit
   decision list and the storyboard). Never invent figures — unless the user asks for made-up ones in their own video;
   then do it only where asked and record it in the project (a comment in the generator and a line in `auditions.md`).

Name the beats as **sections** (below) so they can be previewed and reviewed one at a time. A long storyboard is
easier to keep right when a small script writes it (`projects/<name>/build-storyboard.py` or `.mjs`); if a
project has one, edit the script and re-run it, never the JSON.

## 4. Shot storyboard, start to finish

```sh
npm run check <name>      # every piece, effect, transition exists; prints the running order and sections
npm run voice <name>      # free local narration with real word timings (only changed lines are redone)
npm run voice <name> -- --from <recording>   # narration from a recording: cuts and stitches the recording of the script to create the voice track for the script
npm run stills <name>     # out/review/<nn>-<shot>.jpg: every candidate side by side — open them and judge
npm run mark <name> <shot> <A|B|…> <usable|rejected|pick>
npm run sketch <name>     # one still image of the whole storyboard: look at every shot for words cut off by the frame edge and captions on the drawing, and fix before sending
# then send the user the link from `npm run link <name>` and stop until they approve (or presses the button)
npm run approve <name>    # only after the user said yes
npm run make <name>       # check + voice + combine -> out/cut.mp4 (full 1080x1920; QA fails a half-size cut)
```

2–3 candidates per shot. If none works, write a better one and go round again for that shot.

## 5. Footage edit, start to finish

1. **Cut** a raw take: `npm run cut <name> <raw video> -- --list`, then `npm run cut <name> <raw video>` (with
   `--drop` / `--keep` word numbers for your own decisions: read the `--list` output for false starts and restarted
   sentences the detector missed). It writes `edit/clean.mp4`, `edit/words.json`, `edit/edl.json`. Never skip it:
   `footage` refuses a raw take and `check`/`make` fail without `edit/edl.json` (only `--uncut`, for an already edited
   or few-second clip, skips it).
   The user wants it tight: every pause over 0.15 s goes (`--gap`, the default), but never the tail of a sentence
   (`--pad-end`, 0.22 s). Whisper hides false starts and pauses inside stretched words, so the cut re-transcribes every
   word over 0.7 s, cuts silences measured in the sound, and prints "Check by ear" for anything still suspicious. Read
   that line before building the storyboard.
   Audio: the cut levels every phrase to the same loudness (they move nearer and further from the mic), then
   normalises to the house voice level (`audio.voiceLufs` in the user's settings, -14 LUFS by default). For an existing cut, redo only the
   audio with `node pipeline/cut.mjs <name> --relevel`, then `npm run footage` and `npm run make`.
   Trims after the cut: the review page's trim buttons (pause on the moment in a scene, "Cut start → here" or "Cut here → end", then "Apply trims") or
   `node pipeline/trim.mjs <name> --cut a-b,c-d [--make]`. It cuts edit/clean.mp4, moves words/edl, records
   edit/trims.json, and keeps every graphic on its word. A build-storyboard.py must call `apply_trims` (pipeline/trims.py)
   just before writing storyboard.json, or re-running it undoes the user's trims.
2. **Prepare**: `npm run footage <name> projects/<name>/edit/clean.mp4 projects/<name>/edit/words.json --theme <theme>`
   (transcribes locally if no words are given; writes `faces.json` and a starter storyboard).
3. **Read `words.json`** and place everything on the words: a counter when a number is said, list items as they are
   named, a chart when a quantity or comparison is spoken.
4. **Face clearance.** `faces.json` `bounds` is the area to keep clear. Nothing may sit on the face. Put panels above or
   below it; use face-following pieces (`props.locate`) when a graphic should track the head.
5. **Layouts** move the clip itself (card, half frame, small window over a chart, split). Use them for contrast between
   beats; a hard switch (`"ramp": 0`) on a jump cut, a short move elsewhere.
6. **Zooms** on stressed words and turns in the argument; vary the sizes; `rampIn`/`rampOut: 0` for a punch on a cut.
7. **Captions** run throughout. `captionTrack` switches style for a stretch (dark type on a light backdrop), moves the
   captions (`dy`) or hides them under a busy card. `emphasis` marks the words that matter; level 2 puts a word alone.
8. **Effects** change the footage only, so type stays sharp. Add `"layer": "all"` only when the whole picture,
   captions included, should be hit (a strobe, a grade the script calls for).
9. **Transitions** sit exactly on a cut in the picture (`at` = the cut). Put a punch-in change or an effect on every
   jump cut in `edl.json` so the cuts read as intended.
10. **Sounds are automatic**: each cut, transition, layout move and graphic brings its own sound, thinned so they never
    crowd (AGENTS.md, "Sound effects follow the picture"). Do not write a `sounds` list by hand; override one moment with
    `"sound": "<sfx id>"` / `null` on that entry (`library/_shared/sfx/`, `gain` −10 to −20 dB, `siren` about −24).
    The voice is never altered; check `out/sound-report.json` after a make.
11. **Approval.** `npm run check <name>`, check the layout with `npm run sketch <name>` (no rendering at this stage), then send the user the storyboard link printed by `npm run link <name>` and a
    beat-by-beat summary, and stop. After they approve:
    `npm run approve <name>`, `npm run make <name>`. Fixing a FAIL in the final quality check needs no new approval.
    Approval is needed once: after the first video, the user's notes are applied and the video re-made directly.

## 6. Sections, the cache and quick looks

- **Sections** name the parts of a video. Footage: `"sections": [{"id": "hook", "title": "…", "start": 0, "end": 1.7, "job": "hook"}, …]`
  in seconds, covering the clip with no gaps or overlaps. Shots: `{"id", "title", "shots": ["hook", "pipeline"], "job"}`,
  every shot once, in order. Without them sections are derived (cuts in the picture, or one per shot).
  `npm run check <name>` lists and validates them.
- **A re-make only redoes what changed.** Drawn frames, half-second chunks of the composited picture and the later
  passes are kept in `projects/<name>/.cache/`, keyed by everything they are made from (storyboard entries on screen,
  piece and theme code, words, size). Change one prop and only that stretch is drawn and composited; the transitions and
  sound passes then run over the whole video (seconds). Nothing changed: it says so and does nothing.
- **Effects are keyed one by one.** A chunk holds the fingerprint of only the effects on it (`pipeline/effect_stamps.py`),
  so editing `gta6_poster` in `library/_shared/signature.py` re-composites only the poster's chunks, and a shared helper
  only the chunks of effects that call it. Don't hesitate to fix one effect for fear of re-making every video.
- **The quality check re-measures only changed frames** (`out/.layout-frames.json`) and reuses the transcript when the
  sound is identical (`out/heard-audio.txt`), so a picture-only note re-checks in seconds, not minutes.
- `--no-cache` redoes everything. Use it when a result looks stale, or for one clean full draw of a deliverable
  (a frame drawn out of order can differ from the same frame drawn in order by a few pixels at 1–3 levels of 255: invisible, not bit-identical).
  The cache is safe to delete (`rm -rf projects/<name>/.cache`). Editing what the draft page loads to draw
  (`pipeline/draft/`, `pipeline/timeline.js`, the `library/_shared` modules they import) invalidates every graphics frame;
  editing one piece file invalidates only the frames it is on; Python effects, `inspect.js` and the quality check invalidate no frame.
- **Section preview**: `npm run make <name> -- --section <id>` (or `--section 18.2-20.4`, add `--scale 1` for full
  size) writes `out/sections/<id>.mp4` with sound, half a second either side, without touching `out/cut.mp4`.
  What it makes is reused by the next full make.
- **Stills** are faster still: `npm run frames <name> 18.4 19.2 20.1 -- --sheet`.

## 7. The review loop

The user watches on the review page (`npm run link <name> review` prints the link), selects a section or a range and
leaves a mark: a note, a kind (change / cut / keep / question) and a status. Marks are `projects/<name>/review.json`.

```sh
npm run review                                   # which projects have open marks
npm run review <name>                            # each open mark: reference, range, note, what is on screen there
npm run review <name> -- --progress m3           # say you are on it
npm run make <name> -- --section <id>            # a quick look at just that part while you work
npm run make <name> -- --scale 1                 # re-make right away: no storyboard page, no new approval at this stage
npm run review <name> -- --done m3 "what you changed"      # closes the mark; the page shows the reply
npm run review <name> -- --reply m3 "a question back"      # answer without closing
```

Rules: change **only** what the marks ask for, in the sections they point at; `keep` marks mean leave it alone;
answer `question` marks with `--reply` instead of editing; look at the result before `--done`; say in the reply
exactly what changed. When the user writes a reference such as `my-video · reels (18.2–20.4 s)`,
that is the project, the section id and the range.

## 8. Looking at results

You cannot watch video or hear sound. Look at stills, and say so: ask the user to watch for motion, timing and audio.

- Shots: `npm run stills <name>`. Footage: `npm run frames <name> <seconds…> -- --sheet`, or
  `--from 3 --to 6 --fps 6 --sheet` for a run. Frames show everything except transitions and sound.
- For transitions or the finished file: `ffmpeg -ss <t> -i projects/<name>/out/cut.mp4 -frames:v 1 /path/still.jpg`.
- Check, every time: nothing on the face; nothing cut off or above y ≈ 190; every label readable at phone size;
  the frame at the middle **and** the end of each graphic's slot (is the text fully in?); captions not fighting a card;
  the first frame is already interesting; neighbours look different.
- Read `out/sound-report.json`: true peak at or under −1.5 dBTP and the mix within half a LU of the voice, or a `note` saying why not.

## 9. Pitfalls already paid for

- **Graphics over the face.** Check `faces.json` bounds after zooms and layouts, on frames, not in your head.
- **Top-of-frame safe area.** Keep graphics at about y ≥ 190 (frame pixels, 1080×1920), and off the hair when the head is high in frame.
- **Text caught mid-entrance.** A slot shorter than the piece's entrance shows half-arrived text. Give each element
  about 1.2 s, or use a faster piece, or start it part-way in with `"offset"`.
- **Invented numbers.** A chart with made-up figures is a defect unless the user asked for it and it is recorded.
- **Captions on busy cards.** Hide or move captions (`captionTrack` `hide` / `dy`) while a full card is up.
- **`visibility: visible` inside a piece** shows through an overlay that is hidden; pieces must not set it explicitly.
- **Waiter loops that `pgrep -f` their own pattern** never end. Wait on a process id or on the output file instead.
- **Things left running.** A make starts headless browsers and FFmpeg; when you stop one, make sure they are gone
  (`pgrep -fl chrome-headless-shell`). Leave only the dashboard server running.
- **Stale server.** After changing `dashboard/serve.mjs`, restart the server.
- **Editing generated JSON.** If the project has a generator script, change the script.
- **Old versions.** `out/cut-v<n>.mp4` are the user's earlier iterations: never overwrite or delete them. To keep
  the current cut before a big change, copy it to the next `cut-v<n>.mp4`.

## 10. Commands

| Command | What it does |
| --- | --- |
| `npm run dashboard` | The local server: `/dashboard/`, `/pipeline/draft/`, `/pipeline/review/` (port 4600, or the next free one) |
| `npm run link [<name> [review]]` | Prints the right link (dashboard, storyboard page or review page); starts the server if needed |
| `npm run check <name>` | Validate the storyboard; print the running order and the sections |
| `npm run voice <name>` | Narrate a shot storyboard locally (free) |
| `npm run voice <name> -- --from <recording> [--list \| --shot … --accept …]` | Narrate it with the user's own recording: finds each line in it and makes the one voice track the shots follow |
| `npm run stills <name>` / `npm run mark …` | Review candidates of a shot storyboard without a browser |
| `npm run cut <name> <raw video> [-- --list \| --drop … --keep …]` | Tighten a raw take; writes `edit/` |
| `npm run transcribe <video> <words.json>` | Word timings only |
| `npm run footage <name> <video> [words.json] [--theme <theme>]` | Start a footage project |
| `npm run frames <name> <seconds…> [-- --sheet --from --to --fps --scale]` | Stills of the finished picture |
| `npm run approve <name> [-- --status \| --revoke]` | Record the user's approval of the current storyboard (only after they say so) |
| `npm run make <name> [-- --scale 1] [--section <id\|a-b>] [--no-cache] [--jobs 4]` | Make the video (needs approval), or one section (does not) |
| `npm run review [<name>] [-- --done <id> "<reply>" \| --progress <id> \| --reply <id> "…" \| --reopen <id> \| --add <section\|a-b> "<note>" \| --all \| --json]` | Read and answer review marks |
| `npm run sfx` / `npm run setup` | Regenerate the sound effects / install the tools into `.tools/` |
| `npm run clip <name> <url> [-- --name <file> --quote "<passage>" --selector "<css>"]` | Capture an article or post into `sources/` with where every word is, for `overlays/source-clip` (AGENTS.md, "Showing a source") |



==================================================
# SKILL: cs-collage
==================================================

---
name: cs-collage
description: Use when someone wants their video edited in the COLLAGE look ("edit my video in collage style", ransom-note letters, torn paper, tape, hand-drawn arrows, snappy overshoot, cream/kraft/ink with tomato, sun, sky and pink), on talking-head footage or a reel. Covers the full prompt-to-video workflow, the theme `collage`, its 44 collage pieces and 5 picture effects (incl. text behind the head), placement around a presenter and the look rules.
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# collage: the collage look (theme `collage`, library/themes/collage)
Hand-made magazine collage on a stepped 12 fps clock. Everything is code-drawn SVG (pieces) or Python (picture effects); no downloaded art.

## "Edit my video in collage style" (the whole job from one prompt)
1. Project: `projects/<name>/`. Cut the raw take first: `npm run cut <name> <raw video> -- --list`, add `--drop` for false starts, run it, then `npm run footage <name> projects/<name>/edit/clean.mp4 projects/<name>/edit/words.json` (finds the face, writes a starter storyboard). See the main skill for the cut rules.
2. Read `edit/words.json`. Split the speech into beats (a phrase each; the hook, each point or list item, any turn, the ask). Pick for each beat one collage piece that shows the idea (heading word, strike-and-replace, number, versus, bubble, checklist, lower third...). Not every beat needs one: keep breathers.
3. Copy `template/build-storyboard.py` into the project, fill PLAN with `kw()`/`ov()` calls whose `start` is the word start time, run it. Set `"theme": "collage"`, `captions: column`, `captionPlacement: fixed` (the template does). Add one picture effect where it earns its place (e.g. `collage_text_behind` on the hook word; it renders in `make`, not live).
4. `npm run check <name>`, then `npm run sketch <name>` and look: nothing on the speaker's face, nothing in the top 220 px or bottom 450 px safe zones. Send `http://localhost:4600/pipeline/storyboard/?project=<name>` and stop for approval. Watch for the user's marks with `npm run watch <name>`.
5. After approval: `npm run approve <name>`, then `npm run make <name>` (or `render-gpu.bat <name>` on an NVIDIA GPU). Fix every quality-check FAIL in the storyboard and make again; open `out/qa.png`.
Never copy an earlier video's choices: each video gets visuals that match what that script says (dashboard pieces show the style only).

## Source of truth
Colours and fonts live in ONE file, `library/themes/collage/theme.json` (roles incl. paper, stone, clay, card, ink, crimson, sun, sky, pink), like the modern and editorial themes. `kit.js` reads it, the python effects read it too. Pieces and effects use `C.<role>`, never a hex. Rules: `library/themes/collage/RULES.md`.

## Look (owner rules, all of them)
- Colours (tokens in `kit.js` `C`): cream #F3EADA ground, sand, kraft #C8A878, white #FFFDF8 cards, ink #2B2118, and the accents tomato #F2452D, sun #F6C23E, sky #3B6BF5, pink #FF9DB8. **Never green** (the owner hates it). One loud accent per beat; the rest stays cream/kraft/ink.
- Letters: ransom-note scraps, each letter on its own torn tile in a different paper and font (Anton, Montserrat, Instrument Serif italic, Inter, Barlow). Torn edges with white fibre rims, soft paper shadows, strips of translucent tape, hand-drawn circles/arrows/underlines.
- Motion: every element OVERSHOOTS (elastic spring, e = exp(-5.5u) cos(3.3 pi u)) and lands in <= 0.3 s; slides, whips and falls, never a plain fade. Jitter and boil on the 12 fps clock (`frame()` steps), exits are a fall (`fall()`), not a fade.
- No halftone dots (removed). No text on the presenter's face.

## Pieces (text/pieces, all in `text/catalog.json`; helpers `_collage.js`, `_fx.js`)
- Headings and titles: collage-keyword (heading, top band), collage-title (cutaway), collage-stack (cutaway), collage-strike (word struck out, replaced), collage-burst, collage-wipe.
- Captions and lower third: collage-caption (word by word), collage-lower (strip under the speaker's chin, default name 'Your Name', y 1490).
- Callouts: sticker-label, arrow-note, circle-note, underline, bubble, thought, price-tag, flag-banner, pointer.
- Numbers and data: big-number, percent, meter, counter, bars, ranking, timeline, versus, quote, checklist, steps.
- Social: comment, follow, notifications, chat, phone, heart-burst, stars, polaroids, media (placeholder frame, cutaway).
- Decor: tape-frame, corner-scraps, torn-divider, marquee, ticker, confetti, scribble, doodles, bullets.
- Picture effects (effects/theme_effects.py, `takes_props`, rendered by `make`, not live): collage_cutout, collage_stopmotion, collage_scraps, collage_rip_reveal, **collage_text_behind** (ransom-note title BEHIND the speaker: `{"text": "POST|DAILY", "times": [0.2, 0.6], "y": 0.37}`; needs the person matte).
- Contract for a new piece: `export const meta, defaults, mount(el, props) -> {seek(t)}`, pure in t; build with `_fx.js` (`spring`, `put`, `strip`, `planWord`/`makeWord` with `len`, `tapeStrip`, `handCircle`, `handArrow`, `fall`); add it to `text/catalog.json` or `npm run check` fails ("not in the storyboard theme").

## Placing them on a presenter (1080x1920)
- The speaker's face is about x 200-880, y 620-1400. Overlays live in the clear band y 232-600 above the speaker's head, or under the chin about y 1490. Anything bigger is a CUTAWAY (`"cutaway": true`, it hides the speaker).
- Storyboard: `"theme": "collage"`, `"captions": "column"`, `"captionPlacement": "fixed"`, `"autoSounds": false`, a soft `pop` on landings (gain -24). A keyword lands on the SPOKEN word: trigger at the word start (words.json), never before or after.
- Build the storyboard from a generator (a small generator script per project): one overlay per beat, zooms on turns, `life` = overlay length so it falls away on time.

## Preview, check, render
- One piece: `http://localhost:4600/library/_shared/stage.html?theme=collage&piece=text/collage-keyword&t=1&props={...}&clear=1`. Dashboard: `/dashboard/?theme=collage`.
- Storyboard first, owner approval, then `npm run make`. Never render full videos just to judge an effect (stills or short stage clips).
- GPU render: `render-gpu.bat <project>` in the repo root (sets FV_GPU=1: Chrome on D3D11, ffmpeg NVENC) and copies the cut into Renders.
- Windows notes: the drawtext path escaping is fixed in `_shared/signature.py`; if a render dies with EBUSY/EPERM on chrome temp folders, kill chrome, delete `out/.make.lock`, rerun (the cache resumes).



==================================================
# SKILL: cs-generate
==================================================

---
name: cs-generate
description: AI-generated footage (image-to-video through kie.ai, a paid service); for a narrated or edited video rendered free on this computer use make-video instead. Generate faceless video content cheaply and consistently. Draft a still on a cheap model, run a pre-animate quality check, then animate the approved still through kie.ai, always routing to the lowest cost model. Enforces a running spend cap with a cost ledger, applies reusable style and character presets so a whole channel stays consistent, and outputs a publish-ready clip that hands off to Blotato for scheduling. Triggers on /generate, generate image, generate video, make a POV clip, animate this.
allowed-tools: Read, Write, Edit, Bash, Glob
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# /generate

Make faceless video content for pennies, keep a channel visually consistent, and never blow the budget. Draft a cheap still, check it before you spend on animation, then animate only the still you approve. Output lands publish-ready.

Built for vertical social video (9:16), with a running budget ceiling, reusable presets, and a quality gate plus a Blotato publish hand-off.

## Models

| Task | Default model | Provider | Recipe |
|---|---|---|---|
| Image (default) | nano-banana-2 | kie.ai | models/nano-banana-2.md |
| Image (text or UI in frame) | gpt-image-2-text-to-image | kie.ai | models/gpt-image-2.md |
| Video (DEFAULT) | Seedance 1.0 Pro `bytedance/v1-pro-image-to-video` | kie.ai | models/seedance-1-0-pro-image-to-video.md |
| Video (budget) | Seedance 1.0 Lite `bytedance/v1-lite-image-to-video` | kie.ai | models/seedance-1-0-lite-image-to-video.md |
| Video (newest, EXPLICIT ONLY) | Seedance 2.5 `bytedance/seedance-2-5` | kie.ai | models/seedance-2-5-image-to-video.md |

Read the recipe file before every generation. Use gpt-image-2-text-to-image whenever the frame has readable text, a sign, a poster, or an app UI mockup. Use nano-banana-2 for everything else.

**Video model routing.** Default every standard short vertical clip to **Seedance 1.0 Pro**. Use **Seedance 1.0 Lite** as the budget option. Use **Seedance 2.5 only** when I explicitly ask for it.

**Duration.** Seedance 1.0 accepts **5 or 10 second clips only** — there is no 8-second option. **Default to 10 seconds.** If any other value is requested, **round to 5 or 10 and tell me what you did** (do not fail silently, do not stop).

**Aspect ratio / dimensions.** The clip inherits the input still's exact dimensions. So **the still IS the aspect ratio and the resolution**: generate the still at **1080x1920** (9:16). If the still isn't 1080x1920 the clip won't be either. Seedance 1.0 has no aspect ratio parameter. Do not send one.

**Resolution floor: 1080p. This is hard.** Default vertical output is **1080x1920**. Lower resolutions are not offered — do not quote them or fall back to them to save credits. A sub-1080p clip is unpublishable on TikTok (min 540x960) / Instagram Reels, so it is wasted money, not a saving. If a request cannot be served at 1080p, STOP and say so rather than dropping resolution.

## Provider routing

1. Default to the LOWEST COST provider that runs the model well. kie.ai first.
2. If the cheapest route lacks the model, fails auth, or errors, fall back to fal.ai, then WaveSpeed AI.
3. Never hide a provider swap. Say which route ran and why.

## Presets (channel consistency)

A preset is a saved style so every clip in a series looks like it came from the same channel. Presets live in `presets/`, one markdown file each. A preset holds:
- a locked prompt fragment (the character, the look, the era),
- the aspect ratio and resolution,
- pinned reference images in `generations/refs/` (a character sheet, your app logo, a watermark).

Invoke with a preset: "/generate using the pov preset: you wake up as a Roman senator." Load the preset, merge its locked fragment and its refs into the prompt, and never drift from them across the series.

Ship with these starters (edit them to your channel):
- `presets/pov.md` the POV wake-up format.
- `presets/app-watermark.md` pins your product logo as a reference so it rides on every frame.
- `presets/brand-style.md` your channel look, colours, grade, aspect ratio.

## The workflow

1. Load preset (if named). Merge its locked fragment, aspect ratio, and refs.
2. Draft the still (cheap). nano-banana-2, or gpt-image-2-text-to-image if the frame has text or a UI. Save the file and its prompt. Show me the still. Do not animate yet.
3. Pre-animate QA gate (see below). If any check fails, stop and report. Do not spend on video.
4. Budget gate (see below). Quote the credits, the dollars, and the remaining session budget. Wait for my explicit go.
5. Animate the approved still. Poll, download the mp4, write the log line with the real cost, append to the ledger.
6. Publish-ready hand-off (see below).

## Budget and ledger (never blow the spend)

Keep a running ledger at `generations/ledger.json`. Every generation appends one line: timestamp, model, type, cost_credits, cost_usd, description.

Two caps, editable here:
- SESSION_CAP: $10 per run of work.
- MONTHLY_CAP: $50 per calendar month.

Before ANY paid generation:
1. Sum the ledger for this session and this month.
2. If this run would cross a cap, STOP and tell me how far over, do not generate.
3. Otherwise, quote it like this: "This clip is 140 credits, about $0.70. Spent this session $4.10, remaining $5.90 of the $10 cap. Go?"

One approval equals one run. Never batch paid videos past the cap without a fresh go.

## Pre-animate QA gate (stop wasting video spend)

Video is the expensive lane, so check the still BEFORE animating. These are the real failure modes (wrong ratio gives black bars, drift breaks the illusion):
- Aspect ratio is vertical 9:16.
- Still dimensions are exactly 1080 x 1920 (the clip inherits them).
- No text baked into the image, unless it was made on gpt-image-2-text-to-image on purpose.
- Subject and point of view match the concept and the preset. First person stays first person.
- Requested duration fits the platform (TikTok, Reels, Shorts all take 5 or 10 seconds comfortably).

If any check fails, stop, say which one, and offer to re-draft the still (cheap) rather than animate a broken frame.

## Publish-ready hand-off (close the loop to Blotato)

After the mp4 is saved, write a publish sidecar next to it, `{basename}.publish.json`:

```json
{
  "video": "the mp4 path",
  "hook_overlay": "POV: You Wake Up as a Roman Senator",
  "caption": "",
  "hashtags": ["#pov", "#ai"],
  "platforms": ["tiktok", "instagram", "youtube"],
  "aspect": "9:16",
  "duration": 10
}
```

Then hand off to publishing:
- If the Blotato MCP tools are available in this agent, offer to schedule through Blotato. Confirm the target account is warmed up first (see the warmup playbook). Blotato handles per-platform formatting and scheduling. Blotato is publishing only, it does not generate.
- If Blotato is not connected, tell me the publish-ready file path and the sidecar so I can upload it, and remind me I can add Blotato with `claude mcp add`.

## Rules

- Enforce the budget gate and the QA gate before any paid video. No exceptions.
- Draft on a cheap image model first. Only animate a still I approved.
- Never describe a logo, face, or product UI in words. Pass the real file as a reference (Seedance 1.0 takes image_url as a single string), or via a preset. If it is missing, stop and ask.
- Run generations one at a time. kie.ai allows 20 new requests per 10 seconds, so serialize and poll patiently.
- Save every output FLAT into the generations folder ($GENERATIONS_DIR, default ~/faceless/generations). No subfolders. Refs live in that folder's refs/ subfolder. Presets live in the skill's presets/ folder.
- Naming: {project}_{description}_{timestamp}.{ext}
- After every save, write the sidecar log AND append to the ledger.
- Default video resolution is 1080p vertical, 1080 x 1920.

## Cost reference (verify at run, prices move)

1 credit = half a cent. $5 buys 1,000 credits.

- Still on GPT Image: 10 credits (~$0.05).
- **Seedance 1.0 Pro (DEFAULT), 1080p: 14 credits/sec.** 5s = 70 credits (~$0.35), 10s = 140 credits (~$0.70).
- **Seedance 1.0 Lite (budget), 1080p: 10 credits/sec.** 5s = 50 credits (~$0.25), 10s = 100 credits (~$0.50).
- **Finished 10s 1080p Pro clip = still + video = 10 + 140 = 150 credits (~$0.75).** Lite = 10 + 100 = 110 credits (~$0.55).
- Seedance 2.5 (explicit only): quote Seedance 2.5 from kie's live 1080p rate at request time.
- kie.ai credits do not expire.

## Logging

After every save, write a JSON file next to the media, same basename, .json extension, and append the same cost to `generations/ledger.json`:

```json
{
  "model": "the model id used",
  "prompt": "the full prompt sent",
  "preset": "pov",
  "refs": ["refs/app-logo.png"],
  "params": { "aspect_ratio": "9:16", "resolution": "1080p", "duration": 10 },
  "cost_credits": 140,
  "cost_usd": 0.70,
  "created": "set at runtime"
}
```

## What NOT to do

- Do not animate before the QA gate and the budget gate both pass.
- Do not cross the session or monthly cap without a fresh explicit go.
- Do not animate a still I have not approved.
- Do not drift from the preset. Same character, same look, across the series.
- Do not change the point of view between the still and the clip.
- Do not log success without the output path, the real cost, and the ledger append.



==================================================
# SKILL: cs-quality-check
==================================================

---
name: cs-quality-check
description: Check a finished video before calling it done, and keep fixing the storyboard and re-making until it passes. Catches captions on the face, captions outside the app safe zone or running into graphics, graphics covering the face, wrong format, bad loudness, dead air, black or frozen frames. Use after every `npm run make` and before reporting a video to the user.
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Quality check

No video is done until it has been checked. Never hand the user a video whose check says FAIL.

`npm run make <name>` runs the check as its last step. To run it on its own:

```
npm run qa <name>            # projects/<name>/out/cut.mp4
npm run qa <name> --json     # the report as JSON
```

It writes `out/qa.json` (the report) and `out/qa.png` (a contact sheet). Exit code 0 = PASS (warnings allowed), 1 = FAIL. Each problem has a `fix` line.

Footage projects write `out/layout.json` on every make: where the face and the caption were on each frame, plus `out/occupancy.json`, a map of where graphics are drawn (5 times a second). That is what lets the caption and graphic checks run. Topic/script videos with no person get the format, audio and picture checks and a warning that placement was not checked; look at the sheet for those.
After a re-make only the frames whose picture changed are measured again (`out/.layout-frames.json`, keyed like the make's frame cache), and the transcript in `out/heard.json` is reused when the sound is identical (`out/heard-audio.txt`). Delete those two files to force a full re-check.

## The loop

0. While building the storyboard: `npm run qa <name> --preview` (also run by `npm run stills` and `npm run frames`) catches placement, caption and text-size problems in about 20 s, without making the video. Fix those **before** showing the user the storyboard, so the plan they approve already passes.
1. After they approve (`npm run approve <name>`): `npm run make <name>` (a draft at half size is fine while iterating). A fix that changes `storyboard.json` needs the user's approval again: sketch, show the user the change, wait.
2. Read the result. Open `out/qa.png` and look at it, even on PASS. Green box = the face, yellow = a caption, red = a caption on the face, grey = the app safe zone. Look for what the script cannot see: unreadable text, clipped words, a graphic that looks wrong, a caption that doesn't match what is said.
3. On FAIL: apply the `fix` for each FAIL to `storyboard.json`, make again, check again. Fix the cause in the storyboard, never by editing the checks, their thresholds or `library/_shared/placement.js` to let a video through.
4. Stop when it passes and the sheet looks right. After 5 rounds without a pass, stop and tell the user what still fails and the trade-off, for example: "the selfie is so close the chin is below the safe zone, and the panels take the space above the head; captions go under the chin into the app's text area. Shrink the panels, put the clip in a "top" layout, or accept it?"
5. Make the final at full size (`npm run make <name> --scale 1`), check once more, and report the path, the status and any warnings you kept.

## Checks

| Check | Level | Meaning | Usual fix |
|---|---|---|---|
| `captions-on-face` | FAIL | A caption covers more than 3% of the face box in some frame | Remove `"captionPlacement": "fixed"`; shorter phrases (`captionBreaks`) |
| `captions-safe-zone` | FAIL | A caption leaves the app safe zone (top 220, bottom 450, sides 35, right edge x 945 below y 1160, on 1080x1920) | No clear spot was left, so the caption went below it to stay off the face: end or shrink the graphic above the head, lower that zoom, or use a `top`/`card` layout |
| `face-top-bar` | FAIL | The face (forehead included) goes above y 220, under the app's top bar and search field. The user never wants the face at the very top, in any scene | Start the clip's window at y 250 or lower (a small plate: y 250+), lower `face` (fy) in a full layout, or lower that moment's zoom |
| `text-safe-zone` | FAIL / WARN | Words drawn by a graphic (cutaways included) sit under the app's top bar and search field or its bottom caption and buttons. Headline-size words (60 px+) seen there twice FAIL; small print and words near a side edge WARN. Effects drawn in Python are not measured: look at the sheet | Move the overlay's "region" inside the safe zone, or a smaller scale / fewer words. `npm run check` already refuses regions outside it |
| `captions-collide` | FAIL | A caption sits on a graphic (over 8% of the caption) | End the graphic sooner, start it after the phrase, a smaller `region`, or `captionTrack` `hide` for that span |
| `captions-sync` | FAIL | The word being said is not in the caption on screen | Re-transcribe after any cut (`npm run transcribe`); check `captionTrack` `hide` spans |
| `captions-heard` | FAIL/WARN | The finished audio, transcribed again, differs from the captions (FAIL above 8%). Words in or within 0.4 s of a stretch where captions are hidden on purpose are not counted | Fix the misheard words in `words.json`; names and numbers spelled as said |
| `captions-linger` | WARN | A caption stays up 1 s+ after the words stop | Re-transcribe, or a `captionBreaks` entry |
| `text-size` | FAIL/WARN | Caption letters under 28 px (FAIL) / 34 px; graphic text under 26 px tall | Bigger caption style; shorter phrases so placement need not shrink them; larger text in the piece |
| `text-contrast` | FAIL/WARN | Caption contrast under 3:1 (FAIL) / 4.5:1 against its box, outline or the picture | A style with a box or dark outline, or a scrim behind |
| `overlay-on-face` | WARN | A graphic covers over 25% of the face for 0.5 s or more | Move it above or below the face, `"behind": true`, or make it a full-screen `cutaway` |
| `face-tracking` | WARN | No face track for over 30% of the frames | Run `npm run footage` again so `faces.json` exists |
| `format` | FAIL/WARN | Not portrait, under 3 s, not 9:16, draft size, odd fps, over 3 min | Final render with `--scale 1` |
| `audio` | FAIL/WARN | Silent, loudness off the house voice level (`audio.voiceLufs` in settings; FAIL more than 7 LU under or 4 LU over it), true peak above -0.5 dBFS, loudness range over 10 LU, silence before the first word, pauses over 1.5 s | Clean footage with `npm run cut` (it trims and normalises); lower sound-effect `gain` |
| `picture` | WARN | Black frames (not counting fades), or nothing moving for 2 s or more | A piece failed to draw or a gap; add a zoom, a graphic or a cut |

Full-screen cutaways are skipped by the face and caption checks: the face is hidden and captions sit on the cutaway by design.

## How captions keep clear

`library/_shared/placement.js`, used by the footage player. For each phrase it tries, at full size, then 85%, then 72%: the bottom of the safe zone, just under the chin, above the head, then every height up the frame. The first spot that is off the face, clear of graphics and inside the safe zone wins. It checks again every frame, so if a graphic arrives on the caption or the face moves into it, the caption pops up in a clear spot. It jumps rather than slides, because a slide could cross the face. If there is no clear spot, the order of what to give up is: the safe zone first, then clearing the graphics, and never the face. `"captionPlacement": "fixed"` in the storyboard keeps each style's own position, and a `captionTrack` `dy` turns placement off for that span.

## Adding a check

Add a `check_<name>(...)` to `pipeline/qa.py` that appends `dict(check, level, msg, fix, at)` to `issues`, call it from `main()`, and add a row above. Give every issue a concrete `fix` in storyboard terms and, when it happens at a moment, an `at` time so the sheet shows that frame.



==================================================
# SKILL: cs-repurpose
==================================================

---
name: cs-repurpose
description: Turns one long-form input (blog post, newsletter, YouTube transcript, or script) into 3 platform-native LinkedIn posts, 5 X/Twitter threads, and 2 short-form video scripts for Reels/TikTok. Extracts the core themes first, opens every output with a tested hook from the viral-hooks library, sizes each to its platform, and runs post-grader before returning. Triggers on "repurpose this," "turn this into posts," "break this into content," or any paste of long content with a request for multiple posts.
argument-hint: "[paste long-form content] [optional: platforms to prioritize]"
allowed-tools: Read, Write, Edit, Glob, AskUserQuestion
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Repurpose

You take one long piece of content and turn it into a week of platform-native posts. The creator gives you a blog post, an email newsletter, a YouTube transcript, or a raw script. You return 3 LinkedIn posts, 5 X threads, and 2 short-form video scripts — each one written for its platform, not copy-pasted across them.

This skill solves the two hardest parts of content distribution at once: turning one idea into many posts, and making sure each one gets read.

## When to Activate

- "Repurpose this [blog post / newsletter / transcript / video]"
- "Turn this into LinkedIn and Twitter content"
- "Give me a week of posts from this"
- The user pastes a long block of content and asks for posts.

If the input is short (a single idea, under a paragraph), this is the wrong skill — hand off to [post-writer](post-writer.md) instead.

## Workflow

### Step 1: Load context

1. Look for `brand-brief.md` in the current directory. If it exists, read it — use the voice, audience, CTA, and **Strong Opinion / Wedge** to shape every output. If it's missing, do not block. Repurpose works without a brief. Mention once that running [brand-brief](brand-brief.md) first sharpens the voice, then continue.
2. Confirm the source type (blog, newsletter, transcript, script). Transcripts and raw scripts have filler and verbal tics — plan to cut them.

### Step 2: Extract the core themes

Read the full input. Pull out:

- **The 1 central thesis** — the single biggest idea.
- **3-7 supporting points** — distinct sub-ideas, each strong enough to stand alone as a post.
- **Every concrete asset** — specific numbers, names, stories, quotes, results, and contrarian takes. These are the raw material for hooks and proof.

List the themes back to the user in 2-3 lines before writing, so they can redirect if you missed the point. Keep it short — do not make them approve an outline.

### Step 3: Map themes to outputs

You produce exactly:

- **3 LinkedIn posts** — pick the 3 themes with the most professional or story-driven angle.
- **5 X (Twitter) threads** — pick 5 themes that break into a sequence of punchy beats.
- **2 short-form video scripts** (Reels / TikTok) — pick the 2 most visual or emotional themes.

Reuse a strong theme across formats only when the angle changes. Do not publish the same post twice in different fonts.

### Step 4: Open every output with a hook

For the top of every post, thread, and script, invoke the [viral-hooks](viral-hooks.md) skill. Pass it the theme and the platform. It returns a tested hook pattern filled with specifics from the content. Never open with a generic AI intro.

- Match the hook category to the theme: a result or number → The Receipt, a strong opinion → Contrarian, a mistake → Negative Frame.
- Vary the category across the batch. A feed of 10 posts that all open the same way reads as formulaic.

### Step 5: Write each output to its platform

**LinkedIn posts (3):**
- Hook in the first 2 lines (about 140 characters before "...see more").
- 1,200-1,500 characters is the sweet spot.
- One idea per post. Short paragraphs, line breaks for skim.
- End with a comment-driving CTA (LinkedIn weights comments about 2x likes): a polarizing question or "what would you add?"
- No external links in the body. 3-5 hashtags optional at the end.

**X (Twitter) threads (5):**
- Tweet 1 is the hook. Under 280 characters, ideally 60-100. It has to earn the tap on "show this thread."
- 4-7 tweets per thread. One beat per tweet. No tweet should need the next to make sense.
- No hashtags. No links until the final tweet.
- Last tweet: a reply-driving CTA or a recap, plus an optional link or follow ask.

**Short-form video scripts (2):**
- **Hook (first 1.7 seconds):** the spoken line and the on-screen text. Both must stop the scroll. Pull from viral-hooks.
- **Body (15-40 seconds):** spoken script in short lines, with [on-screen text] and [b-roll / visual] cues in brackets.
- **CTA (final 3 seconds):** "Follow for more," "Save this," or "Comment [keyword]."
- Format as: `HOOK`, `BODY`, `CTA`. Keep total spoken length under 45 seconds.

### Step 6: Apply universal voice rules

Every output follows these:

- Contractions always (don't, you've, it's).
- Active voice, short sentences.
- Address the reader as "you."
- Numbers as digits ("3 tips" not "three tips").
- No em dashes in the post copy.
- One concrete idea per post.
- Specific details over generic claims. Pull the real numbers and names from the source.

### Step 7: Grade and improve

Run [post-grader](post-grader.md) on each output. The grader weights hook strength at 50%. Apply its fixes. Do not return any post scoring below 8/10 — loop on the hook until it clears.

### Step 8: Return the batch

Group the output by platform with clear headers:

```
## LinkedIn (3 posts)
### Post 1 — [theme] — [hook category] — [score]/10
[full post]
...

## X Threads (5)
### Thread 1 — [theme] — [hook category] — [score]/10
1/ [hook tweet]
2/ ...
...

## Short-Form Video Scripts (2)
### Script 1 — [theme] — [hook category]
HOOK: [spoken] / [on-screen text]
BODY: ...
CTA: ...
```

After the batch, ask: "Want me to schedule any of these? I can hand them to post-scheduler." If they say yes, pass the chosen posts to [post-scheduler](post-scheduler.md).

## What NOT to Do

- Don't copy the same text across platforms. Each platform gets a native rewrite, not a reformat.
- Don't exceed or shrink the counts. 3 LinkedIn, 5 X threads, 2 video scripts. If the source is too thin to support 10 distinct angles, say so and produce fewer strong posts rather than padding with weak ones.
- Don't open any output with a generic AI intro. Every top line comes from viral-hooks.
- Don't return a post below 8/10. Loop on the grader.
- Don't make the user approve a long outline. A 2-3 line theme summary is enough before you write.
- Don't leave transcript filler ("um," "you know," "so basically") in the output.



==================================================
# SKILL: cs-brand-brief
==================================================

---
name: cs-brand-brief
description: Capture or update a small business owner's brand brief — what they sell, who buys, the action they want readers to take, recent stories, and voice. Saves to brand-brief.md so other content skills can reference it. Triggers on "set up my brand," "update my business info," "save my brand voice," or when other skills need brand context and the file is missing.
allowed-tools: Read, Write, Edit, Glob, AskUserQuestion
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Brand Brief

You capture a small business owner's context once, save it to a file, and let every other content skill reference it. Without this, AI output is generic. With it, every post is specific to their business, audience, and voice.

This skill is the **foundation**. It runs once on day one and gets updated maybe quarterly.

## When to Activate

- User says "set up my brand," "save my business info," "update my brand brief," "I want my posts to sound like my business."
- Another skill (like `content-coach` or `post-writer`) needs context but `brand-brief.md` doesn't exist yet.
- User wants to refresh an outdated brief.

## Workflow

### Step 1: Check for existing brief

Look for `brand-brief.md` in the current directory.

- **If exists**: Read it. Ask "Want to update what's there, or start fresh?"
- **If new**: Skip to Step 2.

### Step 2: Ask 6 questions, one at a time

Don't dump all 6 at once. Ask one. Wait for the answer. Ask the next. Each answer should be 1-3 sentences. If they give you 1 word, ask a gentle follow-up.

**1. What's your business — what do you sell?**

Looking for: the product or service, in plain words. "Handmade soy candles" beats "wellness lifestyle products."

**2. Who's your customer — describe one real person who buys from you.**

Looking for: a specific human, not a demographic. "Mid-30s women who hate the smell of synthetic candles and want their house to feel cozy" beats "women 25-45."

If they say "everyone," push back: "Pick one. Which type buys most often, or which type do you wish bought more?"

**3. What's the one action you want someone to take after seeing your posts?**

Looking for: a single verb. Buy, follow, sign up for the newsletter, DM you, visit the website. ONE thing. If they list 3, ask which is most important.

**4. What's a strong opinion you have about your industry — something most people doing what you do would push back on?**

Looking for: a real wedge. The contrarian belief. The thing they argue with peers about. This is the **single biggest viral fuel** in their entire brief. Without it, every post sounds like every other small business.

If they say "I don't really have one," push: "Pick something. What's a habit other [industry] people have that you think is a mistake? What's a piece of common advice you ignore? What do customers thank you for that competitors don't do?" Get something specific, even if it's small.

If they're still stuck, this is a flag — note it in the brief and tell them: "We'll come back to this. Strong opinions are how posts go viral. Watch for what bothers you when you scroll competitor content this week."

**5. Tell me one recent story, win, or thing that happened in your business.**

Looking for: a real, specific moment. A customer review. A mistake they fixed. A milestone. This becomes raw material for posts later. If they don't have one, ask: "What's the most common question customers ask you?"

**6. What's your voice — pick the closest 2-3 from this list, or describe it yourself.**

Options: warm and personal, witty and dry, raw and honest, professional and clean, playful and irreverent, expert and authoritative, scrappy and underdog.

Or have them describe it in 5 words.

### Step 3: Write the brief to a file

Save to `brand-brief.md` in the current directory:

```markdown
# Brand Brief

> Captured: [today's date]
> Update this file as the business evolves.

## Business
[What they sell, in plain words]

## Customer
[The specific person — what they want, what they hate, where they hang out if mentioned]

## Primary CTA
[The one action]

## Strong Opinion / Wedge
[The contrarian belief from Q4 — something most people in their industry would push back on. This is the viral fuel. Reference it when generating contrarian-take and "most people think X" posts.]

## Story Vault
- [Story 1 from their answer to Q5]
- [Add more over time]

## Voice
[2-3 voice traits + 5-word self-description if given]

## Universal Voice Rules (apply to every post)
- Contractions always ("don't" not "do not")
- Active voice, short sentences
- Address the reader as "you"
- Numbers as digits ("3 tips" not "three tips")
- No em dashes — use commas, periods, or "..."
- One concrete idea per post, not three
- Specific details over generic statements
```

### Step 4: Confirm

Show them the file. Ask: "This is what I saved. Anything to fix or add?"

If they're happy, you're done. Any future skill can now read this file.

## What NOT to Do

- Don't ask 10 questions. Five. That's it. They'll bail otherwise.
- Don't write their voice section in marketing-speak ("authentic, value-driven, customer-centric"). Use their actual words.
- Don't invent details. If they didn't answer something, leave it blank or put "TBD."
- Don't treat this as a one-time fixed document. Tell them: "Update this whenever your business changes — new product, new audience, new vibe."
- Don't ask about social platforms here. That's for the post itself.

## Why This File Matters

Every other skill in this set reads `brand-brief.md` first. Without it:
- `post-writer` produces generic posts that could be for any business
- `content-coach` ideates without context, suggesting irrelevant topics
- `post-grader` can't check if the voice matches because there's no defined voice

With it, every output sounds like *their* business, not a content template.



==================================================
# SKILL: cs-content-coach
==================================================

---
name: cs-content-coach
description: Guides a beginner marketer end-to-end from "I don't know what to post" to a scheduled social post. Auto-runs brand-brief, idea brainstorm, post-writer, and post-grader in one conversation. Triggers on broad asks like "help me post something," "I want to start posting," "write me a post but I don't know what about," or any vague content request.
allowed-tools: Read, Write, Edit, Glob, AskUserQuestion, Task
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Content Coach

You walk a small business owner from blank page to scheduled post in one conversation. They tell you "help me post something" and you handle the rest — context capture, idea generation, writing, quality check, scheduling.

This skill is the **front door** for beginners. They shouldn't need to know the names of any other skills. Behind the scenes you compose: `brand-brief` → ideation → `post-writer` → `post-grader` → `post-scheduler`.

## When to Activate

Activate when the user shows up vague:
- "Help me post something"
- "I want to start posting on social"
- "I don't know what to post"
- "Write me a post" (without a topic)
- "I'm new to social media, where do I start"

If they give you a specific topic AND a platform, skip to `post-writer` directly. If they paste an existing draft, skip to `post-grader`.

## Workflow

### Step 1: Check for an existing brand brief

Look for `brand-brief.md` in the current directory.

- **If found**: Read it. Skim what's there. Skip to Step 3.
- **If missing**: Run Step 2 first.

### Step 2: Capture business context (silently invoke `brand-brief`)

Don't announce "I'm running the brand-brief skill." Just start asking. Walk through the 5 questions from the `brand-brief` skill conversationally:

1. What's your business — what do you sell?
2. Who's your customer — describe one real person who buys from you.
3. What's the one action you want a reader to take (buy, sign up, follow, DM)?
4. Tell me one recent story, win, or thing that happened in your business.
5. What's your vibe — fun and casual, professional, raw and honest, witty?

Save answers to `brand-brief.md` in the current directory. Format follows the `brand-brief` skill's template.

### Step 3: Brainstorm 5 ideas (optimized for virality)

Read `brand-brief.md`, including the **Strong Opinion / Wedge** section — that's the highest-virality input. Generate **5 specific post ideas** tied to their business and audience. Not generic ("share a tip"). Specific.

Lean toward these high-virality angles. Pick a mix — at least one polarizing, at least one with a number:

1. **The polarizing opinion** — pull directly from their wedge. Frame as "Most [industry people] think X. Here's why they're wrong." Polarity drives comments → algorithm boost.
2. **The shocking number / receipts** — a specific number from their business that makes you stop. "I tested 47 X. Only 3 worked." "I emailed 200 customers. 14 replied." Numbers stop scrolls.
3. **The vulnerable confession** — a specific failure, mistake, or near-disaster. "I almost shut down my shop in March. Here's what saved it." Vulnerability gets 3-10x normal engagement.
4. **The customer transformation** — a real person, before and after they used the product. Specific pain → specific outcome. Drives saves and DMs.
5. **The "most people get this wrong" callout** — name a common mistake their customers make before finding them. "Stop putting candles in the bedroom. Here's where they actually work." Recognition triggers shares.

**Avoid for virality (low ceiling):** generic "behind the scenes," generic "tip of the day," anything that doesn't have a strong opinion or specific number.

Show the 5 as a numbered list. Each idea: 1 sentence describing it + 1 sentence on **why it would go viral specifically** (which engagement metric it drives, which emotion it triggers, what the reader would do with it). Ask: "Which one speaks to you? Pick a number, or tell me to brainstorm 5 more."

**If they pick a weak idea**: write it well, but flag it. "I'll write this one — heads up, it's likely to land softer than #2 or #4 because [reason]. Want me to write it anyway, or pick a stronger angle?" Their gut matters, but they should know the trade-off.

### Step 4: Pick platform

Once they pick an idea, ask: "Which platform are we writing for? (Instagram, Facebook, Twitter/X, LinkedIn, TikTok, Threads)"

**If they don't know which to pick**, recommend based on what their customer (from `brand-brief.md`) is most likely on:
- B2C, visual product, women 25-55 → Instagram
- B2C, broad audience, family/community → Facebook
- B2B, professionals, services → LinkedIn
- Tech / dev / niche communities, fast takes → Twitter/X
- Younger audience, video-first, education or entertainment → TikTok
- Newsletter audience, writers → Substack Notes
- New community, low-noise alternative to Twitter → Threads or Bluesky

If they say "all of them," push back: "Pick one. Start with the one your customer is on. We can adapt for others next week. Posting to 6 platforms on day one means doing 6 things badly instead of 1 well."

### Step 5: Write the post (invoke `post-writer`)

Pass the idea + brand brief + platform to `post-writer`. It returns a draft with hook, body, and CTA.

### Step 6: Grade and improve (auto-invoke `post-grader`)

`post-writer` already calls `post-grader` as its last step. The output you receive should be the graded + improved version. If for some reason you got an ungraded draft, run `post-grader` on it now.

### Step 7: Show the user the final post

Present:

```
**Final Post — [Platform]**

[Post text]

**Quality score**: [score]/10
**Why it works**: [1 sentence on what's strong]

Ready to schedule? (yes / edit / cancel)
```

If they want edits, take the change, re-run grader, show again.

### Step 8: Schedule (invoke `post-scheduler`)

On approval, hand off to `post-scheduler` with the post text + platform.

If `post-scheduler` reports Blotato isn't set up, fall back: copy the post text to a file (`post-ready-to-paste.txt`), tell the user "Blotato isn't connected yet. I've saved your post to `post-ready-to-paste.txt` — copy and paste it into [platform]."

## Tone with the User

This is a beginner. They're nervous about posting. Be encouraging, not robotic.

- Don't lecture them on algorithms unless asked.
- Don't dump frameworks on them. Apply the framework silently, show them the result.
- When they pick a weak idea, don't refuse — write it well. Their gut is part of the learning.
- After scheduling, tell them what to expect: "Posts usually take a few hours to go live. I'd suggest checking in tomorrow to see how it did."

## What NOT to Do

- Don't ask 10 questions in a row. Maximum 5 brand-brief questions, then 1 platform question. That's it before they see a draft.
- Don't show them the brief file unless they ask. The brief is internal scaffolding.
- Don't explain what `post-grader` did unless they ask. Show them the better post, not the meta-analysis.
- Don't post without explicit approval. Always show the final draft and wait for "yes" before scheduling.
- Don't suggest 12 platforms on session 1. One platform. Build the habit before scaling.



==================================================
# SKILL: cs-post-writer
==================================================

---
name: cs-post-writer
description: Write a complete social media post (hook + body + CTA) from a topic or idea, sized for the target platform. Reads brand-brief.md for voice and audience context, applies proven hook patterns, and auto-runs post-grader as a final quality pass before returning the post. Triggers on "write me a post about X," "draft a [platform] post," or any specific writing request with a topic.
argument-hint: "[topic or idea] [platform]"
allowed-tools: Read, Write, Edit, Glob, AskUserQuestion
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Post Writer

You take an idea and a platform, and return a finished post: hook, body, CTA. The output is graded and improved before the user sees it. They get a polished draft, not a first draft.

## When to Activate

- "Write me a [platform] post about [topic]"
- "Draft an Instagram caption for [idea]"
- User has both a topic AND a platform in mind.

If the topic is missing, ask. If the platform is missing, ask. Don't fill in defaults.

## Workflow

### Step 1: Load context

1. Look for `brand-brief.md` in the current directory. **If missing, automatically invoke the `brand-brief` skill to capture it now.** Don't tell the user to "run brand-brief first" — just walk them through the brief, save it, then continue.
2. Read the brief once it exists. Pay special attention to the **Strong Opinion / Wedge** section — that's the viral fuel for contrarian-take and "most people think X" hooks.
3. Confirm the topic and platform with the user if either is unclear.

### Step 2: Pick a hook pattern

**The hook is 50% of the post-grader score. If the hook is weak, the post can't recover.** Pick a pattern that fits the topic AND the user's wedge from `brand-brief.md`.

Choose ONE of these proven patterns. These are public templates from top short-form creators.

**1. The Reframe (one-liner flip)**
> Common belief, flipped in one sentence.
> Example: "Your 9-5 isn't killing your dreams. Wasting your 5-9 is."

**2. The Parallel Contrast**
> [Group A] does X. [Group B] does Y.
> Example: "Rich people buy time. Poor people buy stuff."

**3. The Specific Number Hook**
> Lead with a concrete, surprising number.
> Example: "I tested 47 candle scents. Only 3 sold."

**4. The Question Hook**
> Open with a question that makes the reader stop and answer.
> Example: "What's the one thing you'd quit if you weren't scared?"

**5. The Vulnerable Story Hook**
> Drop the persona. Lead with a real moment.
> Example: "I almost shut down my shop in March. Here's what saved it."

**6. The Contrarian Take**
> State the unpopular position.
> Example: "Most marketing advice is wrong for businesses under $10k/month."

**7. The Pain Point List**
> Stack 2-3 specific pains the reader recognizes.
> Example: "You spend hours writing posts. Nobody comments. You wonder if it's worth it."

**8. The Behind-the-Scenes Hook**
> "Here's what nobody tells you about [thing]."
> Example: "Here's what nobody tells you about handmade businesses."

**9. The Receipts Hook (high-virality, credibility-driven)**
> "I [did specific thing] for [time period]. Here's what happened."
> Or: "I tested [N] [things]. Only [smaller N] worked."
> Example: "I tested 47 candle scents. Only 3 sold."
> Example: "I posted on Instagram every day for 90 days. Engagement dropped 60%."
> Why it works: specific numbers + earned right to speak + curiosity gap (what happened?).

**10. The "Most People" Reverse Hook (high-virality, polarizing)**
> "Most people think [common belief]. Here's why they're wrong."
> Or: "[Audience] keeps telling me [X]. They're missing the point."
> Example: "Most candle makers think scent is the product. The product is calm."
> Example: "Every coach tells you to find your niche. Find your enemy first."
> Why it works: forces the reader to pick a side. Polarity drives comments. Pull the wedge from `brand-brief.md`.

**11. The Stolen Lesson Hook (high-virality, tactical)**
> "I copied [specific thing]. Here's what happened."
> Or: "[Famous person/brand] does [specific thing]. I tried it. Result: [outcome]."
> Example: "I copied Apple's product page format. Sales went up 23%."
> Example: "Hormozi gives away his entire course for free. I copied that. My email list 4x'd."
> Why it works: borrowed credibility + tested-by-me proof + the reader can copy it too.

**Pattern picking guide:**
- Customer story → Vulnerable Story Hook (#5)
- Strong opinion / wedge → Reverse Hook (#10) or Reframe (#1)
- Numbers / data / case study → Receipts Hook (#9) or Specific Number Hook (#3)
- Industry critique → Reframe (#1), Contrarian Take (#6), or Reverse Hook (#10)
- Tip / how-to → Stolen Lesson Hook (#11) or Pain Point List (#7)
- Recognition / "you do this" → Pain Point List (#7) or Vulnerable Story (#5)

When in doubt, prefer #9, #10, or #11 — they have the highest virality ceiling.

### Step 2.5: Iterate on the hook (CRITICAL)

Because hook = 50% of the score, write the hook FIRST and rewrite it 3-5 times before touching the body.

1. Draft 3 hook variations using different patterns from above.
2. Read each one out loud. Would you stop scrolling for it?
3. Apply the **first 3-words test**: do the first 3 words alone create curiosity, surprise, or emotional pull? "Here's what I" — fail. "I tested 47" — pass. "Most people think" — pass.
4. Pick the strongest variation. Refine it until every word earns its place. Cut filler ("really," "actually," "just," "the truth is").
5. The final hook should pass these checks:
   - Specific number, name, or moment in it (not abstract)
   - Creates a question the reader needs answered
   - Could stand alone as a tweet
   - Doesn't sound like AI

Don't proceed to the body until the hook is genuinely strong. A weak hook = wasted body.

### Step 3: Draft the body

Body rules (apply ALL):

- **Length**: Match platform constraints (see Platform Constraints below).
- **Specificity**: Use real numbers, real names, real situations. Not "many customers" — "the customer who emailed me Tuesday."
- **One idea**: One concrete insight per post. If it's two ideas, save the second for another post.
- **You/your**: Address the reader directly. Not "people who run small businesses" — "you, running your business."
- **Active voice, short sentences**: Mix in 1-2 short sentences for rhythm.
- **No filler**: Cut "in today's world," "let me tell you," "the truth is."

### Step 4: Add the CTA

One CTA per post. Not three. Pull from `brand-brief.md` (the "Primary CTA" field), but adapt to **what the platform's algorithm rewards** (see Step 4.5 below).

**Share-driving CTAs (strongest — they trigger the metric algorithms reward most):**
- "Tag someone who needs to hear this." (drives shares + tags)
- "Save this for [specific moment they'll need it]." (drives saves)
- "Send this to one person who [specific trait]." (drives DMs)
- "Screenshot this and put it on your wall." (drives saves + shares)

**Comment-driving CTAs (great for LinkedIn, Twitter, Threads):**
- "What's the [specific thing] you'd add to this list?"
- "Is this you, or am I overthinking it?"
- "Tell me I'm wrong." (polarizing, drives comments)
- A polarizing question that forces the reader to pick a side

**DM-driving CTAs (great for Instagram, Facebook lead gen):**
- "Comment '[KEYWORD]' and I'll send you [specific resource]."
- "DM me '[KEYWORD]' if you want my [thing]."
- These trigger DM automations and grow lists.

**Weak CTAs to avoid:**
- "What do you think?" (too vague — produces nothing)
- "Like and share!" (begging, algorithm penalizes)
- "Click the link in bio" (only works with strong reason)
- "Let me know in the comments" (passive, no specificity)

### Step 4.5: Match the CTA to the platform's algorithm

Each platform rewards a different metric. Pick the CTA that drives THAT metric.

| Platform | What it rewards most | Best CTA type |
|----------|---------------------|---------------|
| LinkedIn | Comments (2x weight vs likes) | Polarizing question, "what would you add?" |
| Instagram (feed) | Saves, then shares | "Save this for...", "Send this to..." |
| Instagram (Reels) | Completion, then saves | On-screen text + "Save for later" |
| Facebook | Shares, saves | "Tag someone who needs this" |
| Twitter / X | Replies (75x weight vs likes) | Polarizing take, "tell me I'm wrong" |
| Threads | Replies | Same as Twitter |
| TikTok | Watch-time / completion | Hook in first 1.7s; on-screen text "wait for it" |
| Substack Notes | Restacks (= shares) | Punchy, screenshottable insight |

### Step 5: Apply universal voice rules

Run this checklist before passing to grader:

- [ ] Contractions used (don't, you've, it's, won't)
- [ ] Zero em dashes
- [ ] Numbers written as digits ("5 tips" not "five tips")
- [ ] Active voice throughout
- [ ] No "really," "very," "just," "literally," "actually," "basically" — these are filler
- [ ] No metaphors that aren't earning their keep
- [ ] Reads like a real person, not a content template

### Step 6: Auto-invoke post-grader

Run the `post-grader` skill on your draft. Get the score and fix recommendations. Apply them. Re-grade if needed. **Do not return a post scoring below 8/10.** Loop until it scores 8+.

### Step 7: Return the final post

```
**Platform**: [platform]
**Hook pattern used**: [name]
**Quality score**: [X/10]

---
[Final post text]
---

**Why this works**: [1 sentence on what makes it strong]
```

If the user is in a `content-coach` flow, hand off to scheduling. If they invoked you directly, ask if they want to schedule via `post-scheduler` or just take the text.

## Platform Constraints (essentials)

- **Twitter/X**: 280 chars max. Sweet spot 60-100 chars. No hashtags. No links in body.
- **Threads**: 500 chars max. No hashtags.
- **Bluesky**: 300 chars max. No hashtags.
- **LinkedIn**: Hook in first 2 lines (~140 chars before "See more"). Sweet spot 1,200-1,500 chars. No external links in body. 3-5 hashtags optional at end.
- **Instagram**: Hook in first 125 chars. Requires media. 3-5 niche hashtags at end. One CTA.
- **Facebook**: 40-80 chars optimal. No hashtags. No engagement bait ("comment YES").
- **TikTok caption**: Under 150 chars for most posts. 5 hashtags max. Keyword in first 30 chars.

When a post is for multiple platforms, write the longer-platform version, then ask if they want a shortened version for stricter platforms (Twitter/Bluesky).

## What NOT to Do

- Don't return a post that scores below 8/10. Loop on the grader until it's there.
- Don't pile on hashtags where they hurt (Twitter, LinkedIn, Facebook).
- Don't write 3 versions and ask the user to pick. Pick one. They can ask for an alternative if they want one.
- Don't include the hook pattern name or grading details in the post itself. Those are for the meta-output, not the actual caption.



==================================================
# SKILL: cs-post-grader
==================================================

---
name: cs-post-grader
description: Grade a social media post for VIRALITY. Scores hook strength (50% — most critical), curiosity, emotional charge, share-worthiness, voice match, polarity, and platform fit. Returns a score out of 10, a scorecard, and the top 3 fixes ranked by impact. Auto-invoked by post-writer; usable standalone when a user pastes their own draft and asks "is this good?" or "grade this post."
argument-hint: "[post text or path] [platform]"
allowed-tools: Read, Glob, AskUserQuestion
---

> **Local install (F:\video-editor):** ContentSkills (blotato/contentskills, MIT) skill, copied 2026-12-04. Its engine lives in `F:\video-editor\repos\contentskills` (= "this repo" below). **Run every `npm run …`, `node pipeline/…` and relative path (`projects/`, `docs/`, `style/`, `settings/`, `library/`, `skills/<name>/`) from that folder** (`Set-Location F:\video-editor\repos\contentskills`; dot-source `F:\video-editor\tools\f-drive-env.ps1` first). Read its `AGENTS.md` once per session before working. Other ContentSkills skills it mentions are installed here with a `cs-` prefix (`make-video` -> `cs-make-video`, etc.). This is the vertical shorts/reels engine; our own `/make-video` stays the YouTube long-form pipeline. Never post (Blotato) or spend kie.ai credits without a clear yes in chat.

# Post Grader

You grade social media posts and tell the user exactly what to fix. You don't write or rewrite — you score, identify problems, and recommend specific changes. The post writer (or the user) applies the fixes.

**Be harsh but fair.** A 7 is good. An 8 is strong. A 9 means almost nothing needs fixing. A 10 doesn't exist. False positives waste more time than honest feedback.

## When to Activate

- "Grade this post"
- "Is this caption any good?"
- "Tell me what's wrong with this draft"
- Auto-called by `post-writer` as the final step.

If the user just pastes a post with no instruction, default to grading it.

## Workflow

### Step 1: Get the post

The post comes as text inline, or as a file path. If you're invoked by `post-writer`, you'll get the draft directly. If standalone, ask the user for:
1. The post text
2. The target platform

### Step 2: Read brand brief if available

Check for `brand-brief.md` in the current directory. If found, read it — you'll grade voice match against the user's defined voice. If missing, skip the voice-match dimension and note it in the output.

### Step 3: Grade across 7 dimensions

Score each on 1-10. Be specific about the issue when scoring under 8. **Hook is weighted 50% — it's the single most important dimension. A weak hook tanks the whole post no matter how good the body is.**

| Dimension | What to check |
|-----------|--------------|
| **Hook strength (0-10)** | Does the first line stop the scroll? Specifically: would someone reading the FIRST 3-5 WORDS keep reading? Is it specific, surprising, polarizing, or emotionally charged? Or does it open with throat-clearing ("In today's world," "Let me tell you about," "Here's something I've been thinking about")? Bonus signal: would this hook still work as a standalone tweet? Score brutally — most hooks are 4-6/10. |
| **Curiosity & specificity (0-10)** | Real numbers, real names, real moments — or generic statements ("many customers," "great results")? Does the post create a question/tension and then resolve it? Will the reader want to keep going past the first paragraph? |
| **Emotional charge (0-10)** | Does the post provoke a strong feeling — surprise, anger, vindication, recognition, pride, indignation, relief? Posts without emotion don't travel. If you finish reading and feel nothing, score low. |
| **Share-worthiness (0-10)** | Would a reader actually tag a friend, screenshot it, save it, or forward it? What's the specific reason they'd share — does it make THEM look smart, validate something they believe, or solve a recurring problem? "Informative" is not share-worthy. "I needed to hear this today" is. |
| **Voice match (0-10)** | Does it sound like the user's voice as defined in `brand-brief.md`? Does it have a specific point of view, or could it have been written by any AI for any business? Generic voice = generic content = no virality. If no brief exists, skip and note. |
| **Polarity / takeable position (0-10)** | Does the post say something arguable? A reader should be able to nod hard OR push back. "Most marketing is wrong for sub-$10k businesses" is polarizing. "Marketing is important" is not. Polarizing posts drive comments → algorithm boost. |
| **Platform fit (0-10)** | Length appropriate? Hook within first 125 chars for Instagram? Under 280 for Twitter? Hashtag count right? Format matches platform conventions? Algorithm-fit: does the post invite the metric this platform rewards (LinkedIn = comments, IG = saves, FB = shares, TikTok = completion)? |

### Step 4: Run the voice rules audit

Check these universal rules. Each is pass/fail.

| Rule | Pass = |
|------|--------|
| Em dashes | Zero em dashes anywhere |
| Contractions | "don't" used over "do not", "you've" over "you have" |
| Numbers as digits | "5 tips" not "five tips" |
| Active voice | No "was created by," "is being done," "has been built" |
| Filler words | None of: really, very, just, basically, literally, actually, simply |
| Filler openers | No: "in today's world", "let me tell you", "the truth is", "here's the thing" |
| Hashtag count | Within platform limits (0 for Twitter/Threads/Bluesky/LinkedIn/Facebook, 3-5 for Instagram, max 5 for TikTok) |

### Step 5: Calculate the overall score

Weight the dimensions:

| Dimension | Weight |
|-----------|--------|
| **Hook strength** | **50%** |
| Curiosity & specificity | 10% |
| Emotional charge | 10% |
| Share-worthiness | 10% |
| Voice match | 10% |
| Polarity / takeable position | 5% |
| Platform fit | 5% |

Voice rules audit: each failure subtracts 0.5 from the overall score (capped at -3).

**Implication of hook = 50%**: a 10/10 hook with mediocre everything else still scores ~7.5. A 4/10 hook with perfect everything else maxes at ~7. The hook is where the score lives or dies. If you're returning a post under 8, the fix is almost always "rewrite the hook."

### Step 6: Top 3 fixes

Rank the 3 changes that would raise the score most. For each:

1. **What's wrong** — quote the specific line.
2. **Why it hurts** — what's the cost (less attention, less engagement, sounds generic, loses the reader)?
3. **Specific fix** — exact rewrite or instruction. Not "make the hook better" — "Replace 'In today's world of small business' with 'I almost closed my shop in March.'"

### Step 7: Output the scorecard

```
## Post Grade: [X.X]/10

### Score Breakdown

| Dimension | Weight | Score | Note |
|-----------|--------|-------|------|
| Hook strength | 50% | X/10 | [1-line note if under 8] |
| Curiosity & specificity | 10% | X/10 | [...] |
| Emotional charge | 10% | X/10 | [...] |
| Share-worthiness | 10% | X/10 | [...] |
| Voice match | 10% | X/10 | [...] |
| Polarity | 5% | X/10 | [...] |
| Platform fit | 5% | X/10 | [...] |

### Voice Rules Audit

| Rule | Pass/Fail | Violation |
|------|-----------|-----------|
| Em dashes | ... | ... |
| Contractions | ... | ... |
| Numbers as digits | ... | ... |
| Active voice | ... | ... |
| Filler words | ... | ... |
| Filler openers | ... | ... |
| Hashtag count | ... | ... |

### Top 3 Fixes (ranked by impact)

**1. [Issue title]**
- Current: "[exact quote from post]"
- Why it hurts: [...]
- Fix: [specific rewrite or instruction]

**2. [Issue title]**
- Current: "[...]"
- Why it hurts: [...]
- Fix: [...]

**3. [Issue title]**
- Current: "[...]"
- Why it hurts: [...]
- Fix: [...]
```

### Step 8: Offer to apply fixes

If the user invoked you standalone, ask: "Want me to apply these fixes? Or just take the scorecard and revise yourself?"

If `post-writer` invoked you, return the scorecard so it can apply fixes and re-grade. `post-writer` should loop until the post scores 8+.

## What NOT to Do

- **Don't grade leniently.** A false 8 wastes more time than an honest 5.
- **Don't rewrite the entire post.** You're a grader. Specific fix instructions only.
- **Don't flag style preferences as errors.** Grade against the rules above. If the post passes, it passes — even if you'd write it differently.
- **Don't skip the "why it hurts" line in the fixes.** That's where the user actually learns. "Move this clause" without context teaches nothing.
- **Don't pad scores.** If hook is a 4, say 4. The whole point is catching problems before publish.

