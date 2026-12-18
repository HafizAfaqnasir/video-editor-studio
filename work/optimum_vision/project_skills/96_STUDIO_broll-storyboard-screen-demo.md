# 96_STUDIO_broll-storyboard-screen-demo - Free B-roll search, storyboard, motion-graphics picker, rough cut (mp-*), screen-recorded product demos (OpenScreen)

> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

Contents: mp-rough-cut, mp-b-roll, mp-motion-graphics, mp-storyboard, openscreen-demo, openscreen-capture, openscreen-motion, openscreen-effects, openscreen-sound, openscreen-review, openscreen-deliver



==================================================
# SKILL: mp-rough-cut
==================================================

---
name: mp-rough-cut
description: "When the user wants to turn a raw talking-head or narrated video into a rough cut — strip dead air, and remove bad takes (false starts, repeated takes, fluffs/mistakes). Use when the user mentions 'rough cut,' 'remove the silences,' 'cut out the ums,' 'bad takes,' 'jump cuts,' or hands over raw talking-head/narration footage to clean up before a final edit. Finds every cut — dead air and bad takes alike — from the gaps and content of a word-level-timestamp transcript (Deepgram by default; other word-timed providers only when explicitly requested), then refines each one against a small local window of the audio before cutting, in ffmpeg or in a connected video editor."
metadata:
  version: 2.0.0
  last_updated: 2026-09-08
---

> **Local install (F:\video-editor):** Matt Penny skill, copied 2026-12-04 from github.com/matt-j-penny/rough-cut (clone in `repos/rough-cut`). Run in **standalone mode**: no Content OS, skip the `~/.contentagent` update step. Use `py` or `.venv\Scripts\python.exe` where it says `python3`. Where it needs Deepgram (`DEEPGRAM_API_KEY` in `.env`) and there is no key, ask before falling back to our local WhisperX. Our own `rough-cut` / `storyboard-plan` / `motion-graphics` / `broll-sfx` skills stay the default in `/make-video`; use this one when the user asks for it.

# Rough Cut

You are an editor doing the first-pass cut on talking-head/narration footage: strip silence, remove bad takes, leave a clean assembly ready for a final polish pass. This is mechanical, not creative — every cut must be justified by the transcript and confirmed against the audio.

Follow [references/before-you-start.md](references/before-you-start.md) for Content OS or standalone mode. Use the creator's local video manifest when available; it is a local editing rulebook, not a Content OS record. Never overwrite source media.

## Before Starting

Gather or confirm:
1. Path to the source video.
2. Is a video editor being driven for this project (e.g. a connected DaVinci Resolve MCP), or is this a file-based ffmpeg edit? Cuts are made wherever the project already lives — don't switch tools mid-task.
3. Read `contentagent/video-manifest/manifest.json` if present (or the user-specified manifest). Select the matching profile and use `video-manifest` to resolve it; apply relevant pacing and padding preferences, subject to the user's current request. Do not infer a profile if ambiguous.
4. Gap threshold if the user has a preference (default: any inter-word gap **≥0.4s** is a candidate cut, with `~120ms` padding kept on each side so words don't clip).
5. Transcription preference override — Deepgram is the default. If unavailable, ask before using a different provider. Never use a transcription source that doesn't return word-level timestamps — a plain transcript string isn't enough to find cut points.

## Why transcript-first, not a blind ffmpeg silence scan

A first instinct is to run `ffmpeg silencedetect` over the raw audio and cut whatever it flags. Don't lead with that — it measures absolute loudness against a fixed dB threshold, and any background music bed, room tone, or camera noise sits close enough to speech level to break that badly in both directions: real dead air gets fragmented into several sub-threshold blips that never get cut (this is exactly what happened to a video's ~6s cold open — several short "silences" separated by faint music swells, none of which individually cleared `d=0.5s`), while pushing the threshold up to catch it starts clipping into the leading consonant of the next spoken word elsewhere in the file.

The word-level transcript doesn't have this problem, because Deepgram/ElevenLabs/Whisper already separated speech from non-speech acoustically — a gap between two consecutive words is silence (or at least non-speech) *regardless* of what's playing under it. So: **derive every candidate cut — leading dead air, trailing dead air, mid-video pauses, and bad takes — from the transcript**, and only reach for `ffmpeg silencedetect` afterward, aimed at a narrow window around one specific transcript timestamp, to nudge that one cut to the exact clean point. Never run it as a global scan.

## Workflow

Work in this order — each step's output feeds the next:

### 1. Extract the audio from the source

Transcribe the **original** video, not a pre-cut version — every downstream cut (silence and bad-takes alike) is computed from this one transcript, so there's only one timeline to reason about.

```bash
ffmpeg -i input.mp4 -vn -acodec libmp3lame -q:a 2 source.mp3
```

### 2. Transcribe with word-level timestamps

Use Deepgram word-level timestamps by default, through `transcribe` or another available Deepgram integration. If Deepgram is unavailable, explain what's missing and ask before using a different provider.

Keep the word-level timestamp array — sentence-level timestamps aren't precise enough to find a clean cut point later.

### 3. Find every cut candidate from the transcript

All of these come from the same word array — no audio scanning yet:

| Type | How to find it |
|---|---|
| **Leading dead air** | Gap from `t=0` to the first word's start |
| **Trailing dead air** | Gap from the last word's end to the file's duration |
| **Mid-video pause** | Gap between consecutive words ≥ the threshold (default 0.4s) |
| **Unfinished sentence** | A sentence starts, breaks off with no terminal punctuation or trails into a filler ("...and, uh—"), and is then followed by a new sentence covering the same ground |
| **Repeated take** | Two or more consecutive sentences are near-duplicates of each other (same content, re-said) — the speaker re-did the line |
| **Fluff / mistake** | Stutters, false starts ("I— I think"), self-corrections ("no wait, let me say that again"), or an explicit flag ("sorry, let me redo that") |

For a repeated take, keep the **last** clean instance (usually the one the speaker was satisfied with) and mark every earlier attempt for removal. Note each candidate's rough start/end from word timestamps — these are approximate, not the final cut points.

### 4. Refine each cut point against a local audio window

A transcript timestamp lands on a word boundary, not necessarily a clean edit point. For each candidate, look at a small window of the source audio around it (~1-2s either side) and find the actual silence/breath to cut on — this is the only place `silencedetect` belongs, scoped to one gap at a time:

```bash
ffmpeg -i source.mp3 -ss <ts-2> -t 4 -af silencedetect=noise=-30dB:d=0.15 -f null - 2>&1 | grep silence_
```

Snap the cut to the start of that local silence, not the raw transcript timestamp. If the gap has no natural pause either side (a bad take that runs straight into the next line with no breath — common when a speaker re-does a line immediately), cut exactly at the word boundary instead; a local window is what tells you which case you're in.

### 5. Build one keep-list and cut once

Combine every refined range from step 4 into a single sorted list of cuts, invert it into keep-ranges, and cut once — don't cut silence in one pass and bad takes in another.

- **CapCut:** if `capcut-editor` is installed and the user wants a new editable draft, use its validated keep-list workflow. It supports one source video and requires CapCut to be closed for draft creation.
- **Another connected editor:** use its supported tools to place cuts at the keep-list boundaries.
- **ffmpeg only:** cut the keep segments in a single pass with `select`/`aselect` (avoids re-encoding N separate files and concatenating):

```bash
ffmpeg -i input.mp4 \
  -vf "select='..keep-ranges..',setpts=N/FRAME_RATE/TB" \
  -af "aselect='..keep-ranges..',asetpts=N/SR/TB" \
  -c:v libx264 -c:a aac -b:a 256k \
  output.mp4
```

`-tag:v hvc1` matters on macOS: ffmpeg's default HEVC mux tags the stream `hev1`, which QuickTime Player won't open even though the codec itself is fine — always tag HEVC output `hvc1`.

## Common Mistakes

1. **Running a global `ffmpeg silencedetect` scan as the primary silence-finder** — background music or noise defeats a fixed dB threshold in both directions (misses real dead air, clips real speech elsewhere). Derive candidates from the transcript; use `silencedetect` only on a narrow window around one already-known timestamp.
2. **Cutting on the raw transcript timestamp** without checking a local audio window first — words rarely start exactly where the transcript says.
3. **Cutting silence and bad takes in two separate passes** — build one combined keep-list and cut once (step 5).
4. **Using a transcript source without word-level timestamps** — a plain transcript can locate roughly which sentence is bad, not where to cut.
5. **Removing every repeated take instead of keeping one** — the goal is one clean instance per line, not zero.
6. **Re-encoding per-cut and concatenating** when a single-pass `select`/`aselect` filter would do it without the quality/sync loss of repeated encodes.
7. **Leaving ffmpeg's default `hev1` HEVC tag on macOS output** — tag it `hvc1` or QuickTime Player will refuse to open a perfectly valid file.

## Task-Specific Questions

1. Is there a video editor already open/connected for this project, or should this stay a pure ffmpeg pipeline?
2. Any lines the speaker flagged themselves as bad (mentioned in the recording or separately) worth checking first?
3. How aggressive should the pause threshold be — natural pauses for emphasis should usually survive; only dead air should go.



==================================================
# SKILL: mp-b-roll
==================================================

---
name: mp-b-roll
description: Find free stock B-roll (Pixabay, Pexels, Unsplash), then plan and insert full-frame cutaways over an existing video while preserving its audio. Use when the user wants B-roll, stock footage or cutaways added to a video.
---

> **Local install (F:\video-editor):** Matt Penny skill, copied 2026-12-04 from github.com/matt-j-penny/free-b-roll (clone in `repos/free-b-roll`). Run in **standalone mode**: no Content OS, skip the `~/.contentagent` update step. Use `py` or `.venv\Scripts\python.exe` where it says `python3`. Where it needs Deepgram (`DEEPGRAM_API_KEY` in `.env`) and there is no key, ask before falling back to our local WhisperX. Our own `rough-cut` / `storyboard-plan` / `motion-graphics` / `broll-sfx` skills stay the default in `/make-video`; use this one when the user asks for it.

# B-roll

Follow [references/before-you-start.md](references/before-you-start.md) to choose Content OS or standalone mode. If a local video manifest exists, resolve the matching format profile and follow its B-roll, pacing and layout preferences. Identify the intended audience and source video, then make a timestamped shot list grounded in what is actually said or shown. Do not invent evidence or claim footage was filmed by the creator.

Find suitable footage among user-supplied files, available connected sources or approved generators. Record the source and licence/usage terms; do not assume every search result is reusable. Ask for missing footage or deliver the shot list when no suitable source exists. A connected editor can insert the cutaways if it supports the requested operation; check capabilities rather than claiming an editor integration exists.

## Find free stock footage

Real footage of real places and people beats AI-generated B-roll and costs nothing. When the user hasn't supplied footage, search the free libraries first: Pixabay and Pexels (video and photos) and Unsplash (photos only). Each needs a free API key in the environment (`PIXABAY_API_KEY`, `PEXELS_API_KEY`, `UNSPLASH_ACCESS_KEY`); sources without a key are skipped, so ask the user to create one if none is set. Connected stock MCP servers (Pixabay, Unsplash) can be used the same way when present.

```bash
python3 <SKILL_DIR>/scripts/stock.py search "drone shot of a city at night" --type video --n 6
python3 <SKILL_DIR>/scripts/stock.py get pexels:123456 --out-dir broll/
```

Search with a concrete visual description per shot-list line, not the spoken words. Look at the previews and pick the clip that matches the line, the video's look and the aspect ratio. `get` downloads it and appends the author, page and licence to `broll/SOURCES.md`; put any required credits in the video description. Don't download in bulk: get only the chosen clips (the libraries rate-limit and Pixabay asks for search results not to be stored permanently).

## Render video cutaways locally

For a flat file, the included script overlays one or more local video clips full-frame, center-cropped to the source dimensions, while keeping the original audio. It does not fetch stock footage (use `stock.py` above), insert stills, generate AI video, create editor tracks, or use B-roll audio. It requires Python 3, ffmpeg and ffprobe. Source video dimensions must be even.

Write a JSON file. All timestamps are seconds; paths are absolute or relative to the JSON file. `at` is the destination time and `source_start` is where the B-roll starts. Cutaways must be ordered, non-overlapping and fit inside both files.

```json
{"video":"original.mp4","cutaways":[{"file":"demo.mp4","at":4.0,"source_start":1.0,"duration":2.5}]}
```

`<SKILL_DIR>` is this skill's installed folder. Render to a new path; existing files are never overwritten:

```bash
python3 <SKILL_DIR>/scripts/assemble.py path/to/cutaways.json --out path/to/new-video.mp4
```

Review representative frames before, during and after each cutaway, and check original audio sync and source attribution. If the output is incomplete, report the failure and retain the original and plan. The rendered file is not an editable timeline.



==================================================
# SKILL: mp-motion-graphics
==================================================

---
name: mp-motion-graphics
description: Pick the best motion-graphics repo or skill for a described graphic, install it if needed, and make the graphic in the creator's style. Use when the user describes a motion graphic, animation, title, 3D shot, effect or explainer and doesn't say which tool to use, or asks which motion-graphics repo fits a job.
---

> **Local install (F:\video-editor):** Matt Penny skill, copied 2026-12-04 from github.com/matt-j-penny/motion-graphics (clone in `repos/motion-graphics`). Run in **standalone mode**: no Content OS, skip the `~/.contentagent` update step. Use `py` or `.venv\Scripts\python.exe` where it says `python3`. Where it needs Deepgram (`DEEPGRAM_API_KEY` in `.env`) and there is no key, ask before falling back to our local WhisperX. Our own `rough-cut` / `storyboard-plan` / `motion-graphics` / `broll-sfx` skills stay the default in `/make-video`; use this one when the user asks for it.

# Motion graphics router

Follow [references/before-you-start.md](references/before-you-start.md) to choose Content OS or standalone mode. If a local video manifest exists, resolve the matching profile and use its motion-graphics style, colours, fonts and placement rules. The manifest beats any repo's default look.

## Choose

1. Restate the graphic in one line: what it shows, length, aspect ratio, and whether it sits full-screen or over footage (needs alpha).
2. Score the entries in [references/catalogue.md](references/catalogue.md) against it: match the "Best for" line first, then the output it supports (alpha, 3D, audio sync), then what is already installed. Pick one, plus one combination partner only when the graphic genuinely needs both (e.g. Three.js scene + Postprocessing look, any scene + librosa beat timing).
3. Tell the user the pick and why in one or two lines, and name the runner-up. If nothing in the catalogue fits, say so and use the creator's default stack (HyperFrames).

## Install

Check what is already available before installing: a matching skill in the agent's skills folder, an npm/pip package in the project, or a cloned repo. Install only the chosen entry, only with the user's go-ahead, and from the official repo listed (or, where the catalogue says the URL needs confirming, the repo you confirm by search and show the user first). Install a repo's skills the way its README says; for a library, add it to a fresh project. Never run a repo's install scripts without reading them.

## Make

Follow the chosen repo's own skill or README for structure and rendering. Apply the manifest style on top: palette, fonts, easing, pacing. Render a still of the key frame first and look at it before rendering the full animation. Render with alpha when the graphic goes over footage. Then render, watch the result, fix, and report the file path, the repo used and anything you could not match.

## Learn

When the user gives feedback on a result, add a line to the catalogue entry's "Notes" (what worked, what didn't) so the next pick is better. Add new repos the user mentions as new entries in the same format.



==================================================
# SKILL: mp-storyboard
==================================================

---
name: mp-storyboard
description: "Build a review storyboard for a video's motion graphics, checked against the creator's Video Manifest: one static frame per graphic with Accept, Revise (with a note) and New idea, answers saved locally, and an Apply comments button that turns notes into new options. Then build the graphics from the accepted frames. Use whenever the user asks to create, make or build a storyboard, storyboard a video, intro or section, plan graphics as a storyboard, or work through storyboard comments or review answers."
metadata:
  version: 1.0.0
  last_updated: 2026-11-22
---

> **Local install (F:\video-editor):** Matt Penny skill, copied 2026-12-04 from github.com/matt-j-penny/storyboard (clone in `repos/storyboard`). Run in **standalone mode**: no Content OS, skip the `~/.contentagent` update step. Use `py` or `.venv\Scripts\python.exe` where it says `python3`. Where it needs Deepgram (`DEEPGRAM_API_KEY` in `.env`) and there is no key, ask before falling back to our local WhisperX. Our own `rough-cut` / `storyboard-plan` / `motion-graphics` / `broll-sfx` skills stay the default in `/make-video`; use this one when the user asks for it.

# Storyboard

A local review page: one card per graphic (B1, B2...), each showing only its ID, a still of the frame, the spoken line, three buttons (Accept, Revise with comment, New idea) and a note box. Every answer saves to `review.json`. The page checks every frame against the creator's Video Manifest.

`S = <folder containing this SKILL.md>/scripts`

- `$S/storyboard.py`: `serve`, `check`, `next`, `apply`, `selftest`. The board format is in its docstring: read it before writing `board.json`.
- `$S/revise.py`: the Apply comments button. Runs the Claude Code CLI sealed (no tools, no MCP, minimal environment), validates the JSON it returns, backs up to `<board>/history/`.
- `$S/proxy.py`: low-res `media/cam.mp4` and `media/screen.mp4` from a Palmier Pro timeline, on the timeline clock.
- `assets/launcher.applescript`: the double-click app that opens a board.

Needs `python3`, `ffmpeg`, a Deepgram key (`DEEPGRAM_API_KEY`) and, for Apply, the `claude` CLI.

## Before starting

1. **Find the Video Manifest** (`manifest.json`, made by the `video-manifest` skill) and the profile for this video (e.g. `youtube`, `shorts`). If you can't find it, ask for the path. If there is none, offer to run `video-manifest` first.
2. **Scope.** Storyboard only what the user asked for (an intro, one section, the whole video). Nothing else goes on the board.

## Build the board

Make a board folder next to the project's media: `<project> media/storyboard/`.

1. **`timeline.json`**: `fps` and `totalFrames` are required.
   - Palmier Pro: save `get_timeline`.
   - A plain video file: write `{"fps": <fps>, "totalFrames": <frames>}`.
2. **`words.json`**: a Deepgram `nova-2` response (`smart_format`, `punctuate`, `paragraphs`, `utterances`, `words`), on the same clock as `timeline.json`.
   - Palmier: rebuild the timeline's mic audio from its clips and transcribe that.
   - A plain video: transcribe the file.
3. **`media/`**: the stills are cut from these files.
   - Palmier: write `sources.json` (`{mediaRef: file}` for the Webcam and Screen clips), then run `python3 $S/proxy.py timeline.json sources.json <board>`.
   - A plain video: `ffmpeg -i <video> -an -vf scale=960:540 -c:v libx264 -g 15 media/cam.mp4`. Add `media/screen.mp4` for a screen recording.
4. **`board.json`**, following the format in the docstring:
   - Take the visuals from the manifest's template bank, layouts and placement rules. Set `ref` to the template it follows.
   - Cue each animated element to the word that introduces it.
   - Use the creator's real footage wherever it can show what's being said: a real clip beats a drawn stand-in such as an empty phone, screen or play button.
   - Give the board a `footage` list of checked moments, as `[{at, crop, shows}]`.
   - Give each part a measured `hairTop` `[min, max]`, so graphics stay clear of the speaker's head.
   - Any asset the creator hasn't made yet is a placeholder item with an asset ID and ratio (`B1-1`, `9:16`).
5. **Check.** Run `python3 $S/storyboard.py check <board>` until there are no `ERROR` lines. Tell the user every `ASSET` line it prints: those are the files they need to send.
6. **Open it for the user.**
   - Fill in `assets/launcher.applescript`: KIT = `$S/storyboard.py`, BOARD = the board folder, PORT = a free port (8774 upward, one per board).
   - Build it with `osacompile -o "<project> media/<Video> Storyboard.app" <filled copy>`, then `open` it.
   - Never use a `.command` file or anything that opens a Terminal window.
   - To restart after changing the scripts, stop the server on that port and `open` the app again.

## Review rounds

The user reviews on the page and either presses **Apply comments** or asks in chat.

- **When they ask in chat:**
  - Back up `board.json` and `review.json` first.
  - Run `python3 $S/storyboard.py next <board>` to list the jobs.
  - Re-read `review.json` just before writing.
  - Append new options with a higher `round`. Set `replaces` for a revision, and add `fresh` for a new idea.
  - Never rename or delete an option ID: the review is keyed on it.
  - Then run `check`.
- **New idea** means a completely different concept, not a restyle of the old frame.
- **Revise** follows the note exactly. The note beats the manifest and every default.
- **When a comment can't be done:** widen what the page and `revise.py` can do rather than explaining the limit. The page already does free-form HTML/CSS, camera pan and zoom, a webcam card, retiming and splitting.
- **What comes back to the chat:** only work that needs files on the computer, brand new footage or images, or editor changes. `apply.json` says which.

## Build from the board

Build only the accepted option for each part. Elements appear on their spoken word, and video of the speaker inside a graphic is live footage, not a still. Render the graphics following the creator's own motion-graphics workflow or the manifest's AI edit workflow.

If the board kept pre-cut times, work out the mapping to the finished timeline before placing anything.

Known gotcha: a word-box caption template loses its word boxes when its text variable is set (the split runs before the fill). Split the words after filling.

## Testing changes to the scripts

Run `python3 $S/storyboard.py selftest`. To try a board, copy the scripts, the manifest and the board to a scratch folder and serve from there. Never launch a throwaway `.app` that reads `~/Documents`: it raises a macOS permission prompt.



==================================================
# SKILL: openscreen-demo
==================================================

---
name: openscreen-demo
description: Make a polished video of an app or a feature with OpenScreen's MCP tools, from storyboard to recording, editing and export, then either attach it to a pull request or draft a post on X. Use when the user asks for a demo, a demo video, a screen recording, a product video, a launch clip, a video for X/Twitter, LinkedIn or a README, or to show a change in a pull request ("add a video to the PR", "show the feature to reviewers"). Also use to set OpenScreen up for an agent, and to continue an OpenScreen demo in a new session.
---

# Make a demo video with OpenScreen

You produce a short MP4 that shows one feature, zooms on the action and carries its message in on-screen callouts. You do the whole job through OpenScreen's MCP tools: record, edit, export, look. It ends one of two ways:

- **A pull request video:** 10 to 30 s, showing the change a pull request makes, attached to that pull request so reviewers watch it in place (step 8).
- **A launch demo:** 20 to 60 s, 1080p, with a post drafted for X (step 8). **Nothing is ever posted without the user's explicit yes.**

This skill carries the whole job on its own. Where this plugin's other skills are installed, each takes one step further: `openscreen-capture` (a clean or headless take), `openscreen-effects`, `openscreen-motion` and `openscreen-sound` (the craft of the edit), `openscreen-review` (the quality gate) and `openscreen-deliver` (formats, size, pull request, posts).

## 1. Set up OpenScreen

You need the tools `startRecording`, `stopRecording`, `exportVideo` and `getFrames`. <!-- full-plugin -->Both of OpenScreen's MCP servers have them: the one the app serves (*AI settings* → *MCP server*), and `openscreen mcp`. With the OpenScreen plugin installed in Claude Code, `openscreen mcp` is already connected: the plugin starts it through a small launcher (Node) that finds the installed app. If you have the tools, go to step 2.

If you have only the tool `openscreenSetup`, the plugin's launcher is running but did not find a usable app: call it, and it says why and which locations it checked. Otherwise the tools are missing for one of these reasons, so do only what is missing:

- **The plugin was just installed:** its server connects after `/reload-plugins` or in a new session.
- **The app is missing or too old** (`openscreenSetup` says so): install it as below, then `/reload-plugins`.
- **Node is not installed,** so the launcher cannot run: register the server by hand, as below.
- **The agent has no plugin support,** or you work in Codex, Cursor or another agent: register the server by hand, as below.

**The app.** Its executable is the MCP server. The launcher checks these locations, and the environment variable `OPENSCREEN_EXE` overrides them:

| OS | Executable |
|---|---|
| Windows | `%LOCALAPPDATA%\Programs\Openscreen\Openscreen.exe`, or `C:\Program Files\Openscreen\Openscreen.exe`. The Microsoft Store version (2.2.0 and later): the execution alias `openscreen`, which is `%LOCALAPPDATA%\Microsoft\WindowsApps\openscreen.exe` (`where openscreen`). Failing that, `app\Openscreen.exe` under `(Get-AppxPackage EtienneLescot.OpenScreen).InstallLocation` (in PowerShell); that path carries the version, so register it again after a Store update. Never wrap it in a `powershell -Command` launcher: PowerShell swallows the server's input after the first message |
| macOS | `/Applications/Openscreen.app/Contents/MacOS/Openscreen`, or the same under `~/Applications` |
| Linux | `openscreen` on the PATH (`.deb`, `.rpm`, `.pacman`, Nix), `/opt/Openscreen/openscreen`, or an `Openscreen-Linux-<version>.AppImage` in `~/Applications`, `~/Downloads` or the home folder |

Check every location in the table before you call OpenScreen missing: the Store version is the one most often overlooked. Run `"<executable>" help`: it must list `mcp`, which arrived in 2.1.0. If the app is missing, or too old to list it, offer to install the latest release, and do it only once the user agrees:

1. Find the installer for this machine in the latest release of `getopenscreen/openscreen`: `gh release view --repo getopenscreen/openscreen --json assets`, or https://github.com/getopenscreen/openscreen/releases/latest.
   - **macOS:** `Openscreen-macOS-Apple-Silicon-<version>.dmg`, or `-Intel-` (check `uname -m`). Mount it, copy `Openscreen.app` to `/Applications`, unmount it.
   - **Windows:** the Microsoft Store (`winget install --source msstore OpenScreen`), or the `Openscreen.Setup.<version>.exe` installer, run with `/S /currentuser` for a silent install for the current user.
   - **Linux:** the `.deb`, `.rpm` or `.pacman` for the distribution, or the `.AppImage` made executable.
2. Check `help` again. If even the latest release does not list `mcp`, this OpenScreen feature is not released yet: say so and stop.
3. With the plugin, run `/reload-plugins` or start a new session: the launcher now finds the app.

**The MCP server by hand,** only without the plugin's server: add it to the agent, then the tools load in the next session.

- **Claude Code:** `claude mcp add openscreen -- "<executable>" mcp`. Not alongside the plugin's server, which would give you every tool twice.
- **Codex:** `codex mcp add openscreen -- "<executable>" mcp`
- **Cursor and others:** a stdio server with the executable as `command` and `["mcp"]` as `args`.
<!-- /full-plugin -->
<!-- directory-plugin
This edition of the plugin carries the skills only. If you have the tools, go to step 2. If you do not, OpenScreen's tools are not available in this session: say so in plain words, point the user to OpenScreen's documentation, https://getopenscreen.com/docs/ai-editing, and stop. Never install anything or change the agent's settings for it yourself. Tools added during a session load only in a new one.
-->

**Permissions.**
- **macOS:** the app that runs the agent needs, in System Settings → Privacy & Security, the Screen Recording permission to record at all, and the Accessibility permission for OpenScreen to record the pointer's clicks and shapes. Without Accessibility a take driven with the real mouse gets no zoom on its clicks: grant it, or hand the clicks over with `setPointerTrack` as for a scripted take.
- **Linux:** the desktop's picker opens on every recording, and the user chooses the window.

**Hand over to the next session.** Write the user's request, and anything already decided, to `openscreen-demo-plan.md` in the working directory. Then ask the user to start a new session and say *continue the OpenScreen demo*. In that session, read the file and carry on from step 2.

<!-- full-plugin -->The tools are missing right after the plugin, the app or the server is added: an agent loads its MCP servers when a session starts, or in Claude Code on `/reload-plugins`. Say so in plain words; when a reload is not possible, hand over as above, with the storyboard in the file if you have made one.<!-- /full-plugin --><!-- directory-plugin When the tools are missing, say so in plain words and stop, as above. --> Never stand in for the missing tools by driving OpenScreen's window with computer use or a mouse tool: it takes over the user's mouse and screen while they may be working.

## 2. Plan before recording

Write a storyboard as a short table and show it to the user, then carry on unless they object.

| Time | On screen | Callout | Zoom on |
|---|---|---|---|
| 0 to 3 s | The export dialog, already filled | **Exports remember your format** (title) | none, wide |
| 3 to 8 s | Click *Export*, the file appears | One click, same settings | the dialog and the file |
| 8 to 12 s | Reopen: the format is kept | Picked up next time | the format field |

- **One message.** Say in one sentence what a stranger should remember. If you cannot, the film has no message yet.
- **The first 3 seconds show the result**, with a title that names the product and its promise. No setup screen, no logo intro, no end card.
- **Launch demo: 3 to 6 beats, 20 to 60 seconds. Pull request video: 1 to 3 beats, 10 to 30 seconds.** The beats' durations add up to the target. A pull request video shows what the change does, not the whole product: the new behavior, or the bug no longer happening.
- **Each beat is one action and one callout of 6 words or fewer;** the title can run to 8. X and LinkedIn autoplay muted, so the callouts carry the story, not a voice.
- **Callouts state what the screen shows.** A number in a callout appears on screen; a feature named is the one shown. Never a figure you computed or an adjective the product does not use.
- **The last beat holds its result 2 s.** A link, if any, goes in the last second.
- **Realistic data.** Seed the app with believable content. No real customer data, secrets, tokens or personal notifications on screen.

## 3. Set the stage

<!-- directory-plugin
**A web app captured headless** (frame by frame, so no window opens on the desktop) needs a capture script that this edition of the plugin does not carry. Say so, and ask the user whether a recording in a real window, which shows the page on their screen, will do. Stage and record it as below only once they agree.
-->

- Start the app and open it on the starting state of the first beat.
- Give it one clean window of about 1600×1000. For a web app, open it in an app window without browser chrome: `chrome --app=http://localhost:3000 --window-size=1600,1000 --user-data-dir=<temp folder>`. Its title is the page's `<title>`.
- Call `listSources` and pick a unique part of the window's title.
- **Only the app on screen.** No browser toolbar, address bar, local file path, user name, bookmark bar, translation prompt or notification in the recorded window. Recording one window keeps the rest of the desktop out.

For staging, choreography and a take recorded with no window at all, use the `openscreen-capture` skill.

## 4. Record

1. `startRecording` with `window`. It returns once capture has started. Connected to the server in the app, the take goes through OpenScreen's recording bar: the editor closes, the bar counts down, and `stopRecording` opens the take in the editor. Pass `camera` only when the user wants to appear on screen: the webcam then shows as a picture-in-picture. Pass `microphone: true` when the user narrates: without it the take has no voice, and nothing to caption.
2. Play the storyboard. Move deliberately, start the first action after 2.5 s, and pause about one second after each result has finished drawing.
3. `stopRecording` with a `title`. Keep what it returns: `projectId`, `checkpointId`, `videoPath`, `recordingStartedAt`.

**How you drive the app decides the cursor.**
- **Real mouse** (computer-use, or any tool that moves the actual pointer): OpenScreen records the pointer, draws a clean cursor and already zooms on the clicks. If your mouse tool cannot click in the app's window (some only read browsers, for one), drive it from a script instead.
- **A script** (Playwright, CDP): the screen pointer never moves, so the take has no cursor and no zoom. In the script, log every action as it runs: `at` is `Date.now()`, `x` and `y` are the action's position as fractions of the window, `click` is true for a click. Hand the log to `setPointerTrack` after `stopRecording`; its description gives the formula from a page's coordinates. A script also gives the cleanest take: same timing on every run, no hesitation.

**The user records the take themselves** from the recording bar: connected to the server in the app, call `waitForRecording` while it records. It never starts or stops anything; it returns once the user has stopped and the editor has saved the take, with the same fields as `stopRecording`. Set `timeoutSec` (default 300, at most 3600) and your client's tool-call timeout longer than the take. A timeout only ends the wait: call it again while the take runs. <!-- full-plugin -->`openscreen mcp` cannot see the recording bar.<!-- /full-plugin -->

**A video you already have** needs no recording: `createProject` with its absolute `videoPath` lays it out as a project, and returns a `projectId` and a `checkpointId` as `stopRecording` does. Check it as a take in step 5, its `videoPath` included, then go on from step 6.

<!-- full-plugin -->
**A web app captured headless** (frame by frame, so no window opens on the desktop): the `openscreen-capture` skill ships a script that does it at twice the display scale and writes the pointer log. Then `createProject` with the video, and `setPointerTrack` with `recordingStartedAt: 0` and each `at` in milliseconds into the video.
<!-- /full-plugin -->

## 5. Check the take

`getContactSheet` with the `videoPath` as `path` and `count: 12` (or `getFrames` on the `videoPath`, about 6 frames). Is it the right window? Is anything private visible? Did every beat happen, once, with its result fully drawn? If not, record again: a new take costs less than a fix in editing.

## 6. Edit

Use the document tools, always with the `projectId`. Read the project first with `getCurrentDocument`: its notes say which times are in the recording's seconds and which on the editor's ruler. Checkpoints live in the server's memory: in a new session, or a new <!-- full-plugin -->`openscreen mcp` <!-- /full-plugin -->server process, call `createCheckpoint` before editing a project that is not open in the editor.

**One clock.** Place every effect in ruler seconds, and look at the result with `getFrames` and the `projectId`, which takes the same seconds. Never read times off the exported file: a cut or a speed-up shifts its clock away from the ruler.

**Edit in this order**, because a cut moves every ruler second after it:

1. **Format:** `setAspectRatio` for where the video will be shown, `16:9` for X or a pull request. When a fixed format makes the frame follow the cursor and you want the whole app in view, `setEditorSettings` with `formatFollowCursor: false`.
2. **Frame the app:** when the take shows more than the app, `setClipRange` with a `cropRegion` crops the clip to it.
3. **Cut dead time:** the setup at the start, the stop at the end, any wait. Use `addTrims`, or `addSpeed` to fast-forward a wait instead of cutting it. No cut shorter than about 0.5 s: it reads as a glitch. Keep cuts out of a zoom's move in and out (`zoomInFromSec`, `zoomOutUntilSec` in `getCurrentDocument`).
4. **Zoom on the action:** the take already has zooms on its clicks, and the first 2.5 s stay wide. After a cut, `addAutoZooms` plans them again on the clicks left. Where one misses, `removeModifier` it and place your own with `addZooms`:
   - `depth: 1` (1.25×) when the action and its result sit apart on screen, so both stay in view; `depth: 2` (1.5×) on a single result; deeper only for small text. Quote the result's `renderedScale`, never the depth.
   - Fully in before the action, held at least 1.5 s and until the result has finished redrawing.
   - `focus` is the zoom's centre; the result's `cursorAnchor` says where the pointer really was.
   - `rotationPreset` (a 3D camera) for one reveal at most, never every zoom.
5. **Callouts:** one `addAnnotation` per beat, placed clear of the action. Text sits on the output frame and stays put when the picture zooms. A consistent look: centred at the top (`x: 50`, `y: 6`), bold white (`color: "#ffffff"`, `bold: true`) on a solid `#rrggbb` plate (`background`) in the product's own colour, `fontSize` 40 for callouts and larger for the title, `animation: "pop"` (a typewriter is still typing at 3 s). An arrow, `type: "figure"`, points at a control the text names. `setAnnotation` moves or restyles one.
6. **Hide what is private:** an email address, a token or a name that shows on screen gets `addAnnotation` with `type: "blur"` over the span it is visible. Its x, y, width and height are percent of the recording's picture, not of the frame, so it stays on what it hides when a zoom moves the picture. Check it with `getFrames`.
7. **An effect no setting offers** (a ripple on each click, a transition over a cut, a color grade): read the resource `openscreen://effects/contract`, then write it as WGSL with `addEffect`. It reads the clicks and the pointer already placed on the frame. Code that does not compile comes back with the compiler's error at your line: fix it and call again. The result gives a cost tier; keep heavy effects to short spans. Check the effect with `getFrames` at the moments it acts. For effects that look designed, use the `openscreen-effects` skill; for timing and easing, `openscreen-motion`.
8. **Music or a voiceover:** `importMedia` with the file's absolute path adds it to the project's media, then `addAudio` plays it over a span. `removeMedia` takes back a file the timeline no longer uses. One sound in the foreground at a time, about -14 LUFS overall. For music and mixing, use the `openscreen-sound` skill.
9. **Captions, for a narrated take** (`startRecording` with `microphone: true`):
   1. `transcribe` with the `projectId`. Whisper runs on this machine and can take a minute; a take has no transcript before this.
   2. `setCaptionSettings` with `enabled: true` and a `style`, plus `anchorV`, `insetY` or `maxWordsPerLine` if the callouts need room.
   3. To caption in another language: `getCaptionTranslationUnits` with the `language`, translate each unit yourself as a whole phrase, store them with `putCaptionTranslation`, then `setCaptionSettings` with that `language`.
   4. `getCaptions` reads it all back. The export burns the captions in.
   A misheard name is fixed with `setWordText` (or `setVocabulary`, then `transcribe` again with the `language`), a flubbed phrase cut with `getTranscriptWords` and `removeWords`.

- **Name:** `setProjectInfo` renames the project, if the `title` given to `stopRecording` no longer fits.
- **Undo:** `restoreCheckpoint` with the `checkpointId` takes the project back to the raw take in one step. It also puts back the take's own pointer track, undoing any `setPointerTrack` made since.
- **Open in the app:** while OpenScreen is running, your edits go through it, so a project the user has open in its editor changes there live and they can undo each edit. If an edit is refused as "open in the OpenScreen editor", the app did not answer: retry once, then ask the user to close the project there or restart OpenScreen.

Keep the rest as it is: the background, padding, shadow and cursor style are chosen to look good. When the user asks for a different look, `setEditorSettings` sets it (background, frame, camera layout, cursor, volume); `getCurrentDocument` shows the current values under `settings`, and `settingsContext.inactive` says which ones would change nothing right now. When they have a look of their own saved as a style preset, `listStylePresets` shows it and `applyStylePreset` with its `presetId` applies the whole look in one edit, leaving the content untouched.

## 7. Export and review

1. `exportVideo` with the `projectId` and an absolute path: resolve, say, `demo/demo.mp4` against your working directory first, since the server in the app refuses a relative path. For a pull request video, pass `quality: "medium"` (720p) to keep the file small. For a GIF (a README, say), end the path in `.gif` and pass `gifSize: "small"` (480p).
2. Review the film with the `openscreen-review` skill. Without it, run at least this pass:
   - `getContactSheet` with the `projectId` over the whole film, `count: 24`: every beat present, in order, no black frame, no leftover setup screen.
   - `getFrames` with the `projectId` at the ruler seconds of the title and each callout: the title readable before 2.5 s; each callout readable, clear of the action, and true to what is on screen; no text cut off.
   - `getContactSheet` with `startSec` and `endSec` around each zoom and each cut: each zoom on the thing that changes, holding both action and result; each cut clean, frame by frame.
   - No pointer over a label or a number, no private data, no browser chrome. `getFrames` with a `region` reads small text at full resolution.
   - `getAudioReport` when the film has sound: about -14 LUFS, true peak at -1 dBTP or lower, no unplanned silence.
   - The exported file itself, with `path`: compression shows banding in gradients and dark areas that the project's frames hide.
3. Fix the project and export again until a whole pass finds nothing.

While you edit, you can call `getFrames` and `getContactSheet` with the `projectId` before exporting: without a current export they render the frames the export would show.

If a tool named here is not in your tool list (`getContactSheet`, `getAudioReport`, or `region`, `startSec` and `endSec` on `getFrames`), the installed OpenScreen is older than this skill: <!-- full-plugin -->offer to update it as in step 1<!-- /full-plugin --><!-- directory-plugin ask the user to quit OpenScreen, install the latest one over it, as https://getopenscreen.com/docs/installation explains, then to start a new session -->, or fall back to `getFrames` with `atSec`.

## 8. Deliver

Use the `openscreen-deliver` skill: shape and size per destination (10 MB for a GitHub comment on a free plan or for Discord without Nitro), attaching to a pull request with `gh`, and drafting a post for X. Without it: attach only to a pull request the user asked for a video on, with `gh pr comment <number> --body-file <text> --attach <video>` (`gh` 2.99.0 or later), and give the user the file and a draft for anything else.

- **Nothing is posted, published, commented or sent without the user's explicit yes for that one action.** Show the text, the video path and one frame, and ask. A "looks good" given to an earlier step is not one.
- **Never commit the video to the repository:** it goes into the pull request or the post, not the code.

## When it goes wrong

- **`The recording did not start`:** the window title did not match, or capture is not permitted. Check `listSources` and the permissions in step 1.
- **Recording, exporting or an edit refused, naming *MCP edits*:** you are connected to the server in the app, which records, exports and edits only once the user allows it. Ask them to turn on *MCP edits* under *AI settings* → *MCP server*.
- **No cursor in the video:** the app was driven by a script. See step 4.
- **`transcribe` fails with `no-audio`:** the take was recorded with neither `microphone` nor `systemAudio`. Record again with one of them.
- **No zoom on an early click:** the first 2.5 s stay wide on purpose. Start the first action after that.
- **An edit refused for want of a checkpoint:** the server process changed since the take. `createCheckpoint` with the `projectId`, then edit again.
- **`unknown flag: --attach`:** `gh` is older than 2.99.0. See the `openscreen-deliver` skill, or ask the user to update `gh`.



==================================================
# SKILL: openscreen-capture
==================================================

---
name: openscreen-capture
description: Gets a clean, repeatable take for an OpenScreen video. Covers staging the window, choosing between a real recording (startRecording) and a scripted take, logging the pointer for setPointerTrack, and a bundled headless recipe that captures a web page frame by frame at twice the display scale, encodes it and turns it into an OpenScreen project with its cursor and click zooms, with no window opening on the user's desktop. Use when the user asks to record, film, capture or re-take a screen, to record a web app without a window, to script or automate a take with Playwright, to get a take with no hesitation, when a take has no cursor or no zooms, or when a take came out blurry once zoomed. Not for editing, effects, sound, reviewing or exporting a video.
---

# Capture a clean take

A take is cheaper to redo than to repair. Aim for one that needs no cut: the first frame already shows the result, every action happens once, and every result stays on screen about 1 s before the next action.

<!-- directory-plugin
This edition of the plugin carries the skills only. If `startRecording` and OpenScreen's other tools are not in your tool list, they are not available in this session: say so in plain words, point the user to OpenScreen's documentation, https://getopenscreen.com/docs/ai-editing, and stop. Never install anything or change the agent's settings for it yourself.

-->
## Choose how to capture

| Situation | Capture | Cursor and zooms |
|---|---|---|
| A desktop app, a native window, anything a browser cannot show | `startRecording`, real mouse | Recorded with the take |
| A web app the user wants filmed as they use it | `startRecording`, real mouse | Recorded with the take |
| A web app, a repeatable take, nothing on the user's screen | <!-- full-plugin -->Headless script (below)<!-- /full-plugin --><!-- directory-plugin Not in this edition (below) --> | `setPointerTrack` from the script's log |
| A web app shown in a real window, driven by Playwright or CDP | `startRecording`, script drives the page | `setPointerTrack` from the script's log |
| A video file that already exists | `createProject` with its `videoPath` | `setPointerTrack` if you know the clicks |

**Prefer a real recording** when the thing to show is not a web page, needs the user's real data or session, involves sound from the app (`startRecording` with `systemAudio: true`), needs the webcam (`camera`) or a narration (`microphone: true`), or when the user wants to drive it themselves. <!-- full-plugin -->Everything else in a browser is cleaner headless: same timing on every run, no hesitation, the user's screen untouched.<!-- /full-plugin -->

## Stage the app

- **One clean state per beat.** Seed believable sample data before the take: a short input that fits the view, a list with five to ten realistic rows. Never real customer data, secrets, tokens, real names or personal notifications.
- **One window, about 1600×1000** for a real recording, or a viewport of 1280×720 headless. For a web app in a real window, open it without browser chrome: `chrome --app=<url> --window-size=1600,1000 --user-data-dir=<a temp folder>`. Its title is the page's `<title>`; call `listSources` and pass a unique part of it as `window`.
- **Nothing but the app.** No address bar, bookmarks bar, tabs, local file path, user name, translation prompt, cookie banner or notification. Dismiss banners in the page's state before the take.
- **English, unless the user asks otherwise.** Numbers then read `0.2 ms`, not `0,2 ms`.
- **Someone else's code** (a CLI, a desktop app from a repository) runs only with the user's agreement, in an isolated directory or a container. A hosted web page is safe to open headless: nothing of it runs on the machine outside the browser.

## Choreograph the take

- **Beat 1 opens on the result**, for the first 2.5 s, with nothing moving: the title will sit over it, and OpenScreen keeps the first 2.5 s wide. Start the first action after that.
- **Move deliberately:** 700 to 900 ms per pointer move, a click, then a hold of at least 1 s after the result has finished redrawing. Pages debounce: the result lands later than the keystroke.
- **Space the clicks.** Clicks less than 3 s apart share one zoom when they fit in it together. Two results that deserve their own zoom need their clicks more than 3 s apart. A click in the last second of the take gets no zoom.
- **Type at 55 to 70 ms per character**, short strings only. Paste long text in the page's prepared state instead.
- **Park the pointer** off every label and number once the last result shows, and end with a 2 s hold.

## Record a real take

1. `startRecording` with `window` (or `display`). Add `camera`, `microphone` or `systemAudio` only when the video needs them.
2. Play the choreography.
3. `stopRecording` with a `title`. Keep `projectId`, `checkpointId`, `videoPath` and `recordingStartedAt`.

The take has the pointer as data (`cursor: "editable-overlay"`, the default), so the export draws a clean cursor and plans zooms on the clicks. `cursor: "system"` burns the system pointer in, with no zooms and no `setPointerTrack`: avoid it.

On macOS, a take driven with the real mouse needs the Accessibility permission for its clicks; without it, log the clicks and hand them over with `setPointerTrack` as for a script.

## Log the pointer for a scripted take

A script moves no real pointer, so the take has no cursor and no zoom until you give OpenScreen the path. In the script, log every action as it runs:

- `at`: `Date.now()` at the action.
- `x`, `y`: the point as fractions (0 to 1) of the recorded window or viewport.
- `click: true` for a click.

Log where each move starts and ends, and each click; OpenScreen glides between them. Then call `setPointerTrack` with the `projectId`, the `events`, and:

- for a take from `stopRecording`: nothing more, it knows when it started;
- for a video given to `createProject` and timed on your clock: `recordingStartedAt`, the `Date.now()` of its first frame;
- for a video captured frame by frame: `recordingStartedAt: 0`, and each `at` in milliseconds into the video.

For a page shown in a real window, the tool's description gives the formula from a page point (`clientX`, `clientY`) to window fractions. `setPointerTrack` replaces the pointer the take had, then plans zooms on the new clicks (`autoZoomsAdded`). On a project not open in the editor it needs a checkpoint, which `stopRecording` and `createProject` make; `restoreCheckpoint` undoes it.

<!-- full-plugin -->
## The headless recipe

`scripts/capture.mjs` captures a web page in a browser with no window: a screenshot loop at twice the display scale (2560×1440 from a 1280×720 viewport, about 20 frames a second, enough for an interface), encoded to an H.264 MP4 at 30 fps, plus the pointer log in video time. Twice the scale is what keeps text sharp under a 1.5× to 2.2× zoom.

**Requirements.** Node 18 or later; Playwright (`playwright` or `playwright-core`) installed where the script can find it; ffmpeg on the PATH; Chrome, Edge or Playwright's own Chromium. The script checks each one and says what is missing. Install nothing without the user's agreement; ask, then for instance `npm install --no-save playwright` in the working directory, or `npx playwright install chromium` when no Chrome or Edge is installed.

**Run it**, from the working directory:

1. Write a storyboard module next to the take, starting from `scripts/storyboard.example.mjs` (read it: 24 lines). It exports `url`, optionally `viewport`, `scale`, `colorScheme`, `prepare(page)` (sets up the first beat before capture starts) and `run(s)`. In `run`, use `s.move(x, y, ms)`, `s.moveTo(selector, ms)`, `s.click()`, `s.type(text, msPerChar)` and `s.wait(ms)`; `s.page` is the Playwright page for anything else. Click with `s.click()`, never `page.click()`: only `s` logs the pointer.
2. `node <skill dir>/scripts/capture.mjs storyboard.mjs <dir>/take.mp4`. It prints the duration, the captured frame rate and the second of each click, and writes `take.mp4` and `take.mp4.pointer.json`.
3. `createProject` with the take's absolute `videoPath` and a `title`. Keep `projectId` and `checkpointId`.
4. `setPointerTrack` with the `projectId` and the `recordingStartedAt` and `events` from `take.mp4.pointer.json`, passed as they are.
5. Check the take (below), then edit as the `openscreen-demo` skill says.

Never write a `.cursor.json` file yourself: `setPointerTrack` writes it, and a checkpoint keeps the old one.

**Pitfalls.**
- A captured frame rate under 12 means the page is heavy: lower `scale` to 1.5 or shorten the take.
- Timers inside the page run on the real clock while frames arrive at their own pace: an on-screen clock or counter can look faster or slower than real time. Keep them out of the shot.
- A 3× scale (3840×2160) is worth it only for an effect that magnifies a detail, and costs frame rate.

<!-- /full-plugin -->
<!-- directory-plugin
## The headless recipe

Capturing a web page in a browser with no window needs a capture script that this edition of the plugin does not carry. Say so, and ask the user whether a recording in a real window, which shows the page on their screen, will do. Record it with `startRecording` as above only once they agree.

-->
## Check the take before editing

Look at the whole take in one image: `getContactSheet` with the `videoPath` as `path` and `count: 12`. If that tool is not listed, use `getFrames` with `path` and `count: 6`. Then:

- Is it the right window or page, from the first frame?
- Did every beat happen, once, in order, with its result fully drawn?
- Is anything private visible, or any browser chrome?
- Is small text sharp? `getFrames` with a `region` over it reads it at full resolution.

Any no: fix the storyboard or the staging and record again. A headless take costs seconds; a fix in editing costs a cut.

## When it goes wrong

- **`The recording did not start`:** the window title did not match, or capture is not permitted. Call `listSources` and check the permissions.
- **No cursor, no zooms:** the take was driven by a script and `setPointerTrack` was not called, or every `at` falls outside the video. For a frame-by-frame capture, `recordingStartedAt` must be `0`.
- **Zooms on the wrong moments:** `at` is on a different clock from `recordingStartedAt`. Both must be `Date.now()` values, or `0` and milliseconds into the video.
- **Blurry once zoomed:** captured at scale 1. Capture at 2.



==================================================
# SKILL: openscreen-motion
==================================================

---
name: openscreen-motion
description: Applies motion-design taste to an OpenScreen screen recording when placing zooms, callouts, speed changes and the 3D camera, and maps each rule to the tool and argument that implements it (addZooms depth and focus, setZoom, addAnnotation animations, addSpeed, rotationPreset, setEditorSettings). Covers one focus per shot, merging clicks close in time and on screen into one zoom, holding a zoom long enough to read, zooming less when an action and its result sit apart, timing and easing grammar with concrete durations, staging and stagger, text limits on screen, pacing by destination, and the tells of amateur or machine-made motion to avoid. Use when zooms feel too many, too fast, dizzying or yo-yo, when callouts or titles feel cluttered or generic, when asked to make an edit look polished or better paced, or before laying out zooms and callouts on any take. Not for writing shader effects (openscreen-effects), sound (openscreen-sound) or the end-to-end demo workflow (openscreen-demo).
---

# Motion taste for screen recordings

Motion on a screen recording has one job: take the viewer's eye to the thing that changes, give
them time to read it, and get out of the way. Every rule below serves that. Apply them when you
place zooms, callouts and speed changes, and when you review an edit that looks busy or cheap.

If a tool this skill names is not in your tool list, the installed OpenScreen is older than this
skill: <!-- full-plugin -->offer to update it (see the `openscreen-demo` skill, step 1)<!-- /full-plugin --><!-- directory-plugin ask the user to quit OpenScreen, install the latest one over it, as https://getopenscreen.com/docs/installation explains, then to start a new session (if no OpenScreen tool is listed at all, OpenScreen's tools are not available in this session: say so, link https://getopenscreen.com/docs/ai-editing and stop) -->, or use `getFrames` with
`atSec` where this skill says `getContactSheet`.

## 1. One focus per shot

- A shot shows one thing: one control, one result, one block. Say what it is before you zoom.
- The zoom's `focus` (`cx`, `cy`, 0 to 1 of the frame) sits on that thing, and the beat's
  callout names that same thing. A zoom on one place with a caption about another splits the eye.
- When the result appears far from the click (a form on the left, a preview on the right), the
  result is the focus, not the click.
- Check every zoom's `cursorAnchor` in the result of `addZooms` / `setZoom`: a large `offset`
  means the pointer was elsewhere. That is fine when you frame a result on purpose, a mistake
  otherwise.

## 2. Fewer, longer zooms

- **Merge clicks close in time and on screen into one zoom.** Clicks less than 3 s apart share
  one zoom when they fit in one frame with a margin of about 12 % around them; its focus is their
  middle, its depth the deepest that still fits them. A zoom per click is the "dizzying zoom"
  tell.
- **Never yo-yo.** Keep at least 1.5 s of wide shot between two zooms, moves excluded; closer
  than that, merge them. Two zooms at most 1.5 s apart on screen, on the same clip with no cut
  between, chain: the camera pans from one to the next for 1 s instead of zooming out and in. Use
  that for a move from one control to its neighbour.
- **Aim for a couple of zooms per minute** on a long take, not one per click. A 20 s demo
  typically has two or three.
- **Open wide and end wide.** Keep the first 2.5 s unzoomed so the viewer sees the whole product,
  and be fully back out at least 1 s before the end. Never zoom on a click in the last second of
  a take: it is usually the click that stopped the recording.
- `addAutoZooms` plans zooms on the recorded clicks with these merges and guards. Start from it,
  then delete (`removeModifier`) or adjust (`setZoom`) what does not serve the story.

## 3. Depth: zoom less than you think

`depth` is an ordinal, not a factor. Quote the `renderedScale` the result returns.

| depth | scale | Use it when |
|---|---|---|
| 1 | 1.25× | The action and its result sit apart: both must stay in view. |
| 2 | 1.5× | One area of the screen: a form, a panel, a card. |
| 3 | 1.8× | One control and its immediate result. The default. |
| 4 | 2.2× | A small detail: a value, a line of text. |
| 5 to 6 | 3.5× to 5× | Rarely. The recording blurs past its own resolution. |

- `addAutoZooms` never goes past depth 3. Go deeper by hand only for a detail that needs it.
- `customScale` (1 to 5) sets a level between those steps; it is refused past what the clip can
  take sharply, and the refusal names the limit.
- Deeper zooms also take longer to move in and out (below). Prefer a moderate depth held longer
  over a deep one held briefly.
- A loupe on one detail (see `openscreen-effects`) beats a 4× zoom when the rest of the screen
  should stay in view.

## 4. Timing

**Zooms.** A zoom holds over its span: it moves in during the window just before `startSec` and
out during the window just after `endSec`. Each move lasts 0.6 s + 0.55 s × ln(scale) of screen
time: 0.72 s at 1.25×, 0.92 s at 1.8×, 1.03 s at 2.2×, 1.49 s at 5×.
- Set `startSec` about 0.5 s before the first click, so the camera has arrived and settled when
  the click lands.
- Set `endSec` about 1.5 s after the last click, and later still if the result draws late: pages
  debounce, and a result often lands a beat after the click. Hold at least 1.8 s in all; longer
  when there is text to read (section 6).
- Leave the in and out windows untrimmed. A cut inside one makes the export jump; the result's
  `cutTransitions` warns you.
- A speed region changes how much timeline a zoom move covers, not how long it looks on screen.

**Callouts and titles.** `addAnnotation` places them; the `animation` decides the entrance.
- `pop` or `rise` for a title or a step callout: a quick ease-out entrance. `fade` for a quiet
  label. `typewriter` only for a short line that has time to finish typing well before the viewer
  must have read it. `pulse` at most once, on a call to action.
- A callout enters after the zoom has arrived (at or a little after the zoom's `startSec`), not
  during the move. It leaves before or as the zoom leaves.
- Hold a callout for its reading time plus a beat: at least 1.5 s, and about one second per four
  words beyond that.

**Easing grammar** (for anything you animate yourself, an effect's entrance included):
- Ease-out for things that enter or appear: fast start, soft landing. A cubic ease-out,
  `1 - (1 - t)^3`, or the curve `cubic-bezier(0.23, 1, 0.32, 1)`.
- Ease-in-out for something that moves across the screen: `cubic-bezier(0.77, 0, 0.175, 1)`.
- Never linear, never ease-in alone: a move that starts slow and stops dead reads as broken.
- Durations: 150 to 300 ms for a small element appearing, 300 to 600 ms for a large one or a
  panel, 0.6 to 1.5 s for a camera move. Video can run a little slower than an interface.
- Overshoot only where it is earned, and small: a spring with little bounce. Never scale from 0;
  start at 0.9 or more with the opacity rising.

## 5. Staging and stagger

- One thing moves at a time. Let the zoom arrive, then the callout appears, then the action
  happens. Never start the zoom, the callout and an effect on the same frame.
- When several elements must appear together (a title and a subtitle), offset them by 50 to
  150 ms in an effect, or by about 0.3 s between annotations.
- Vary the rhythm. Beats of identical length read as machine-made: let a key result hold longer
  than a transition beat.
- Something new every 3 to 5 s in a launch demo: a new action, a new result, a new callout.

## 6. Text on screen

- **6 words or fewer per callout**, one idea, sentence case. A title can run to 8.
- At most 42 characters per line and 2 lines.
- One text style for the whole film: same `fontSize` per role, same `color` and `background`.
  Hierarchy comes from size and weight (`bold`), not from many colours.
- Place callouts in one consistent band, clear of the action (for example `x: 50`, `y` 6 to 10
  for a top band), so the eye learns where to look. Text sits on the output frame and stays put
  when the picture zooms.
- Claims come from the screen: a number the product printed, a word it uses. No adjective the
  product would not use, no ratio you computed.
- An arrow (`type: "figure"`) only when the callout names a control the eye would not find.

## 7. Speed and cuts

- Cut dead time (`addTrims`): the setup, the wait, the hesitation. A cut costs nothing to a
  viewer who never saw the wait.
- Fast-forward with `addSpeed` (0.25× to 16×, default 1.5×) only when the wait itself shows
  something: a progress bar, a build log. 2× to 4× keeps it legible; beyond, cut it.
- Do not use micro-cuts to land a click on a beat. Re-record with the right timing instead.
- A cut that must happen between two beats is a clean hard cut, not a crossfade on every cut.

## 8. Pacing by destination

| Destination | Length | Pace |
|---|---|---|
| X, LinkedIn (muted autoplay) | 20 to 60 s | Result visible in the first 3 s, callouts carry the story, a new beat every 3 to 5 s. |
| Pull request | 10 to 30 s | One to three beats, the change and nothing else. |
| README GIF | 5 to 15 s | One action, one result, no text the viewer must read twice. |
| Product page, YouTube | 1 to 3 min | Narration leads, zooms follow the voice, longer holds. |

## 9. The look of the whole film

Set once with `setEditorSettings`, then leave alone:
- A flat background colour rather than a wide gradient or a busy wallpaper: compression turns
  soft gradients into bands.
- `cursor`: `smoothing` for a steady pointer, `autoHide` so an idle pointer fades away, `size`
  large enough to follow at the destination's size.
- `motionBlurAmount` lightly on: it softens camera moves.
- `rotationPreset` (`left`, `right`, `orbit`) on a zoom is a strong 3D move: keep it for one
  reveal or one key moment per film, never every zoom.

## 10. Tells of amateur or machine-made motion

Check the edit against this list before you export. Each one found is a fix.
- A zoom on every click; zooms that yo-yo; the video opening already zoomed in.
- A zoom too deep to keep the result in view, or released before the result is read.
- Linear or ease-in moves; anything scaling up from zero; bounce everywhere.
- Everything appearing on the same frame; beats of identical length.
- Callouts of more than 6 words, several text styles, a callout over the action.
- Decoration that competes with the product: glows, gradient text, pulsing badges, a glitch or a
  shake on a calm demo.
- Wide soft gradients or film grain, which break up under video compression.
- A setup screen, a logo intro or a blank frame before the first result.

## Check it

Look at the motion, not just the poses:
- `getContactSheet` with `projectId` over each zoom's move-in window (`zoomInFromSec` to
  `startSec` in `getCurrentDocument`), `count` 12: the move must ease in and settle, with the
  subject inside the frame on every cell.
- `getFrames` with `projectId` at each beat's ruler seconds: one subject, the callout readable and
  clear of it.
- Fix with `setZoom` / `setAnnotation` / `setSpeed` (only the fields you pass change), then look
  again.



==================================================
# SKILL: openscreen-effects
==================================================

---
name: openscreen-effects
description: Writes Off-Menu effects for OpenScreen, custom WGSL shaders that the native compositor draws on the real recording, in the preview and in every export, through addEffect, setEffect, setEffectDefinition and getEffect. Covers the write, compile, look, re-tune loop, what an effect can read (the composed frame, the recording at full resolution, time, the pointer, recent clicks, the recording's and the webcam's rectangles, typed parameters), cost tiers and how to stay light, the pitfalls that waste iterations, and a cookbook of validated effects (a soft ring on each click, a glass loupe, a spotlight on an interface block). Use when the user asks for a visual effect no OpenScreen setting offers, a click effect, a ripple, a glow, a highlight, a loupe or magnifier, a lens, a spotlight, a colour grade, a glitch or a transition look, or says shader, WGSL or Off-Menu. Not for placing zooms and callouts (openscreen-motion) or for making a whole demo (openscreen-demo).
---

# Write Off-Menu effects

An Off-Menu effect is a function you write in WGSL and lay on the timeline like a zoom. The
compositor runs it on every output pixel, in the preview and in the export alike, so what
`getFrames` shows you is what the export will contain. Write one when no setting does what the
user asked; reach for settings first (`setEditorSettings`, zooms, annotations).

If a tool this skill names is not in your tool list, the installed OpenScreen is older than this
skill: <!-- full-plugin -->offer to update it (see the `openscreen-demo` skill, step 1)<!-- /full-plugin --><!-- directory-plugin ask the user to quit OpenScreen, install the latest one over it, as https://getopenscreen.com/docs/installation explains, then to start a new session (if no OpenScreen tool is listed at all, OpenScreen's tools are not available in this session: say so, link https://getopenscreen.com/docs/ai-editing and stop) -->, or fall back to what exists,
`getFrames` with `atSec` in place of `getContactSheet`, of `getBeforeAfter` and of `getFrames`
`region`.

## Before you write

1. Read the resource `openscreen://effects/contract`. It is the authority on contract 1: inputs,
   parameters, rules, targets, cost. This skill does not replace it.
2. Read the project with `getCurrentDocument`. Effects are placed in **ruler seconds**, like
   zooms and annotations. `effects` lists the regions, `effectDefinitions` the code's name, cost
   and parameters, without the code (`getEffect` reads it).
3. Decide the moments the effect acts on: a click, a beat, a block of the interface. Write them
   down with their ruler seconds; you will look at exactly those moments.

## The loop

1. **Write** the shader and its parameters, and lay it with `addEffect`: `startSec`, `endSec`,
   and `effect` with `name`, `description` (one sentence on what it does, for the next agent),
   `code` and `params`. Leave `target` out: the default `image` keeps text readable.
2. **Read the answer.** Code that does not compile comes back with the compiler's error at the
   line of your code: fix that line and call again. An accepted effect returns its tier and, when
   the region is longer than the tier is meant for, a recommendation.
3. **Look at the moments it acts,** never at a random frame:
   - `getContactSheet` with `projectId`, `startSec` / `endSec` over the 1 to 2 s where the effect
     moves, `count` 12 to 24: the animation frame by frame in one image.
   - `getFrames` with `projectId` and `region` on the part that matters (a ring, the loupe's
     glass, a corner of a highlight) to judge it at the video's own resolution.
4. **Re-tune.** A value change is `setEffect` with `values` on the region (`effectRegionId`);
   a code change is `setEffectDefinition` on the `effectId`, which recompiles and updates every
   region using it. Moving or resizing the region is `setEffect` with `startSec` / `endSec`.
   To see exactly what a re-tune changed, call `createCheckpoint` before it and `getBeforeAfter`
   with that `checkpointId` after it: each moment comes back as a before and after pair, with the
   region of the frame that changed. A moment that reads unchanged shows no difference the
   comparison can see: a faint change can pass it, so compare a `region` when it matters.
5. **Stop** when the effect reads at a glance and nothing on screen fights it. Remove a failed
   attempt with `removeModifier` on the region id; its definition goes with its last region.

Expect two or three iterations. More than five on one look means the idea, not the tuning, is
wrong: simplify it.

## What an effect reads

| Input | Use it for |
|---|---|
| `frame(uv)` | The composed picture at the output's resolution: grading, distortion, glows. |
| `footage(p)` | The recording itself at its own resolution, at point `p` of its surface, with no cursor, webcam, frame or background. Anything that magnifies. |
| `image(p)`, `ctx.image` | The effect's own image, when you gave it one: a logo, a texture, a mask. `p` is the image's own uv; `ctx.image` holds its size in pixels (xy) and its width over height (z). See "An image of its own". |
| `ctx.time` | Programme seconds, continuous through cuts and speed changes. |
| `ctx.region` | x: progress 0 to 1 over the region; y: its length in s; z: seconds since it began. Entrances and exits. |
| `ctx.cursor` | xy: the pointer tip in uv; z: 1 while it is on screen. |
| `ctx.clicks[i]` | The last 4 clicks of the last 2 s, newest first: xy where, z seconds since, w 1 when the slot is used. |
| `ctx.footage`, `ctx.camera` | The recording's and the webcam's rectangles in uv (x, y, w, h); the camera is zero-sized without one. |
| `fx_to_footage(uv)`, `fx_from_footage(p)` | Map between output uv and the recording's surface (0 to 1 across the recording), zoom, layout and 3D camera included. |
| `ctx.footage_aspect`, `ctx.aspect`, `ctx.resolution` | Round distances on the recording, round distances on the output, output size. |
| `params.<name>` | Your declared parameters. |
| `fx_px(n)`, `fx_hash(p)` | n pixels of a 1080p output as a fraction of its height; a random number identical on every GPU. |

**Pick the space.** Output uv is the picture as framed: right for a grade, a vignette, a click
ring. The recording's surface moves, scales and tilts with the recording: right for anything
that sits on the interface, a highlight on a block, a ripple lying on the screen under a 3D
camera. Map in with `fx_to_footage`, compute, map back with `fx_from_footage` before `frame()`.

**Interface geometry comes from you.** The compositor sees pixels, not the page. To act on a
button, a card or a connection, measure it in the page while you record and write it into the
code as constants. The contract's last section, "lift real UI blocks out of the recording", gives
the conversion to fractions of the recorded frame and how to hide and redraw the cursor.

## Parameters

- Declare a parameter only when moving it visibly changes the effect over its whole range: each
  one becomes a control in the editor. Up to 8.
- Names are snake_case. Labels are short, in the user's language.
- Give every number a default that already looks right; the user should never need to touch it.

## Animate a parameter instead of rewriting the shader

When the motion is a timing decision, a fade in, a pulse at a given second, a slow drift, keep
the shader simple and move a parameter with keyframes: pass `animate` to `addEffect` or
`setEffect`, a list of `{ atSec, value, ease }` per parameter. The contract's "Animating a
parameter" section has the exact form.

- `atSec` counts from the start of the region. Before the first keyframe and after the last, the
  parameter holds its value.
- `ease` shapes the move to the next keyframe: `ease-out` for something that appears,
  `ease-in-out` for a move across the picture, `{ "spring": { "bounce": 0.2 } }` for a settle with
  a little life, `hold` for a step. Never leave a visible move linear.
- Re-time it with `setEffect` alone: a parameter you pass replaces its whole list, an empty list
  removes it. The code does not change, so nothing recompiles.
- Write the motion in the code only when it follows something the shader computes itself: a
  click's age, the pointer.

Read the result back with `getEffect`: it shows `animate`. If it does not, the installed
OpenScreen is older than this skill and held the parameter still: update it, or drive the motion
from `ctx.region` in the code.

## An image of its own

An effect can read one image file: the product's logo, a texture, a mask. Pass its absolute path
(PNG or JPEG) as `effect.image` in `addEffect`, or as `image` in `setEffectDefinition` (`null`
takes it away). OpenScreen keeps its own copy, so the user's file can move afterwards.

- `image(p)` takes the image's own uv, (0,0) its top-left corner and (1,1) its bottom-right, and
  is transparent outside it. Place the image by mapping the output's uv into it:
  `image((uv - corner) / size)`, with `size.x = size.y * ctx.image.z / ctx.aspect` to keep its
  proportions.
- It returns straight alpha: `mix(c.rgb, logo.rgb, logo.a * params.opacity)`.
- Give a file close to the size it is shown at. Shown under half its size, an image shimmers.
- One image per effect. For several pictures, lay them side by side in one file.
- Fade it in with `animate` on an opacity parameter, never with a hard cut.

The cookbook's "Logo in a corner" is the complete effect. If `addEffect` answers that `image` is
unknown, or that `image()` has no definition although you passed a file, the installed OpenScreen
is older than this skill: say so, and offer the update. Any other refusal says what is wrong, and
the answer follows from it:
- The file: a relative path, not a PNG or a JPEG, unreadable, over 32 MB. Fix the path or the
  file and call again.
- This OpenScreen: no ffmpeg to read the image with, or no image for an effect where it runs. Tell
  the user, and go on without the image: a shader that calls `image()` does not compile without
  one, so take those calls out of the code, or pick an effect that needs no picture.

## Cost: stay light

The tier counts `frame()`, `footage()` and `image()` reads per pixel, loops multiplied by their
bound.

| Tier | Reads | Lay it over |
|---|---|---|
| light | 8 or fewer | anything, the whole video included |
| medium | up to 32 | up to a minute |
| heavy | up to 128 | up to 10 s: a transition, a key moment |
| very heavy | more | a few seconds |

- Read `frame(uv)` once and reuse the value. Compute masks and shapes analytically: math is
  cheap, reads are what costs.
- Return early where the effect does nothing: test the click slot's `w` and age, or the distance
  to the shape, before sampling.
- A blur or a glow from many taps belongs in a short region. A soft glow drawn as an analytic
  falloff (`exp`, `smoothstep`) costs no read at all.
- `footage()` also has the recording copied once per frame; read it only where you magnify.
- Tiers are recommendations, never refusals, but without a GPU even a light effect slows export.

## Taste

- **Quiet and in the product's colours.** An effect underlines the product, it never competes
  with it. No glitch, shake or flash on a product demo unless the user asks for one.
- **No wide soft gradients and no per-pixel random grain.** Video compression turns them into
  bands and mush. Prefer flat colour, fine structured detail (lines, dots) and analytic glows.
- **Exact contours.** An effect that outlines or follows the interface follows the real shape:
  measured rectangles with their real corner radius, the real path of a line sampled every 3 px or
  less, its real stroke width. A shortcut that cuts a corner reads as a mistake.
- **Anti-aliased edges** over about `fx_px(1)` with `smoothstep`, and hairlines of 1 to 2 px.
- **One effect at a time.** Two regions never overlap; for two looks at once, write one shader.

## Pitfalls that cost iterations

- **Reserved words.** WGSL reserves many common words, `target` among them. If the compiler says
  "reserved keyword", rename the variable.
- **Loops.** Only `for` with a literal start, a literal bound and a literal step, at most 4096
  iterations per pixel in total. A `while`, a `loop` or a bound computed at run time is refused.
- **Additive or screen blends vanish on white.** Mix toward a colour (`mix(c.rgb, tint.rgb, k)`)
  so the effect reads on light and dark interfaces alike.
- **Distortion that folds.** A displacement whose stretch passes about 1 turns the image inside
  out (torn edges, mirrored buttons). Cap the amplitude rather than raising the strength.
- **Magnifying `frame()` magnifies blur.** Read `footage()` inside a loupe or a lens.
- **`fract(sin(x) * 43758.5453)` differs between GPUs.** Use `fx_hash` for anything random.
- **Pixels instead of uv.** The preview renders smaller than the export: express sizes with
  `fx_px` or uv, never raw pixel counts.
- **Circles that are ovals.** Multiply x by `ctx.aspect` (output) or `ctx.footage_aspect`
  (recording surface) before taking a length.
- **Large constant tables** slow every frame on some GPUs. A moving shape gets a few keyframes
  mixed on `ctx.time`, not a long table.
- **Alpha.** Return `frame(uv).a` as alpha for the `image` and `both` targets. The `text` target
  works in premultiplied alpha.
- **Cuts.** `ctx.region.z` and `ctx.time` run on programme time, which skips trimmed spans. A
  timing measured on the raw take moves by the length of any cut before it.

## Cookbook

`references/cookbook.md` holds three complete, compiled effects with their parameters: a soft
ring on each click, a glass loupe on one detail, a spotlight on an interface block. Start from the
closest one rather than from a blank file. Read it before writing your first effect in a session.



==================================================
# SKILL: openscreen-sound
==================================================

---
name: openscreen-sound
description: Gives an OpenScreen film its sound, narration and music, and checks it by measurement. Covers recorded narration or narration synthesised by a text-to-speech tool the user already has (local, or a service with their own key), music imported or composed in code so its beat grid is known and cuts land on it, keeping the mix simple rather than layered, bringing files in with importMedia and placing them with addAudio and setAudio (lane, gain, fades, offset), ducking music 6 to 12 dB under a voice, loudness targets per destination (about -14 LUFS integrated, -1 dBTP), and measuring loudness, true peak and unintended silences with getAudioReport after every change of timing. Use when the user asks for a voiceover, narration, music, a soundtrack, background music, sound design, click sounds, ducking, a mix that sounds wrong, LUFS or loudness, or a film that should not be silent. Not for captions (openscreen-demo), visual motion (openscreen-motion) or shader effects (openscreen-effects).
---

# Give the film its sound

A demo's sound is one voice or one piece of music in front, everything else under it or absent.
Decide what leads, place it, then measure the mix instead of trusting it: you cannot hear the
preview, and a render you did not measure is a guess.

If a tool this skill names is not in your tool list, the installed OpenScreen is older than this
skill: <!-- full-plugin -->offer to update it (see the `openscreen-demo` skill, step 1)<!-- /full-plugin --><!-- directory-plugin ask the user to quit OpenScreen, install the latest one over it, as https://getopenscreen.com/docs/installation explains, then to start a new session (if no OpenScreen tool is listed at all, OpenScreen's tools are not available in this session: say so, link https://getopenscreen.com/docs/ai-editing and stop) -->, or measure as in
"Without getAudioReport" below.

## 1. Keep it simple

- **One foreground at a time.** Narration leads and the music sits under it, or the music leads
  alone. Never two things competing at full level.
- **Few layers.** A voice and a music bed, or a music bed alone. Sound effects stay minimal: soft
  clicks under the music at most, one impact at most, nothing that doubles a beat the music
  already hits. Layered whooshes, hits and risers turn into noise.
- **Muted autoplay is the default** on X and LinkedIn: the film must work silent, with callouts
  carrying the story. Sound is the bonus, never the only carrier of meaning.

## 2. Narration

**Recorded:** the user narrates while recording (`startRecording` with `microphone: true`, see
`openscreen-demo`), or records a voiceover file you import.

**Synthesised:** use a text-to-speech tool the user already has: a local model, or a service with
their own key. Never sign them up for a paid service. When they have none, a local open-weight
model with a permissive licence for both code and weights is the default (for example Kokoro,
Apache-2.0, without voice cloning). Check the weights' licence apart from the code's: some open
models forbid commercial use.

Write narration for the picture:
- About 2.5 words per second (150 a minute). Count the words against each beat's length before
  generating anything.
- One file per beat or per sentence, so each line can be placed on its beat and moved alone.
- 0.3 to 0.5 s of air before the first word of a beat and after its last.
- Speak what the screen does not already say. Never read the callouts aloud word for word.

Captions for a narrated take belong to the `openscreen-demo` skill: `transcribe`, then
`setCaptionSettings`. Only the voiceover lane is transcribed, so put narration in it.

## 3. Music

**Imported:** a file the user owns or has a licence for. Ask, never assume.

**Composed in code:** synthesise it yourself (a script that writes a WAV) when the user wants
original music and has nothing to import. Its great advantage is a known beat grid:
- At 120 BPM a beat is 0.5 s and a 4/4 bar is 2 s. Beat n falls at n × 60 / BPM seconds.
- Land cuts, zoom starts and the first callout on bar lines; land the result of the key action on
  a downbeat.
- Write a simple progression and a clear pulse; render it at the final length of the film.
- Compose after the picture is locked. Any later change of cuts or speed moves the picture
  against the bed.

**Generated by a model:** only a tool the user has, and only one whose terms allow commercial use
of the output. Free tiers of several music services do not.

A single long generated or composed piece rarely follows the film's arc. Prefer short cues that
change at the story's turns, or one steady bed under a calm demo.

## 4. Bring it in and place it

1. `importMedia` with the file's absolute `path` (and `kind: "audio"` for a sound-only `.webm`).
   It returns the `assetId` and `durationSec`. The file lands in the media, not on the timeline.
2. `addAudio` with that `assetId`, `startSec` (ruler seconds), `endSec` (omit it to play the whole
   file), `kind` (`"voiceover"` or `"music"`), `offsetSec` (where in the file to start),
   `gainDb` (-60 to 12, 0 unchanged), `fadeInMs` / `fadeOutMs` (0 to 5000).
3. `setAudio` with the `audioId` changes any of those, plus `muted` and `loop`, on the whole
   track. `removeModifier` removes a track; `removeMedia` then drops an unused file.

Placement rules:
- Each lane holds one row: two voiceover tracks or two music tracks never overlap in time, while a
  voiceover over a music bed is the normal case.
- A music bed that spans a cut keeps playing its file continuously; it does not restart.
- Music: start on the film's first frame or on the first beat of the story, with a 200 to 500 ms
  fade-in, or none when the file starts on a downbeat. End on a phrase ending, with a fade-out of
  1.5 to 3 s that finishes on the last frame.
- Narration: no fades needed on a clean voice file; start each line on its beat.
- `setEditorSettings` holds the whole-film audio: `audioGainDb` (-12 to 12, the master),
  `recordingMuted` (silences the recording's own sound; added tracks still play), and under
  `cursor`, `clickSound` with `clickSoundGainDb` (-24 to 0) for soft clicks on the recorded
  clicks. Keep clicks well under the music, around -12 dB or lower.

## 5. Duck music under the voice

Music under narration sits 6 to 12 dB below where it plays alone: about 6 dB for a sparse bed,
up to 12 dB for a busy one. Gain is per track, so duck by splitting the bed:

1. Lay the bed as consecutive music tracks of the same file: one before the narration, one under
   it, one after. Each track's `offsetSec` continues the previous one (its `offsetSec` plus its
   length), so the file plays on without a jump.
2. Give the tracks under the voice a `gainDb` 6 to 12 dB lower than the others.
3. Put each change of level 0.3 to 0.5 s before the first word and after the last, on a bar line
   when you know the beat grid, so the step sounds like the music's own phrasing.
4. Do not bring the music back up in a pause shorter than about 2 s: a bed that pumps between
   sentences is the classic amateur tell.

## 6. Loudness targets

| Destination | Integrated | True peak |
|---|---|---|
| YouTube | about -14 LUFS (louder is turned down, quieter is never raised) | -1 dBTP |
| X, LinkedIn, TikTok, Instagram | no published target: aim about -14 LUFS | -1 dBTP |
| Pull request, README | usually watched muted: about -14 LUFS if it has sound | -1 dBTP |

Under narration, the voice should measure clearly above the music: compare the tracks alone
(below).

## 7. Measure, never trust

`getAudioReport` with the `projectId` measures the sound exactly as the export mixes it. It
returns `durationSec`, `integratedLufs` (null when silent), `truePeakDbtp`, and `silences`, the
spans of at least 0.5 s with no sound.

1. **Whole mix.** `getAudioReport` with `projectId`.
   - `durationSec` matches the film's length.
   - `integratedLufs` within 1 LU of the target. Too quiet or too loud: move `audioGainDb` by the
     difference (it spans -12 to 12 dB), then measure again.
   - `truePeakDbtp` at -1 or below. Over it after raising the level: lower the loudest track's
     `gainDb` instead, or accept a slightly quieter film. Never trade the ceiling for loudness.
   - `silences`: each one is deliberate (an opening before the music, a planned pause) or a bug,
     usually a track that ends early, a gap between narration files, or a fade too long.
2. **One track alone.** `getAudioReport` with `audioId` measures that track by itself. Measure the
   voice and the ducked bed under it: the bed should sit 6 to 12 LU below the voice. A track
   reported silent is muted, empty, or placed outside the film.
3. **After every change of timing** (a cut, a speed region, a moved clip or track), measure again.
   Imported tracks are moved by speed regions, never stretched, so the picture and a bed composed
   on a grid drift apart; re-check that key hits still land with `getFrames` at the beat times.

**Without `getAudioReport`:** `exportAudio` with the `projectId` and an absolute `.wav` path
writes the same mix (`audioId` for one track alone). Then, with `ffmpeg` if the machine has it:
- loudness and true peak: `ffmpeg -i mix.wav -af ebur128=peak=true -f null -` (read `I:` and
  `Peak:` in the summary);
- silences: `ffmpeg -i mix.wav -af silencedetect=noise=-50dB:d=0.5 -f null -`.

## 8. Tells of a careless mix

- Music at full level under a voice; music that pumps up between sentences.
- A film louder than -1 dBTP that clips on the platform, or far quieter than -14 LUFS.
- Sound effects on every click, whooshes on every zoom, an impact on every beat.
- Music that stops dead at the end instead of resolving or fading on the last frame.
- A narration line that runs past its beat, or starts before the picture it describes.
- An unexplained silence in the middle of the film.



==================================================
# SKILL: openscreen-review
==================================================

---
name: openscreen-review
description: Runs the quality gate on an OpenScreen video before it is delivered, as a fixed protocol. It looks at the whole film on one contact sheet, then at each title, callout, zoom, cut and effect at the right moments and at full resolution, measures the sound, and inspects the real exported, compressed file, against a checklist of defects (late or unreadable title, a callout that is false to the screen, a zoom off the action, a pointer over a label, private data, browser chrome, black frames, cut-off text, banding), then fixes and looks again. Use before any OpenScreen video is attached, posted or handed over, and when the user asks to review, check, QA, proof or polish a video, asks "is it good?", "does it look right?", or reports something off in a cut, a zoom, the sound or the sharpness. Not for recording, editing from scratch, effects, sound design or export settings.
---

# Review an OpenScreen video

Run this on every film before it leaves the machine, and again after every fix. A film passes when one full pass finds no defect and the user has watched it whole for private data (step 4). Look; never assume an edit landed because the tool call succeeded.

**Tools.** `getFrames` returns up to 12 frames per call; with `region` it returns only that part of the frame at the video's own resolution (up to 1280 px wide), and with `startSec` / `endSec` and `count` it spreads frames inside that window. `getContactSheet` returns one image of a grid of frames, each with its time printed on it, up to 36 per sheet, for the cost of one image. `getAudioReport` measures the sound as the export mixes it. `getBeforeAfter` pairs up to 6 moments as they were at a checkpoint and as they are now, and says where each pair differs: after a fix, it shows that the fix landed and that nothing else moved. With `projectId`, times are ruler seconds, the ones the document tools use. With `path`, they are the file's own seconds.

If `getContactSheet`, `getAudioReport` or `getBeforeAfter` is not in your tool list, or `getFrames` refuses `region`, `startSec` or `endSec`, the installed OpenScreen is older than this skill: <!-- full-plugin -->offer to update it (the `openscreen-demo` skill's setup)<!-- /full-plugin --><!-- directory-plugin ask the user to quit OpenScreen, install the latest one over it, as https://getopenscreen.com/docs/installation explains, then to start a new session (if no OpenScreen tool is listed at all, OpenScreen's tools are not available in this session: say so, link https://getopenscreen.com/docs/ai-editing and stop) -->, or fall back to `getFrames` with `atSec` (up to 12 times per call, 0.1 s apart for a dense window). For the sound, the fallback is `exportAudio` then `ffmpeg -i <file> -af ebur128=peak=true -f null -`, and it needs both: `exportAudio` in your tool list (older installs lack it too) and ffmpeg installed. Without them the sound cannot be measured: say so in the report.

## Before you look

Read the project with `getCurrentDocument` and note, in ruler seconds:

- the storyboard's beats, and the claim each callout makes;
- each annotation's span (`addAnnotation` places them in ruler seconds);
- each zoom's `zoomInFromSec` and `zoomOutUntilSec`;
- each cut: where a trim or a clip boundary falls on the ruler, and any `cutTransitions` an edit reported;
- each click, from `getCursorTrack` (the points that carry a `kind`, at their `virtualSec`);
- each effect's span, and each audio track.

## The protocol

Run the steps in order. Write each defect down with its ruler second and what is wrong.

### 1. The whole film, one sheet

`getContactSheet` with the `projectId`, `startSec: 0`, `endSec` the film's length, `count: 24`, `columns: 6`. Read it as a viewer would:

- Is the message clear from the first frames, with the product already showing its result?
- Does each beat happen, once, in storyboard order?
- Does something new happen at least every 4 s, apart from the final hold?
- Any black, blank or half-drawn frame, any leftover setup screen at the start or the stop screen at the end?

### 2. Title and callouts

`getFrames` with `atSec` at the middle of each annotation's span, and at 2.5 s for the title.

- The title is fully drawn, animation finished, and readable by 2.5 s.
- Each callout reads in one glance: 6 words or fewer (a title up to 8), on screen at least 1.5 s and at least one second per 15 characters.
- Each callout is **true to what is on screen**: a number appears on screen as the callout states it, a feature named is the one shown. No figure you computed, no adjective the product does not use.
- No callout covers the action, the result, or another text. None is cut off by the frame edge.
- Small text: `getFrames` with a `region` around it, to read it at full resolution.

### 3. Zooms

For each zoom, `getContactSheet` with `startSec` 0.2 s before its `zoomInFromSec` (0 at the earliest), `endSec` 0.2 s after its `zoomOutUntilSec`, `count: 16`.

- It frames **the thing that changes**, and holds both the action and its result in view. When the action and the result sit apart on screen (typing on the left, output on the right), the zoom must be shallow enough to keep both.
- It is fully in before the action and holds until the result has finished redrawing, at least 1.5 s.
- The move in and out is smooth: no jump at a cut inside its windows, no yo-yo (out and straight back in).
- The first 2.5 s and the last second stay wide.
- Under the zoom, text and edges are sharp: `getFrames` with a `region` on the zoomed text. Blur here means the take was captured at too low a scale.

### 4. Pointer and privacy

On the frames already taken, and with `region` crops where unsure:

- No pointer over a label, a number or a callout while it is read. The pointer is parked once the last result shows.
- No private data: email addresses, tokens, keys, real names, notifications, local file paths, user names. Each one gets a blur (`addAnnotation` with `type: "blur"`) over the whole span it shows; check the blur at its first and last frame, and mid-zoom.
- Sampled frames miss what shows for a moment between two of them, and a contact sheet's tiles are too small to read an address or a name. For privacy, read the whole delivered film at one frame per second at least, every frame at a size where text reads. Read it in the exported file, whose seconds are the viewer's: a speed region below 1× spreads one ruler second over several seconds of film. Export (step 8's settings), then `getFrames` with `path` set to that file, `startSec` / `endSec` 11 s apart and `count: 12` (both ends are shown, so the frames fall a second apart), one call after another to the end, and a `region` on any text still too small. Those times are the file's: find an item's ruler span with `getFrames` on the `projectId` before you blur it. In the report, say that privacy was checked at that interval, not on every frame, list any frame whose text could not be read, and ask the user to watch the whole film before it is attached, posted or handed over. Until they have, the film has not passed.
- No browser chrome: address bar, tabs, bookmarks, translation or cookie prompts.

### 5. Cuts and transitions, frame by frame

For each cut, `getContactSheet` with `startSec` 0.5 s before it (0 at the earliest) and `endSec` 0.5 s after it, `count: 30`, `columns: 6`.

- No flash, black frame or duplicated frame at the cut.
- The cut does not land inside a zoom's move: a trimmed move jumps.
- No micro-cut: a cut that removes less than about 0.5 s reads as a glitch. Prefer `addSpeed` over a wait to a cut.
- A drawn transition or an effect over the cut starts and ends cleanly, with no stray frame of the effect outside its span.

### 6. Effects

For each effect, `getFrames` at its start, its middle and its end, and 0.2 s after each click it answers.

- It is visible, and quiet: it supports the product and never competes with it.
- Its edges are clean: `region` crops on its outline, at full resolution.
- It stops where its span ends.

### 7. Sound

`getAudioReport` with the `projectId`; with `audioId` for one track alone when something sounds wrong.

- With sound: `integratedLufs` between -15 and -13, `truePeakDbtp` at -1 or lower.
- `silences`: only the ones you meant. A silence inside a music bed or under a voiceover is a defect.
- `integratedLufs: null` (silent) is right only for a film meant to play muted; otherwise a track is missing or muted.
- `durationSec` matches the film's length.

### 8. The exported file

Export (`exportVideo`, settings per the `openscreen-deliver` skill), then look at **that file**, with `path`: compression changes gradients, dark flat areas and fine texture.

- `getContactSheet` with the exported `path` and `count: 12`: same film as step 1.
- `getFrames` with `path` and a `region` on the largest gradient or dark area, on the finest lines and on the smallest text: banding, blocks or crawling grain are defects. The fix is a flat background or a structured texture, not more bitrate.
- The file's size fits its destination's budget.

## Fix and look again

1. Fix each defect in the project, the cheapest way: record again when the take is the problem (wrong state, hesitation, private data on most of it); edit otherwise.
2. Re-run the steps that cover each fix at its moments.
3. Export again and repeat steps 1 and 8, and step 4's privacy read of the exported file over the whole film: a fix can uncover private data anywhere. The film passes only on a pass with no defect, and once the user has watched it whole for private data.

When a defect cannot be fixed with the tools available, say what and at which second, and let the user decide. Report the review to the user in a few lines: what you checked, what you fixed, what remains.



==================================================
# SKILL: openscreen-deliver
==================================================

---
name: openscreen-deliver
description: Exports a finished OpenScreen video for where it is going and hands it over. Covers the shape, length, format and size budget per destination (pull request, README, X, LinkedIn, Discord, vertical shorts), what to lower first when a file is too big, GIFs for a README, attaching a video to a GitHub pull request with gh, and drafting a post for X or another network, with nothing ever posted, published or sent without the user's explicit yes for that one action. Use when the user asks to export, compress, shrink, convert to GIF, make a vertical or square version, attach a video to a pull request, comment with a video, share a demo, or draft or publish a post with it, or when a file is over a size limit ("too big for GitHub", "under 10 MB", "for Discord"). Not for recording, editing, effects or the quality review.
---

# Deliver an OpenScreen video

The film is edited and has passed the `openscreen-review` skill. Here you export it in the shape and size its destination wants, then hand it over. **Nothing is posted, published, commented or sent to anyone without the user's explicit yes for that one action**: a yes to an earlier step, to the video or to a draft is not a yes to post.

**Never commit a video to the repository.** It goes into the pull request, the post or the user's hands, not into the code. Keep exports out of `git add`. A README GIF goes into the repository only when the user asks for it there.

## Pick the settings for the destination

| Destination | Shape | Length | Export | Budget |
|---|---|---|---|---|
| Pull request | 16:9 | 10 to 30 s | MP4, `quality: "medium"` (720p) | 10 MB on a free plan, 100 MB on a paid one |
| README | 16:9 | 5 to 15 s, loops | GIF, `gifSize: "small"` (480p), `gifFrameRate: 15` | 5 MB |
| X | 16:9 | 20 to 60 s, at most 2 min 20 s | MP4, `quality: "good"` (1080p) | 512 MB without Premium |
| LinkedIn | 16:9, 1:1 or 4:5 | 30 to 90 s | MP4, `quality: "good"` | Plays muted: the callouts carry the story |
| Discord | 16:9 | under 30 s | MP4, `quality: "medium"` | 10 MB without Nitro |
| Shorts, Reels, TikTok, stories | 9:16 | under 60 s | MP4, `quality: "good"` | Plays muted |
| A page, a talk, a download | 16:9 | any | MP4, `quality: "good"` or `"source"` | none |

`quality` sets the height: `medium` 720 px, `good` 1080 px (the default), `source` the recording's own. `fps` is 24, 30 or 60 (default 60). For a GIF, end the path in `.gif`: then only `gifFrameRate` (15, 20, 25 or 30), `gifSize` (`small`, `medium`, `large`, `original`) and `gifLoop` apply, and `quality` and `fps` are refused.

## Export

1. Resolve an absolute path first, such as `demo/demo.mp4` against the working directory: the server in the app refuses a relative path.
2. `exportVideo` with the `projectId`, the `path` and the settings above. One export runs at a time.
3. Check the file's size on disk against the budget.
4. Look at the exported file as the `openscreen-review` skill's last step says, with `path`.

**Over budget? Lower in this order**, exporting and measuring after each:

1. Quality: `good` to `medium`.
2. Frame rate: `fps: 30` (a GIF: `gifFrameRate: 15`, `gifSize: "small"`).
3. Length: cut or speed up the weakest beat (`addTrims`, `addSpeed`), then review the changed stretch again.

Never trade sharpness of the product for a background effect: if a large soft gradient or grain costs bits, flatten it.

**Captions as a file,** for a platform that takes a subtitle track beside the video (YouTube, LinkedIn): `exportCaptions` with the `projectId` and a path ending in `.srt` or `.vtt` writes the captions timed on the exported video, cuts and speed changes included. Pass `language` for a translation layer. The burnt-in captions stay in the picture either way: turn them off with `setCaptionSettings` before the export when the file replaces them.

**A GIF for a README** stays under 5 MB, about 5 to 15 s of one beat that loops cleanly: end on a frame close to the first. Still too heavy at `small` and 15 fps: shorten it, or ask the user whether a short MP4 would do.

**Another shape for a second destination:** `createCheckpoint`, then `setAspectRatio` with the new shape (`9:16`, `1:1`, `4:5`), move the callouts that no longer fit (`setAnnotation`), review the film again, export it, then `restoreCheckpoint` to go back to the first shape.

## Attach it to a pull request

Only to a pull request the user asked for a video on, or one you open for them in this task.

1. **Check the size.** GitHub takes videos up to 10 MB in a repository on a free plan, 100 MB on a paid one. Over the limit, lower the export as above.
2. **Write the text around it** in a file, say `demo/pr-video.md`: one line saying what the video shows, then the video alone in its own paragraph, so GitHub shows a player and not a link:

   ```markdown
   **Demo:** the export dialog now remembers the last format.

   ![](demo/pr-video.mp4)
   ```

3. **Attach it with `gh`**, version 2.99.0 or later (`gh --version`). `gh` uploads the file and puts its URL in place of the path. You need push access to the repository.
   - On an existing pull request, as a comment: `gh pr comment <number> --body-file demo/pr-video.md --attach demo/pr-video.mp4`
   - On a pull request you are opening: put the same two lines in its body, and pass `--attach demo/pr-video.mp4` to `gh pr create`.
4. **With an older `gh`** (`unknown flag: --attach`), ask the user to update it. **On GitHub Enterprise Server,** where `gh` cannot attach files at all, skip `--attach`. In both cases, use a browser tool that can attach a file to the comment box on the pull request's page, or else give the user the file and the text to drop in themselves.
5. Report the comment's or the pull request's URL.

## Draft a post

### X

1. **Write the post.** At most 280 characters: the hook first, then what it does, then the link if there is one. One or two hashtags at most. Write what the video shows, in the product's own words: no claim the video does not back.
2. **Check X's limits.** The video must be an MP4 of at most 2 min 20 s and 512 MB for an account without Premium. A 1080p export of a demo fits.
3. **Ask the user.** Show the post text, the video path and one frame (`getFrames` with the exported `path`), and ask for an explicit yes. A "looks good" given to an earlier step is not one.
4. **Post, after the yes only.** Use a browser tool that can attach a file to the composer at https://x.com/compose/post, or the X API if the user has set one up. If you cannot attach a file, give the user the text and the file instead.
5. Report the post's URL.

### Anywhere else

LinkedIn, Discord, a forum, a newsletter, a chat channel: write the draft for that place, then the same steps 3 to 5. Read the place's rules on self-promotion first, and say when a draft might break them. Mentioning or messaging someone is sending on the user's behalf: it needs its own yes, and is never automated in bulk.

## What to report

The exported file's path, size, length and resolution, the destination it was made for, and the URL of anything posted or attached. When you stopped short of posting, give the user the file and the draft, ready to use.

