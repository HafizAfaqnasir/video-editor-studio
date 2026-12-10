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
