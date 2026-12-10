"""Background music: get a track (local file or a URL you have rights to), loop/trim to the
cut length, fade in/out, set level. Ducking under the voice happens in render.py.

Usage:
  python tools/music.py --job NAME --file assets/music/track.mp3
  python tools/music.py --job NAME --url "https://youtube.com/..."   (yt-dlp download)
  python tools/music.py --job NAME           (uses preset music.file, else first file in assets/music)
Only use music that is royalty-free / licensed for your channel (e.g. YouTube Audio Library).
"""
import argparse
import subprocess
import sys
from pathlib import Path

from common import ASSETS, ROOT, duration, ffmpeg, job_dir, load_preset

MUSIC = ASSETS / "music"


def download(url):
    MUSIC.mkdir(parents=True, exist_ok=True)
    ytdlp = ROOT / ".venv" / "Scripts" / "yt-dlp.exe"
    cmd = [str(ytdlp) if ytdlp.exists() else "yt-dlp", "-x", "--audio-format", "mp3",
           "-o", str(MUSIC / "%(title).60s.%(ext)s"), "--print", "after_move:filepath", url]
    out = subprocess.run(cmd, capture_output=True, text=True)
    if out.returncode:
        sys.exit(out.stderr)
    return Path(out.stdout.strip().splitlines()[-1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    ap.add_argument("--file")
    ap.add_argument("--url")
    a = ap.parse_args()
    cfg = load_preset(a.preset)["music"]
    d = job_dir(a.job)
    if a.url:
        src = download(a.url)
    elif a.file or cfg.get("file"):
        src = Path(a.file or cfg["file"])
        src = src if src.is_absolute() else ROOT / src
    else:
        files = sorted(p for p in MUSIC.glob("*") if p.suffix.lower() in (".mp3", ".wav", ".m4a", ".flac", ".opus"))
        if not files:
            sys.exit("[music] no track: put one in assets/music or pass --file/--url")
        src = files[0]
    total = duration(d / "cut.mov")
    fade = cfg["fade_sec"]
    ffmpeg(["-stream_loop", "-1", "-i", src, "-t", f"{total:.3f}", "-af",
            f"volume={cfg['volume_db']}dB,afade=t=in:d={fade},afade=t=out:st={max(0, total - fade):.3f}:d={fade}",
            "-ar", "48000", "-ac", "2", d / "music.wav"])
    print(f"[music] {src.name} -> {d / 'music.wav'}")


if __name__ == "__main__":
    main()
