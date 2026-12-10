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
