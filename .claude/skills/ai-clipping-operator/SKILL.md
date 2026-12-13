---
name: ai-clipping-operator
description: Advanced workflow and execution blueprint for extracting, editing, polishing, and monetizing viral short-form clips using AI automation and local PC scripts.
---

# AI Clipping & Viral Content Operator — Master Skill

> Distilled from 20+ creator breakdowns (Musa Mustafa / Crayo, Caleb Ortega, Daniel Bitton, Sahil Rana, Ali Solanki, Arjun, Dan Kieft, Cole Corcoran, Austin Armstrong, Sergio Gil, Kellan Henneberry, Everygen, Digital Prof, Syrax, Skai Generated and others).
> All earnings, view counts and payout rates in this file are **creator-reported claims**, not guarantees. Tool names and features change fast — verify current pricing and features before recommending a tool.

---

## 0. HOW TO RUN THIS SKILL (Agent Instructions)

When a user brings a clipping task, follow this order:

1. **Classify the job.** Which of these is it?
   - (a) Find viral moments in a long video → Section 2
   - (b) Edit / render clips → Sections 3 + 4
   - (c) Write hooks, captions, titles, hashtags → Section 3.1 + 5.2
   - (d) Pick or vet a campaign → Section 6.1
   - (e) Plan accounts and distribution → Section 5
   - (f) Build an agency / retainer offer → Section 6.4–6.5
2. **Confirm rights before touching footage.** Only clip content the user has permission to use: campaign asset files, a client's own footage, the user's own footage, or creators who have explicitly allowed clipping. If permission is unclear, say so and suggest the campaign or outreach route (6.1, 6.5).
3. **Work transcript-first.** Never "watch" a 2-hour video. Transcribe (4.4), mine comments (2.1), then select moments from text.
4. **Output in the contracts below** so every step can be automated:
   - Moment selection → `clips.json` (schema in 2.3)
   - Rendering → run `clipforge.py render` (4.5)
   - Pre-post review → Evaluation Matrix scores (2.4)
5. **AI is the first editor, never the final editor.** Every AI clip gets a human-grade pass on the first 3 seconds, captions and ending before it is posted.
6. **Finish with the QA checklist (3.5)** before declaring any clip ready.

---

## 1. 🎯 OPERATOR PHILOSOPHY & MINDSET SHIFT

### 1.1 Clipper vs. Clip Operator

| | Clipper | Clip Operator |
|---|---|---|
| Sells | Edited clips ($10–15/clip, or $ per 1k views) | An organic short-form **system**: research, ideation, editing, distribution, reporting |
| Paid by | Per clip / per view, unstable | Monthly retainer ($2,000–$6,000+ per client reported) |
| Works on | Whatever campaign is open | Chosen clients with a real business model |
| Daily reality | 10+ hours editing, burnout | Strategy, sales, onboarding; editing delegated |
| Replaceable? | Yes | No — owns the process and results |

**Core lesson (Arjun, clipping agency owner):** the best motion-graphics editors often fail at clipping. Virality comes from **curation + hook + storyline**, not effects. A phone-edited CapCut clip with a perfect hook reportedly hit 33M views.

**Second lesson (YouTuber Aryan):** the biggest lever is **picking the right source content**. Boring source + great editing = no views. Confident, entertaining source + basic cuts and captions = views.

### 1.2 The 3-Pillar Virality Formula

```
HOOK (0–3s)  →  CORE STORY (3–45s)  →  PAYOFF + SEAMLESS LOOP (end)
stop the scroll   keep them watching     reward them, restart the video
```

Storytelling variants that map onto this:
- **Tease → Context → Payoff** (Daniel Bitton)
- **Question → Guesses/Answers → Reaction** (Musa Mustafa)
- **Question → Setup → Climax → Payoff** (classic clip arc)

### 1.3 The Virality Equation

```
Low Swipe-Away Rate  +  High Average View Duration (AVD)  =  Distribution
```

Targets (reported from YouTube Shorts analytics):
- **Swipe-away rate < 20%** in the first ~4 seconds. At 40–50%, the hook is the problem — fix the first shot and the hook text.
- **AVD ≥ 100%** of clip length. Only reachable through re-watches, which is why the loop matters (example: 17s short with 21s AVD → 30M views).

Platforms push what keeps people on the app. Everything in this skill serves those two numbers.

### 1.4 Volume Principle

- **Rule of 100 (Hormozi, via Musa):** 100 posts/day for 100 days. Worst-case math: 100 posts × 1,000 views = 100k views/day; at $1 per 1k = $100/day.
- **Realistic starter version (Cole Corcoran):** 6 unique clips/day × 3 platforms = 18 posts/day ≈ 550/month. At 4,000 avg views and $1 RPM ≈ $2,000/month. If average views are 1,000, volume has to go up ~4×.
- **Reality check (Aryan, Chirag):** first payouts typically took 7–8 hours/day of work, rejections are common, and campaign income stops when the budget runs out. Treat volume as a **testing engine**, not a guarantee.

---

## 2. 🔍 PHASE 1: VIRAL MOMENT SOURCING & EVALUATION

### 2.1 Comment Mining Protocol (Pre-Validated Proof)

The audience has already told you which moments hit. Find them before spending time on AI scoring.

**Manual method (2 minutes):**
1. Open the long-form video's comment section, sort by **Top comments**.
2. Collect every comment containing a timestamp (e.g., `1:23:45`).
3. Rank timestamps by **likes + number of comments pointing at the same ~30s window**.
4. Top 5 windows = your first clips. These carry proof of concept.

**Automated method (yt-dlp + script):**

```bash
# Pull the top ~1500 comments into an info.json (no video download)
yt-dlp --skip-download --write-info-json --write-comments \
  --extractor-args "youtube:comment_sort=top;max_comments=1500,1500,0,0" \
  -o "mining/%(id)s" "https://www.youtube.com/watch?v=VIDEO_ID"

python mine_comments.py mining/VIDEO_ID.info.json
```

`mine_comments.py`:

```python
#!/usr/bin/env python3
"""Rank timestamp windows mentioned in YouTube comments by likes + mentions."""
import collections
import json
import re
import sys

TS = re.compile(r"\b(?:(\d{1,2}):)?(\d{1,2}):(\d{2})\b")
BUCKET = 30  # seconds per window


def fmt(t):
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def main(path, top=15):
    info = json.load(open(path, encoding="utf-8"))
    duration = info.get("duration") or 10**9
    hits = collections.defaultdict(lambda: {"likes": 0, "mentions": 0, "samples": []})
    for c in info.get("comments", []):
        text = c.get("text", "")
        seen = set()
        for m in TS.finditer(text):
            h, mi, s = m.groups()
            t = int(h or 0) * 3600 + int(mi) * 60 + int(s)
            if t > duration:
                continue
            b = t // BUCKET * BUCKET
            if b in seen:
                continue
            seen.add(b)
            hits[b]["likes"] += c.get("like_count") or 0
            hits[b]["mentions"] += 1
            if len(hits[b]["samples"]) < 2:
                hits[b]["samples"].append(text.replace("\n", " ")[:120])
    ranked = sorted(hits.items(), key=lambda kv: kv[1]["likes"] + 10 * kv[1]["mentions"], reverse=True)
    print(f"{'window':<18}{'likes':>8}{'mentions':>10}  sample")
    for b, d in ranked[:top]:
        print(f"{fmt(b) + '–' + fmt(b + BUCKET):<18}{d['likes']:>8}{d['mentions']:>10}  {d['samples'][0]}")


if __name__ == "__main__":
    main(sys.argv[1])
```

Feed the top windows into the moment-selection prompt (2.3) as "audience-validated windows".

### 2.2 AI Tool Moment Detection

| Tool (as named by creators) | Strength reported | Notes |
|---|---|---|
| **Opus Clip** | 40+ clips in ~15 min from a podcast; Google Drive import; set length < 60s, genre Auto | Watermark removal needs paid plan; "80%+ usable" claim |
| **Crayo.ai** | Fast clip generation from a YouTube link; text-story formats | Built for non-editors |
| **Caliop (caliabs.co)** | "Smart" model scores moments; custom prompts ("find Elon's promise about aliens"); split-screen B-roll presets; 3 B-roll types | Set 30–59s, 2-speaker detection, auto hook headline for first 5s |
| **WayinVideo / "Weigh-In"** | "Find Moments" in plain English; 0–100 viral score; bulk layout presets; direct publish | Sort by score, take the top only |
| **Viblo.ai** | Ranking-video format, captions + hashtags | Free trial limits |
| **Higgsfield Supercomputer + Virality Predictor** | Single-chat clip generation with style references; scores Virality / Hook / Hold | Rank before posting |
| **Riverside Magic Clips** | Transcript-based editing (delete text = delete video), filler removal, Magic Audio | Good if the client also records there |
| **Evergen.ai** | Clips + AI scripting for Level-3 strategy work | |
| **Local stack (free)** | yt-dlp + Whisper + FFmpeg + Claude for selection | Section 4. Needs a decent PC/GPU for fast transcription |

**Filter rule:** only keep clips with a tool viral score **≥ 80/100** (or your own matrix score ≥ 32/40, see 2.4). Everything below goes to the "maybe later" folder, not the posting queue.

### 2.3 Moment-Selection Prompt (Claude, transcript-based)

Give Claude the `*.transcript.txt` from Section 4.4 plus any comment-mined windows and use this prompt:

```text
ROLE: You are an elite short-form clip curator. You find moments in long-form
transcripts that will stop a scroll and hold attention to the end.

INPUT:
- Transcript with [mm:ss | start-end] segment timings (seconds).
- Audience-validated windows from comment mining (may be empty): <PASTE>
- Campaign/client brief and rules: <PASTE>

TASK:
1. Read the whole transcript. Find the 8–12 strongest self-contained moments,
   each 25–59 seconds (or the length the brief requires).
2. A moment qualifies only if it has at least one of:
   - a strong emotional trigger (anger, shock, suspense, laughter, awe)
   - a bold or contrarian opinion
   - a clear mini-story (question → setup → climax → payoff)
   - a concrete, useful takeaway
   AND it makes sense with zero context from the rest of the video.
3. Start each clip on the first word that creates tension — never on
   "so", "um", greetings, or setup that can be cut. End right after the
   payoff line (reaction, answer, punchline).
4. Prefer moments inside audience-validated windows when quality is equal.
5. Reject: kids in risky situations, dangerous stunts, profanity in the
   first 3 seconds, anything that makes the creator/brand look bad, and
   anything the brief forbids.
6. For each clip write:
   - hook: on-screen headline, max 8 words, curiosity gap, no lies about
     what is said in the clip
   - hook_highlight: 1–2 words from the hook to color yellow
   - tone: serious | funny | neutral
   - emphasis: 3–8 key words spoken in the clip to color in captions
   - layout: center (one speaker framed) | blur (wide/two-shot) | split
   - loop_note: how the last line can connect back to the first
   - scores: hook, story, payoff, loop (each 0–10) and a one-line reason

OUTPUT: ONLY valid JSON, an array, sorted best first, using this schema:
[
  {
    "id": "c01",
    "start": 1234.5,
    "end": 1279.8,
    "hook": "He Turned Down $10M For This",
    "hook_highlight": ["$10M"],
    "tone": "serious",
    "emphasis": ["million", "never", "regret"],
    "layout": "center",
    "crop_pos": 0.5,
    "loop_note": "Ends on 'and that's why I said no' → opens on 'They offered me ten million'",
    "scores": {"hook": 9, "story": 8, "payoff": 8, "loop": 6},
    "reason": "Clear stakes in first line, emotional reveal at the end."
  }
]
```

Save the output as `clips.json`. Optional per-clip fields used by the renderer: `broll` (file path, required for `split`), `grade` (`none|pop|warm|cool`), `flip` (bool), `hook_secs` (show hook for N seconds instead of the whole clip), `variants` (see 3.4).

### 2.4 Pre-Posting Evaluation Matrix

Score every clip before it enters the queue. If a predictor tool is available (Higgsfield Virality Predictor gives Virality, Hook and Hold scores), use it and rank strongest → weakest. Otherwise score manually:

| Criterion | 0–10 | What a 10 looks like |
|---|---|---|
| **Hook Score** | | First frame + first line create a question or emotion within 1 second; hook text readable in < 1.5s |
| **Hold Rate** | | No dead air, no lull > 2s, something changes on screen every 2–4s, story keeps moving forward |
| **Payoff** | | The question raised in the hook is answered or the tension released |
| **Loop** | | Last line/visual flows naturally back into the first |

- **≥ 32/40** → post first (prime slot)
- **24–31** → post, but write a second hook variant to test
- **< 24** → re-cut (usually the start) or discard

Post the highest-scoring clip first in each batch. After 48 hours, compare actual swipe-away and AVD against your scores and recalibrate.

---

## 3. 🎨 PHASE 2: MASTER EDITING & "APNA PAN" MATRIX

### 3.1 0–3s Hook Engineering

Goal: **swipe-away < 20%.**

1. **Cut all dead air.** Remove every pause, breath, "uh/um", and the first 1–2 seconds AI tools usually leave in. The first frame should be mid-sentence or mid-reaction.
2. **Fake-Out Start.** Open on the most intense reaction or the climax line (1–2s), then cut to the beginning of the story. The viewer stays to learn why.
3. **Curiosity Headline (on-screen hook text).**
   - Max 8 words, top of frame, 2 lines, 1–2 key words in yellow/red.
   - Formats that work:
     - Question: "Are Cows Allowed On A Private Jet?"
     - Stakes: "He Turned Down $10M For This"
     - Conflict: "Joe Rogan Didn't Believe Him"
     - Teaser: "Wait For His Reaction…"
   - The hook must be **true to the clip**. Misleading hooks spike swipe-away later, get campaign submissions rejected, and can count as slandering the creator.
4. **Instant emotion.** Anger, surprise, suspense or laughter within the first 3 seconds. Cut any build-up that doesn't create it.
5. **Visual pattern interrupt.** A punch-in zoom (100% → 110%) on the first word, a hard cut, or a bold color flash on the hook text.
6. **No profanity in the first 3 seconds** (brand safety and campaign rules).

### 3.2 3–45s Core Narrative & Pacing

Goal: **hold attention and push AVD.**

**Dynamic captions (non-negotiable — ~80% watch muted):**
- 1–3 words per caption block, uppercase, heavy sans-serif (Montserrat ExtraBold / similar), white with thick black outline.
- Pop/bounce-in animation per block.
- Color logic:
  - **Red** → serious, shocking, high-stakes words
  - **Yellow** → key emphasis words (default)
  - **Green** → punchlines, funny moments
  - Different colors per speaker when two people talk.
- Placement: lower-middle for full-frame layouts; **dead center between halves** for split-screen. Keep clear of platform UI (bottom ~20% and right edge).

**Split-screen & B-roll overlays:**
- Split-screen: speaker top half, visually stimulating loop bottom half (satisfying loops, gameplay you have rights to, ring-breaker animations).
- Three B-roll types (Caliop model):
  1. **Automatic stock** — ~3 clips per minute, slide-in/out with a whoosh.
  2. **Searched stock** — 2–3s clip that literally illustrates the noun being said.
  3. **AI-generated** — image → 3s animated clip for abstract ideas.
- B-roll never covers the speaker's face during an emotional beat.

**Pacing:**
- Something changes every **2–4 seconds**: cut, zoom, caption color, B-roll.
- **Slow zoom-in** (100% → 115% over 3–5s) building to the climax or punchline.
- Subtle **whoosh** on every B-roll in/out and zoom punch.
- **Background music**: matches the emotion of the topic, sits at roughly −20 to −25 dB under the voice (≈ volume 0.08–0.12 in FFmpeg), ducks completely on punchlines.
- Voice loudness normalized to about **−14 LUFS**.

### 3.3 Ending Payoff & Seamless Loop

Goal: **AVD ≥ 100%.**

1. **Payoff:** answer the hook's question, show the final reaction, or land the punchline. Then cut immediately — no outro, no "follow for more" card.
2. **Seamless loop techniques:**
   - **Sentence loop:** end on a line that grammatically continues into the opening line ("…and that's exactly why" → "He turned down ten million dollars").
   - **Question loop:** end on the question the opening answers.
   - **Visual loop:** final frame matches the first frame's framing/zoom level so the restart is invisible.
   - **Audio loop:** music bar ends where it begins.
3. Trim the last frame to the exact word end (+0.2–0.3s max). A long tail breaks the loop.

### 3.4 "Apna Pan" — Making the Clip Genuinely Yours

The goal is a clip that is **recognizably your edit**, not a re-upload. Here is what each common tweak actually does:

| Tweak | What it really does | How to use it |
|---|---|---|
| **Horizontal flip** | Mirrors the frame. Also mirrors any on-screen text, logos, jersey numbers and shirt prints, which looks wrong. | Style choice only, and only when nothing readable is in frame. It does **not** make content original. |
| **Color grade shift (+3–5% contrast/saturation)** | Gives your channel a consistent look. | Use one signature grade on every clip (renderer: `pop`, `warm`, `cool`). |
| **9:16 re-framing** | Required format; smart crop on the active speaker. | Always. Use `crop_pos` to keep the speaker centered. |
| **Custom typography & watermark** | Brand identity, makes reposts traceable to you. | Same caption style + handle on every clip. |

**What platforms actually evaluate:** YouTube's reused-content rules and Instagram's originality signals look at whether you **added meaningful value** — your selection, hook framing, narrative editing, captions, B-roll, commentary. Pixel-level tweaks meant to hide a repost don't create that value, and posting the same clip repeatedly across many accounts is treated as spam on most platforms. So the real "apna pan" is the **editorial layer**:

1. **Your hook** — your own headline and fake-out start.
2. **Your cut** — tighter than anyone else's, dead air gone, story restructured.
3. **Your caption system** — color logic, animation, placement.
4. **Your visual layer** — B-roll choices, split-screen, zooms, sound design.
5. **Your brand** — consistent grade, font, handle.

**Variants done right:** when you post the same moment more than once (different platforms, A/B testing), make each variant **genuinely different**: a different hook, a different start point, a different layout or B-roll. That's also how you learn which hook wins. In `clips.json`:

```json
{
  "id": "c01", "start": 1234.5, "end": 1279.8, "tone": "serious",
  "emphasis": ["million", "never"],
  "variants": [
    {"suffix": "A", "hook": "He Turned Down $10M For This", "hook_highlight": ["$10M"], "layout": "center", "grade": "pop"},
    {"suffix": "B", "hook": "Why He Said No To Ten Million", "hook_highlight": ["No"], "layout": "split", "broll": "broll/rings.mp4", "grade": "warm"}
  ]
}
```

### 3.5 Final QA Checklist (before any clip is "ready")

- [ ] First frame is mid-sentence or mid-reaction; zero dead air in the first second
- [ ] Hook text readable in < 1.5s, true to the clip, max 8 words
- [ ] No profanity in the first 3 seconds; no kids at risk, stunts, or creator-negative framing
- [ ] Captions synced, spelled correctly (names, brands), inside safe zones
- [ ] Something changes every 2–4 seconds
- [ ] Payoff lands; last frame trimmed tight; loop tested by watching twice
- [ ] Voice ≈ −14 LUFS, music under voice, no clipping
- [ ] 1080×1920, source frame rate (30 or 60 — don't fake 60 from 30), H.264, AAC
- [ ] Campaign requirements met: required caption text, hashtags, links, tags, length
- [ ] Matrix score recorded (2.4)

---

## 4. 💻 PHASE 3: TECHNICAL AUTOMATION & LOCAL SCRIPT STACK

Free local pipeline: **yt-dlp** (download) → optional **auto-editor** (dead air) → **faster-whisper** (word timestamps) → **Claude** (moment selection, 2.3) → **clipforge.py** (FFmpeg render).

### 4.1 Install

```bash
# macOS
brew install ffmpeg yt-dlp
# Windows
winget install Gyan.FFmpeg yt-dlp.yt-dlp
# Linux (Debian/Ubuntu)
sudo apt install ffmpeg && pip install -U yt-dlp

pip install -U faster-whisper auto-editor
```

Install the caption font (e.g., **Montserrat** from Google Fonts) system-wide; FFmpeg's subtitle renderer falls back to a default font if it's missing. A CUDA GPU makes transcription 5–10× faster; on CPU use `--model small` for speed.

### 4.2 Download Source Footage (1080p)

Use the campaign's asset links (Google Drive / WeTransfer) when provided — those are the files you're licensed to use. For YouTube sources you have permission to clip:

```bash
yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080]" \
  --merge-output-format mp4 -o "source/%(id)s.%(ext)s" "https://www.youtube.com/watch?v=VIDEO_ID"
```

### 4.3 Optional: Dead-Air Pre-Pass

Run this **before** transcribing so all timestamps come from the tightened file:

```bash
auto-editor source/VIDEO_ID.mp4 --margin 0.15s -o source/VIDEO_ID_tight.mp4
```

Skip it for comedic content where pauses are part of the timing. `clipforge.py` already snaps every clip's start/end to word boundaries, which removes dead air at clip edges either way.

### 4.4 Transcribe With Word-Level Timestamps

```bash
python clipforge.py transcribe source/VIDEO_ID.mp4 --model medium
```

Produces:
- `VIDEO_ID.transcript.json` — segments + every word with start/end (used for captions)
- `VIDEO_ID.transcript.txt` — `[mm:ss | start-end] text` lines (give this to Claude with the 2.3 prompt)

Alternative with the original Whisper CLI (SRT/VTT, max 3 words per line):

```bash
whisper source/VIDEO_ID.mp4 --model medium --language en \
  --word_timestamps True --max_words_per_line 3 --output_format all --output_dir subs/
```

### 4.5 `clipforge.py` — Cut, Reframe, Caption, Polish

Renders every clip (and variant) in `clips.json`: snaps to word boundaries, reframes to 9:16 (`center`, `blur`, or `split`), applies the grade, optional flip, burns animated word-pop captions with emphasis colors plus the hook headline, normalizes voice to −14 LUFS, optionally mixes a music bed.

```bash
python clipforge.py render source/VIDEO_ID.mp4 clips.json --out out/ \
  [--music music/bed.mp3 --music-vol 0.10]
```

```python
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
```

### 4.6 One-Off FFmpeg Recipes

```bash
# Cut a segment (frame-accurate, re-encode)
ffmpeg -ss 00:20:34.5 -t 45 -i in.mp4 -c:v libx264 -preset veryfast -crf 20 -c:a aac clip.mp4

# 16:9 → 9:16 center crop at 1080x1920
ffmpeg -i clip.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" \
  -c:v libx264 -preset veryfast -crf 20 -c:a copy vertical.mp4

# 9:16 with blurred background (wide shots / two speakers)
ffmpeg -i clip.mp4 -filter_complex "[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:2[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2" \
  -c:v libx264 -preset veryfast -crf 20 -c:a copy blurred.mp4

# Horizontal flip (only when no text/logos are in frame)
ffmpeg -i vertical.mp4 -vf hflip -c:v libx264 -preset veryfast -crf 20 -c:a copy flipped.mp4

# Signature grade (+4% contrast, +6% saturation)
ffmpeg -i vertical.mp4 -vf "eq=contrast=1.04:saturation=1.06" -c:v libx264 -preset veryfast -crf 20 -c:a copy graded.mp4

# Voice loudness to -14 LUFS
ffmpeg -i vertical.mp4 -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:v copy -c:a aac -b:a 192k loud.mp4

# Burn subtitles (SRT or ASS)
ffmpeg -i vertical.mp4 -vf "subtitles=clip.srt:force_style='Fontname=Montserrat ExtraBold,Fontsize=18,Outline=3,Alignment=2,MarginV=120'" \
  -c:v libx264 -preset veryfast -crf 20 -c:a copy subbed.mp4

# Music bed under voice
ffmpeg -i vertical.mp4 -stream_loop -1 -i bed.mp3 -filter_complex "[1:a]volume=0.10[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k mixed.mp4

# Find silences (> 0.4s below -35 dB) to plan jump cuts
ffmpeg -i clip.mp4 -af silencedetect=noise=-35dB:d=0.4 -f null - 2>&1 | grep silence_
```

### 4.7 AI Automation Workflows (Cloud)

**ChatGPT / Claude + MCP posting tools (Austin Armstrong model):**
1. Upload the long video to **Google Drive**; give the assistant the Drive link instead of uploading the file directly (avoids upload size limits).
2. Connect an auto-publishing tool (Syllabi / similar) via its MCP server or API key in the assistant's connector settings, and connect your social accounts inside that tool.
3. Prompt: *"From this video, create 15–20 vertical clips under 60 seconds. For each: tight hook-first cut, dynamic captions, AI B-roll on abstract statements, zoom punch on key lines."*
4. Variants: ask for **genuinely different** versions per clip (different hook text, start point, B-roll set) rather than flipped copies (see 3.4).
5. Scheduling: *"Schedule 15–20 posts per day across connected accounts, each with a unique title, description and hashtags."*
6. Lead capture: connect Instagram/Facebook to **ManyChat** so a comment keyword triggers an automatic DM with the lead magnet or product link.

**Opus Clip + Drive (Dan Kieft model):** add the campaign's asset folder as a Drive shortcut → import into Opus → clip length < 60s, genre Auto → Get Clips → manual hook pass → export.

**Scheduling at scale:** for 20–30 accounts use a scheduler (Postoria/similar) instead of manual posting. Respect each platform's account and automation rules.

---

## 5. 🚀 PHASE 4: ACCOUNT WARM-UP & TIER-1 TARGETING

### 5.1 Account Warm-Up Routine

New accounts that post immediately often get 0 views. Behave like a real user first.

**Profile setup (5 minutes):** professional username tied to the niche or creator fan page, real bio, profile picture, banner (Canva), contact email and a short "clips used with permission / via [campaign]" note in the description. On Instagram, switch to a Professional account. On YouTube, confirm Standard features are enabled; verify Intermediate features with a phone number.

| Day | Action |
|---|---|
| **Day 1** | No posting. 30–60 min (up to 2–3 hours per Arjun) of scrolling **in the target niche and in English**. Follow 5–10 top creators in the niche, like and leave genuine comments. |
| **Day 2** | Another 30–60 min of engagement. Optionally post **1** clip. |
| **Day 3** | Post up to **3** clips. Keep engaging daily. |
| **Day 4–7** | Ramp to 3–5 posts/day. |
| **After 1 week** | 5–10 posts/day per account if retention is healthy. |

**Aged accounts** (years old, real history) usually skip warm-up — prefer them when you have them.

### 5.2 Tier-1 (US/UK) Audience Targeting

Many campaigns require 30–50% of views from the US/UK/Canada/Australia. Campaigns verify **viewer geography** in your analytics, so the only fix that works is reaching real Tier-1 viewers:

1. **Topic signals (most important):** platforms route content by topic. US-focused topics (US creators, US politics/news, US culture, American podcasts) get shown to US viewers even when posted from Pakistan or India.
2. **Language:** English hook text, English captions, English description, English hashtags (e.g., `#podcast #joerogan #businessadvice #motivation`), never Urdu/Hindi in the metadata.
3. **Warm-up feed:** during warm-up consume only US/English content so the account is associated with that audience.
4. **Posting windows from Pakistan (PKT, UTC+5):**

   | US slot | During US daylight time (Mar–Oct) | During US standard time (Nov–Mar) |
   |---|---|---|
   | US East lunch (12–2 pm ET) | 9–11 pm PKT | 10 pm–12 am PKT |
   | US East afternoon / West morning | 11 pm–3 am PKT | 12–4 am PKT |
   | US East prime time (7–11 pm ET) | 4–8 am PKT | 5–9 am PKT |

   US daylight time ends on the first Sunday of November. Use native schedulers so you don't need to be awake.
5. **Patience:** the first 4–5 clips often skew local; as volume builds and the topic signal accumulates, Tier-1 share usually rises.

**Don't:**
- Tag a false "USA" location or use VPNs/proxies or modified (MOD) apps to fake where you are. It doesn't change who actually watches, it violates platform terms, and modified APKs are a real security risk for your accounts and phone. Instagram accounts have been suspended within two posts in exactly this setup (Chirag's test).
- Buy boosts or views unless the campaign explicitly allows paid promotion. Most campaigns reject paid or botted views and may ban the account.

### 5.3 3× Multi-Platform Upload Velocity

- Every finished clip goes to **YouTube Shorts + TikTok + Instagram Reels** (and Facebook/X/LinkedIn if the campaign pays there). One edit, three to five payout chances.
- Use **Instagram Trial Reels** to test clips with non-followers without spamming your main feed.
- Velocity targets: 2–3 clips per account per day early, 4–10 once warm. Campaigns on Whop move fast — budgets can run out in days, so batch-edit one day ahead.
- Run **batches of 30**: post 30 clips, then read analytics (swipe-away, AVD, Tier-1 %) and double down on the topics and hook styles that won. Don't judge on the first 10.

---

## 6. 🛡️ PHASE 5: SAFETY, CAMPAIGN SELECTION & MONETIZATION

### 6.1 Campaign Vetting Rules (Whop Content Rewards / similar)

1. **Sort by "Most Paid Out"** — proves the creator actually pays clippers.
2. **Check remaining budget.** Target campaigns with roughly **20–80% of budget still available**; skip ones that are 90%+ spent. Prefer total budgets of **$10,000+** (small pools disappear fast).
3. **RPM sweet spot: $1–$3 per 1,000 views.** Below $1 rarely pays for the work (though bigger pools at $0.75 can still be worth it); above $3 usually comes with hard requirements (face reveal, custom filming, product screen recordings).
4. **No waitlist** — join immediately.
5. **Multi-platform allowed** (TikTok + Reels + Shorts) for the 3× multiplier.
6. **Source quality check:** watch 2 minutes of the creator. Confident, entertaining, visual creators (lifestyle, transformations, strong opinions) clip far easier than slow podcasts.
7. **Read the brief twice.** Note: minimum length, required caption/hashtag/link text, Tier-1 % requirement, minimum views per clip, allowed platforms, watermark rules, posting window, minimum payout.
8. Join the platform's official clipping group/Discord to catch new high-budget campaigns early.

**Submission rules (avoid easy rejections):**
- Submit within the required window (often **within 30 minutes of posting**).
- Include the exact required hashtag/caption/link — one missing hashtag got valid clips rejected.
- Attach analytics screenshots (YouTube Studio → Audience tab) when asked.
- Complete account verification (code in channel bio) before your first submission.

**Payout reality:** creators report direct bank withdrawals after approval, but also **payment holds**, demographic rejections, and moderator rule changes. Track every submission in a sheet: campaign, link, platform, views, Tier-1 %, status, paid date.

### 6.2 Safety Safeguards (Account & Payout Protection)

Never clip or post:
1. **Kids** in risky, violent or embarrassing moments.
2. **Reckless stunts** or dangerous real-world challenges.
3. **Profanity in the first 3 seconds** (keep the rest brand-safe; clean content earns higher RPM).
4. **Slander** of the creator or brand — no hooks or cuts that misrepresent what they said or make them look bad. They pay you to improve their image.
5. **Fake engagement:** no bots, bought views, or engagement pods. Agencies that sell "guaranteed views" often deliver them with bots; don't.
6. **Unlicensed content:** only campaign assets, client footage, or permitted creators. Don't re-upload others' work without permission.

### 6.3 Monetization Ladder

| Level | Model | Typical pay (reported) | Skill added | Limitation |
|---|---|---|---|---|
| **1. Campaigns** | Content Rewards / Whop / clipping.net — paid per 1k views | $1–3 per 1k views; 1M views ≈ $1,000–3,000. Normal platform ad CPM is only ~$0.15–0.30 | Clip selection, hooks, volume | Income stops when posting or budgets stop |
| **2. Clipping as a Service** | Monthly retainer from a creator for 30–60 shorts/month or a full fan-page network | First clients $500–1,500/mo → $2,000–3,000 with results; 5 clients ≈ $10k/mo. In India/Pakistan retainers run lower ($200–3,000) | Sales, outreach, reporting | Depends on the client's raw content quality |
| **3. Clip Operator / Strategy** | Full short-form system or scripting for business owners | $2,000–$6,000+ per client; $5,000–10,000/mo or revenue share for strategy + scripts | Content strategy, scripting, team management | Needs proof and systems |

**Side income from grown accounts:** affiliate links, sponsorships, story promotions, and your own product/newsletter. Note: reposted/reused content usually can't earn platform ad revenue directly — route views to something you own.

**Clipping + paid ads:** organic clips warm the audience; when they later see a paid ad they convert as warm leads, cutting cost per lead sharply. Pitch this to brand clients.

**Agency volume model (Sahil Rana / Ali Solanki):**
- **147 multiplication:** 1 long video → 7 clips → 3 genuinely different variants each → spread across ~20–30 owned accounts on 5 platforms ≈ 147 posts/week.
- Per-clip pricing example: ₹100/clip, packages from ₹2 lakh (1,000+ clips + strategy calls). Don't sell view guarantees.
- Pitch that works: *"We'll get your content 1 million organic views in 7 days"* — only when you have proof you can deliver it.

### 6.4 Clip Operator Playbook (7 Phases)

1. **Learn the skill** — moment selection, hooks, niche formats.
2. **Build proof** — at least 1 account with 1,000+ followers or 3 solid viral clips with screenshots. (Or partner with a strong clipper.)
3. **Reposition** — stop saying "editor". Say you run ideation, research and a clipping team. Write SOPs.
4. **Land the right first client** — coaches, mentors, founders already making money from content, who reply fast. Avoid free-trial seekers, hagglers, micromanagers, and people with no real business.
5. **Basic fulfillment** — onboarding form → research & ideation → daily delivery, always batched one day ahead.
6. **Add leverage** — *hire fast, train fast, fire fast.* Delegate editing; you keep strategy, sales, onboarding.
7. **Grow with proof** — case studies, referrals, raise to $6,000+.

**DM outreach (conversation, not a cold pitch):**

```text
Hey [Name] — been watching your [podcast/show]. The part where you talked about
[specific moment] is a perfect short-form clip.

Quick question: how are you currently deciding which moments get turned into
shorts — is someone on your team doing ideation, or is it mostly ad hoc?
```

After they reply, offer a **free sample reel** of 2–3 clips from their latest episode, then a short Loom/Google Meet walkthrough of your system and proof. Price on the system and outcomes, never per clip.

### 6.5 Adjacent Faceless Formats (same skills)

- **Text / Reddit stories:** AI voiceover + chat-style reveal over gameplay; clean, family-friendly; 60s+ on TikTok reportedly earns better RPM.
- **Roblox rants:** gameplay background + memes + AI voiceover storytelling.
- **Ranking videos:** rank 4–6 viral clips; 2-line title with highlighted keywords; leave space above/below; number animations.
Only use clips and gameplay you have rights to.

---

## 7. QUICK REFERENCE

**Daily operator routine**
1. Pick/check campaigns (6.1) → 2. Comment-mine sources (2.1) → 3. Transcribe + select with Claude (4.4, 2.3) → 4. Render (4.5) → 5. Manual hook/caption pass + QA (3.5) → 6. Score and order (2.4) → 7. Post 3× platforms in Tier-1 windows (5.2–5.3) → 8. Submit within the window with required tags (6.1) → 9. Log results; every 30 posts, review analytics.

**Numbers to remember**
- Hook: 0–3s · Story: 3–45s · Clip length: 25–59s (up to 3 min where the campaign allows)
- Swipe-away < 20% · AVD ≥ 100%
- Viral score ≥ 80 · Matrix ≥ 32/40
- Captions: 1–3 words, −14 LUFS voice, music ≈ 0.08–0.12
- Grade: +3–5% contrast/saturation, one signature look
- RPM sweet spot $1–3 · Budget 20–80% remaining · Pool ≥ $10k
- Warm-up: 0 → 1 → 3 → 5–10 posts/day over a week
- Batch of 30 before judging
