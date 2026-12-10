"""Original score + sound design for The Rare Drop website walkthrough (50.9 s, 100 BPM, D minor -> F).
Everything is synthesised (instruments from vertex_sound.py), so the audio is fully owned.
Times follow work/trd_hf/index.html (scene starts) and each scene's timeline.
usage: python tools/trd_sound.py <out_dir>   -> music.wav, sfx.wav
"""
import os
import sys

import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
import vertex_sound as vs  # noqa: E402

DUR = 57.1
vs.DUR = DUR
vs.N = int(vs.SR * DUR)
vs.rng = np.random.default_rng(48)
SR, N = vs.SR, vs.N
add, tt, env, filt, hz = vs.add, vs.tt, vs.env, vs.filt, vs.hz

BPM = 100
BEAT = 60 / BPM          # 0.6 s
BAR = 4 * BEAT           # 2.4 s
GROOVE_IN = 6.0          # home scene: the beat starts with the website
GROOVE_OUT = 51.7        # cta: the beat drops away under the closing line

# Dm - Bb - F - C  (i - VI - III - VII), voiced low and warm
CH = [[50, 53, 57, 62], [46, 50, 53, 58], [53, 57, 60, 65], [48, 52, 55, 60]]
BASS = [38, 34, 41, 36]
ARP = [[62, 65, 69, 74], [58, 62, 65, 70], [65, 69, 72, 77], [60, 64, 67, 72]]


def buf():
    return np.zeros((N, 2))


def pop(f=900, d=0.12):
    t = tt(d)
    fr = f * (1 + 1.5 * np.exp(-t / 0.01))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / 0.03) * 0.8


def fall_whistle(d=0.45):
    t = tt(d)
    f = 2200 * (0.3 ** (t / d))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.3 + 0.7 * t / d) * 0.22


def plink(f0=520, d=0.5):
    """water drop: a sine whose pitch jumps up fast (the classic 'bloop')."""
    t = tt(d)
    f = f0 * (1 + 2.2 * (1 - np.exp(-t / 0.018)))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.07) * 0.9


def tap(var=0.0):
    """soft screen tap: short filtered click + tiny low thump."""
    k = vs.keyclick(var) * 0.8
    t = tt(0.06)
    th = np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.012) * 0.5
    out = np.zeros(max(len(k), len(th)))
    out[:len(k)] += k
    out[:len(th)] += th
    return out


def score():
    m, dr = buf(), buf()
    # intro (0 - 6): low pad + sub, bell motif on the hook words
    add(m, vs.pad_chord([38, 50, 53, 57], 6.4, cutoff=900, a=0.05, r=1.2), 0.0, 0.55)
    add(m, vs.sub(hz(26), 3.3), 0.0, 0.5)
    for t, n in ((0.25, 74), (1.75, 77), (2.15, 81)):
        add(m, vs.bell(hz(n), 1.8, idx=1.2, bright=0.8), t, 0.16, pan=0.2)
    # the drop moment: pad swells into it, then near-silence before the impact
    add(m, vs.pad_chord([53, 57, 60, 65], 2.6, cutoff=1600, a=1.6, r=0.4), 3.4, 0.4)
    # groove: 100 BPM from the website onward
    b = 0
    t0 = GROOVE_IN
    while t0 + b * BAR < GROOVE_OUT - 0.01:
        bs = t0 + b * BAR
        c = b % 4
        add(m, vs.pad_chord(CH[c], BAR + 0.3, cutoff=1300, a=0.25, r=0.4), bs, 0.32)
        for k in range(8):  # 8th-note arp (felt pluck)
            n = ARP[c][[0, 2, 1, 3, 2, 1, 3, 2][k]]
            add(m, vs.pluck(hz(n), 0.45, cutoff=2400), bs + k * BEAT / 2, 0.22, pan=-0.35 + 0.1 * k)
        add(m, vs.sub(hz(BASS[c]), BEAT * 1.6), bs, 0.55)
        add(m, vs.sub(hz(BASS[c]), BEAT * 1.0), bs + 2.5 * BEAT, 0.4)
        add(m, vs.sub(hz(BASS[c] + 12), BEAT * 0.9), bs + 2.5 * BEAT, 0.18)  # upper octave so phones hear it
        for k in range(4):
            if b >= 1 or k >= 2:
                add(dr, vs.kick(0.35, 120, 42, punch=0.7), bs + k * BEAT, 0.42 if k % 2 == 0 else 0.3)
            add(dr, vs.hat(0.06), bs + k * BEAT + BEAT / 2, 0.09, pan=0.3)
            if k in (1, 3) and b >= 2:
                add(dr, vs.clap(0.25), bs + k * BEAT, 0.13)
        b += 1
    # after "Done." a short lift (order scene 37.6) is carried by the stinger in design()
    # outro: pad + bells resolve on F, the mark lands on the logo dot (48.7)
    add(m, vs.pad_chord([41, 53, 57, 60, 65], 5.4, cutoff=1500, a=0.4, r=2.2), GROOVE_OUT, 0.5)
    add(m, vs.sub(hz(29), 4.0), GROOVE_OUT + 0.42, 0.45)
    for i, n in enumerate((65, 69, 72, 77)):
        add(m, vs.bell(hz(n), 2.6, idx=1.0, bright=1.2), 54.48 + i * 0.08, 0.14, pan=-0.3 + 0.2 * i)
    return m, dr


def design():
    s = buf()
    W = lambda t, d=0.45, lo=300, hi=4000, g=0.28, rev=False, pan=0.0: add(s, vs.whoosh(d, lo, hi, rev), t - d * 0.6, g, pan)
    P = lambda t, f=900, g=0.3, pan=0.0: add(s, pop(f), t + 0.033, g, pan)
    T = lambda t, v=0.0, g=0.55: add(s, tap(v), t + 0.033, g)
    # hook exit
    W(3.25, 0.4, 200, 2500, 0.22)
    # drop + logo: fall, riser into the impact (the film's one riser), plink, letters, dot
    add(s, vs.riser(1.4, 180, 1800), 2.45, 0.12)
    add(s, fall_whistle(0.45), 3.4, 0.4)
    add(s, plink(480), 3.86, 0.7)
    add(s, vs.impact(1.8, 0.6), 3.86, 0.35)
    for i, t in enumerate((4.22, 4.29, 4.36)):
        P(t, 700 + 120 * i, 0.16)
    add(s, fall_whistle(0.3), 4.35, 0.25)
    add(s, plink(760, 0.35), 4.67, 0.55)
    W(5.75, 0.35, 400, 5000, 0.18)
    # home
    W(6.25, 0.6, 120, 1800, 0.3)
    W(9.85, 0.45, 300, 4500, 0.25)
    # browse
    W(11.85, 0.5, 400, 6000, 0.14)
    for i in range(4):
        P(12.25 + 0.09 * i, 820 + 90 * i, 0.26, pan=[-0.5, 0.5, -0.4, 0.3][i])
    W(13.25, 0.3, 500, 6000, 0.15, rev=True)
    W(13.4, 0.45, 300, 4000, 0.12)
    T(13.95, -0.2); T(14.65, 0.3)
    W(14.9, 0.25, 600, 7000, 0.16)
    W(15.75, 0.35, 300, 5000, 0.26, pan=-0.3)
    # product
    W(16.35, 0.6, 200, 3500, 0.28, pan=0.3)
    for k in range(12):  # count-up ticks, rising
        add(s, vs.tick(2600 + 90 * k), 16.4 + 1.2 * (1 - (1 - k / 12) ** 2.5), 0.12)
    P(17.6, 1100, 0.3)
    P(18.35, 960, 0.26)
    W(19.4, 0.5, 200, 3000, 0.22)
    W(20.4, 0.35, 300, 4500, 0.22)
    # promises: flood to night, the phone sinks into the ink, one drop per promise
    W(20.95, 0.7, 80, 1200, 0.3)
    add(s, vs.impact(1.6, 0.45), 21.3, 0.35)
    add(s, plink(300, 0.6), 21.3, 0.5)
    for i, t in enumerate((22.45, 25.99, 29.58, 32.47)):
        add(s, fall_whistle(0.38), t - 0.38, 0.28)
        add(s, plink(520 + 90 * i, 0.45), t, 0.6)
        W(t + 0.45, 0.8, 120, 1600, 0.16)
        for k, n in enumerate((74, 77, 81)):
            add(s, vs.bell(hz(n + 3 * i), 1.6, idx=0.9), t + 0.3 + k * 0.05, 0.08, pan=-0.3 + 0.3 * k)
    for k in range(10):
        add(s, vs.tick(2400 + 120 * k), 22.47 + 0.9 * (1 - (1 - k / 10) ** 2.5), 0.1)
    # recap strip rises (same strip as the website), its four cells tick in
    W(33.95, 0.6, 200, 4000, 0.2)
    P(34.15, 900, 0.3)
    for k in range(4):
        add(s, vs.tick(2600 + 200 * k), 34.27 + 0.09 * k, 0.12)
    add(s, vs.bell(hz(77), 1.4, idx=0.9), 34.6, 0.1)
    W(35.9, 0.35, 300, 5000, 0.22)
    # order
    W(36.6, 0.6, 120, 2000, 0.28)
    T(38.25)
    W(38.7, 0.45, 500, 6000, 0.2, pan=0.4)
    P(38.95, 1250, 0.4)
    W(39.35, 0.25, 600, 7000, 0.16)
    for k, (a, d) in enumerate(((39.45, 0.3), (39.75, 0.22), (40, 0.4), (40.4, 0.28), (40.68, 0.26), (40.94, 0.4), (41.2, 0.35))):
        for j in range(5):
            add(s, vs.keyclick(((k * 7 + j * 3) % 10) / 10 - 0.5), a + j * d / 5, 0.32, pan=-0.2 + 0.1 * j)
    W(41.8, 0.5, 300, 4500, 0.16)
    T(42.05, 0.1)
    W(42.5, 0.6, 2000, 6000, 0.1)          # highlighter stroke
    W(43.25, 0.45, 300, 4000, 0.22)        # phone steps aside
    W(43.4, 0.5, 400, 5000, 0.14)          # track draws
    P(43.65, 760, 0.38)                    # deposit lands
    add(s, vs.bell(hz(81), 1.2, idx=0.9), 43.67, 0.12)
    W(45.1, 1.6, 120, 1800, 0.16)          # balance + parcel travel
    for k in range(6):
        add(s, vs.kick(0.08, 400, 200, punch=0.3), 44.1 + k * 0.27, 0.1, pan=-0.4 + 0.16 * k)
    P(45.62, 980, 0.3)
    add(s, fall_whistle(0.25), 46.25, 0.3)
    add(s, vs.kick(0.3, 200, 60), 46.52, 0.4)
    add(s, plink(640, 0.4), 46.52, 0.45)
    for i, n in enumerate((69, 74, 77)):
        add(s, vs.bell(hz(n + 12), 1.2, idx=0.9), 46.6 + i * 0.06, 0.12, pan=-0.3 + 0.3 * i)
    W(47.35, 0.3, 300, 5000, 0.2)
    # request (+2.3 s)
    W(47.9, 0.6, 120, 2000, 0.26)
    W(49.45, 0.5, 200, 3200, 0.2)
    for j in range(8):
        add(s, vs.keyclick((j % 5) / 5 - 0.4), 49.5 + j * 0.07, 0.3)
    P(50.15, 1200, 0.35)
    W(51.6, 0.35, 300, 4500, 0.2)
    # cta: the drop again, flood, products, the mark
    add(s, fall_whistle(0.42), 51.7, 0.4)
    add(s, plink(440), 52.12, 0.75)
    add(s, vs.impact(2.4, 0.5), 52.12, 0.3)
    W(52.9, 0.9, 150, 2500, 0.2)
    for i in range(3):
        P(54.48 + 0.07 * i, 700 + 100 * i, 0.14)
    add(s, fall_whistle(0.26), 54.65, 0.25)
    add(s, plink(820, 0.35), 54.91, 0.6)
    return vs.reverb(s, 1.6, 0.14)


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    music, drums = score()
    mus = vs.reverb(music, 2.2, 0.16) + drums
    # duck the bed under the voice (line windows from index.html)
    vo = [(0.25, 2.94), (4.25, 5.64), (6.3, 9.18), (10.4, 15.5), (16.2, 20.27), (20.8, 35.76), (36.4, 38.87),
          (39.3, 41.07), (41.3, 46.93), (47.8, 51.43), (52.2, 56.27)]
    g = np.ones(N)
    for a, b in vo:
        g[int((a - 0.1) * SR):int((b + 0.1) * SR)] = 0.55
    k = int(0.15 * SR)
    g = np.convolve(g, np.ones(k) / k, mode="same")
    mus *= g[:, None]
    fade = np.ones(N); fi = int(55.9 * SR); fade[fi:] = np.linspace(1, 0, N - fi) ** 1.5
    fade[:int(0.03 * SR)] = np.linspace(0, 1, int(0.03 * SR))
    mus *= fade[:, None]
    sfx = design() * fade[:, None]
    for name, x in (("music.wav", mus), ("sfx.wav", sfx)):
        peak = np.max(np.abs(x)) or 1
        sf.write(os.path.join(out, name), (x / peak * 0.89).astype(np.float32), SR, subtype="FLOAT")
    print("ok", out)


if __name__ == "__main__":
    main()
