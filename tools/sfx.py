"""SFX: synthesise a small pack (pop, click, whoosh) and lay hits on caption pops / cuts.

Usage: python tools/sfx.py --job NAME [--preset default] [--make-pack]
Pack goes to assets/sfx/*.wav (drop your own pop.wav / whoosh.wav there to override).
Writes work/NAME/sfx.wav (same length as the cut) for render.py to mix.
"""
import argparse

import numpy as np
import soundfile as sf

from common import ASSETS, duration, job_dir, load_preset, read_json

SR = 48000
PACK = ASSETS / "sfx"


def env(n, attack, decay):
    t = np.arange(n) / SR
    return np.minimum(1, t / attack) * np.exp(-t / decay)


def make_pack():
    PACK.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(7)
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    freq = 900 * np.exp(-t * 25) + 300
    pop = np.sin(2 * np.pi * np.cumsum(freq) / SR) * env(n, 0.002, 0.03)
    n2 = int(0.03 * SR)
    click = rng.standard_normal(n2) * env(n2, 0.0005, 0.004)
    n3 = int(0.6 * SR)
    noise = rng.standard_normal(n3)
    # sweep a simple one-pole low-pass up then down for a whoosh
    cut = 0.02 + 0.25 * np.sin(np.pi * np.arange(n3) / n3) ** 2
    out, y = np.zeros(n3), 0.0
    for i in range(n3):
        y += cut[i] * (noise[i] - y)
        out[i] = y
    whoosh = out * np.sin(np.pi * np.arange(n3) / n3) ** 1.5
    for name, x in {"pop": pop, "click": click, "whoosh": whoosh}.items():
        x = 0.9 * x / np.max(np.abs(x))
        if not (PACK / f"{name}.wav").exists():
            sf.write(PACK / f"{name}.wav", np.stack([x, x], 1), SR)
    print(f"[sfx] pack ready in {PACK}")


def load(name):
    x, sr = sf.read(PACK / f"{name}.wav", always_2d=True)
    if sr != SR:
        raise SystemExit(f"{name}.wav must be {SR} Hz")
    return x[:, :2] if x.shape[1] >= 2 else np.repeat(x, 2, 1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--job")
    ap.add_argument("--preset", default="default")
    ap.add_argument("--make-pack", action="store_true")
    a = ap.parse_args()
    make_pack()
    if a.make_pack or not a.job:
        return
    cfg = load_preset(a.preset)["sfx"]
    d = job_dir(a.job)
    total = duration(d / "cut.mov")
    track = np.zeros((int(total * SR) + SR, 2))
    hits = []
    pops = read_json(d / "graphics_events.json")["caption_pops"] if (d / "graphics_events.json").exists() else []
    hits += [(t, "pop") for t in pops[::max(1, cfg["pop_every_n_captions"])]]
    if cfg.get("whoosh_on_cuts"):
        off = 0.0
        for s, e in read_json(d / "edl.json")["intervals"][:-1]:
            off += e - s
            hits.append((max(0, off - 0.3), "whoosh"))
    gain = 10 ** (cfg["volume_db"] / 20)
    for t, name in hits:
        x = load(name) * gain
        i = int(t * SR)
        track[i:i + len(x)] += x[: len(track) - i]
    sf.write(d / "sfx.wav", np.clip(track[: int(total * SR)], -1, 1), SR)
    print(f"[sfx] {len(hits)} hits -> {d / 'sfx.wav'}")


if __name__ == "__main__":
    main()
