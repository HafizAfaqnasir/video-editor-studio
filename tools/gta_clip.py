"""Render campaign clips (9:16) straight from YouTube/Twitch sources.

usage: python tools/gta_clip.py <clips.json> --out <dir> [--only id1,id2] [--force]

clips.json: {"defaults": {...}, "sources": {"key": {"url":..., "words": "path.words.json", "cam": [x,y,w,h], "fps": 60}},
             "clips": [{"id","src","start","end","hook","hl":[..],"emph":[..],"tone","layout","audio","captions","crop_x","grade"}]}
layout: stack (webcam top, gameplay bottom) | game (gameplay on blurred bg) | full (9:16 crop) | blur (16:9 on blur)
audio:  voice (-14 LUFS) | low (quiet game bed for in-app song) | mute (silent track, song added in app)
"""
import argparse, json, math, pathlib, re, subprocess, sys, time

W, H = 1080, 1920
FONTDIR = pathlib.Path(__file__).resolve().parents[1] / "work" / "gta6_clips" / "fonts"
YTDLP = str(pathlib.Path(__file__).resolve().parents[1] / ".venv" / "Scripts" / "yt-dlp.exe")
COL = {"white": "&H00FFFFFF", "yellow": "&H0000E1FF", "red": "&H003C3CFF", "green": "&H0050FF50"}
TONE = {"funny": "green", "serious": "red", "neutral": "yellow", "hype": "yellow"}
GRADES = {"none": "", "pop": "eq=contrast=1.05:saturation=1.10",
          "teal": "colorbalance=rs=-0.08:gs=0.0:bs=0.10:rm=-0.06:bm=0.06:rh=-0.05:bh=0.05,eq=contrast=1.06:saturation=0.9",
          "night": "eq=contrast=1.08:saturation=1.15:gamma=0.95"}
_url_cache = {}


def ts(t):
    cs = int(round(max(0.0, t) * 100)); h, cs = divmod(cs, 360000); m, cs = divmod(cs, 6000); s, cs = divmod(cs, 100)
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


def norm(w):
    return re.sub(r"[^\w$']", "", w.lower())


def esc(t):
    return t.replace("\\", "").replace("{", "(").replace("}", ")")


def stream_urls(url, fmt):
    key = (url, fmt)
    if key in _url_cache and time.time() - _url_cache[key][1] < 4 * 3600:
        return _url_cache[key][0]
    for attempt in range(5):
        r = subprocess.run([YTDLP, "-g", "-f", fmt, "--retries", "10", url], capture_output=True, text=True)
        urls = [u for u in r.stdout.split() if u.startswith("http")]
        if urls:
            _url_cache[key] = (urls, time.time())
            return urls
        time.sleep(5 * (attempt + 1))
    raise RuntimeError(f"no stream url for {url}: {r.stderr[-400:]}")


CACHE = pathlib.Path(__file__).resolve().parents[1] / "work" / "gta6_clips" / "cache"
PAD = 3.0


def probe_dur(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def fetch(c, src, tries=12):
    """Download [start-PAD, end+PAD] of the source into the cache (stream copy). Returns (path, offset)."""
    CACHE.mkdir(parents=True, exist_ok=True)
    off = max(0.0, float(c["start"]) - PAD)
    want = float(c["end"]) + PAD - off
    p = CACHE / f"{c['id']}.mp4"
    if p.exists() and probe_dur(p) >= want * 0.9:
        return p, off
    fmt = src.get("fmt", "bv*[height<=1080][vcodec^=avc1]+ba[ext=m4a]/b[height<=1080]")
    for attempt in range(tries):
        try:
            local = src.get("file")
            urls = [local] if local else stream_urls(src["url"], fmt)
            cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
            for u in urls:
                if not local:
                    cmd += ["-reconnect", "1", "-reconnect_on_network_error", "1", "-reconnect_delay_max", "20"]
                cmd += ["-ss", f"{off:.3f}", "-i", u]
            cmd += ["-t", f"{want:.3f}", "-map", "0:v:0", "-map", f"{len(urls) - 1}:a:0", "-c", "copy",
                    "-movflags", "+faststart", str(p.with_suffix(".part.mp4"))]
            subprocess.run(cmd, check=True, timeout=900)
            if probe_dur(p.with_suffix(".part.mp4")) >= want * 0.9:
                p.with_suffix(".part.mp4").replace(p)
                print(f"[got] {c['id']} ({want:.0f}s)", flush=True)
                return p, off
            raise RuntimeError("short download")
        except Exception as e:
            print(f"[fetch retry {attempt + 1}] {c['id']}: {str(e)[:160]}", flush=True)
            _url_cache.clear(); time.sleep(min(60, 8 * (attempt + 1)))
    return None, off


def chunk(words, n=3, gap=0.4):
    out, cur = [], []
    for w in words:
        if cur and (len(cur) >= n or w["s"] - cur[-1]["e"] > gap or cur[-1]["w"][-1:] in ".?!,"):
            out.append(cur); cur = []
        cur.append(w)
    if cur:
        out.append(cur)
    return out


CLEAN = {"[laughter]": "", "[music]": "", "[applause]": "", "[screaming]": "", ">>": ""}


def build_ass(c, words, dur, hook_y, cap_y):
    hl = {norm(x) for x in c.get("hl", [])}
    emph = {norm(x) for x in (c.get("emph") or c.get("hl", []))}
    ecol = COL[TONE.get(c.get("tone", "neutral"), "yellow")]
    out = [f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Anton,92,{COL['white']},{COL['white']},&H00000000,&H78000000,0,0,0,0,100,100,1,0,1,7,3,5,40,40,0,1
Style: Hook,Anton,84,{COL['white']},{COL['white']},&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,8,4,5,50,50,0,1
Style: Tag,Anton,46,{COL['white']},{COL['white']},&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,5,2,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
    hook = c.get("hook", "")
    if hook:
        parts = [f"{{\\c{COL['yellow']}}}{esc(w)}{{\\c{COL['white']}}}" if norm(w) in hl else esc(w) for w in hook.upper().split()]
        text = " ".join(parts[:math.ceil(len(parts) / 2)]) + "\\N" + " ".join(parts[math.ceil(len(parts) / 2):]) if len(parts) >= 4 else " ".join(parts)
        hs = c.get("hook_secs", dur)
        out.append(f"Dialogue: 2,{ts(0)},{ts(min(hs, dur))},Hook,,0,0,0,,{{\\pos(540,{hook_y})\\fad(0,150)\\fscx80\\fscy80\\t(0,120,\\fscx100\\fscy100)}}{text}")
    for o in c.get("overlays", []):  # extra on-screen story text [start, end, text]
        out.append(f"Dialogue: 2,{ts(o[0])},{ts(min(o[1], dur))},Hook,,0,0,0,,{{\\pos(540,{o[3] if len(o) > 3 else cap_y})\\fad(120,120)}}{esc(o[2].upper())}")
    if c.get("captions", True) and words:
        pop = r"\fscx82\fscy82\t(0,90,\fscx104\fscy104)\t(90,150,\fscx100\fscy100)"
        groups = chunk(words)
        for i, g in enumerate(groups):
            st = g[0]["s"]; nxt = groups[i + 1][0]["s"] if i + 1 < len(groups) else dur
            en = max(min(g[-1]["e"] + 0.25, nxt, dur), st + 0.2)
            toks = []
            for w in g:
                t = esc(w["w"].upper())
                toks.append(f"{{\\c{ecol}}}{t}{{\\c{COL['white']}}}" if norm(w["w"]) in emph else t)
            out.append(f"Dialogue: 0,{ts(st)},{ts(en)},Cap,,0,0,0,,{{\\pos(540,{cap_y}){pop}}}{' '.join(toks)}")
    return "\n".join(out) + "\n"


def vgraph(c, src, grade, ass):
    lay = c.get("layout", "game")
    cx = c.get("crop_x", 0.5)
    g = (GRADES.get(grade, "") + ",") if GRADES.get(grade) else ""
    z = c.get("zoom", 1.0)  # >1 punch into gameplay
    sub = f"subtitles={ass}:fontsdir='{FONTDIR.as_posix().replace(':', '\\:')}'"
    if lay == "stack":
        x, y, w, h = src["cam"]
        hc = min(int(round(W * h / w / 2)) * 2, 900)
        hg = H - hc
        cw = f"ih*{W}/{hg}/{z}"
        return (f"[0:v]split[a][b];[a]crop={w}:{h}:{x}:{y},scale={W}:{hc},setsar=1[cam];"
                f"[b]crop={cw}:ih/{z}:(iw-{cw})*{cx}:(ih-ih/{z})/2,scale={W}:{hg},setsar=1[gm];"
                f"[cam][gm]vstack,{g}{sub},format=yuv420p[v]"), hc + 110, hc + int(hg * 0.55)
    if lay == "game":
        gh = 1350
        cw = f"ih*{W}/{gh}/{z}"
        return (f"[0:v]split[a][b];[a]scale=-2:480,crop=270:480,boxblur=8:2,eq=brightness=-0.12,scale={W}:{H}[bg];"
                f"[b]crop={cw}:ih/{z}:(iw-{cw})*{cx}:(ih-ih/{z})/2,scale={W}:{gh},setsar=1[gm];"
                f"[bg][gm]overlay=0:{(H - gh) // 2},{g}{sub},format=yuv420p[v]"), 175, 1380
    if lay == "blur":
        return (f"[0:v]split[a][b];[a]scale=-2:480,crop=270:480,boxblur=8:2,eq=brightness=-0.15,scale={W}:{H}[bg];"
                f"[b]scale={W}:-2,setsar=1[fg];[bg][fg]overlay=0:(H-h)/2,{g}{sub},format=yuv420p[v]"), 520, 1420
    # full
    cw = f"ih*{W}/{H}/{z}"
    return (f"[0:v]crop={cw}:ih/{z}:(iw-{cw})*{cx}:(ih-ih/{z})/2,scale={W}:{H},setsar=1,{g}{sub},format=yuv420p[v]"), 300, 1300


def render(c, src, out, defaults, force=False):
    name = c["id"]
    mp4 = out / f"{name}.mp4"
    if mp4.exists() and not force:
        print(f"[have] {name}"); return True
    c = {**defaults, **src.get("defaults", {}), **c}
    words_all = json.loads(pathlib.Path(src["words"]).read_text(encoding="utf-8")) if src.get("words") else []
    start, end = float(c["start"]), float(c["end"])
    ws = [dict(w) for w in words_all if w["s"] >= start - 0.05 and w["s"] < end]
    for w in ws:
        w["w"] = w["w"]
        for k, v in CLEAN.items():
            w["w"] = w["w"].replace(k, v).strip()
    ws = [w for w in ws if w["w"]]
    if c.get("snap", True) and ws and c.get("captions", True):
        start = max(0.0, ws[0]["s"] - 0.1)
        end = min(end + 0.3, ws[-1]["e"] + 0.35)
    dur = end - start
    rel = [{"s": w["s"] - start, "e": min(w["e"], end) - start, "w": w["w"]} for w in ws]
    vf, hook_y, cap_y = vgraph(c, src, c.get("grade", "pop"), f"{name}.ass")
    (out / f"{name}.ass").write_text(build_ass(c, rel, dur, hook_y, cap_y), encoding="utf-8")
    fps = src.get("fps", 30)
    fmt = src.get("fmt", "bv*[height<=1080][vcodec^=avc1]+ba[ext=m4a]/b[height<=1080]")
    aud = c.get("audio", "voice")
    for attempt in range(3):
        try:
            if src.get("file"):
                inputs = ["-ss", f"{start:.3f}", "-t", f"{dur:.3f}", "-i", str(pathlib.Path(src["file"]).resolve())]
            else:
                sec, off = fetch(c, src)
                if not sec:
                    raise RuntimeError("section download failed")
                inputs = ["-ss", f"{start - off:.3f}", "-t", f"{dur:.3f}", "-i", str(sec)]
            a_in = "0:a"
            if aud == "voice":
                af = f"[{a_in}]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
            elif aud == "low":
                af = f"[{a_in}]loudnorm=I=-30:TP=-12,aresample=48000[a]"
            else:
                af = f"anullsrc=r=48000:cl=stereo,atrim=0:{dur:.3f}[a]"
            cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *inputs,
                   "-filter_complex", vf + ";" + af, "-map", "[v]", "-map", "[a]", "-t", f"{dur:.3f}", "-r", str(fps),
                   "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-profile:v", "high", "-pix_fmt", "yuv420p",
                   "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", f"{name}.tmp.mp4"]
            t0 = time.time()
            subprocess.run(cmd, cwd=out, check=True)
            (out / f"{name}.tmp.mp4").replace(mp4)
            print(f"[ok] {name} {dur:.1f}s {c.get('layout')} {aud} ({time.time() - t0:.0f}s)", flush=True)
            return True
        except Exception as e:
            print(f"[retry {attempt + 1}] {name}: {e}", flush=True)
            _url_cache.clear(); time.sleep(10)
    print(f"[FAIL] {name}", flush=True)
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("clips"); ap.add_argument("--out", required=True)
    ap.add_argument("--only"); ap.add_argument("--force", action="store_true")
    ap.add_argument("--fetch-only", action="store_true")
    a = ap.parse_args()
    spec = json.loads(pathlib.Path(a.clips).read_text(encoding="utf-8-sig"))
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    only = set(a.only.split(",")) if a.only else None
    ok = fail = 0
    for c in spec["clips"]:
        if only and c["id"] not in only:
            continue
        if a.fetch_only:
            src = spec["sources"][c["src"]]
            if src.get("file") or (out / f"{c['id']}.mp4").exists():
                continue
            ok += bool(fetch(c, src)[0])
            continue
        if render(c, spec["sources"][c["src"]], out, spec.get("defaults", {}), a.force):
            ok += 1
        else:
            fail += 1
    print(f"done: {ok} ok, {fail} failed")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
