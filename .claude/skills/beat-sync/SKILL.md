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
