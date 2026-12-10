"""Free local voice (Kokoro-82M v1.0, Apache-2.0) for AI influencers. CPU, fast.

Run with the existing kokoro-onnx env (no install in the main .venv):
  K=F:\\video-editor\\repos\\contentskills\\.tools\\venv-voice\\Scripts\\python.exe
  %K% tools\\kokoro_tts.py --text "Hello" --voice am_michael --out a.wav
  %K% tools\\kokoro_tts.py --character coach_marcus --script 1           (uses bible.kokoro_voice)
  %K% tools\\kokoro_tts.py --character coach_marcus --script all
  %K% tools\\kokoro_tts.py --samples coach_marcus --voices am_michael,am_onyx,am_fenrir
  --voice can be a blend: "am_michael:0.6,am_onyx:0.4"  (in --voices separate entries with ';' when using blends)
Model + voices: assets/voice-models/kokoro-v1.0 (from huggingface onnx-community/Kokoro-82M-v1.0-ONNX).
"""
import argparse
import glob
import json
import os
import re
import sys
import wave

import numpy as np
from kokoro_onnx import Kokoro

ROOT = r"F:\video-editor"
MDIR = os.path.join(ROOT, "assets", "voice-models", "kokoro-v1.0")
NPZ = os.path.join(MDIR, "voices-en.npz")


def ensure_voices():
    bins = sorted(glob.glob(os.path.join(MDIR, "voices", "*.bin")))
    if os.path.exists(NPZ) and os.path.getmtime(NPZ) >= max(os.path.getmtime(b) for b in bins):
        return
    data = {os.path.splitext(os.path.basename(b))[0]: np.fromfile(b, dtype=np.float32).reshape(-1, 1, 256) for b in bins}
    np.savez(NPZ, **data)


def style(k, spec):
    parts = [p.split(":") for p in spec.split(",")]
    if len(parts) == 1:
        return parts[0][0]
    total = sum(float(w) for _, w in parts)
    return sum(k.get_voice_style(n) * (float(w) / total) for n, w in parts)


def save_wav(path, audio, sr):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    pcm = (np.clip(audio, -1, 1) * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    return len(pcm) / sr


def synth(k, text, voice, speed, out):
    audio, sr = k.create(text, voice=style(k, voice), speed=speed, lang="en-us")
    secs = save_wav(out, audio, sr)
    words = len(re.findall(r"\w+", text))
    print(f"{out}  {secs:.1f}s  {words} words  voice={voice} speed={speed}", flush=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--text")
    p.add_argument("--character")
    p.add_argument("--script", help="script number or 'all'")
    p.add_argument("--samples", help="character slug: render script 1 with each of --voices")
    p.add_argument("--voices", default="am_michael,am_onyx,am_fenrir,am_eric,am_adam")
    p.add_argument("--voice")
    p.add_argument("--speed", type=float)
    p.add_argument("--out")
    p.add_argument("--list", action="store_true")
    a = p.parse_args()

    ensure_voices()
    k = Kokoro(os.path.join(MDIR, "model.onnx"), NPZ)
    if a.list:
        print(" ".join(sorted(k.get_voices())))
        return

    slug = a.character or a.samples
    char = None
    if slug:
        with open(os.path.join(ROOT, "influencers", slug, "character.json"), encoding="utf-8") as f:
            char = json.load(f)
    vdir = os.path.join(ROOT, "work", f"influencer_{slug}", "voice") if slug else os.getcwd()

    if a.samples:
        text = char["scripts"][0]["text"]
        for v in a.voices.replace(";", "|").split("|") if (";" in a.voices or "|" in a.voices) else a.voices.split(","):
            synth(k, text, v, a.speed or 1.0, os.path.join(vdir, "samples", f"sample_{v.replace(':', '').replace(',', '+')}.wav"))
        return

    voice = a.voice or (char or {}).get("bible", {}).get("kokoro_voice", "am_michael")
    speed = a.speed or (char or {}).get("bible", {}).get("kokoro_speed", 1.0)
    if a.text:
        synth(k, a.text, voice, speed, a.out or "kokoro.wav")
    elif char and a.script:
        picks = char["scripts"] if a.script == "all" else [s for s in char["scripts"] if str(s["n"]) == a.script]
        for s in picks:
            name = f"{s['n']:02d}_{re.sub(r'[^a-z0-9]+', '_', s['title'].lower()).strip('_')}.wav"
            synth(k, s["text"], voice, speed, os.path.join(vdir, name))
    else:
        sys.exit("give --text, or --character with --script, or --samples")


if __name__ == "__main__":
    main()
