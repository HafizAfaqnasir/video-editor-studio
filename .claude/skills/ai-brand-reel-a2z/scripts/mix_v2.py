"""Sound for Reel A v2 (realistic). Reads studio/reel-studio/src/ocean/reelA_edit.json (from edit_v2.py)
and builds work/ocean_mall/reelA/audio/mix_v2.wav (48 kHz stereo, -14 LUFS, limiter -1 dBTP).
Layers: each clip's own production sound, chat pops/typing ticks per character, phone buzz, chaos build,
hard silence on Dadi, her voice note, replies, whoosh + light hit into the mall, end chime, music bed.
Message times mirror THREAD in RealFamily.tsx.
usage: .venv\\Scripts\\python.exe work\\ocean_mall\\reelA\\mix_v2.py
"""
import json, subprocess
from pathlib import Path
import numpy as np

SR = 48000
ROOT = Path(r"F:\video-editor")
R = ROOT / "work/ocean_mall/reelA"
SFX = ROOT / "assets/sfx"
E = json.loads((ROOT / "studio/reel-studio/src/ocean/reelA_edit.json").read_text())
FPS = E["fps"]
DUR = E["total"] / FPS
SEG = {s["id"]: s for s in E["segs"]}
T = lambda sid, sec=0.0: SEG[sid]["from"] / FPS + sec
MUSIC = next((R / "music").glob("*.flac"))

PITCH = {"Beta": 1.0, "Ammi": 1.18, "Abbu": 0.82, "Bhai": 1.05, "Choti": 1.38, "Dadi": 0.74}
THREAD = [  # who, landing time, typing lead (frames)
    ("Beta", T("s1_beta", 2.05), 10), ("Ammi", T("s2_ammi", 1.25), 9), ("Abbu", T("s3_abbu", 2.05), 34),
    ("Bhai", T("s4_bhai", 0.85), 8), ("Choti", T("s5_choti", 1.0), 6),
    ("Ammi", T("s8_family", 0.15), 0), ("Bhai", T("s8_family", 0.5), 0), ("Choti", T("s8_family", 0.82), 0),
    ("Abbu", T("s8_family", 1.15), 0),
]


def load(path, rate=1.0, ss=None, t=None):
    cmd = ["ffmpeg", "-v", "error"]
    if ss is not None:
        cmd += ["-ss", f"{ss:.3f}"]
    if t is not None:
        cmd += ["-t", f"{t:.3f}"]
    cmd += ["-i", str(path), "-af", f"asetrate={int(SR * rate)},aresample={SR}", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()


def env(n, a=0.004, d=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def tone(freq, secs, d=0.3, a=0.004):
    t = np.arange(int(secs * SR)) / SR
    return np.sin(2 * np.pi * freq * t) * env(len(t), a, d)


def buzz(secs):
    t = np.arange(int(secs * SR)) / SR
    x = np.sign(np.sin(2 * np.pi * 172 * t)) * 0.5 + np.sin(2 * np.pi * 86 * t) * 0.5
    trem = 0.6 + 0.4 * np.sin(2 * np.pi * 28 * t)
    fade = np.minimum(1, t / 0.01) * np.minimum(1, (secs - t) / 0.03)
    return x * trem * fade * 0.35


def fades(x, fi=0.01, fo=0.01):
    n = len(x)
    a, b = int(fi * SR), int(fo * SR)
    if a:
        x[:a] *= np.linspace(0, 1, a)
    if b:
        x[-b:] *= np.linspace(1, 0, b)
    return x


def place(bus, sig, at, gain=1.0):
    i = int(round(at * SR))
    if i >= len(bus) or i < 0:
        return
    sig = sig[: len(bus) - i]
    bus[i:i + len(sig)] += sig * gain


def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)


n = int(DUR * SR)
prod, sfx, music = np.zeros(n, np.float32), np.zeros(n, np.float32), np.zeros(n, np.float32)

# 1) production sound from each clip, levelled per shot
GAIN = {"s7_voice": 1.0, "s6_dadi": 0.7}
for s in E["segs"]:
    a = load(R / "flow_clips" / f"{s['src']}.mp4", ss=s["in"], t=s["frames"] / FPS)
    if s["id"] == "s7_voice":
        a = a / (np.abs(a).max() + 1e-9) * 0.9          # Dadi's line leads the mix
    else:
        a = a * (10 ** ((-30 - rms_db(a)) / 20))         # ambience/taps at a steady bed
        a = a * GAIN.get(s["id"], 0.85 if not s["id"].startswith("c") else 0.6)
    place(prod, fades(a, 0.008, 0.012), s["from"] / FPS)

pop, click, whoosh = load(SFX / "pop.wav"), load(SFX / "click.wav"), load(SFX / "whoosh.wav")

# 2) hook: the phone buzzes on the bedside
place(sfx, buzz(0.32), 0.12, 0.5)
place(sfx, buzz(0.32), 0.62, 0.42)
# 3) chat: soft typing ticks during the dots, then the character's pop as the message lands
for who, t_at, lead in THREAD:
    if lead:
        t0 = t_at - lead / FPS
        k = 0
        while t0 + k * 0.11 < t_at - 0.05:
            place(sfx, load(SFX / "click.wav", 1.7 + 0.15 * (k % 3)), t0 + k * 0.11, 0.08)
            k += 1
    place(sfx, load(SFX / "pop.wav", PITCH[who]), t_at, 0.7)
# 4) chaos: notifications pile up, pops get faster, buzz builds
c0, c1 = T("c1"), T("s6_dadi")
for i in range(10):
    place(sfx, load(SFX / "pop.wav", 1.0 + 0.09 * i), c0 + i * (c1 - c0) / 11, 0.42)
for i in range(6):
    place(sfx, buzz(0.22), c0 + i * 0.24, 0.22 + i * 0.04)
place(sfx, load(SFX / "whoosh.wav", 1.4), c0 - 0.08, 0.35)
# 5) the cut to Dadi: total silence except her room; then the voice-note record clicks
place(sfx, load(SFX / "click.wav", 0.8), T("s7_voice", 1.27), 0.4)
place(sfx, tone(1320, 0.12, 0.05) * 0.5, T("s7_voice", 1.35), 0.25)
place(sfx, tone(990, 0.12, 0.05) * 0.5, T("s7_voice", 4.50), 0.25)
# 6) into the mall: whoosh + soft light hit, then the end chime
mall = E["mall"]["from"] / FPS
place(sfx, load(SFX / "whoosh.wav", 0.9), mall - 0.45, 0.6)
hit = sum(tone(f, 1.6, 0.6, 0.002) for f in (196, 392, 587)) * 0.22
place(sfx, hit, mall, 0.8)
end = E["end"]["from"] / FPS
chime = sum(tone(f, 2.2, 0.9) * g for f, g in ((784, 0.5), (1175, 0.35), (1568, 0.2)))
place(sfx, chime, end + 0.15, 0.32)

# 7) music: bed under the questions, cut dead at Dadi, back as the family moves
m = load(MUSIC)
part_a = m[: int((c1 - 0.0) * SR)].copy()
part_a *= np.linspace(0.55, 1.0, len(part_a))          # builds into the chaos
place(music, fades(part_a, 0.4, 0.015), 0.0, 1.0)
b0 = T("s8_family")
mb_start = len(m) / SR - (DUR - b0)
part_b = m[int(max(0, mb_start) * SR):].copy()
place(music, fades(part_b, 0.08, 1.2), b0, 1.0)
music *= 10 ** ((-24 - rms_db(music[music != 0])) / 20)
# duck music under Dadi's line region (none there anyway) and under the replies a touch
mix = prod + sfx * 0.9 + music
mix = np.stack([mix, mix], 1).astype(np.float32)

pre = R / "audio/mix_v2_pre.wav"
pre.parent.mkdir(exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                "-c:a", "pcm_f32le", str(pre)], input=mix.tobytes(), check=True)
out = R / "audio/mix_v2.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pre), "-af",
                "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89:level=false", "-ar", str(SR), "-c:a", "pcm_s16le", str(out)], check=True)
print("wrote", out, f"{DUR:.2f}s")
