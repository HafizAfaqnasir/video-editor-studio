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
