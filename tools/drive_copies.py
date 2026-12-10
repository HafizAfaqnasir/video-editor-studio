"""Make <10 MB copies of rendered clips for Drive upload (tool upload cap ~10 MB).
Usage: python drive_copies.py <out_dir> <drive_dir> [--limit-mb 9.6]
Files already under the limit are copied unchanged; others are re-encoded with a
capped bitrate (scaled to 720x1280 when the bitrate would be too low for 1080p)."""
import json, shutil, subprocess, sys
from pathlib import Path

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
limit = float(sys.argv[sys.argv.index("--limit-mb") + 1]) if "--limit-mb" in sys.argv else 9.6
LIM = int(limit * 1024 * 1024)

def dur(p):
    o = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(p)],
                       capture_output=True, text=True).stdout
    return float(json.loads(o)["format"]["duration"])

only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
skip = sys.argv[sys.argv.index("--skip") + 1].split(",") if "--skip" in sys.argv else []
preset = sys.argv[sys.argv.index("--preset") + 1] if "--preset" in sys.argv else "medium"
for folder in sorted(d for d in src.iterdir() if d.is_dir() and (not only or any(o in d.name for o in only))):
    out = dst / folder.name
    out.mkdir(parents=True, exist_ok=True)
    for t in folder.glob("*.txt"):
        shutil.copy2(t, out / t.name)
    for f in sorted(p for p in folder.glob("*.mp4") if not p.name.endswith(".tmp.mp4")):
        if not f.exists() or any(s in f.name for s in skip):
            continue
        target = out / f.name
        if target.exists() and target.stat().st_size < LIM and target.stat().st_mtime >= f.stat().st_mtime:
            continue
        if f.stat().st_size < LIM:
            shutil.copy2(f, target); continue
        d = dur(f)
        for factor in (0.90, 0.78, 0.65):
            kbps = int(LIM * 8 * factor / d / 1000) - 128
            vf = [] if kbps >= 3000 else ["-vf", "scale=720:1280:flags=lanczos"]
            subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(f), *vf,
                            "-c:v", "libx264", "-preset", preset, "-b:v", f"{kbps}k", "-maxrate", f"{int(kbps*1.3)}k",
                            "-bufsize", f"{kbps*2}k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
                            "-movflags", "+faststart", str(target)], check=True)
            if target.stat().st_size < LIM:
                break
        print(f"{folder.name}/{f.name}: {f.stat().st_size/1e6:.1f} -> {target.stat().st_size/1e6:.1f} MB ({kbps}k)", flush=True)
print("DONE")
