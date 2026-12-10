"""Original score + sound design for the Vertex Vision reel (40 s, 120 BPM, D minor).
Everything is synthesised here, so the audio is fully owned. Times follow the Remotion beat map
(30 fps; 1 beat = 15 frames = 0.5 s). Writes music.wav, sfx.wav and mix.wav (pre-loudness) to the out dir.
usage: python tools/vertex_sound.py <out_dir>
"""
import sys, os
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
DUR = 40.0
N = int(SR * DUR)
rng = np.random.default_rng(11)
F = lambda fr: fr / 30.0  # frame -> seconds


def buf():
    return np.zeros((N, 2))


def add(dst, sig, t, gain=1.0, pan=0.0):
    """mix mono/stereo sig into dst at time t (s); pan -1..1 (equal power)."""
    i = int(t * SR)
    if i >= N:
        return
    if sig.ndim == 1:
        a = (pan + 1) * np.pi / 4
        sig = np.stack([sig * np.cos(a), sig * np.sin(a)], 1)
    n = min(len(sig), N - i)
    if i < 0:
        sig = sig[-i:]; n = min(len(sig), N); i = 0
    dst[i:i + n] += sig[:n] * gain


def tt(d):
    return np.arange(int(d * SR)) / SR


def env(d, a=0.005, decay=0.3, curve=1.0):
    t = tt(d)
    e = np.minimum(t / max(a, 1e-4), 1.0) * np.exp(-np.maximum(t - a, 0) / decay)
    return e ** curve


def filt(x, kind, f, order=2):
    sos = butter(order, f, btype=kind, fs=SR, output="sos")
    return sosfilt(sos, x, axis=0)


def noise(d):
    return rng.standard_normal(int(d * SR))


def hz(note):  # midi -> Hz
    return 440.0 * 2 ** ((note - 69) / 12)


# ---------------- instruments ----------------
def kick(d=0.5, f0=150, f1=44, punch=1.0):
    t = tt(d)
    f = f1 + (f0 - f1) * np.exp(-t / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t / 0.22)
    click = filt(noise(d), "highpass", 2500) * np.exp(-t / 0.004) * 0.35 * punch
    return np.tanh((body + click) * 1.6) * 0.9


def clap(d=0.35):
    n = noise(d)
    t = tt(d)
    e = np.zeros_like(t)
    for o in (0, 0.011, 0.022):
        e += np.where(t >= o, np.exp(-(t - o) / 0.009), 0)
    e += np.exp(-np.maximum(t - 0.03, 0) / 0.11) * (t >= 0.03)
    return filt(n, "bandpass", [900, 3200]) * e * 0.6


def hat(d=0.09, open_=False):
    t = tt(d)
    x = filt(noise(d), "highpass", 7000)
    return x * np.exp(-t / (0.12 if open_ else 0.022)) * 0.35


def bell(freq, d=2.2, ratio=3.5, idx=2.2, bright=1.0):
    t = tt(d)
    m = np.sin(2 * np.pi * freq * ratio * t) * idx * np.exp(-t / (0.25 * bright))
    c = np.sin(2 * np.pi * freq * t + m)
    c2 = np.sin(2 * np.pi * freq * 2.003 * t) * 0.18 * np.exp(-t / 0.4)
    return (c + c2) * env(d, 0.002, 0.7)


def pluck(freq, d=0.6, cutoff=3000):
    t = tt(d)
    saw = 2 * ((freq * t) % 1) - 1
    x = filt(saw, "lowpass", cutoff) * np.exp(-t / 0.18)
    return x * 0.5


def supersaw(freq, d, voices=7, detune=0.012):
    t = tt(d)
    x = np.zeros_like(t)
    for v in range(voices):
        fv = freq * (1 + detune * (v - (voices - 1) / 2) / ((voices - 1) / 2))
        x += 2 * ((fv * t + rng.random()) % 1) - 1
    return x / voices


def pad_chord(notes, d, cutoff=1400, a=0.6, r=0.8):
    x = sum(supersaw(hz(n), d) for n in notes) / len(notes)
    x = filt(x, "lowpass", cutoff, 2)
    t = tt(d)
    e = np.minimum(t / a, 1) * np.minimum((d - t) / r, 1).clip(0, 1)
    L = x * e
    R = np.roll(x, int(0.013 * SR)) * e
    return np.stack([L, R], 1) * 0.55


def sub(freq, d):
    t = tt(d)
    return np.sin(2 * np.pi * freq * t) * env(d, 0.004, d * 0.6)


def whoosh(d=0.6, f_lo=300, f_hi=4000, rev=False):
    t = tt(d)
    n = noise(d)
    out = np.zeros_like(n)
    seg = 256
    for s in range(0, len(n), seg):
        u = s / len(n)
        u = 1 - u if rev else u
        fc = f_lo * (f_hi / f_lo) ** u
        lo, hi = max(fc * 0.6, 40), min(fc * 1.6, SR / 2 - 100)
        out[s:s + seg] = filt(n[max(0, s - 2048):s + seg], "bandpass", [lo, hi])[-len(n[s:s + seg]):]
    shape = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5
    if rev:
        shape = (t / d) ** 2.5
    return out * shape * 0.6


def riser(d, f0=200, f1=2400):
    t = tt(d)
    f = f0 * (f1 / f0) ** (t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.25
    nz = filt(noise(d), "highpass", 1500) * 0.5
    e = (t / d) ** 2.2
    return np.tanh((tone + nz * (t / d)) * e * 2) * 0.7


def impact(d=3.0, big=1.0):
    t = tt(d)
    f = 30 + 90 * np.exp(-t / 0.08)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.9 * big))
    crack = filt(noise(d), "bandpass", [1200, 9000]) * np.exp(-t / 0.05)
    body = filt(noise(d), "lowpass", 600) * np.exp(-t / 0.3) * 0.6
    return np.tanh((boom * 1.4 + crack * 0.5 + body) * 1.3) * 0.9


def keyclick(var=0.0):
    d = 0.06
    t = tt(d)
    fc = 3200 * (1 + 0.25 * var)
    x = filt(noise(d), "bandpass", [fc * 0.6, fc * 1.5]) * np.exp(-t / 0.006)
    thock = np.sin(2 * np.pi * (180 + 40 * var) * t) * np.exp(-t / 0.012) * 0.6
    return (x + thock) * 0.6


def tick(freq=2600):
    d = 0.05
    t = tt(d)
    return (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 0.47 * t)) * np.exp(-t / 0.006) * 0.5


def glitch(d=0.35):
    n = noise(d)
    t = tt(d)
    steps = np.repeat(rng.standard_normal(int(d * 400)), SR // 400)[: len(t)]
    crush = np.sign(np.sin(2 * np.pi * 220 * t + 3 * steps))
    x = (filt(n, "highpass", 900) * 0.6 + crush * 0.25) * np.exp(-t / 0.12)
    gate = (np.sin(2 * np.pi * 37 * t) > -0.2).astype(float)
    return x * gate


def reverb(x, secs=2.4, mix=0.25, bright=6000):
    d = secs
    t = tt(d)
    ir = np.stack([noise(d), noise(d)], 1) * np.exp(-t / (secs / 5))[:, None]
    ir = filt(ir, "lowpass", bright)
    ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt((ir ** 2).sum(0, keepdims=True))
    wet = np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in range(2)], 1)
    return x + wet * mix


# ---------------- score ----------------
BEAT = 0.5
BAR = 2.0
D_MIN = {  # chord progression per bar (midi): Dm, Bb, F, C (i-VI-III-VII)
    0: [50, 53, 57, 62], 1: [46, 50, 53, 58], 2: [53, 57, 60, 65], 3: [48, 52, 55, 60]}
BASS = {0: 38, 1: 34, 2: 41, 3: 36}


def score():
    music = buf()
    drums = buf()
    kicks = []
    start = 4.5  # music enters with "lights on"
    # sections (s): intro 4.5-10 | cards 10-16 | words/build 16-20 | DROP 20-28 | lines 28-33 | riser 33-34 | silence 34-34.5 | logo 34.7 | outro 37-40
    bar_i = 0
    t = start
    while t < 34.0:
        ch = D_MIN[bar_i % 4]
        bass = BASS[bar_i % 4]
        in_drop = 20.0 <= t < 28.0
        in_lines = 28.0 <= t < 33.0
        cutoff = 900 if t < 10 else (1500 if t < 20 else (2600 if in_drop else 1100))
        add(music, pad_chord(ch, BAR + 0.6, cutoff=cutoff), t, 0.42 if not in_drop else 0.34)
        for b in range(4):
            tb = t + b * BEAT
            if tb >= 34.0:
                break
            # kick
            if t >= 4.5 and not in_lines and not (33.0 <= tb):
                if tb < 20.0 and tb >= 16.0 and b % 2 == 1:
                    pass
                else:
                    add(drums, kick(punch=1.2 if in_drop else 0.8), tb, 0.9 if in_drop else 0.62)
                    kicks.append(tb)
            if in_lines and b == 0:
                add(drums, kick(f0=110, punch=0.4), tb, 0.45); kicks.append(tb)
            # clap on 2 & 4
            if in_drop and b in (1, 3):
                add(drums, clap(), tb, 0.55, pan=0.05)
            # hats
            if tb >= 10.0 and not (16.0 <= tb < 20.0) and tb < 33.0:
                for s in range(2 if not in_drop else 4):
                    th = tb + s * (BEAT / (2 if not in_drop else 4))
                    open_ = (s == 1 and not in_drop) or (in_drop and s == 2)
                    add(drums, hat(open_=open_), th, 0.32 if open_ else 0.22, pan=0.25 if s % 2 else -0.2)
            # bass (8ths, sidechained later)
            if tb >= 4.5 and not in_lines:
                for s in range(2):
                    ts = tb + s * BEAT / 2
                    n_ = bass if s == 0 or not in_drop else bass + 12
                    add(music, pluck(hz(n_), 0.26, cutoff=500 if t < 20 else 900) * 1.4, ts, 0.55)
                    add(music, sub(hz(bass), 0.24), ts, 0.38)
            # arp (16ths in drop, 8ths otherwise) from 10 s
            if tb >= 10.0 and tb < 33.0 and not (16.0 <= tb < 20.0):
                steps = 4 if in_drop else 2
                for s in range(steps):
                    ts = tb + s * BEAT / steps
                    note = ch[(b * steps + s) % 4] + 12
                    add(music, pluck(hz(note), 0.22, cutoff=2400 if in_drop else 1300), ts, 0.16, pan=-0.4 if s % 2 else 0.4)
        t += BAR
        bar_i += 1
    # build 16-20: snare roll accelerating + riser
    tr = 16.0
    while tr < 20.0:
        u = (tr - 16.0) / 4.0
        add(drums, clap(0.2), tr, 0.12 + 0.35 * u, pan=0.0)
        tr += BEAT / (1 if u < 0.25 else 2 if u < 0.5 else 4 if u < 0.75 else 8)
    add(music, riser(4.0), 16.0, 0.35)
    # final riser 33-34 + roll
    tr = 33.0
    while tr < 34.0:
        u = tr - 33.0
        add(drums, clap(0.18), tr, 0.2 + 0.4 * u)
        tr += BEAT / (4 if u < 0.5 else 8)
    add(music, riser(1.0, 300, 5000), 33.0, 0.5)
    # silence 34.0-34.5 (nothing scheduled)
    # logo resolve chord 34.7 (Dm add9 wide) + outro bed
    add(music, pad_chord([38, 50, 57, 62, 64, 69], 5.0, cutoff=2600, a=0.01, r=2.5), F(1041), 0.55)
    t = 37.0
    while t < 39.6:
        add(drums, kick(f0=120, punch=0.5), t, 0.5); kicks.append(t)
        t += 1.0
    add(music, pad_chord(D_MIN[0], 3.0, cutoff=1000, a=0.4, r=1.5), 37.0, 0.3)
    # sidechain the music bus from the kicks
    gain = np.ones(N)
    for k in kicks:
        i = int(k * SR); n = min(int(0.35 * SR), N - i)
        if n > 0:
            gain[i:i + n] = np.minimum(gain[i:i + n], 1 - 0.55 * np.exp(-np.arange(n) / SR / 0.11))
    music *= gain[:, None]
    music = reverb(music, 2.2, 0.22)
    drums = reverb(drums, 1.2, 0.08)
    return music, drums


def design():
    s = buf()
    # S1 hook: glitch impact, clock ticks, "Most fail" thud, low tension drone
    add(s, impact(2.0, 0.6), 0.0, 0.8)
    add(s, glitch(0.4), 0.0, 0.5)
    for k in range(11):
        add(s, tick(2600 if k % 2 == 0 else 2200), 0.3 + k * 0.25, 0.35, pan=0.15 if k % 2 else -0.15)
    add(s, impact(1.5, 0.4), F(48), 0.55)
    add(s, sub(hz(26), 3.0) * 0.6, 0.0, 0.5)
    # S2 typing
    add(s, whoosh(0.5, 400, 3000), F(88), 0.25)
    for k in range(19):
        add(s, keyclick(rng.uniform(-1, 1)), F(90 + 5 + k * 30 / 19), 0.55, pan=rng.uniform(-0.15, 0.15))
    add(s, keyclick(-1.4) * 1.6, F(90 + 38), 0.8)
    # S3 power-on + stars
    add(s, impact(1.5, 0.5), F(135), 0.45)
    hum = filt(np.sin(2 * np.pi * 100 * tt(2.5)) + 0.3 * noise(2.5) * 0.05, "lowpass", 800) * env(2.5, 0.02, 0.8)
    add(s, hum, F(135), 0.12)
    for i, n in enumerate([74, 77, 79, 81, 86]):  # D5 F5 G5 A5 D6
        add(s, bell(hz(n), 1.8), F(180 + i * 5), 0.22, pan=-0.3 + i * 0.15)
    add(s, whoosh(0.45, 800, 5000), F(212), 0.18)
    # S4 cards: each card = whoosh panned with its flight + one note of the open chord
    card_notes = [62, 69, 72, 74, 77, 81]  # D4 A4 C5 D5 F5 A5
    card_pan = [-0.6, 0.6, -0.5, 0.6, -0.6, 0.5]
    for i in range(6):
        t0 = F(300 + i * 15)
        add(s, whoosh(0.45, 500, 6000), t0 - 0.05, 0.3, pan=card_pan[i])
        add(s, bell(hz(card_notes[i]), 2.4, idx=1.6), t0 + 0.08, 0.2, pan=card_pan[i])
    # converge (14.0): the six notes glide toward D5 but stop short (foreshock)
    d = 0.85
    t = tt(d)
    gl = np.zeros_like(t)
    for i, n in enumerate(card_notes):
        f = hz(n) + (hz(74) * 1.03 - hz(n)) * (t / d) ** 2
        gl += np.sin(2 * np.pi * np.cumsum(f) / SR)
    add(s, gl / 6 * env(d, 0.3, 0.6), F(420), 0.22)
    add(s, whoosh(0.8, 200, 5000, rev=True), F(420), 0.35)
    add(s, tick(5200) * 2, F(445), 0.5)
    add(s, impact(1.6, 0.5), F(450), 0.6)
    add(s, riser(0.35, 400, 6000), F(468), 0.35)
    add(s, whoosh(0.4, 2000, 9000), F(474), 0.3)
    # S5 words: deep "thoom" on each word
    for i in range(4):
        add(s, impact(1.4, 0.45), F(480 + i * 30), 0.5 + 0.08 * i)
    # dive + DROP at 20.0
    add(s, whoosh(0.6, 300, 8000), F(585), 0.45)
    add(s, impact(3.0, 1.2), F(600), 0.95)
    add(s, glitch(0.25), F(600), 0.25)
    # S7 montage: soft shutter ticks per brand, accent on "Real results"
    for i in range(16):
        add(s, tick(4200) * 0.7 + 0, F(600 + i * 15), 0.18, pan=0.3 if i % 2 else -0.3)
    add(s, impact(1.2, 0.4), F(720), 0.35)
    add(s, whoosh(0.5, 600, 4000), F(780), 0.2)
    # S8 lines: airy sweep following the lines (pan L->R), swells on the words
    d = 5.0
    sw = filt(noise(d), "bandpass", [600, 5000]) * np.sin(np.pi * tt(d) / d) ** 2 * 0.25
    pan_curve = np.linspace(-0.8, 0.8, len(sw))
    a = (pan_curve + 1) * np.pi / 4
    add(s, np.stack([sw * np.cos(a), sw * np.sin(a)], 1), F(840), 0.6)
    add(s, whoosh(0.7, 300, 3000), F(848), 0.2)
    add(s, whoosh(0.7, 300, 3000), F(883), 0.2)
    add(s, impact(1.2, 0.35), F(925), 0.4)
    # S9 converge riser handled in score; hard silence 34.0-34.5
    # S10 VERTEX: six notes glide UP into one unison D and resolve on the slam (34.7)
    d = 0.2
    t = tt(d)
    gl = np.zeros_like(t)
    for n in card_notes:
        f = hz(n) + (hz(74) - hz(n)) * (t / d) ** 1.5
        gl += np.sin(2 * np.pi * np.cumsum(f) / SR)
    add(s, gl / 6 * np.minimum(t / 0.15, 1), F(1035), 0.3)
    slam = F(1041)
    add(s, impact(3.5, 1.3), slam, 1.0)
    add(s, bell(hz(74), 4.0, ratio=2.0, idx=1.2, bright=2) + bell(hz(86), 4.0, ratio=2.0, idx=0.8, bright=2) * 0.6, slam, 0.4)
    add(s, sub(hz(26), 2.5), slam, 0.6)
    add(s, bell(hz(93), 1.2, ratio=4.1, idx=1.0), F(1050), 0.22, pan=0.4)  # dot drop
    add(s, tick(3000), F(1056), 0.15, pan=0.4)
    add(s, tick(3300), F(1060), 0.08, pan=0.4)
    add(s, whoosh(0.9, 2000, 10000), F(1057), 0.15)
    # S11 CTA: phone rise, tap haptic
    add(s, whoosh(0.7, 200, 2500), F(1110), 0.3)
    hap = np.sin(2 * np.pi * 160 * tt(0.07)) * env(0.07, 0.002, 0.03)
    add(s, hap, F(1145), 0.7); add(s, keyclick(-0.5) * 0.8, F(1145), 0.7)
    add(s, bell(hz(81), 1.5, idx=1.0), F(1147), 0.15)
    s = reverb(s, 2.6, 0.2)
    return s


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    music, drums = score()
    sfx = design()
    mus = music + drums
    # fade the tail
    fade = np.ones(N); fi = int(39.0 * SR); fade[fi:] = np.linspace(1, 0, N - fi)
    mus *= fade[:, None]; sfx *= fade[:, None]
    mix = mus * 0.8 + sfx * 0.9
    mix = np.tanh(mix * 1.1) / 1.1  # gentle soft clip glue
    for name, x in (("music.wav", mus), ("sfx.wav", sfx), ("mix_raw.wav", mix)):
        peak = np.max(np.abs(x)) or 1
        sf.write(os.path.join(out, name), (x / peak * 0.89).astype(np.float32), SR, subtype="FLOAT")
    print("ok", out)


if __name__ == "__main__":
    main()
