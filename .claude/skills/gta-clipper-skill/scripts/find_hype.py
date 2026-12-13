#!/usr/bin/env python3
"""Score every moment of a stream and list the top candidate windows.

Signals (each z-scored, then combined):
  audio  – loudness spikes vs the stream's own baseline (screams, laughs, explosions)
  speech – words/sec + hype words in the transcript
  chat   – messages/sec from chat.json (if present)

Usage: python3 find_hype.py work/<id> [--window 30] [--top 25]
Writes work/<id>/hype.json
"""
import argparse
import json
import os
import re
import subprocess
import sys

import numpy as np

HYPE_WORDS = {
    # English
    "omg", "oh", "wow", "what", "no", "yes", "yeah", "lets", "go", "insane", "crazy", "bro",
    "dude", "run", "help", "dead", "died", "kill", "killed", "clutch", "gg", "wtf", "holy",
    "wait", "stop", "nooo", "noo", "yo", "haha", "hahaha", "lol",
    # Hindi / Hinglish
    "bhai", "arre", "arey", "abe", "kya", "bhaag", "bhago", "bachao", "maar", "mar", "gaya",
    "gaye", "mara", "chalo", "jaldi", "pakad", "pagal", "bhagwan", "yaar", "oye", "bas",
    "kaise", "dekho", "dekh",
}
SR = 8000


def hms(t):
    t = int(t)
    return f"{t // 3600:02d}:{t % 3600 // 60:02d}:{t % 60:02d}"


def loudness_per_second(video):
    """Stream audio through ffmpeg; return dB RMS per second (memory-safe for long streams)."""
    cmd = ["ffmpeg", "-loglevel", "error", "-i", video, "-vn", "-ac", "1", "-ar", str(SR),
           "-f", "s16le", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    vals, chunk = [], SR * 2
    while True:
        buf = p.stdout.read(chunk)
        if not buf:
            break
        x = np.frombuffer(buf, dtype=np.int16).astype(np.float32) / 32768.0
        vals.append(20 * np.log10(np.sqrt(np.mean(x * x)) + 1e-6))
    p.wait()
    return np.array(vals, dtype=np.float32)


def z(x):
    if x.size == 0 or np.std(x) < 1e-9:
        return np.zeros_like(x)
    return (x - np.median(x)) / (np.std(x) + 1e-9)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("workdir")
    ap.add_argument("--window", type=int, default=30, help="window length in seconds")
    ap.add_argument("--top", type=int, default=25)
    a = ap.parse_args()

    video = os.path.join(a.workdir, "source.mp4")
    if not os.path.exists(video):
        sys.exit(f"missing {video}")

    print("✓ Audio loudness measure kar raha hoon…")
    loud = loudness_per_second(video)
    n = len(loud)
    if n == 0:
        sys.exit("no audio found")

    # speech: words/sec + hype words
    speech = np.zeros(n, dtype=np.float32)
    segs = []
    tpath = os.path.join(a.workdir, "transcript.json")
    if os.path.exists(tpath):
        segs = json.load(open(tpath, encoding="utf-8"))["segments"]
        for s in segs:
            for w in s["words"]:
                i = int(w["start"])
                if 0 <= i < n:
                    speech[i] += 1.0
                    tok = re.sub(r"[^\w]", "", w["word"].lower())
                    if tok in HYPE_WORDS or re.fullmatch(r"(.)\1{2,}", tok or "x") \
                            or "!" in w["word"]:
                        speech[i] += 2.0
    else:
        print("  (no transcript.json — run transcribe.py first for better results)")

    chat = np.zeros(n, dtype=np.float32)
    has_chat = False
    cpath = os.path.join(a.workdir, "chat.json")
    if os.path.exists(cpath):
        msgs = json.load(open(cpath, encoding="utf-8"))
        for m in msgs:
            i = int(m["t"])
            if 0 <= i < n:
                chat[i] += 1
        has_chat = len(msgs) > 50
        # chat reacts a few seconds late: shift back ~5s
        chat = np.concatenate([chat[5:], np.zeros(5, dtype=np.float32)])

    # local baseline for loudness: spike relative to the surrounding 2 minutes
    k = 121
    pad = np.pad(loud, k // 2, mode="edge")
    baseline = np.convolve(pad, np.ones(k) / k, mode="valid")[:n]
    loud_spike = np.clip(loud - baseline, 0, None)

    W = max(5, a.window)

    def win_sum(x, peak=False):
        if peak:
            return np.array([x[i:i + W].max() if i + W <= n else x[i:].max() for i in range(n)])
        c = np.concatenate([[0], np.cumsum(x)])
        return np.array([c[min(i + W, n)] - c[i] for i in range(n)])

    sa = z(win_sum(loud_spike, peak=True) + 0.1 * win_sum(loud_spike))
    ss = z(win_sum(speech))
    sc = z(win_sum(chat)) if has_chat else np.zeros(n)
    score = (0.45 * sa + 0.30 * ss + 0.25 * sc) if has_chat else (0.6 * sa + 0.4 * ss)

    # pick top non-overlapping windows
    order = np.argsort(-score)
    picked, taken = [], np.zeros(n, dtype=bool)
    for i in order:
        if len(picked) >= a.top:
            break
        i = int(i)
        if i + W > n or taken[max(0, i - W // 2):i + W].any():
            continue
        taken[i:i + W] = True
        text = " ".join(s["text"] for s in segs if s["end"] > i and s["start"] < i + W)
        picked.append({
            "start": hms(i), "end": hms(i + W), "start_s": i, "end_s": i + W,
            "score": round(float(score[i]), 2),
            "audio": round(float(sa[i]), 2), "speech": round(float(ss[i]), 2),
            "chat": round(float(sc[i]), 2) if has_chat else None,
            "text": text[:400],
        })

    with open(os.path.join(a.workdir, "hype.json"), "w", encoding="utf-8") as f:
        json.dump({"window": W, "has_chat": has_chat, "duration": n, "candidates": picked},
                  f, ensure_ascii=False, indent=1)

    print(f"✓ High-engagement candidates: {len(picked)}  (chat signal: {'yes' if has_chat else 'no'})\n")
    for c in picked:
        print(f"[{c['start']}–{c['end']}] score {c['score']:+.2f}  "
              f"(audio {c['audio']:+.1f}, speech {c['speech']:+.1f}"
              + (f", chat {c['chat']:+.1f}" if has_chat else "") + ")")
        if c["text"]:
            print(f"    {c['text'][:160]}")
    print(f"\nSaved {os.path.join(a.workdir, 'hype.json')}. Now read transcript.txt around these and write clips.json.")


if __name__ == "__main__":
    main()
