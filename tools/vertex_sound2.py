"""Original score + sound design for the Vertex Vision 16:9 showreel (32 s, 140 BPM, E minor).
Everything is synthesised (instruments reused from vertex_sound.py), so the audio is fully owned.
Bar grid: 1 bar = 1.714 s, scenes cut on bar lines (see work/vertex_hf2/index.html).
usage: python tools/vertex_sound2.py <out_dir>   -> music.wav, sfx.wav, mix_raw.wav
"""
import os
import sys

import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(__file__))
import vertex_sound as vs  # noqa: E402

DUR = 32.0
vs.DUR = DUR
vs.N = int(vs.SR * DUR)
vs.rng = np.random.default_rng(140)
SR, N = vs.SR, vs.N
add, tt, env, filt, noise, hz = vs.add, vs.tt, vs.env, vs.filt, vs.noise, vs.hz

BPM = 140
BEAT = 60 / BPM
BAR = 4 * BEAT
S16 = BEAT / 4
bar = lambda b, beat=0.0: b * BAR + beat * BEAT

# Em - C - G - D (i - VI - III - VII)
CH = [[52, 55, 59, 64], [48, 52, 55, 60], [55, 59, 62, 67], [50, 54, 57, 62]]
BASS = [40, 36, 43, 38]


def buf():
    return np.zeros((N, 2))


def stab(notes, d=0.22, cutoff=3200):
    x = sum(vs.supersaw(hz(n + 12), d, voices=5, detune=0.018) for n in notes) / len(notes)
    x = filt(x, "lowpass", cutoff) * env(d, 0.003, 0.09)
    return x * 0.9


def acid_bass(note, d=BEAT * 0.5):
    t = tt(d)
    f = hz(note)
    saw = 2 * ((f * t) % 1) - 1
    sq = np.sign(np.sin(2 * np.pi * f * 0.5 * t)) * 0.4
    x = filt(saw + sq, "lowpass", 900) * env(d, 0.004, 0.11)
    return np.tanh(x * 2.2) * 0.55


def boing(f0=620, f1=180, d=0.35):
    t = tt(d)
    f = f1 + (f0 - f1) * np.exp(-t / 0.06) + 25 * np.sin(2 * np.pi * 18 * t) * np.exp(-t / 0.15)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, 0.002, 0.12) * 0.7


def pop(f=900, d=0.12):
    t = tt(d)
    fr = f * (1 + 1.5 * np.exp(-t / 0.01))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / 0.03) * 0.8


def fall_whistle(d=0.42):
    t = tt(d)
    f = 2400 * (0.25 ** (t / d))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.3 + 0.7 * t / d) * 0.25


def sparkle(d, density=90, seed=3):
    r = np.random.default_rng(seed)
    out = np.zeros((int(d * SR), 2))
    for _ in range(int(d * density)):
        t0 = r.random() * d
        g = vs.tick(2200 + r.random() * 5200) * (0.2 + 0.5 * r.random())
        i = int(t0 * SR); n = min(len(g), len(out) - i)
        p = r.random()
        out[i:i + n, 0] += g[:n] * np.cos(p * np.pi / 2)
        out[i:i + n, 1] += g[:n] * np.sin(p * np.pi / 2)
    return out


def score():
    m = buf()
    dr = buf()
    duck = np.ones(N)  # sidechain envelope from the kick
    # --- bar 0: intro swell (macro of the V) ---
    add(m, vs.pad_chord([40, 47, 52, 55, 59], BAR + 0.2, cutoff=700, a=1.0, r=0.2), 0.0, 0.55)
    add(m, vs.sub(hz(28), BAR), 0.0, 0.25)
    add(m, vs.riser(BAR - 0.1, 150, 2600), 0.1, 0.45)
    # --- bars 1..12: main groove (1.714 -> 22.286) ---
    for b in range(1, 13):
        ci = (b - 1) % 4
        for k in range(4):
            t = bar(b, k)
            add(dr, vs.kick(0.45, 160, 42), t, 0.95)
            i0 = int(t * SR); L = int(0.3 * SR)
            duck[i0:i0 + L] = np.minimum(duck[i0:i0 + L], 0.25 + 0.75 * (np.arange(L) / L) ** 0.6)
            if k in (1, 3):
                add(dr, vs.clap(), t, 0.55)
        for s in range(16):
            t = bar(b) + s * S16
            add(dr, vs.hat(0.09, open_=(s % 4 == 2)), t, 0.32 if s % 2 else 0.18, pan=0.25 if s % 2 else -0.15)
            # off-beat rolling bass
            if s % 4 != 0:
                add(m, acid_bass(BASS[ci] + (12 if s in (7, 14) else 0), S16 * 0.95), t, 0.6)
        # syncopated stabs (1, 1a, 2&, 3e, 4)
        for beat in (0, 0.75, 1.5, 2.25, 3.0, 3.5):
            add(m, stab(CH[ci]), bar(b, beat), 0.42, pan=(-0.3 if int(beat * 4) % 2 else 0.3))
        # arpeggio pluck on 16ths in the second half
        if b >= 7:
            for s in range(16):
                n = CH[ci][s % 4] + 12 + (12 if s % 8 >= 6 else 0)
                add(m, vs.pluck(hz(n), 0.2, 2600 + 300 * (b - 7)), bar(b) + s * S16, 0.18, pan=np.sin(s) * 0.5)
        add(m, vs.pad_chord([x - 12 for x in CH[ci]], BAR, cutoff=1500, a=0.05, r=0.3), bar(b), 0.28)
    # small break: one 16th of air before the pop-out (bar 9 = 15.43 s)
    gap0, gap1 = int((bar(9) - S16) * SR), int(bar(9) * SR)
    m[gap0:gap1] *= 0.05; dr[gap0:gap1] *= 0.05
    # --- bars 13..15: breakdown + build (particles) ---
    for b in range(13, 16):
        ci = (b - 13) % 4
        add(m, vs.pad_chord(CH[ci] + [CH[ci][0] + 12], BAR + 0.1, cutoff=900 + (b - 13) * 1300, a=0.3, r=0.3), bar(b), 0.5)
        for s in range(16):
            n = CH[ci][s % 4] + 24
            add(m, vs.bell(hz(n), 0.4, idx=1.2), bar(b) + s * S16, 0.07 + 0.03 * (b - 13), pan=np.sin(s * 1.7) * 0.6)
    add(m, vs.sub(hz(28), 3 * BAR), bar(13), 0.3)
    # snare roll + riser into the glitch
    for k in range(16):
        t = bar(15) + k * (BAR / 16) * (1 - k / 40)
        add(dr, vs.clap(0.15), t, 0.15 + 0.03 * k)
    add(m, vs.riser(BAR, 250, 5000), bar(15), 0.55)
    # --- bar 16: end logo, a single chord + tail ---
    end = bar(16)
    add(m, vs.pad_chord([40, 52, 59, 64, 67, 71], 3.6, cutoff=2400, a=0.01, r=2.6), end + 0.86, 0.5)
    add(m, vs.sub(hz(28), 2.0), end + 0.86, 0.45)
    dr *= 1.0
    m *= duck[:, None] ** 0.8
    return m, dr


def design():
    s = buf()
    B = BAR
    # hook
    add(s, vs.whoosh(1.0, 200, 5000), 0.15, 0.35)
    add(s, vs.impact(2.2, 1.1), B, 0.75)
    add(s, vs.whoosh(0.35, 600, 6000), B + 0.6, 0.35)
    add(s, pop(700), B + 0.72 + 0.42, 0.5)
    add(s, vs.whoosh(0.5, 300, 3000), B + 0.72, 0.3)
    # whip: big stereo sweep + click
    w = vs.whoosh(1.45, 250, 7000)
    pan = np.linspace(-0.9, 0.9, len(w))
    sw = np.stack([w * np.cos((pan + 1) * np.pi / 4), w * np.sin((pan + 1) * np.pi / 4)], 1)
    add(s, sw, 2 * B, 0.55)
    add(s, vs.keyclick(0.3), 2 * B + 1.0, 0.7)
    # mark
    add(s, vs.impact(1.6, 0.7), 3 * B, 0.45)
    add(s, sparkle(1.2, 40, 7), 3 * B + 0.3, 0.5)
    # services ticks rising
    for i in range(7):
        add(s, vs.tick(1800 + i * 260), 4 * B + 0.18 + i * 0.2143, 0.6, pan=-0.4 + i * 0.13)
    # billboard / posters
    add(s, vs.whoosh(0.5, 200, 2000), 5 * B - 0.25, 0.3)
    hel = vs.whoosh(1.5, 300, 4000)
    add(s, hel * 0.8, 6 * B, 0.35, pan=-0.5)
    add(s, np.roll(hel, int(0.2 * SR)) * 0.8, 6 * B, 0.35, pan=0.5)
    # bento pops + push
    for i in range(11):
        add(s, pop(600 + (i * 137) % 700), 7 * B + i * 0.054, 0.35, pan=((i * 0.37) % 1.4) - 0.7)
    add(s, vs.whoosh(0.45, 400, 6000, rev=True), 7 * B + 1.27, 0.45)
    # popout
    add(s, vs.whoosh(1.4, 150, 1800), 8 * B + 0.2, 0.3)
    add(s, vs.whoosh(0.4, 500, 8000, rev=True), 9 * B - 0.4, 0.4)
    add(s, boing(900, 260, 0.4), 9 * B + 0.15, 0.45)
    for t in (0.43, 0.64, 0.86, 1.07):
        add(s, pop(1100 + t * 600), 9 * B + t, 0.45)
    # tunnel
    add(s, vs.whoosh(B * 1.1, 120, 3000), 10 * B, 0.4)
    for k in range(3):
        add(s, vs.impact(0.6, 0.3), 11 * B + k * 0.571, 0.3)
        add(s, vs.whoosh(0.25, 800, 6000), 11 * B + k * 0.571 - 0.12, 0.25)
    # ledge whip
    add(s, vs.whoosh(0.3, 500, 7000, rev=True), 12 * B + 1.45, 0.4)
    # particles: shimmer cloud growing, glitch at the end
    add(s, sparkle(3 * B, 70, 11), 13 * B, 0.45)
    add(s, vs.whoosh(1.2, 100, 1500), 14 * B - 0.4, 0.25)
    add(s, vs.whoosh(1.0, 200, 4000), 15 * B - 0.3, 0.3)
    add(s, vs.glitch(0.35), 16 * B - 0.3, 0.6)
    # end logo: falling ball, bounces, spring strokes, letter plinks
    e = 16 * B
    add(s, fall_whistle(0.42), e, 0.35)
    add(s, vs.kick(0.25, 220, 70), e + 0.42, 0.5)
    add(s, pop(500, 0.15), e + 0.62, 0.35)
    add(s, vs.kick(0.2, 260, 90), e + 0.86, 0.45)
    add(s, boing(520, 150, 0.45), e + 0.86, 0.5)
    add(s, boing(640, 190, 0.45), e + 0.95, 0.4)
    notes = [64, 67, 71, 74, 76, 79]
    for i, n in enumerate(notes):
        add(s, vs.bell(hz(n + 12), 0.9, idx=1.0), e + 1.07 + i * 0.107 + 0.2, 0.18, pan=-0.5 + i * 0.2)
        add(s, pop(800 + i * 120, 0.08), e + 1.07 + i * 0.107 + 0.2, 0.25)
    add(s, sparkle(0.8, 50, 5), e + 1.93, 0.4)
    # contact us now: word drops, field spring, typing, cursor tap on send
    for i in range(3):
        add(s, vs.kick(0.15, 300, 120), e + 2.2 + i * 0.107 + 0.25, 0.25)
    add(s, boing(420, 900, 0.3), e + 2.42, 0.3)
    add(s, vs.whoosh(0.35, 400, 5000), e + 2.4, 0.25)
    mail = "Business@thevertexvision.com"
    for k in range(len(mail)):
        add(s, vs.keyclick(((k * 37) % 10) / 10 - 0.5), e + 2.62 + k * 0.6 / len(mail), 0.42, pan=-0.3 + 0.6 * k / len(mail))
    add(s, vs.whoosh(0.4, 300, 3000), e + 3.35, 0.2)
    add(s, vs.keyclick(0.6), e + 3.82, 0.8)
    add(s, pop(1400, 0.12), e + 3.84, 0.5)
    add(s, vs.bell(hz(88), 1.2, idx=1.0), e + 3.86, 0.25)
    add(s, sparkle(0.5, 60, 9), e + 3.86, 0.35)
    return vs.reverb(s, 2.2, 0.18)


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    music, drums = score()
    sfx = design()
    mus = vs.reverb(music, 1.8, 0.12) + drums
    fade = np.ones(N); fi = int(31.35 * SR); fade[fi:] = np.linspace(1, 0, N - fi) ** 1.5
    mus *= fade[:, None]; sfx *= fade[:, None]
    mix = mus * 0.75 + sfx * 0.9
    mix = np.tanh(mix * 1.3) / 1.3
    for name, x in (("music.wav", mus), ("sfx.wav", sfx), ("mix_raw.wav", mix)):
        peak = np.max(np.abs(x)) or 1
        sf.write(os.path.join(out, name), (x / peak * 0.89).astype(np.float32), SR, subtype="FLOAT")
    print("ok", out)


if __name__ == "__main__":
    main()
