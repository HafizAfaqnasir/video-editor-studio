"""Shared helpers for the video-editor pipeline (FFmpeg based)."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WORK = ROOT / "work"
PRESETS = ROOT / "presets"
ASSETS = ROOT / "assets"

# Keep every heavy cache off the nearly-full C: drive.
CACHE = ROOT / "cache"
for var, sub in {"HF_HOME": "hf", "TORCH_HOME": "torch", "XDG_CACHE_HOME": "xdg",
                 "TEMP": "tmp", "TMP": "tmp", "UV_CACHE_DIR": "uv"}.items():
    (CACHE / sub).mkdir(parents=True, exist_ok=True)
    os.environ[var] = str(CACHE / sub)


def ffmpeg_bin(name="ffmpeg"):
    exe = shutil.which(name)
    if not exe:
        sys.exit(f"{name} not found on PATH")
    return exe


def run(cmd, cwd=None):
    print("  $", " ".join(str(c) for c in cmd)[:400], flush=True)
    r = subprocess.run([str(c) for c in cmd], cwd=cwd)
    if r.returncode != 0:
        sys.exit(f"command failed ({r.returncode})")


def ffmpeg(args, cwd=None):
    run([ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-stats", "-y", *args], cwd=cwd)


def probe(path):
    out = subprocess.run([ffmpeg_bin("ffprobe"), "-v", "error", "-print_format", "json",
                          "-show_format", "-show_streams", str(path)],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def duration(path):
    return float(probe(path)["format"]["duration"])


def video_size(path):
    for s in probe(path)["streams"]:
        if s["codec_type"] == "video":
            return int(s["width"]), int(s["height"])
    return None


def load_preset(name="default"):
    p = Path(name)
    if not p.suffix:
        p = PRESETS / f"{name}.json"
    return json.loads(p.read_text(encoding="utf-8"))


def job_dir(job):
    d = WORK / job
    d.mkdir(parents=True, exist_ok=True)
    return d


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def write_json(path, data):
    Path(path).write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
