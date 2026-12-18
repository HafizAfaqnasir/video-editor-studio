"""Reel A v2 (realistic): cut + grade the Flow clips and write the shared edit list.
Writes studio/reel-studio/public/ocean/flow/<id>.mp4 (graded, silent, exact length, 24 fps)
and studio/reel-studio/src/ocean/reelA_edit.json (read by RealFamily.tsx and mix_v2.py).
usage: .venv\\Scripts\\python.exe work\\ocean_mall\\reelA\\edit_v2.py
"""
import json, subprocess
from pathlib import Path

FPS = 24
ROOT = Path(r"F:\video-editor")
CLIPS = ROOT / "work/ocean_mall/reelA/flow_clips"
OUT = ROOT / "studio/reel-studio/public/ocean/flow"
JSON = ROOT / "studio/reel-studio/src/ocean/reelA_edit.json"
GRADE = ("eq=contrast=1.05:saturation=0.95:gamma=0.98,"
         "colorbalance=rs=0.015:bs=-0.02:rm=0.01:bm=-0.01")

# id, source clip, in (s), length (s). Chaos = six 6-frame shots of the typing moments.
SEGS = [
    ("s1_beta",  "V1_beta",    0.40, 3.40),
    ("s2_ammi",  "V2_ammi",    3.00, 2.60),
    ("s3_abbu",  "V3_abbu",    4.70, 2.70),
    ("s4_bhai",  "V4_bhai",    3.05, 2.85),
    ("s5_choti", "V5_choti",   0.55, 2.45),
    ("c1", "V1_beta", 6.10, 0.25), ("c2", "V2_ammi", 5.90, 0.25), ("c3", "V3_abbu", 5.30, 0.25),
    ("c4", "V4_bhai", 4.10, 0.25), ("c5", "V5_choti", 4.70, 0.25), ("c6", "V1_beta", 7.55, 0.25),
    ("s6_dadi",  "V6_dadi",    0.15, 1.75),   # before 1.9 s: after that a third hand fixes her glasses
    ("s7_voice", "V7_dadi_vn", 0.20, 4.90),   # speech at 1.77-4.52 s in the clip
    ("s8_family", "V8_family", 1.90, 3.50),
]
MALL = 2.70     # real Ocean Mall shot (client footage) -> public/ocean/flow/mall.mp4 if present
END = 3.10      # end card (logo + line hold ~2 s, brand rule 1.5-2 s)


def fr(s):
    return int(round(s * FPS))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    t = 0
    segs = []
    for sid, src, tin, dur in SEGS:
        n = fr(dur)
        out = OUT / f"{sid}.mp4"
        a = fr(tin)  # frame-accurate trim (input seek duplicated the first frames of each shot)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(CLIPS / f"{src}.mp4"),
                        "-vf", f"trim=start_frame={a}:end_frame={a + n},setpts=PTS-STARTPTS,{GRADE}", "-an",
                        "-c:v", "libx264", "-preset", "fast", "-crf", "14", "-pix_fmt", "yuv420p", str(out)], check=True)
        segs.append({"id": sid, "src": src, "in": tin, "from": t, "frames": n})
        t += n
    mall = {"from": t, "frames": fr(MALL), "file": "ocean/flow/mall.mp4" if (OUT / "mall.mp4").exists() else None}
    t += fr(MALL)
    end = {"from": t, "frames": fr(END)}
    t += fr(END)
    data = {"fps": FPS, "total": t, "segs": segs, "mall": mall, "end": end}
    JSON.write_text(json.dumps(data, indent=1))
    print(f"total {t} frames = {t / FPS:.2f} s; mall clip: {mall['file']}")
    for s in segs:
        print(s["id"], s["from"], s["frames"])


if __name__ == "__main__":
    main()
