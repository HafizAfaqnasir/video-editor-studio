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
