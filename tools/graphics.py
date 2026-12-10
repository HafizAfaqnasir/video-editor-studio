"""Graphics: word-highlight pop captions (ASS) + stylise effects filter.

Usage: python tools/graphics.py --job NAME [--preset default]
Reads work/NAME/cut_words.json + cut.mov, writes captions.ass, effects_filter.txt
(and scanlines.png when enabled). render.py burns these in at export resolution.
Effects: film_grain, scanlines, glow, lens_distortion, chromatic_aberration, vignette.
"""
import argparse

from common import ffmpeg, job_dir, load_preset, read_json, video_size


def ass_color(hexrgb):
    r, g, b = hexrgb[0:2], hexrgb[2:4], hexrgb[4:6]
    return f"&H00{b}{g}{r}".upper()


def ts(t):
    t = max(0.0, t)
    h, m = int(t // 3600), int(t % 3600 // 60)
    return f"{h}:{m:02d}:{t % 60:05.2f}"


def out_size(cut, height):
    w, h = video_size(cut)
    ow = int(round(w * height / h / 2) * 2)
    return ow, height


def build_ass(words, cfg, W, H):
    fs = int(H * cfg["font_size_ratio"])
    margin_v = int(H * (0.12 if cfg["position"] == "lower" else 0.45))
    prim, hi = ass_color(cfg["primary_color"]), ass_color(cfg["highlight_color"])
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,{cfg['font']},{fs},{prim},{prim},&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,{cfg['outline_px'] * H // 1080},{2 * H // 1080},2,60,60,{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    n = cfg["words_per_caption"]
    groups = [words[i:i + n] for i in range(0, len(words), n)]
    lines, pops = [], []
    for gi, g in enumerate(groups):
        g_end = groups[gi + 1][0]["start"] if gi + 1 < len(groups) and groups[gi + 1][0]["start"] - g[-1]["end"] < 0.6 else g[-1]["end"] + 0.15
        pops.append(g[0]["start"])
        for wi, w in enumerate(g):
            start = w["start"]
            end = g[wi + 1]["start"] if wi + 1 < len(g) else g_end
            if end <= start:
                continue
            txt = []
            for wj, x in enumerate(g):
                t = x["word"].upper() if cfg["uppercase"] else x["word"]
                txt.append(f"{{\\c{hi}}}{t}{{\\c{prim}}}" if wj == wi else t)
            anim = "{\\fscx80\\fscy80\\t(0,90,\\fscx108\\fscy108)\\t(90,160,\\fscx100\\fscy100)}" if (cfg["pop_animation"] and wi == 0) else ""
            lines.append(f"Dialogue: 0,{ts(start)},{ts(end)},Cap,,0,0,0,,{anim}{' '.join(txt)}")
    return head + "\n".join(lines) + "\n", pops


def effects_filter(fx, d, W, H):
    parts = []
    if fx.get("lens_distortion"):
        k = fx["lens_distortion"]
        parts.append(f"lenscorrection=k1={k}:k2={k / 2}")
    if fx.get("chromatic_aberration"):
        s = int(fx["chromatic_aberration"])
        parts.append(f"rgbashift=rh=-{s}:bh={s}")
    if fx.get("glow"):
        parts.append("split[gl_a][gl_b];[gl_b]gblur=sigma=18[gl_c];[gl_a][gl_c]blend=all_mode=screen:all_opacity=0.25")
    if fx.get("film_grain"):
        parts.append(f"noise=alls={int(fx['film_grain'])}:allf=t")
    if fx.get("vignette"):
        parts.append("vignette=PI/5")
    chain = ",".join(parts)
    if fx.get("scanlines"):
        ffmpeg(["-f", "lavfi", "-i", f"color=c=black@0.0:s={W}x{H},format=rgba",
                "-vf", "geq=r=0:g=0:b=0:a='if(lt(mod(Y,4),2),40,0)'", "-frames:v", "1",
                "scanlines.png"], cwd=d)
    return chain


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    a = ap.parse_args()
    p = load_preset(a.preset)
    cfg = p["graphics"]
    d = job_dir(a.job)
    W, H = out_size(d / "cut.mov", p["export"]["height"])
    pops = []
    if cfg["captions"]:
        words = read_json(d / "cut_words.json")
        ass, pops = build_ass(words, cfg, W, H)
        (d / "captions.ass").write_text(ass, encoding="utf-8")
    (d / "effects_filter.txt").write_text(effects_filter(cfg["effects"], d, W, H), encoding="utf-8")
    from common import write_json
    write_json(d / "graphics_events.json", {"caption_pops": pops, "size": [W, H]})
    print(f"[graphics] {len(pops)} captions at {W}x{H} -> {d / 'captions.ass'}")


if __name__ == "__main__":
    main()
