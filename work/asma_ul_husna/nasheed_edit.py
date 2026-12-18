"""Re-edit the Coke Studio instrumental (no_vocals) so its breaks land on our act changes.
Output timeline = 3.0 s hook + recitation (offset 3.0). Writes music_edit.wav (48k stereo) + prints the cut list."""
import sys
import numpy as np, soundfile as sf, librosa

src_path, out_path = sys.argv[1], sys.argv[2]
beat_path = sys.argv[3] if len(sys.argv) > 3 else src_path
y, sr = sf.read(src_path, always_2d=True)
y = librosa.resample(y.T, orig_sr=sr, target_sr=48000).T; sr = 48000
yb, srb = sf.read(beat_path, always_2d=True)
mono = librosa.resample(yb.mean(1), orig_sr=srb, target_sr=sr)
_, beats = librosa.beat.beat_track(y=librosa.resample(mono, orig_sr=sr, target_sr=22050), sr=22050)
bt = librosa.frames_to_time(beats, sr=22050)
snap = lambda t: float(bt[np.argmin(abs(bt - t))])

H = 3.0
# (out_start, src_start, src_end) — out positions follow by concatenation; src points snapped to beats
plan = [
    (16.0, 68.1),     # intro quiet -> build -> full -> break ends right before act 2 (out ~55)
    (69.1, 102.8),    # act 2 full
    (149.9, 177.0),   # break -> re-entry drop on act 3
    (128.0, 144.3),   # keep act 3 full energy
    (195.1, 203.0),   # ending tail under the outro ayah
]
XF = int(0.08 * sr)
out = np.zeros((int(141.2 * sr), 2))
pos = int(H * sr)
for i, (a, b) in enumerate(plan):
    a2, b2 = (snap(a) if i else a), (snap(b) if i < len(plan) - 1 else b)
    seg = y[int(a2 * sr):int(b2 * sr)].copy()
    fade = np.linspace(0, 1, XF)[:, None]
    seg[:XF] *= np.sqrt(fade); seg[-XF:] *= np.sqrt(fade[::-1])
    end = min(pos + len(seg), len(out))
    out[pos:end] += seg[:end - pos]
    print(f"out {pos / sr:7.2f}-{end / sr:7.2f}  <- src {a2:7.2f}-{b2:7.2f}")
    pos = end - XF
# hook riser: reversed full-band chord swell (src 39-41.5) into the start
rev = y[int(39.0 * sr):int(41.6 * sr)][::-1].copy()
env = np.linspace(0, 1, len(rev)) ** 2.2
rev *= env[:, None]
h0 = int(H * sr) - len(rev)
out[max(0, h0):int(H * sr)] += rev[-(int(H * sr) - max(0, h0)):] * 0.9
# final fade
n = len(out); f = int(2.5 * sr)
out[n - f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
out /= np.max(np.abs(out)) + 1e-9
sf.write(out_path, out * 0.89, sr)
print("written", n / sr)
