---
name: manim
description: Make 3Blue1Brown-style explainer animations with Manim Community (graphs, equations, geometry, number lines, algorithms, step-by-step concepts) as MP4 or transparent overlays for the edit. Use for maths, science, finance or data explainers, "explain this concept visually", animated formulas and graphs, or when the user names Manim or 3Blue1Brown.
---
# Manim (explainer animation in Python)
Program: `F:\video-editor\repos\manim\.venv\Scripts\manim.exe` (Community v0.22.1, MIT, own venv). Docs: `repos/manim/docs/source`, examples: `repos/manim/example_scenes`.

1. Agree on one idea per scene and a beat list (what appears, what moves, what is concluded). For a longer video, get the storyboard approved first.
2. Copy `references/template.py` to `work/<job>/manim/scene.py` and change it. Keep its vertical block at the top: without it a 9:16 render leaves most of the screen empty.
3. Set `$env:TEMP` and `$env:TMP` by dot-sourcing `tools\f-drive-env.ps1`, then render with `--media_dir work/<job>/manim/media`:
   - draft: `manim render -r 540,960 --fps 15 scene.py Name`
   - final: `-r 1080,1920 --fps 30` (reel) or `-r 1920,1080 --fps 30` (YouTube; match the edit's fps)
   - one still: add `-s`; overlay with alpha: add `-t` (gives a .mov to composite with FFmpeg)
4. Look at a contact sheet of the render before showing it: nothing cut off, no overlaps, text readable on a phone.

Rules
- Formulas: use `MathTypst("integral_0^1 x^2 dif x = 1/3")` (Typst syntax). `MathTex`, `Tex` and default `DecimalNumber`/axis numbers need LaTeX, which is not installed; use `Text` for numbers.
- Keep objects inside `config.frame_width * 0.85`; in vertical video leave the bottom 20% free for captions and app buttons.
- Motion shows the idea: `Transform`, `ValueTracker` + `always_redraw`, then a short `wait`. Two or three colours.
- Check every fact and number. Use your own look and words, not a copy of a 3Blue1Brown video.
- Voice: `tools/kokoro_tts.py`, then set `run_time` / `wait` to the narration; mix with our audio skills.
- The CPU renders about 4-10 fps in moving 1080x1920 shots, so draft small first.
