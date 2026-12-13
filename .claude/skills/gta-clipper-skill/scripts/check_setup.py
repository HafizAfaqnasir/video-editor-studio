#!/usr/bin/env python3
"""Check that everything the clipper needs is installed."""
import importlib
import shutil
import sys

ok = True


def report(name, good, fix=""):
    global ok
    print(f"  {'✓' if good else '✗'} {name}" + ("" if good else f"  →  {fix}"))
    ok = ok and good


print("Checking setup…")
report(f"Python {sys.version.split()[0]}", sys.version_info >= (3, 9),
       "install Python 3.9+ from https://www.python.org/downloads/")

ffmpeg_fix = ("Windows: winget install Gyan.FFmpeg | Mac: brew install ffmpeg | "
              "Linux: sudo apt install ffmpeg")
report("ffmpeg", shutil.which("ffmpeg") is not None, ffmpeg_fix)
report("ffprobe", shutil.which("ffprobe") is not None, ffmpeg_fix)

for mod, pkg in [("yt_dlp", "yt-dlp"), ("faster_whisper", "faster-whisper"), ("numpy", "numpy")]:
    try:
        importlib.import_module(mod)
        report(pkg, True)
    except Exception:
        report(pkg, False, "pip install -r requirements.txt")

print("\nAll good ✓" if ok else "\nSomething is missing — run the fix commands above, then re-run this check.")
sys.exit(0 if ok else 1)
