#!/usr/bin/env python3
"""Transcribe a video with faster-whisper (word timestamps).

Writes transcript.json and transcript.txt next to the video.
Usage: python3 transcribe.py work/<id>/source.mp4 [--model small] [--language hi]
"""
import argparse
import json
import os
import sys
import time


def hms(t):
    t = int(t)
    return f"{t // 3600:02d}:{t % 3600 // 60:02d}:{t % 60:02d}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--model", default="small", help="tiny/base/small/medium/large-v3")
    ap.add_argument("--language", default=None, help="e.g. en, hi (default: auto-detect)")
    ap.add_argument("--device", default="auto", help="auto/cpu/cuda")
    a = ap.parse_args()

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("faster-whisper missing: pip install -r requirements.txt")

    device = a.device
    if device == "auto":
        device = "cpu"
        try:
            import ctranslate2
            if ctranslate2.get_cuda_device_count() > 0:
                device = "cuda"
        except Exception:
            pass
    compute = "float16" if device == "cuda" else "int8"
    print(f"✓ Transcribe kar raha hoon… (model={a.model}, device={device})")

    model = WhisperModel(a.model, device=device, compute_type=compute)
    segments, info = model.transcribe(
        a.video, language=a.language, word_timestamps=True, vad_filter=True,
        vad_parameters={"min_silence_duration_ms": 500}, beam_size=5,
    )
    total = info.duration or 0
    out_segs, last_print = [], time.time()
    for s in segments:
        words = [{"start": round(w.start, 2), "end": round(w.end, 2), "word": w.word.strip()}
                 for w in (s.words or []) if w.word.strip()]
        out_segs.append({"start": round(s.start, 2), "end": round(s.end, 2),
                         "text": s.text.strip(), "words": words})
        if time.time() - last_print > 15 and total:
            print(f"  … {hms(s.end)} / {hms(total)} ({100 * s.end / total:.0f}%)")
            last_print = time.time()

    folder = os.path.dirname(os.path.abspath(a.video))
    with open(os.path.join(folder, "transcript.json"), "w", encoding="utf-8") as f:
        json.dump({"language": info.language, "duration": total, "segments": out_segs},
                  f, ensure_ascii=False)
    with open(os.path.join(folder, "transcript.txt"), "w", encoding="utf-8") as f:
        for s in out_segs:
            f.write(f"[{hms(s['start'])}] {s['text']}\n")
    print(f"✓ Done: {len(out_segs)} segments, language={info.language}")


if __name__ == "__main__":
    main()
