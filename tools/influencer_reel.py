"""Influencer reel: still images + Kokoro voice -> 9:16 reel with slow camera motion and pop captions.

Usage:
  .venv\\Scripts\\python.exe tools\\influencer_reel.py --character coach_marcus --script 1 \\
      --images work\\influencer_coach_marcus\\scene\\a.png,b.png,c.png [--preset default]

Voice: work/influencer_<slug>/voice/<NN>_*.wav (make it with tools/kokoro_tts.py).
Words: WhisperX forced alignment of the known script text (no guessing of words).
Output: work/influencer_<slug>/reels/<NN>_<title>/reel.mp4 (1080x1920, 30 fps, -14 LUFS).
No lip-sync: the motion is a slow push-in / pull-out / pan per image with crossfades.
"""
import argparse
import glob
import os
import re

from common import duration, ffmpeg, load_preset, read_json, write_json
from graphics import build_ass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS, XF = 1080, 1920, 30, 0.4


def align_words(wav, text):
    import whisperx
    audio = whisperx.load_audio(wav)
    dur = len(audio) / 16000
    model, meta = whisperx.load_align_model(language_code="en", device="cpu")
    seg = whisperx.align([{"text": text, "start": 0.0, "end": dur}], model, meta, audio, "cpu",
                         return_char_alignments=False)["segments"]
    words = [w for s in seg for w in s.get("words", [])]
    # words without timing (digits etc.) get the gap between their neighbours
    for i, w in enumerate(words):
        if "start" not in w:
            prev = words[i - 1]["end"] if i else 0.0
            nxt = next((x["start"] for x in words[i + 1:] if "start" in x), dur)
            w["start"], w["end"] = prev, max(prev + 0.05, min(nxt, prev + 0.4))
    return [{"word": w["word"], "start": float(w["start"]), "end": float(w["end"])} for w in words], dur


def motion(i, frames):
    """zoompan expression per shot: alternate push-in, pull-out, pan."""
    kind = i % 3
    if kind == 0:   # slow push-in toward upper centre (face)
        z = f"1.0+0.12*on/{frames}"
        x, y = "iw/2-(iw/zoom/2)", "ih*0.35-(ih/zoom*0.35)"
    elif kind == 1:  # pull-out
        z = f"1.12-0.12*on/{frames}"
        x, y = "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
    else:            # gentle pan left -> right at fixed zoom
        z = "1.10"
        x, y = f"(iw-iw/zoom)*on/{frames}", "ih*0.4-(ih/zoom*0.4)"
    return z, x, y


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--character", required=True)
    ap.add_argument("--script", type=int, required=True)
    ap.add_argument("--images", required=True, help="comma-separated image paths, in order")
    ap.add_argument("--preset", default="default")
    a = ap.parse_args()

    c = read_json(os.path.join(ROOT, "influencers", a.character, "character.json"))
    s = next(x for x in c["scripts"] if x["n"] == a.script)
    vdir = os.path.join(ROOT, "work", f"influencer_{a.character}", "voice")
    wavs = glob.glob(os.path.join(vdir, f"{a.script:02d}_*.wav"))
    if not wavs:
        raise SystemExit(f"no voice for script {a.script}; run tools/kokoro_tts.py first")
    wav = os.path.abspath(wavs[0])
    imgs = [os.path.abspath(p) for p in a.images.split(",")]
    slug = re.sub(r"[^a-z0-9]+", "_", s["title"].lower()).strip("_")
    d = os.path.join(ROOT, "work", f"influencer_{a.character}", "reels", f"{a.script:02d}_{slug}")
    os.makedirs(d, exist_ok=True)

    words, vdur = align_words(wav, s["text"])
    write_json(os.path.join(d, "words.json"), words)
    total = vdur + 0.6
    n = len(imgs)
    shot = (total + XF * (n - 1)) / n

    # 1) one motion clip per image
    for i, img in enumerate(imgs):
        frames = int(round(shot * FPS))
        z, x, y = motion(i, frames)
        vf = (f"scale={W * 2}:{H * 2}:force_original_aspect_ratio=increase:flags=lanczos,crop={W * 2}:{H * 2},"
              f"zoompan=z='{z}':x='{x}':y='{y}':d={frames}:s={W}x{H}:fps={FPS},"
              f"eq=contrast=1.04:saturation=1.08,format=yuv420p")
        ffmpeg(["-y", "-loop", "1", "-i", img, "-vf", vf, "-frames:v", str(frames),
                "-c:v", "libx264", "-crf", "16", "-preset", "medium", f"shot{i}.mp4"], cwd=d)

    # 2) crossfade the shots
    inputs, fc, last, off = [], [], "[0:v]", 0.0
    for i in range(n):
        inputs += ["-i", f"shot{i}.mp4"]
    for i in range(1, n):
        off += shot - XF
        out = f"[v{i}]"
        fc.append(f"{last}[{i}:v]xfade=transition=fade:duration={XF}:offset={off:.3f}{out}")
        last = out
    if n == 1:
        fc.append("[0:v]null[v1]")
        last = "[v1]"
    ffmpeg(["-y", *inputs, "-filter_complex", ";".join(fc), "-map", last,
            "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-t", f"{total:.3f}", "motion.mp4"], cwd=d)

    # 3) captions + voice
    p = load_preset(a.preset)
    ass, _ = build_ass(words, p["graphics"], W, H)
    # Reels: keep captions above the app's bottom UI (likes/caption bar) -> 30% from the bottom
    ass = re.sub(r"(Style: Cap,(?:[^,]*,){20})\d+", lambda m: m.group(1) + str(int(H * 0.30)), ass)
    with open(os.path.join(d, "captions.ass"), "w", encoding="utf-8") as f:
        f.write(ass)
    ffmpeg(["-y", "-i", "motion.mp4", "-i", wav,
            "-vf", "subtitles=captions.ass",
            "-af", "highpass=f=70,apad=pad_dur=0.6,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000",
            "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "18", "-preset", "medium",
            "-c:a", "aac", "-b:a", "192k", "-t", f"{total:.3f}", "-movflags", "+faststart", "reel.mp4"], cwd=d)
    for i in range(n):
        os.remove(os.path.join(d, f"shot{i}.mp4"))
    out = os.path.join(d, "reel.mp4")
    print(f"{out}  {duration(out):.1f}s  {n} shots  {len(words)} words")


if __name__ == "__main__":
    main()
