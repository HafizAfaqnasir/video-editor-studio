#!/usr/bin/env python3
"""Render clips.json into 1080x1920 shorts with hook title + word-by-word captions.

Usage:
  python3 make_shorts.py work/<id> [--layout blur|crop|facecam] [--facecam x,y,w,h]
                         [--only 3,5] [--no-captions] [--caption-color yellow]
                         [--font "Montserrat"]
  python3 make_shorts.py work/<id> --snapshot   # writes snapshot.jpg to locate facecam
  python3 make_shorts.py work/<id> --preview    # writes shorts/preview.jpg contact sheet
"""
import argparse
import glob
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile

W, H = 1080, 1920
COLORS = {  # ASS colours are &HBBGGRR
    "yellow": "&H0000FFFF", "green": "&H0000FF00", "cyan": "&H00FFFF00", "red": "&H000000FF",
    "pink": "&H00B469FF", "orange": "&H0000A5FF", "white": "&H00FFFFFF", "blue": "&H00FF8C00",
}


def to_sec(t):
    if isinstance(t, (int, float)):
        return float(t)
    s = 0.0
    for p in str(t).strip().split(":"):
        s = s * 60 + float(p)
    return s


def ass_time(t):
    t = max(0.0, t)
    cs = int(round(t * 100))
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


def ass_escape(s):
    return s.replace("\\", "").replace("{", "(").replace("}", ")").replace("\n", " ")


def strip_emoji(s):
    # libass usually can't render colour emoji; drop astral-plane chars so no tofu boxes appear
    return re.sub(r"[\U00010000-\U0010FFFF☀-➿️‍]", "", s).strip()


def probe_duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def build_ass(words, start, end, hook, color, font, captions=True):
    hi = COLORS.get(color.lower(), color if color.startswith("&H") else COLORS["yellow"])
    lines = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}",
        "WrapStyle: 0", "ScaledBorderAndShadow: yes", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, "
        "Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, "
        "Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Cap,{font},86,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,7,3,2,60,60,560,1",
        f"Style: Hook,{font},84,&H00FFFFFF,&H00FFFFFF,&H00000000,&HC0000000,-1,0,0,0,100,100,0,0,3,18,0,8,70,70,230,1",
        "", "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    hook = strip_emoji(hook or "")
    if hook:
        lines.append(f"Dialogue: 1,{ass_time(0)},{ass_time(3.2)},Hook,,0,0,0,,"
                     f"{{\\fad(150,250)}}{ass_escape(hook.upper())}")
    if captions:
        ws = [w for w in words if w["end"] > start and w["start"] < end]
        # group into chunks of up to 3 words, break on long pauses
        groups, cur = [], []
        for w in ws:
            if cur and (len(cur) >= 3 or w["start"] - cur[-1]["end"] > 0.6):
                groups.append(cur)
                cur = []
            cur.append(w)
        if cur:
            groups.append(cur)
        dur = end - start
        for g in groups:
            for j, w in enumerate(g):
                t0 = max(0.0, w["start"] - start)
                t1 = (g[j + 1]["start"] if j + 1 < len(g) else w["end"] + 0.15) - start
                t1 = min(max(t1, t0 + 0.08), dur)
                parts = []
                for k, ww in enumerate(g):
                    txt = ass_escape(strip_emoji(ww["word"]).upper())
                    parts.append(f"{{\\c{hi}\\fscx108\\fscy108}}{txt}{{\\c&H00FFFFFF&\\fscx100\\fscy100}}"
                                 if k == j else txt)
                lines.append(f"Dialogue: 0,{ass_time(t0)},{ass_time(t1)},Cap,,0,0,0,,{' '.join(parts)}")
    return "\n".join(lines) + "\n"


def video_filter(layout, facecam):
    if layout == "crop":
        v = f"[0:v]scale=-2:{H},crop={W}:{H}[v0]"
    elif layout == "facecam":
        x, y, w, h = facecam
        cam_h, game_h = 768, H - 768
        v = (f"[0:v]split[c][g];"
             f"[c]crop=iw*{w}:ih*{h}:iw*{x}:ih*{y},scale={W}:{cam_h}:force_original_aspect_ratio=increase,"
             f"crop={W}:{cam_h}[cam];"
             f"[g]crop='min(iw,ih*{W}/{game_h})':ih,scale={W}:{game_h}[game];"
             f"[cam][game]vstack[v0]")
    else:  # blur
        v = (f"[0:v]split[a][b];"
             f"[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
             f"scale=270:480,boxblur=10:2,scale={W}:{H},eq=brightness=-0.08[bg];"
             f"[b]scale={W}:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2[v0]")
    return v + ";[v0]setsar=1,ass=sub.ass[v]"


def render(workdir, clip, words, args, outdir):
    start, end = to_sec(clip["start"]), to_sec(clip["end"])
    dur = end - start
    if dur <= 0:
        print(f"  ✗ clip {clip.get('id')}: end before start, skipped")
        return False
    tmp = tempfile.mkdtemp(prefix="short_")
    with open(os.path.join(tmp, "sub.ass"), "w", encoding="utf-8") as f:
        f.write(build_ass(words, start, end, clip.get("hook", ""), args.caption_color, args.font,
                          captions=not args.no_captions))
    out = os.path.abspath(os.path.join(outdir, f"short_{int(clip['id']):02d}.mp4"))
    src = os.path.abspath(os.path.join(workdir, "source.mp4"))
    fc = video_filter(args.layout, args.facecam)
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{start:.3f}", "-i", src, "-t", f"{dur:.3f}",
           "-filter_complex", fc, "-map", "[v]", "-map", "0:a?",
           "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000",
           "-c:v", "libx264", "-preset", args.preset, "-crf", "20", "-pix_fmt", "yuv420p",
           "-r", "30", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", out]
    r = subprocess.run(cmd, cwd=tmp, capture_output=True, text=True)
    shutil.rmtree(tmp, ignore_errors=True)
    if r.returncode != 0:
        print(f"  ✗ clip {clip['id']} failed:\n{r.stderr[-1500:]}")
        return False
    return True


def snapshot(workdir):
    src = os.path.join(workdir, "source.mp4")
    d = probe_duration(src)
    out = os.path.join(workdir, "snapshot.jpg")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{d * 0.3:.1f}", "-i", src,
                    "-frames:v", "1", "-q:v", "3", out], check=True)
    print(f"✓ {out}  — estimate the facecam box as x,y,w,h fractions of this frame.")


def preview(workdir):
    shorts = sorted(glob.glob(os.path.join(workdir, "shorts", "short_*.mp4")))
    if not shorts:
        sys.exit("no shorts rendered yet")
    tmp = tempfile.mkdtemp(prefix="prev_")
    k = 0
    for s in shorts:
        d = probe_duration(s)
        for frac in (0.08, 0.5, 0.9):
            k += 1
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{d * frac:.2f}", "-i", s,
                            "-frames:v", "1", "-vf", "scale=240:426",
                            os.path.join(tmp, f"f_{k:04d}.jpg")], check=True)
    cols = 9 if len(shorts) >= 3 else 3 * len(shorts)
    rows = math.ceil(k / cols)
    out = os.path.join(workdir, "shorts", "preview.jpg")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(tmp, "f_%04d.jpg"),
                    "-vf", f"tile={cols}x{rows}:padding=6:color=black", "-frames:v", "1", "-q:v", "3",
                    out], check=True)
    shutil.rmtree(tmp, ignore_errors=True)
    print(f"✓ {out}  (3 frames per short, in order: {', '.join(os.path.basename(s) for s in shorts)})")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("workdir")
    ap.add_argument("--layout", default="blur", choices=["blur", "crop", "facecam"])
    ap.add_argument("--facecam", default=None, help="x,y,w,h fractions, e.g. 0.72,0.68,0.27,0.30")
    ap.add_argument("--only", default=None, help="comma list of clip ids")
    ap.add_argument("--no-captions", action="store_true")
    ap.add_argument("--caption-color", default="yellow")
    ap.add_argument("--font", default="Arial")
    ap.add_argument("--preset", default="veryfast")
    ap.add_argument("--snapshot", action="store_true")
    ap.add_argument("--preview", action="store_true")
    args = ap.parse_args()

    if args.snapshot:
        return snapshot(args.workdir)
    if args.preview:
        return preview(args.workdir)

    if args.layout == "facecam":
        if not args.facecam:
            sys.exit("--layout facecam needs --facecam x,y,w,h (run with --snapshot first)")
        args.facecam = [float(v) for v in args.facecam.split(",")]

    clips = json.load(open(os.path.join(args.workdir, "clips.json"), encoding="utf-8"))
    if args.only:
        keep = {int(i) for i in args.only.split(",")}
        clips = [c for c in clips if int(c["id"]) in keep]
    words = []
    tpath = os.path.join(args.workdir, "transcript.json")
    if os.path.exists(tpath):
        for s in json.load(open(tpath, encoding="utf-8"))["segments"]:
            words.extend(s["words"])
    elif not args.no_captions:
        print("  (no transcript.json — rendering without captions)")
        args.no_captions = True

    outdir = os.path.join(args.workdir, "shorts")
    os.makedirs(outdir, exist_ok=True)
    done = 0
    for i, c in enumerate(clips, 1):
        print(f"● Shorts edit ho rahe hain ({i}/{len(clips)})… clip {c['id']}: {c.get('hook', '')}")
        done += render(args.workdir, c, words, args, outdir)
    print(f"✓ {done}/{len(clips)} shorts ready in {outdir}")


if __name__ == "__main__":
    main()
