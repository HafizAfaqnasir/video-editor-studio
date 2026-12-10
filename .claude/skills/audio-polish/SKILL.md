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
