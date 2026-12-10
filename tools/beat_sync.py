"""Beat sync with librosa: music file -> beats.json (tempo, beats, downbeats, onsets, frame numbers).

Usage:
  .venv\\Scripts\\python.exe tools\\beat_sync.py <music.wav|mp3> [out.json] [--fps 30] [--beats-per-bar 4]

Output (seconds and frame numbers at --fps):
  tempo_bpm, beats[], downbeats[] (every Nth beat, starting at the strongest phase),
  onsets[] (sharp hits), strong_onsets[] (top 25% by strength), cut_points[] (downbeats, for cuts/transitions)
Use it to put cuts, caption pops, SFX hits and motion-graphics keyframes on the beat
(Remotion: frame numbers; FFmpeg: seconds).
"""
import argparse
import json
from pathlib import Path

import common  # noqa: F401  (keeps caches on F:)
import librosa
import numpy as np


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("out", nargs="?")
    ap.add_argument("--fps", type=float, default=30.0)
    ap.add_argument("--beats-per-bar", type=int, default=4)
    a = ap.parse_args()

    y, sr = librosa.load(a.audio, sr=22050, mono=True)
    hop = 512
    onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop)
    tempo = float(np.atleast_1d(tempo)[0])
    beats = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)

    # Downbeats: pick the phase (0..N-1) whose beats carry the most onset energy.
    n = max(1, a.beats_per_bar)
    strength = onset_env[np.clip(beat_frames, 0, len(onset_env) - 1)] if len(beat_frames) else np.array([])
    phase = int(np.argmax([strength[p::n].sum() for p in range(n)])) if len(strength) >= n else 0
    downbeats = beats[phase::n]

    on_frames = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=hop)
    onsets = librosa.frames_to_time(on_frames, sr=sr, hop_length=hop)
    on_str = onset_env[on_frames] if len(on_frames) else np.array([])
    strong = onsets[on_str >= np.percentile(on_str, 75)] if len(on_str) else np.array([])

    def pack(ts):
        return [{"t": round(float(t), 3), "frame": int(round(t * a.fps))} for t in ts]

    res = {
        "file": str(Path(a.audio).resolve()),
        "duration": round(len(y) / sr, 3),
        "fps": a.fps,
        "tempo_bpm": round(tempo, 2),
        "beats": pack(beats),
        "downbeats": pack(downbeats),
        "cut_points": pack(downbeats),
        "onsets": pack(onsets),
        "strong_onsets": pack(strong),
    }
    out = Path(a.out) if a.out else Path(a.audio).with_suffix(".beats.json")
    out.write_text(json.dumps(res, indent=1))
    print(f"tempo {res['tempo_bpm']} bpm | {len(beats)} beats | {len(downbeats)} downbeats | "
          f"{len(onsets)} onsets -> {out}")


if __name__ == "__main__":
    main()
