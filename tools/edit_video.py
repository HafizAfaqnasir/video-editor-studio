"""Master pipeline: Intake -> Rough Cut -> Audio Polish -> Color Grade -> Graphics -> SFX
-> Music -> Human Review (720p preview, then stop) -> Export (run again with --export).

Usage:
  python tools/edit_video.py input/raw.mp4 --job myvideo            # build + review.mp4
  python tools/edit_video.py --job myvideo --export                  # after review: 4K export to Downloads
  python tools/edit_video.py input/raw.mp4 --job myvideo --no-review # straight through to export
Options: --preset NAME, --music FILE|--music-url URL, --from STAGE (rerun from a stage)
"""
import argparse
import shutil
import subprocess
import sys
from pathlib import Path

from common import ROOT, job_dir, probe, write_json

PY = sys.executable
T = ROOT / "tools"
STAGES = ["rough-cut", "audio", "color", "graphics", "sfx", "music"]


def step(name, *args):
    print(f"\n===== {name} =====", flush=True)
    r = subprocess.run([PY, "-u", str(T / f"{name}.py"), *map(str, args)])
    if r.returncode:
        sys.exit(f"stage {name} failed")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("input", nargs="?")
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    ap.add_argument("--music")
    ap.add_argument("--music-url")
    ap.add_argument("--from", dest="start", choices=STAGES, default="rough-cut")
    ap.add_argument("--export", action="store_true", help="final export only (after review)")
    ap.add_argument("--no-review", action="store_true")
    a = ap.parse_args()
    d = job_dir(a.job)
    pr = ["--job", a.job, "--preset", a.preset]

    if a.export:
        step("render", *pr)
        return

    run_from = STAGES.index(a.start)
    if run_from == 0:
        if not a.input:
            sys.exit("input video required")
        src = Path(a.input).resolve()
        info = probe(src)  # intake
        write_json(d / "intake.json", {"source": str(src), "format": info["format"],
                                       "streams": [{k: s.get(k) for k in ("codec_type", "codec_name", "width", "height", "r_frame_rate", "sample_rate")} for s in info["streams"]]})
        shutil.copy(ROOT / "presets" / f"{a.preset}.json", d / "preset_used.json")
        step("rough_cut", src, *pr)
    if run_from <= 1:
        step("audio_polish", *pr)
    if run_from <= 2:
        step("color_grade", *pr)
    if run_from <= 3:
        step("graphics", *pr)
    if run_from <= 4:
        step("sfx", *pr)
    if run_from <= 5:
        extra = ["--file", a.music] if a.music else ["--url", a.music_url] if a.music_url else []
        r = subprocess.run([PY, str(T / "music.py"), *pr, *extra])
        if r.returncode:
            print("  (no music added - continuing without it)")
            (d / "music.wav").unlink(missing_ok=True)

    if a.no_review:
        step("render", *pr)
        return
    step("render", *pr, "--preview")
    print(f"\nHUMAN REVIEW: watch {d / 'review.mp4'}\n"
          f"Then tell Claude what to change, or export with:\n"
          f"  python tools/edit_video.py --job {a.job} --export")


if __name__ == "__main__":
    main()
