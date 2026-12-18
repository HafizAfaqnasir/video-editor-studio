#!/usr/bin/env python3
"""clipforge.py — local clipping pipeline: faster-whisper + FFmpeg.

Usage:
  python clipforge.py transcribe SOURCE.mp4 [--model medium]
  python clipforge.py render SOURCE.mp4 clips.json [--out out] [--music bed.mp3] [--music-vol 0.10]
"""
import argparse
import json
import math
import pathlib
import re
import subprocess

W, H = 1080, 1920
ASS_COL = {"white": "&H00FFFFFF"}
TAG_COL = {"yellow": "&H00FFFF&", "green": "&H00FF00&", "red": "&H0000FF&", "white": "&HFFFFFF&"}
TONE_COL = {"serious": "red", "funny": "green", "neutral": "yellow"}
GRADES = {
    "none": "",
    "pop": "eq=contrast=1.05:saturation=1.08",
    "warm": "eq=contrast=1.04:saturation=1.05,colorbalance=rm=0.03:bm=-0.03",
    "cool": "eq=contrast=1.04:saturation=1.03,colorbalance=rm=-0.03:bm=0.03",
}


# ---------------------------------------------------------------- transcribe
def transcribe(src, model_size="medium"):
    from faster_whisper import WhisperModel

    src = pathlib.Path(src)
    model = WhisperModel(model_size, device="auto", compute_type="default")
    segments, info = model.transcribe(str(src), word_timestamps=True, vad_filter=True)
    segs, words = [], []
    for s in segments:
        segs.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()})
        for w in s.words or []:
            words.append({"s": round(w.start, 2), "e": round(w.end, 2), "w": w.word.strip()})
    src.with_suffix(".transcript.json").write_text(
        json.dumps({"language": info.language, "segments": segs, "words": words}, indent=1),
        encoding="utf-8")
    with open(src.with_suffix(".transcript.txt"), "w", encoding="utf-8") as f:
        for s in segs:
            m, sec = divmod(s["start"], 60)
            f.write(f"[{int(m):02d}:{sec:05.2f} | {s['start']}-{s['end']}] {s['text']}\n")
    print(f"wrote {src.with_suffix('.transcript.json')} and .txt ({len(words)} words)")


# ---------------------------------------------------------------- captions
def ts(t):
    cs = int(round(max(0.0, t) * 100))
    h, cs = divmod(cs, 360000)
    m, cs = divmod(cs, 6000)
    s, cs = divmod(cs, 100)
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


def esc(text):
    return text.replace("\\", "").replace("{", "(").replace("}", ")")


def norm(word):
    return re.sub(r"[^\w$']", "", word.lower())


def chunk_words(words, max_words=3, gap=0.35):
    out, cur = [], []
    for w in words:
        if cur and (len(cur) >= max_words or w["s"] - cur[-1]["e"] > gap
                    or cur[-1]["w"][-1:] in ".?!,"):
            out.append(cur)
            cur = []
        cur.append(w)
    if cur:
        out.append(cur)
    return out


def build_ass(words, dur, hook="", layout="center", tone="neutral",
              emphasis=(), hook_highlight=(), hook_secs=None):
    emph = {norm(e) for e in emphasis}
    hl = {norm(e) for e in hook_highlight}
    ecol = TAG_COL[TONE_COL.get(tone, "yellow")]
    white = TAG_COL["white"]
    cap_align, cap_margin = (5, 0) if layout == "split" else (2, 560)
    lines = [f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Montserrat ExtraBold,86,{ASS_COL['white']},{ASS_COL['white']},&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,2,{cap_align},60,60,{cap_margin},1
Style: Hook,Montserrat ExtraBold,70,{ASS_COL['white']},{ASS_COL['white']},&H40000000,&H40000000,-1,0,0,0,100,100,0,0,3,18,0,8,70,70,170,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]

    if hook:
        parts = [f"{{\\c{TAG_COL['yellow']}}}{esc(w)}{{\\c{white}}}" if norm(w) in hl else esc(w)
                 for w in hook.upper().split()]
        if len(parts) >= 4:
            mid = math.ceil(len(parts) / 2)
            text = " ".join(parts[:mid]) + "\\N" + " ".join(parts[mid:])
        else:
            text = " ".join(parts)
        end = min(hook_secs, dur) if hook_secs else dur
        lines.append(f"Dialogue: 1,{ts(0)},{ts(end)},Hook,,0,0,0,,{text}")

    pop = r"{\fscx85\fscy85\t(0,90,\fscx100\fscy100)}"
    groups = chunk_words(words)
    for i, g in enumerate(groups):
        start = g[0]["s"]
        nxt = groups[i + 1][0]["s"] if i + 1 < len(groups) else dur
        end = max(min(g[-1]["e"] + 0.30, nxt, dur), start + 0.15)
        toks = []
        for w in g:
            t = esc(w["w"].upper())
            toks.append(f"{{\\c{ecol}}}{t}{{\\c{white}}}" if norm(w["w"]) in emph else t)
        lines.append(f"Dialogue: 0,{ts(start)},{ts(end)},Cap,,0,0,0,,{pop}{' '.join(toks)}")
    return "\n".join(lines) + "\n"


# ---------------------------------------------------------------- ffmpeg graphs
def vgraph(layout, pos, grade, flip, ass_name, broll_idx):
    post = ",".join(x for x in (GRADES[grade], "hflip" if flip else "",
                                f"subtitles={ass_name}") if x)
    if layout == "blur":
        return (f"[0:v]split[a][b];"
                f"[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=25:2[bg];"
                f"[b]scale={W}:-2[fg];[bg][fg]overlay=0:(H-h)/2,setsar=1,{post}[v]")
    if layout == "split":
        hh = H // 2
        return (f"[0:v]scale={W}:{hh}:force_original_aspect_ratio=increase,"
                f"crop={W}:{hh}:(iw-{W})*{pos}:0,setsar=1,format=yuv420p[top];"
                f"[{broll_idx}:v]scale={W}:{hh}:force_original_aspect_ratio=increase,"
                f"crop={W}:{hh},setsar=1,format=yuv420p[bot];"
                f"[top][bot]vstack,{post}[v]")
    return (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,"
            f"crop={W}:{H}:(iw-{W})*{pos}:0,setsar=1,{post}[v]")


def agraph(music_idx, music_vol):
    voice = "[0:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000"
    if music_idx is None:
        return voice + "[a]"
    return (voice + "[vo];"
            f"[{music_idx}:a]aresample=48000,volume={music_vol}[mu];"
            "[vo][mu]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]")


# ---------------------------------------------------------------- render
def render(src, clips_path, out_dir="out", music=None, music_vol=0.10):
    src = pathlib.Path(src).resolve()
    tr = json.loads(src.with_suffix(".transcript.json").read_text(encoding="utf-8"))
    clips = json.loads(pathlib.Path(clips_path).read_text(encoding="utf-8"))
    out = pathlib.Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    music = str(pathlib.Path(music).resolve()) if music else None

    for c in clips:
        ws = [w for w in tr["words"] if w["s"] >= c["start"] - 0.05 and w["e"] <= c["end"] + 0.05]
        if not ws:
            print(f"[skip] {c['id']}: no words in range")
            continue
        start = max(0.0, ws[0]["s"] - 0.08)      # snap to first word
        end = ws[-1]["e"] + 0.25                  # snap to last word + short tail
        dur = end - start
        rel = [{"s": w["s"] - start, "e": w["e"] - start, "w": w["w"]} for w in ws]
        variants = c.get("variants") or [{}]

        for k, v in enumerate(variants):
            o = {**c, **v}
            name = c["id"] + (f"_{v.get('suffix', k + 1)}" if len(variants) > 1 else "")
            layout = o.get("layout", "center")
            ass_name = f"{name}.ass"
            (out / ass_name).write_text(build_ass(
                rel, dur, o.get("hook", ""), layout, o.get("tone", "neutral"),
                o.get("emphasis", []), o.get("hook_highlight", []), o.get("hook_secs")),
                encoding="utf-8")

            cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                   "-ss", f"{start:.3f}", "-t", f"{dur:.3f}", "-i", str(src)]
            idx, broll_idx, music_idx = 1, None, None
            if layout == "split":
                if not o.get("broll"):
                    raise SystemExit(f"{name}: layout 'split' needs a 'broll' file")
                cmd += ["-stream_loop", "-1", "-i", str(pathlib.Path(o["broll"]).resolve())]
                broll_idx, idx = idx, idx + 1
            if music:
                cmd += ["-stream_loop", "-1", "-i", music]
                music_idx, idx = idx, idx + 1

            fc = (vgraph(layout, o.get("crop_pos", 0.5), o.get("grade", "pop"),
                         o.get("flip", False), ass_name, broll_idx)
                  + ";" + agraph(music_idx, music_vol))
            cmd += ["-filter_complex", fc, "-map", "[v]", "-map", "[a]", "-t", f"{dur:.3f}",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{name}.mp4"]
            subprocess.run(cmd, cwd=out, check=True)
            print(f"[ok] {out / (name + '.mp4')}  ({dur:.1f}s, {layout})")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    t = sub.add_parser("transcribe")
    t.add_argument("source")
    t.add_argument("--model", default="medium")
    r = sub.add_parser("render")
    r.add_argument("source")
    r.add_argument("clips")
    r.add_argument("--out", default="out")
    r.add_argument("--music")
    r.add_argument("--music-vol", type=float, default=0.10)
    a = ap.parse_args()
    if a.cmd == "transcribe":
        transcribe(a.source, a.model)
    else:
        render(a.source, a.clips, a.out, a.music, a.music_vol)


if __name__ == "__main__":
    main()
