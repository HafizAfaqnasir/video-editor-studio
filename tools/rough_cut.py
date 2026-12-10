"""Rough cut: WhisperX word timestamps -> drop silences, fillers and retakes -> cut.mp4.

Usage: python tools/rough_cut.py <input video> --job NAME [--preset default] [--transcribe-only]
Outputs in work/NAME/: transcript.json, edl.json, cut.mp4, cut_words.json
"""
import argparse
import re

from common import duration, ffmpeg, job_dir, load_preset, read_json, write_json


def norm(w):
    return re.sub(r"[^\w']+", "", w.lower())


def transcribe(src, cfg, out_json):
    import whisperx
    audio = whisperx.load_audio(str(src))
    # A disfluent prompt makes Whisper write fillers and false starts instead of hiding them.
    prompt = "Umm, so, uh, I was, I was thinking, like, hmm... Okay, uh, here's what I mean."
    model = whisperx.load_model(cfg["whisper_model"], "cpu", compute_type="int8",
                                language=cfg.get("language"),
                                asr_options={"initial_prompt": prompt})
    result = model.transcribe(audio, batch_size=4)
    lang = result["language"]
    segments = result["segments"]
    try:
        align_model, meta = whisperx.load_align_model(language_code=lang, device="cpu")
        segments = whisperx.align(segments, align_model, meta, audio, "cpu",
                                  return_char_alignments=False)["segments"]
        aligned = True
    except Exception as e:  # no alignment model for this language
        print(f"  word alignment unavailable for '{lang}' ({e}); using segment timing")
        aligned = False
    data = {"language": lang, "aligned": aligned, "segments": []}
    for s in segments:
        words = []
        for w in s.get("words", []):
            if "start" in w and "end" in w:
                words.append({"word": w["word"], "start": w["start"], "end": w["end"]})
        if not words:  # fall back to one pseudo-word per segment
            words = [{"word": s["text"].strip(), "start": s["start"], "end": s["end"]}]
        data["segments"].append({"start": s["start"], "end": s["end"],
                                 "text": s["text"].strip(), "words": words})
    write_json(out_json, data)
    return data


def pick_words(data, cfg):
    fillers = set(cfg["fillers"])
    max_w = cfg.get("max_word_sec", 1.2)
    words = []
    for s in data["segments"]:
        for w in s["words"]:
            if norm(w["word"]) in fillers:
                continue
            w = dict(w)
            if w["end"] - w["start"] > max_w and " " not in w["word"].strip():
                # an over-long single word usually hides untranscribed junk before it
                w["start"] = w["end"] - 0.6
            words.append(w)
    if not cfg.get("drop_retakes"):
        return words, []
    n, window = cfg["retake_match_words"], cfg["retake_window_sec"]
    keys = [norm(w["word"]) for w in words]
    drop, dropped_text, i = set(), [], 0
    while i < len(words) - n:
        # a run of n words that is said again shortly after = a restarted take;
        # drop everything from the first attempt up to where the retake begins
        for j in range(i + n, min(len(words) - n + 1, i + 60)):
            if words[j]["start"] - words[i]["start"] > window:
                break
            if keys[i:i + n] == keys[j:j + n]:
                drop.update(range(i, j))
                dropped_text.append(" ".join(w["word"].strip() for w in words[i:j]))
                i = j - 1
                break
        i += 1
    return [w for k, w in enumerate(words) if k not in drop], dropped_text


def build_intervals(words, cfg, total):
    gap, pad = cfg["max_gap_sec"], cfg["pad_sec"]
    iv = []
    for w in words:
        s, e = max(0.0, w["start"] - pad), min(total, w["end"] + pad)
        if iv and s - iv[-1][1] <= gap:
            iv[-1][1] = max(iv[-1][1], e)
        else:
            iv.append([s, e])
    return [[round(s, 3), round(e, 3)] for s, e in iv if e - s > 0.05]


def remap(words, iv):
    out, offset = [], 0.0
    for s, e in iv:
        for w in words:
            if s <= w["start"] < e:
                out.append({"word": w["word"].strip(),
                            "start": round(offset + w["start"] - s, 3),
                            "end": round(offset + min(w["end"], e) - s, 3)})
        offset += e - s
    return out


def render_cut(src, iv, d):
    parts, labels = [], []
    for i, (s, e) in enumerate(iv):
        parts.append(f"[0:v]trim=start={s}:end={e},setpts=PTS-STARTPTS[v{i}];"
                     f"[0:a]atrim=start={s}:end={e},asetpts=PTS-STARTPTS[a{i}];")
        labels.append(f"[v{i}][a{i}]")
    graph = "".join(parts) + "".join(labels) + f"concat=n={len(iv)}:v=1:a=1[v][a]"
    (d / "cut_filter.txt").write_text(graph, encoding="utf-8")
    ffmpeg(["-i", src, "-/filter_complex", d / "cut_filter.txt", "-map", "[v]", "-map", "[a]",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-c:a", "pcm_s16le",
            d / "cut.mov"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    ap.add_argument("--transcribe-only", action="store_true")
    ap.add_argument("--reuse-transcript", action="store_true")
    a = ap.parse_args()
    cfg = load_preset(a.preset)["rough_cut"]
    d = job_dir(a.job)
    tj = d / "transcript.json"
    print("[rough-cut] transcribing with WhisperX (CPU, may take a while)...")
    data = read_json(tj) if a.reuse_transcript and tj.exists() else transcribe(a.input, cfg, tj)
    if a.transcribe_only:
        return
    total = duration(a.input)
    words, dropped = pick_words(data, cfg)
    iv = build_intervals(words, cfg, total)
    kept = sum(e - s for s, e in iv)
    write_json(d / "edl.json", {"source": str(a.input), "intervals": iv,
                                "dropped_retakes": dropped,
                                "source_sec": total, "kept_sec": round(kept, 2)})
    print(f"[rough-cut] {len(iv)} pieces, {total:.1f}s -> {kept:.1f}s, retakes dropped: {len(dropped)}")
    render_cut(a.input, iv, d)
    write_json(d / "cut_words.json", remap(words, iv))
    print(f"[rough-cut] done -> {d / 'cut.mov'}")


if __name__ == "__main__":
    main()
