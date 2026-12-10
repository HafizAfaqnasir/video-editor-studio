"""Render 9:16 clips from local trailer files.
usage: python tools/trailer_clip.py spec.json --out <dir> [--only id,id] [--force]
spec: {"defaults": {...}, "clips": [{id, src, start, end, layout, grade, text, audio, crop_x, logo}]}
  layout: full (9:16 crop at crop_x 0..1) | blur (16:9 on blurred bg) | zoom (crop 4:5 centre on blurred bg)
  grade:  none | teal (teal/orange night look) | pop
  audio:  keep | mute (silent track, sound is added in-app)
  text:   optional short line at the top (Anton)
  logo:   optional PNG path placed top centre
"""
import argparse, json, pathlib, subprocess

FONT_DIR = "F\\:/video-editor/work/gta6_clips/fonts"
GRADES = {
    "none": "",
    "teal": ",colorbalance=rs=-0.12:gs=0.02:bs=0.16:rm=-0.10:gm=0.03:bm=0.10:rh=0.02:bh=-0.02,"
            "eq=contrast=1.03:saturation=0.92:gamma=1.04,vignette=PI/6",
    "pop": ",eq=contrast=1.05:saturation=1.15",
}


def esc(t):
    return t.replace("\\", "\\\\").replace(":", "\\:").replace("'", "’").replace("%", "\\%")


def vgraph(c):
    lay, g = c.get("layout", "full"), GRADES[c.get("grade", "none")]
    if lay == "full":
        x = c.get("crop_x", 0.5)
        v = (f"[0:v]scale=-2:1920:flags=lanczos,crop=1080:1920:(iw-1080)*{x}:0{g},setsar=1[v0]")
    else:
        fg = "scale=1080:-2:flags=lanczos" if lay == "blur" else "crop=ih*0.8:ih,scale=1080:-2:flags=lanczos"
        v = (f"[0:v]split[a][b];[a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,"
             f"boxblur=8:2,scale=1080:1920,eq=brightness=-0.08[bg];[b]{fg}{g}[fg];"
             f"[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[v0]")
    if c.get("text"):
        v += (f";[v0]drawtext=fontfile='{FONT_DIR}/Anton-Regular.ttf':text='{esc(c['text'])}':"
              f"fontsize=70:fontcolor=white:borderw=5:bordercolor=black:x=(w-tw)/2:y=240[v1]")
    else:
        v += ";[v0]null[v1]"
    return v


def render(c, out, force):
    o = out / f"{c['id']}.mp4"
    if o.exists() and not force:
        print(f"[skip] {o.name}")
        return
    s, e = float(c["start"]), float(c["end"])
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", str(s), "-t", str(e - s), "-i", c["src"]]
    fc = vgraph(c)
    mute = c.get("audio", "keep") == "mute"
    if c.get("logo"):
        cmd += ["-i", c["logo"]]
        fc += ";[1:v]scale=420:-1[lg];[v1][lg]overlay=(W-w)/2:110[v2]"
        vout = "[v2]"
    else:
        vout = "[v1]"
    fc += f";{vout}fade=t=in:st=0:d=0.25,fade=t=out:st={e - s - 0.3:.2f}:d=0.3[vo]"
    if mute:
        cmd += ["-f", "lavfi", "-t", str(e - s), "-i", "anullsrc=r=48000:cl=stereo"]
        amap = f"{2 if c.get('logo') else 1}:a"
    else:
        fc += f";[0:a]loudnorm=I=-14:TP=-1.5,afade=t=in:d=0.2,afade=t=out:st={e - s - 0.3:.2f}:d=0.3[ao]"
        amap = "[ao]"
    cmd += ["-filter_complex", fc, "-map", "[vo]", "-map", amap, "-c:v", "libx264", "-preset", "veryfast",
            "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
            "-movflags", "+faststart", str(o)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(f"[{'ok' if r.returncode == 0 else 'FAIL'}] {o.name} {e - s:.1f}s {r.stderr[-300:] if r.returncode else ''}",
          flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("--out", required=True)
    ap.add_argument("--only")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    spec = json.loads(pathlib.Path(a.spec).read_text(encoding="utf-8-sig"))
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    only = set(a.only.split(",")) if a.only else None
    for c in spec["clips"]:
        c = {**spec.get("defaults", {}), **c}
        if only and c["id"] not in only:
            continue
        render(c, out, a.force)


if __name__ == "__main__":
    main()
