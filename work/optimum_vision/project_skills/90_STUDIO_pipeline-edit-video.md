# 90_STUDIO_pipeline-edit-video - Our edit pipeline: rough cut, audio, colour, captions, SFX, music, storyboard, motion graphics, export

> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

Contents: make-video, edit-video, rough-cut, audio-polish, brand-style, storyboard-plan, color-grade, graphics, motion-graphics, broll-sfx, sfx, background-music, export-master, learn-preset, beat-sync, davinci-resolve



==================================================
# SKILL: make-video
==================================================

---
name: make-video
description: Master orchestrator for the full studio workflow - /make-video <file in input/a-roll>. Intake -> Rough Cut -> Audio Polish -> Brand Style (if reference) -> Storyboard/Beat Map review -> Color + Motion Graphics + B-roll + SFX + Music -> Director checkpoint (review.mp4) -> Final export. Use when the user says /make-video, "make video", or wants graphics/B-roll on top of the normal edit.
---

Project folder: F:\video-editor. Reply in Roman Urdu if the user writes Roman Urdu.

# /make-video <a-roll file>

Folders: raw clips `input/a-roll/`, references `input/reference/`, voiceovers `input/voiceover/`, logos/LUTs `assets/logos`, `assets/luts`, final `output/`.

1. **Intake**: probe the file, pick a job name, ask only what is missing (16:9 or 9:16, style/reference, music file, anything that must stay).
2. **Rough cut**: `rough-cut` (WhisperX word timestamps, pauses, fillers, retakes -> keeps the LAST take; raw file untouched).
3. **Audio polish**: `audio-polish` (optional ClearerVoice / Auphonic).
4. **Brand style**: if a reference exists, `brand-style` -> `presets/<style>.json` + `presets/styleguide.md`; use that preset from here on.
5. **Storyboard / beat map**: `storyboard-plan`. **STOP for director approval.**
6. **Build**: `color-grade` -> `graphics` (captions) -> `motion-graphics` -> `broll-sfx` -> `sfx` -> `background-music`.
   The plain pipeline runs in one go with `tools\edit_video.py` (see `edit-video`); motion graphics / B-roll are composited onto its graded cut before the review render.
7. **Director checkpoint**: self-QC with `watch:watch` on `work/<job>/review.mp4`, then give it to the user. **STOP** until approved (skip only if the user says so).
8. **Export**: `export-master`.
9. **Learn**: every piece of feedback goes into the preset / styleguide / skill rules via `learn-preset`, so the next video is right first time.



==================================================
# SKILL: edit-video
==================================================

---
name: edit-video
description: Master orchestrator - run the whole pipeline on a raw video (Intake -> Rough Cut -> Audio Polish -> Color Grade -> Graphics -> SFX -> Music -> Human Review -> Export YouTube 4K 23.976 to Downloads). Use when the user says "edit this video" or drops raw footage.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Edit video (end to end)

1. Put the raw file in `input/` (or use its path). Pick a short job name.
2. Build everything and stop for review:
   ```powershell
   F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\edit_video.py input\<file> --job <job> [--preset default] [--music assets\music\x.mp3]
   ```
   Run it in the background - on this CPU it can take a long time (WhisperX + encodes). 
   - If the user gave a reference video, first run the `watch:watch` skill on it and save the style as a preset (see `graphics` skill). For SFX/music choices, consult `sound-design:sound-design`.
3. **Self-QC**: run `watch:watch` on `work/<job>/review.mp4`; fix obvious problems (bad cut, wrong caption) before showing the user.
   **Human review**: give the user `work/<job>/review.mp4` (720p). Ask what to change.
   - Change -> edit the preset (`learn-preset` skill), then rerun from the right stage: `--from audio|color|graphics|sfx|music` (rough-cut changes: run `tools\rough_cut.py ... --reuse-transcript` then `--from audio`).
4. Export when approved:
   ```powershell
   F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\edit_video.py --job <job> --export
   ```
   -> `<export.dest>/<job>_2160p_<date>.mp4` (default `F:\video-editor\output` because C:/Downloads is full; set `export.dest` to `~/Downloads` once C: has space), H.264, 23.976 fps, AAC 320k.
   - Default encoder `h264_qsv` (Intel Quick Sync): measured ~12x realtime for 4K on this laptop (10 s clip = ~2 min). `libx264` is ~3x slower but slightly better quality.
   - If the source is 1080p it is upscaled to 2160p (YouTube gives 4K uploads a better bitrate).
5. Report the output path, duration and file size.
6. Offer follow-ups with the user's own skills: shorts via `gta-clipper-skill:gta-clipper-skill`, title/description via `world-class-brand-copywriter:world-class-brand-copywriter`.



==================================================
# SKILL: rough-cut
==================================================

---
name: rough-cut
description: Transcribe raw footage with local WhisperX (word timestamps) and auto-cut silences, umm/aah fillers and bad takes (keeps the later retake). Use when the user wants a rough cut, jump cuts, silence removal or a transcript.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Rough cut

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\rough_cut.py input\<file> --job <job> [--preset default]
```
- Outputs in `work/<job>/`: `transcript.json`, `edl.json` (kept intervals), `cut.mov`, `cut_words.json` (timestamps remapped to the cut).
- `--transcribe-only` just makes the transcript; `--reuse-transcript` re-cuts without re-running WhisperX (fast tweak loop).
- Tune in the preset `rough_cut` block: `max_gap_sec` (lower = tighter cuts), `pad_sec`, `fillers`, `drop_retakes`, `retake_match_words`, `whisper_model`, `language` (e.g. "en", "hi", "ur"; null = auto).
- CPU only: `small` model ~1-2x realtime on this laptop. First run downloads the model to `cache/hf`.
- If the language has no alignment model (e.g. Urdu), it falls back to segment timing: fillers are not removed word-by-word, only gaps between segments.
- After cutting, report pieces count and source -> kept duration from the log; show the user a few dropped retakes from `edl.json` if they ask.



==================================================
# SKILL: audio-polish
==================================================

---
name: audio-polish
description: Clean and level the voice track - high-pass, noise/buzz reduction, compression, loudness normalise and a hard limiter at -6 dB; optional ClearerVoice-Studio enhancement. Use for noisy, quiet or uneven speech audio.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Audio polish

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\audio_polish.py --job <job>
```
- Reads `work/<job>/cut.mov`, writes `voice.wav` (48 kHz stereo). `--input FILE` to polish any file.
- Preset `audio`: `highpass_hz` (raise to 100-120 for rumble), `denoise_nr` (higher = stronger, artefacts above ~20), `denoise_nf`, `target_lufs` (-14 YouTube), `limiter_db` (-6 hard ceiling).
- Mains hum/buzz: add `,bandreject=f=50:w=4` (Pakistan mains = 50 Hz) to the chain in `tools/audio_polish.py` if the user reports buzz.
- `use_clearervoice: true` runs ClearerVoice-Studio MossFormer2 first. Install only when asked (`uv pip install --python .venv\Scripts\python.exe clearvoice`, ~1-2 GB, slow on CPU).
- Check result: `ffmpeg -i work\<job>\voice.wav -af ebur128 -f null -` and report integrated LUFS / true peak.

## Auphonic (optional, cloud)
Auphonic (auphonic.com) removes hiss/hum, levels and sets loudness in the cloud. It needs the user's own account and API key:
never type the key yourself; the user puts it in `F:\video-editor\.env` as `AUPHONIC_API_KEY=...`. Uploading sends the audio to a third party, so confirm first.
Default stays local (FFmpeg chain + optional ClearerVoice).



==================================================
# SKILL: brand-style
==================================================

---
name: brand-style
description: Analyse reference/inspiration videos (1 frame every 0.5 s, cuts per minute, colour palette, typography, keyword highlight colours, camera moves, lighting, textures) and write presets/styleguide.md plus a matching presets/<name>.json. Use when the user drops a reference video in input/reference or says "is style mein banao".
---

Project folder: F:\video-editor.

# Brand style from reference videos

1. Reference goes in `input/reference/` (or a URL: download with `.venv\Scripts\yt-dlp.exe` only after the user confirms the URL; see `graphics`). For a URL you can also run `watch:watch` first for a quick read.
2. Extract and measure:
   ```powershell
   F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\brand_style.py input\reference\<file> --name <style> [--every 0.5]
   ```
   -> `work/style_<style>/frames/` (one frame per 0.5 s), `sheets/sheet_XX.jpg` (5x4 with timestamps), `cuts.json`, `palette.json`, `summary.json` (cuts/min, average shot length, palette).
3. Read **every** contact sheet, then 2-3 full frames for type and texture. Check one cut and one caption change frame by frame (`ffmpeg -ss t -i ref -frames:v 6 ...`).
4. Write / update `presets/styleguide.md` with these sections (one `## <style>` block per reference):
   - Pacing: cuts per minute, avg shot length, punch-ins, how long the talking head holds.
   - Typography: font family (closest free match), weight, size as % of frame height, case, position, safe zone.
   - Captions: words per group, highlight colour for key words (e.g. green = key term, red = mistake/error), animation (pop/slide/type-on).
   - Colour: palette hexes from `palette.json`, grade (warm/teal-orange/moody/bw), contrast, saturation.
   - Camera & lighting: static/handheld, zooms, cinematic/bokeh lighting, key direction.
   - Graphics: card shapes, stamps, counters, arrows, textures (grain, paper, scanlines), transitions.
   - SFX & music feel.
5. Turn it into numbers: copy `presets/default.json` to `presets/<style>.json` and set `graphics`, `color`, `sfx`, `music` to match; put the summary in `notes`.
6. Take the look only - never copy the reference's logos, characters, text or footage.



==================================================
# SKILL: storyboard-plan
==================================================

---
name: storyboard-plan
description: Beat map + static storyboard before any graphics are built - decide which words get a graphic, B-roll or SFX and which stay on the talking head, then stop for director approval. Use after rough-cut and before motion-graphics/broll-sfx, or when the user asks for a beat map or storyboard.
---

Project folder: F:\video-editor. Job files live in `work/<job>/`.

# Storyboard & beat map (director approval loop)

Inputs: `work/<job>/cut_words.json` (from `rough-cut`), `presets/styleguide.md` (from `brand-style`, if any), the user's brief.

## Rules
- A graphic is placed **only** when the speaker says a number, a list, a named concept, a tool/website/brand, or a strongly visual keyword. Everything else stays on the A-roll (talking head).
- One idea per beat. A graphic lands on the first frame of its keyword and holds 1.2-4 s.
- The talking head should be visible at least ~50% of a YouTube video (less for shorts); never two full-screen cutaways back to back without a reason.
- Every graphic entry gets one soft SFX (pop/click/whoosh - see `sfx`), not every caption.
- Real websites/tools mentioned -> a web capture (see `broll-sfx`). Abstract ideas -> motion graphic or AI B-roll.

## Steps
1. Read all of `cut_words.json`. Mark the keywords.
2. Write `work/<job>/beatmap.json`:
   ```json
   {"fps": 23.976, "beats": [
     {"n": 1, "start": 3.42, "end": 6.10, "words": "three mistakes", "kind": "counter|list|text_card|stamp|lower_third|web_capture|ai_broll|aroll",
      "layout": "overlay|fullscreen|split", "content": "3 MISTAKES", "sfx": "pop", "notes": "highlight word green"}
   ]}
   ```
   Times are in the **cut** timeline (cut_words.json), seconds.
3. Write `work/<job>/storyboard.md`: a table `# | time | words | what is on screen | sfx`, then one line per beat.
4. Make stills: for each beat grab the A-roll frame at its start
   (`ffmpeg -ss <t> -i work/<job>/cut.mov -frames:v 1 -vf scale=480:-2 work/<job>/board/beat_<n>.jpg`) and build a contact sheet
   (`ffmpeg -pattern_type glob ...` or `-i beat_%02d.jpg -vf tile=4x3`). Optionally publish the board as an HTML page for easy review.
5. **Stop.** Show the user the storyboard table + sheet and ask for approval. Apply changes to `beatmap.json` and save repeated feedback into the preset via `learn-preset`.



==================================================
# SKILL: color-grade
==================================================

---
name: color-grade
description: Auto color grade the cut - generated 3D LUT look (autumn, teal_orange, moody, bw, clean) blended at LUT intensity, plus saturation/contrast. Use for color correction, LUTs or a "cinematic look".
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Color grade

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\color_grade.py --job <job>
```
- Writes `look.cube`, `color_filter.txt` (applied at render), `preview_before.png`, `preview_after.png`. Show the user both PNGs.
- Preset `color`: `look`, `lut_intensity` (0.8 = 80%), `saturation` (1.2 = 120), `contrast`, `brightness`.
- Custom LUT: copy any `.cube` file over `work/<job>/look.cube` after running (or add a new look function in `tools/color_grade.py`).
- This replaces the Premiere "adjustment layer + Lumetri" step: the grade is applied to the whole sequence in one pass.



==================================================
# SKILL: graphics
==================================================

---
name: graphics
description: Animated word-highlight captions and stylised looks (film grain, scanlines, glow, lens distortion, chromatic aberration, vignette); also analyse a reference video's style into a preset. Use for captions, subtitles, text pop-ups or a stylised look.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Graphics & captions

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\graphics.py --job <job>
```
- Needs `cut_words.json` (from rough-cut). Writes `captions.ass`, `effects_filter.txt`, `graphics_events.json` (caption pop times, used by sfx).
- Preset `graphics`: `words_per_caption`, `font`, `font_size_ratio`, `primary_color`/`highlight_color` (RRGGBB), `outline_px`, `position` (lower/center), `uppercase`, `pop_animation`.
- `effects`: `film_grain` (0-15), `scanlines` (bool), `glow` (bool), `lens_distortion` (-0.1..0.1), `chromatic_aberration` (px, 2-6), `vignette`.
- Fix typos in captions by editing `cut_words.json` then re-running this script.

## Learn a style from a reference video
1. Download (user must confirm the URL): `F:\video-editor\.venv\Scripts\yt-dlp.exe -f "bv*[height<=1080]+ba/b" -o "input/ref.%(ext)s" <URL>`
2. Measure: cut pacing (`ffmpeg -i input/ref.* -vf "select='gt(scene,0.3)',showinfo" -f null -` -> cuts per minute), grab frames every few seconds (`-vf fps=1/5`) and look at them for caption font/size/colour/position, grade and effects.
3. Save as `presets/<name>.json` (copy `default.json`, change values, put the findings in `notes`). Use with `--preset <name>`.



==================================================
# SKILL: motion-graphics
==================================================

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



==================================================
# SKILL: broll-sfx
==================================================

---
name: broll-sfx
description: B-roll and sound effects for beats in the beat map - web screen recordings and screenshots of real sites/tools/GitHub repos (Puppeteer), AI B-roll and background swaps (Higgsfield connector or prompts), and soft SFX on every graphic entry. Use when the storyboard calls for web_capture / ai_broll beats or the user asks for B-roll.
---

Project folder: F:\video-editor. Node workspace: `F:\video-editor\studio`.

# B-roll & SFX

## Web captures (real sites, tools, GitHub repos, logos)
```powershell
cd F:\video-editor\studio
node web_capture.mjs shot   https://example.com ..\work\<job>\broll\site.png --w 1920 --h 1080 [--full]
node web_capture.mjs record https://example.com ..\work\<job>\broll\site.mp4 --sec 6 --scroll
```
Only open URLs the user gave or the script clearly names. No logins, no personal data. For a quick look use the built-in browser pane.
Logos: prefer the brand's official press kit; keep them small and factual (no implied endorsement).

## AI B-roll / background replacement
- If a Higgsfield connector/plugin is enabled in the session, use it for B-roll clips and studio/office background swaps.
  It is **not connected yet**: the user adds it in Claude settings -> Connectors (higgsfield.ai). Generation costs credits: confirm before generating.
- Without it, write prompts with `ai-cinematic-prompt-director` + `cinematic-lighting`; the user generates them and the clips go in `work/<job>/broll/`.
- Match the grade: run B-roll through the job's `color_filter.txt` from `color-grade`.

## Placing B-roll
Trim each clip to its beat (`ffmpeg -ss 0 -t <len> -i clip -vf scale=1920:1080,fps=24000/1001 ...`) and replace/overlay the A-roll picture for that beat; the voice track stays.

## SFX
- Soft pop/click on graphic entries, whoosh on full-screen transitions, nothing on plain captions. Use `assets/sfx/` (synth pack from `sfx`) or royalty-free files the user owns.
- Ask `sound-design:sound-design` for levels/choices when unsure; store them in the preset `sfx` block.



==================================================
# SKILL: sfx
==================================================

---
name: sfx
description: Synthesise a small SFX pack (pop, click, whoosh) and sync hits to caption pop-ups and cuts on the timeline. Use when the user wants sound effects on text/graphics.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# SFX

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\sfx.py --make-pack        # build assets/sfx/pop.wav, click.wav, whoosh.wav
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\sfx.py --job <job>        # build work/<job>/sfx.wav
```
- Run after `graphics` (uses `graphics_events.json`).
- Preset `sfx`: `pop_every_n_captions` (1 = every caption, 4 = every 4th), `whoosh_on_cuts`, `volume_db`.
- To use better sounds, drop 48 kHz `pop.wav` / `whoosh.wav` into `assets/sfx/` (they won't be overwritten).



==================================================
# SKILL: background-music
==================================================

---
name: background-music
description: Add background music under the dialogue - local file or a yt-dlp download of a track the user has rights to - looped, faded, low volume and auto-ducked under the voice. Use for music beds.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Background music

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\music.py --job <job> --file assets\music\<track>.mp3
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\music.py --job <job> --url "<link the user gave>"
```
- Only royalty-free / licensed music (YouTube Audio Library, NCS-style tracks with their attribution rules, the user's own). Ask the user for the link; don't pick random YouTube songs - Content ID will claim them.
- With no args it uses preset `music.file`, else the first file in `assets/music/`.
- Preset `music`: `volume_db` (-24 default; -18 louder, -30 quieter), `duck` (sidechain under voice at render), `fade_sec`.



==================================================
# SKILL: export-master
==================================================

---
name: export-master
description: Final checks and export - verify framing, sync, loudness and length, then render the final MP4 (YouTube 4K 2160p 23.976 by default, 1080p on request) to F:\video-editor\output. Use when the user approves the review cut.
---

Project folder: F:\video-editor.

# Export master

1. Self-QC first: `watch:watch` on `work/<job>/review.mp4`, plus:
   - `ffprobe` size/fps/duration; loudness `ffmpeg -i <file> -af ebur128=peak=true -f null -` (-14 LUFS, true peak <= -1 dBTP);
   - stills at the first frame, each graphic beat and the last frame (no black frames, no cut-off text, captions in the safe zone).
2. Export (approved only):
   ```powershell
   F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\edit_video.py --job <job> --export
   ```
   -> `output/<job>_2160p_<date>.mp4` (preset `export`: height 2160, fps 24000/1001, h264_qsv, AAC 320k).
   1080p: a preset with `export.height` 1080. Remotion-only projects: `npx remotion render ... --codec=h264` into `output/`.
3. Report path, length, size. Offer shorts (`gta-clipper-skill:gta-clipper-skill`) and title/description (`world-class-brand-copywriter:world-class-brand-copywriter`).



==================================================
# SKILL: learn-preset
==================================================

---
name: learn-preset
description: Self-learning step - turn the user's review feedback and manual edits from this conversation into preset/skill changes so the next video comes out right on the first try. Use after a review, or when the user says "build everything into the preset" / "remember this style".
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Learn preset

1. Collect every change the user asked for in this conversation (tighter cuts, bigger captions, warmer grade, quieter music, ...) and what was actually changed in `work/<job>/` (compare `work/<job>/preset_used.json` with the current preset; check hand-edited `cut_words.json`, `look.cube`, `edl.json`).
2. Map each to a preset key (e.g. "cuts too jumpy" -> raise `rough_cut.max_gap_sec`; "captions small" -> `graphics.font_size_ratio`; "music loud" -> lower `music.volume_db`).
3. Show the user the list of preset changes (old -> new) and apply them to `presets/<preset>.json`. Append a dated line to its `notes` explaining why.
4. If a fix can't be expressed as a preset value, update the relevant script in `tools/` and the matching SKILL.md, and say so.
5. Never delete a preset; to try a new style, copy it to `presets/<new>.json`.



==================================================
# SKILL: beat-sync
==================================================

---
name: beat-sync
description: Find the beats, downbeats and hits in a music track with librosa (tools/beat_sync.py) and put cuts, caption pops, SFX, transitions and motion-graphics keyframes on the beat. Use when the user wants a beat-synced edit, "music pe cut karo", cuts on the beat, a montage or a lyric/music video.
---

# Beat sync (librosa)

librosa 0.10.2 is already in our `.venv` (with numpy 1.26.4 for WhisperX: never upgrade it). Source clone for reference: `repos/librosa` (ISC license).

## Run
```
.venv\Scripts\python.exe tools\beat_sync.py <music.wav|mp3> [work\<job>\beats.json] --fps 30 --beats-per-bar 4
```
Use the edit's real fps (23.976 for the YouTube master, 30 for reels). Output JSON: `tempo_bpm`, `beats`, `downbeats` (= `cut_points`), `onsets`, `strong_onsets`; each item has `t` (seconds) and `frame`.

## How to use the result
- **Cuts / scene changes / transitions**: on `downbeats` (every bar). Fast montage: every `beats` item. Never cut more often than the styleguide's cuts/min allows.
- **Caption pops, keyword stamps, SFX hits**: snap each one to the nearest `beats` or `strong_onsets` item within ±3 frames of where it would go anyway; don't move words far from the speech.
- **Remotion / HyperFrames**: pass the frame numbers in as props (`beats.json` -> `const BEATS=[...]`) and key `spring()`/`interpolate()` starts on them.
- **FFmpeg pipeline**: use the seconds in `edl.json` cut times and in the `sfx` stage hit list.
- After editing, check sync by watching `review.mp4` (`watch:watch`) before showing the user.
- Only use music the user has rights to (CLAUDE.md rule).



==================================================
# SKILL: davinci-resolve
==================================================

---
name: davinci-resolve
description: Optional route - hand the pipeline's cut and assets to DaVinci Resolve via its Python scripting API (import media, build a timeline from edl.json, render). Use only when the user explicitly wants Resolve instead of the FFmpeg pipeline.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# DaVinci Resolve (optional)

Status on this PC: **not installed**. Blockers: C: has ~1.6 GB free (Resolve needs ~4 GB+ on C:), and Intel UHD 620 is below Resolve's GPU requirement - expect slowness or crashes.

User steps (Claude can't do these - the download needs a registration form):
1. Free 10+ GB on C:.
2. Download DaVinci Resolve (free) from blackmagicdesign.com/products/davinciresolve and install.
3. In Resolve: Preferences -> System -> General -> "External scripting using" = Local.

Then Claude can script it:
```powershell
$env:RESOLVE_SCRIPT_API = "C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\Developer\Scripting"
$env:RESOLVE_SCRIPT_LIB = "C:\Program Files\Blackmagic Design\DaVinci Resolve\fusionscript.dll"
$env:PYTHONPATH = "$env:RESOLVE_SCRIPT_API\Modules"
```
```python
import DaVinciResolveScript as dvr
resolve = dvr.scriptapp("Resolve")   # Resolve must be open
pm = resolve.GetProjectManager(); proj = pm.CreateProject("job")
mp = proj.GetMediaPool(); clips = mp.ImportMedia([r"F:\video-editor\work\job\cut.mov"])
mp.CreateTimelineFromClips("job", clips)
```
Note: in the free version, external scripting may be limited to Resolve's own console (Workspace -> Console); full external control may need Resolve Studio. Test `scriptapp` returns non-None before promising control.



==================================================
# FILE: styleguide.md
==================================================

# Style guide

Written by the `brand-style` skill from videos in `input/reference/`. One `## <style>` section per reference look
(pacing, typography, captions + highlight colours, colour palette/grade, camera & lighting, graphics, SFX & music).
The matching numbers live in `presets/<style>.json`. Director feedback is added here by `learn-preset`.

## default
- Captions: Arial Black, uppercase, 3 words per group, white with cyan (#00E5FF) highlight, lower third, pop animation.
- Keyword colours: green = key term, red = mistake/error (use in motion graphics).
- Grade: autumn LUT at 80%, saturation 1.2, light film grain, vignette.
- Graphics only on numbers, lists, named concepts, tools/websites; talking head otherwise.

