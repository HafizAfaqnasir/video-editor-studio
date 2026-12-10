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
