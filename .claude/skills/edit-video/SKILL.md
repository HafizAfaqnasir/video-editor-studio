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
