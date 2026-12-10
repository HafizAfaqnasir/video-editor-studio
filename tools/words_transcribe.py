"""Transcribe audio/video -> <name>.words.json ([{s,e,w}]) with faster-whisper (CPU int8).
usage: python tools/words_transcribe.py <media> [--model small] [--start 0 --end 0]
"""
import argparse, json, os, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
try:
    import common  # noqa: F401  (points HF/torch caches to F:)
except Exception:
    pass
from faster_whisper import WhisperModel


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("media"); ap.add_argument("--model", default="small")
    ap.add_argument("--out")
    a = ap.parse_args()
    m = WhisperModel(a.model, device="cpu", compute_type="int8", cpu_threads=os.cpu_count())
    import subprocess, numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.media, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
    segs, info = m.transcribe(audio, language="en", word_timestamps=True, vad_filter=True)
    words = []
    for s in segs:
        for w in s.words or []:
            words.append({"s": round(w.start, 2), "e": round(w.end, 2), "w": w.word.strip()})
        if len(words) % 500 < 20:
            print(f"{s.end:.0f}s", flush=True)
    out = pathlib.Path(a.out or pathlib.Path(a.media).with_suffix(".words.json"))
    out.write_text(json.dumps(words), encoding="utf-8")
    print(f"wrote {out} ({len(words)} words)")


if __name__ == "__main__":
    main()
