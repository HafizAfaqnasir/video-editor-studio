"""Render: one FFmpeg pass that combines every stage.

video: cut.mov -> color grade -> scale -> captions -> stylise effects -> fps
audio: voice.wav + sfx.wav + music.wav (ducked under voice) -> safety limiter

Usage:
  python tools/render.py --job NAME --preview     -> work/NAME/review.mp4 (720p, fast, for human review)
  python tools/render.py --job NAME               -> final export to preset export.dest (YouTube 4K 23.976)
"""
import argparse
import datetime as dt
from pathlib import Path

from common import ffmpeg, job_dir, load_preset, video_size


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    ap.add_argument("--preview", action="store_true")
    ap.add_argument("--out")
    a = ap.parse_args()
    p = load_preset(a.preset)
    ex = p["export"]
    d = job_dir(a.job)

    height = 720 if a.preview else ex["height"]
    w, h = video_size(d / "cut.mov")
    W = int(round(w * height / h / 2) * 2)
    if h < height and not a.preview:
        print(f"  note: source is {h}p, upscaling to {height}p")

    inputs = ["-i", "cut.mov", "-i", "voice.wav"]
    idx = 2
    vf = "[0:v]"
    if (d / "color_filter.txt").exists():
        vf += (d / "color_filter.txt").read_text(encoding="utf-8") + ","
    vf += f"scale={W}:{height}:flags=lanczos,setsar=1"
    if p["graphics"]["captions"] and (d / "captions.ass").exists():
        vf += ",subtitles=captions.ass"
    fx = (d / "effects_filter.txt").read_text(encoding="utf-8") if (d / "effects_filter.txt").exists() else ""
    if fx:
        vf += "," + fx
    if p["graphics"]["effects"].get("scanlines") and (d / "scanlines.png").exists():
        inputs += ["-loop", "1", "-i", "scanlines.png"]
        vf += f"[pre];[{idx}:v]scale={W}:{height}[sl];[pre][sl]overlay=shortest=1"
        idx += 1
    vf += f",fps={ex['fps']},format=yuv420p[v]"

    mix = ["[1:a]"]
    af = ""
    if p["sfx"]["enabled"] and (d / "sfx.wav").exists():
        inputs += ["-i", "sfx.wav"]
        mix.append(f"[{idx}:a]")
        idx += 1
    if p["music"]["enabled"] and (d / "music.wav").exists():
        inputs += ["-i", "music.wav"]
        if p["music"]["duck"]:
            af += "[1:a]asplit[vo][sc];"
            mix[0] = "[vo]"
            af += f"[{idx}:a][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[md];"
            mix.append("[md]")
        else:
            mix.append(f"[{idx}:a]")
        idx += 1
    af += "".join(mix) + f"amix=inputs={len(mix)}:normalize=0:duration=first,alimiter=limit=0.89:level=disabled[a]"

    graph = vf + ";" + af
    (d / "render_filter.txt").write_text(graph, encoding="utf-8")

    if a.preview:
        out = d / "review.mp4"
        venc = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "26"]
    else:
        dest = Path(ex["dest"]).expanduser()
        dest.mkdir(parents=True, exist_ok=True)
        out = Path(a.out) if a.out else dest / f"{a.job}_{height}p_{dt.datetime.now():%Y%m%d_%H%M}.mp4"
        if ex["encoder"] == "h264_qsv":  # Intel Quick Sync: much faster on this laptop
            venc = ["-c:v", "h264_qsv", "-global_quality", str(ex["crf"]), "-preset", "slow"]
        else:
            venc = ["-c:v", ex["encoder"], "-preset", ex["x264_preset"], "-crf", str(ex["crf"])]
        venc += ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]
    ffmpeg([*inputs, "-/filter_complex", "render_filter.txt", "-map", "[v]", "-map", "[a]",
            *venc, "-c:a", "aac", "-b:a", ex["audio_bitrate"], "-ar", "48000",
            "-movflags", "+faststart", str(out)], cwd=d)
    print(f"[render] done -> {out}")


if __name__ == "__main__":
    main()
