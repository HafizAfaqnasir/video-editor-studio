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
