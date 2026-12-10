"""Reference-video style analyzer.

Extracts one frame every 0.5 s (configurable), finds hard cuts (scene change),
makes contact sheets and samples a colour palette, so the agent can read them
and write presets/styleguide.md + presets/<name>.json.

Usage:
  .venv\\Scripts\\python.exe tools\\brand_style.py input\\reference\\ref.mp4 [--name ref] [--every 0.5]
Output: work/style_<name>/frames/*.jpg, sheets/sheet_XX.jpg, cuts.json, palette.json, summary.json
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

from common import WORK, ffmpeg, ffmpeg_bin, probe, duration, write_json


def find_cuts(src, threshold):
    r = subprocess.run([ffmpeg_bin(), "-hide_banner", "-i", str(src), "-vf",
                        f"select='gt(scene,{threshold})',showinfo", "-an", "-f", "null", "-"],
                       capture_output=True, text=True)
    return [round(float(t), 3) for t in re.findall(r"pts_time:([0-9.]+)", r.stderr)]


def palette(frames_dir, n_colors=8):
    try:
        from PIL import Image
    except ImportError:
        return {"error": "Pillow not installed"}
    files = sorted(frames_dir.glob("*.jpg"))
    if not files:
        return {}
    step = max(1, len(files) // 24)
    counts = {}
    for f in files[::step]:
        im = Image.open(f).convert("RGB").resize((96, 54))
        q = im.quantize(colors=n_colors, method=Image.Quantize.MEDIANCUT).convert("RGB")
        for c, rgb in q.getcolors(96 * 54):
            key = "#%02X%02X%02X" % tuple((v // 16) * 16 for v in rgb)
            counts[key] = counts.get(key, 0) + c
    total = sum(counts.values())
    top = sorted(counts.items(), key=lambda kv: -kv[1])[:16]
    return {k: round(v / total, 3) for k, v in top}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--name", default=None)
    ap.add_argument("--every", type=float, default=0.5, help="seconds between frames")
    ap.add_argument("--scene", type=float, default=0.3, help="scene-change threshold for cuts")
    ap.add_argument("--width", type=int, default=480)
    a = ap.parse_args()

    src = Path(a.src).resolve()
    name = a.name or src.stem
    out = WORK / f"style_{name}"
    frames, sheets = out / "frames", out / "sheets"
    frames.mkdir(parents=True, exist_ok=True)
    sheets.mkdir(parents=True, exist_ok=True)

    info = probe(src)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    dur = duration(src)

    ffmpeg(["-i", src, "-vf", f"fps=1/{a.every},scale={a.width}:-2", "-q:v", "4",
            str(frames / "f_%05d.jpg")])
    # 5x4 contact sheets with timestamps burned in
    per_sheet = 20
    ffmpeg(["-i", src, "-vf",
            f"fps=1/{a.every},scale=384:-2,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':"
            f"text='%{{pts\\:hms}}':x=6:y=6:fontsize=18:"
            f"fontcolor=yellow:box=1:boxcolor=black@0.6,tile=5x4",
            "-q:v", "4", str(sheets / "sheet_%02d.jpg")])

    cuts = find_cuts(src, a.scene)
    write_json(out / "cuts.json", cuts)
    pal = palette(frames)
    write_json(out / "palette.json", pal)

    gaps = [b - a_ for a_, b in zip([0.0] + cuts, cuts + [dur])]
    summary = {
        "source": str(src), "duration_s": round(dur, 2),
        "size": f"{v['width']}x{v['height']}", "fps": v.get("r_frame_rate"),
        "frames_every_s": a.every, "frame_count": len(list(frames.glob('*.jpg'))),
        "sheets": len(list(sheets.glob('*.jpg'))), "frames_per_sheet": per_sheet,
        "cuts": len(cuts), "cuts_per_min": round(len(cuts) / dur * 60, 1) if dur else 0,
        "avg_shot_s": round(sum(gaps) / len(gaps), 2) if gaps else None,
        "palette_top": list(pal)[:8] if isinstance(pal, dict) else pal,
    }
    write_json(out / "summary.json", summary)
    print(json.dumps(summary, indent=2))
    print(f"\nRead the sheets in {sheets} next, then write presets/styleguide.md")


if __name__ == "__main__":
    main()
