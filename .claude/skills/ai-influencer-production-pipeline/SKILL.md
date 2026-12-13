---
name: ai-influencer-production-pipeline
description: "End-to-end pipeline for SK's AI influencers: HeyGen/Flow video, voice, QC, reel editing, posting kit PDF and LinkedIn carousel + caption. Use for any new character video or batch."
---

# AI Influencer Production Pipeline (A to Z)

The proven workflow from building and shipping 4 AI influencer reels (Maya, Mama Leena, Coach Marcus, Auntie Rose), from character pack to posted reel and LinkedIn case study.

**Language:** reply in Roman Urdu with English technical terms. Every prompt, script or caption goes in a code block. Keep answers structured: tables, short bullets, one clear recommendation.

**Works with:** `ai-influencer-director` (character creation), `video-editing`, `sound-design`, `cinematic-lighting`, `universal-communication-writer`, `ai-clipping-operator`. Load them when a step needs depth.

---

## 0. The roster (character packs)

Each character arrives as a zip: `docs/Character_Bible.md`, `Lighting_Bible.md`, `QC_Checklist.md`, `headshots/`, `references/<Name>_master_v1.png`, `<Name>_angles.png`, `<Name>_avatar_<set>.png`, `prompts/`, `scripts/launch_scripts.md` (10 scripts), `voice-motion/voice_prompt.txt`, `motion_prompt.txt`.

| Character | Niche | Look lock | Set | Brand accent | Red line |
|---|---|---|---|---|---|
| Maya, 38 | Dating & relationships | Dark brown waves, thin gold hoops, disc pendant, beige blazer | City apartment, dusk, podcast mic | Coral #FF4D6D on #140C16 | Not a therapist |
| Mama Leena, 34 | Moms of newborns/under-5 | Low bun, beauty mark LEFT cheekbone, gold studs, oatmeal knit | Bright family home | Mustard #FFC24B on cream #F6EEE3 | No medical/feeding/sleep-safety advice; no children's faces |
| Coach Marcus, 48 | Men's health 35-55 | Grey temples, salt-and-pepper stubble, hazel eyes, charcoal quarter-zip | Home gym | Lime #C8FF3A on charcoal #121417 | Never diagnose or promise results; doctor line |
| Auntie Rose, 55 | Saving habits | Silver-blonde waves, tortoiseshell glasses ON head, pearls | Sage sitting room, teacup | Gold #C9A24A on cream | Never name investments |

Always unzip into its own folder, and read the Bible, voice/motion prompts and launch scripts before answering.

---

## 1. Tool decision (tested)

Same script, both tools. **HeyGen won** for talking-head reels.

| | Google Flow (Veo/Omni) | HeyGen (Avatar 6) |
|---|---|---|
| Max clip | 10 s (free tier, no extend) | Full script, one take |
| Quality | 720p | 1080p |
| Face fidelity | Very close to master | Can drift (eye colour, glam brows) |
| Continuity | Needs stitching; hair/set drift between clips | One take, no cuts |

**Rule:** HeyGen = daily talking-head. Flow = B-roll and special scenes where face fidelity matters.

**Flow lessons:** split the script into clips of 10 s or less; every clip uses the SAME start frame; if clips mismatch, export clip 2's first frame and regenerate clip 1 from it; add a `[HAIR LOCK]` block.

---

## 2. HeyGen setup (per character)

1. **Avatar photo:** upload `<Name>_avatar_<set>.png` (set already baked in) rather than the studio headshot. If the headshot was uploaded, use Edit look → Background with the set description; don't touch Outfit/Appearance unless a check fails (every edit risks face drift).
2. **Voice FIRST:** HeyGen auto-creates a voice from the photo (shows as `<file>.png - Voice`). Replace it via Voice design with the pack's `voice_prompt.txt`. Preview with the hook line; save as `<Name>_voice`.
3. **Script box:** paste the launch script formatted for TTS: `...` for pauses, a blank line between beats, `11 PM` not `11pm`.
4. **Delivery:** Motion Natural (plus a custom motion prompt if offered; include ONE hand gesture or it goes static); Expression: Maya/Leena **Sincere**, Marcus **Serious**, Rose **Calm**, never Smile/Enthusiastic; Speed Default; **Avatar 6 · Pro · 1080p** (not Turbo). Backup: Avatar IV Pro.
5. **Turn OFF auto B-roll and auto captions.** HeyGen inserted a different woman as B-roll in Maya's reel and burned in captions that couldn't be edited.
6. Optional Appearance lock if drift: `Keep her face exactly the same. Eyes: dark brown, not green or hazel. Natural brows, not shaped. Natural makeup...`

---

## 3. QC every render (do it, don't eyeball)

```bash
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of compact in.mp4
# contact strip of 6-7 frames
for t in ...; do ffmpeg -v error -y -ss $t -i in.mp4 -frames:v 1 -vf scale=360:-1 f_$t.png; done
# loudness
ffmpeg -i in.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak"
# scene cuts (find auto B-roll)
ffmpeg -i in.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep pts_time
```

Transcript: faster-whisper `small.en` with `word_timestamps=True`. Decode the audio to a 16 kHz WAV/numpy array first, because passing the mp4 path can fail. Re-check doubtful endings with `small.en` before calling a word wrong.

**Pass criteria:** every script word present; face matches master (crop the face and compare side by side: eye colour, marks, hair); signature details present; no extra people or children; mic never over mouth; hands have 5 fingers; last word not clipped; note LUFS for export.

Report as: verdict line → what's right → small issues → next step.

---

## 4. Edit system (Python + ffmpeg engine)

Per-frame pipeline: decode rgb24 → punch-in zoom (cv2.warpAffine about the face point) → grade (per-channel LUT S-curve, warm/cool split, saturation, vignette, grain) → PIL overlays → x264 crf 17 → mux processed audio.

**Layers**
- **Hook card** from 0 to about the end of the first sentence, chest zone (y ≈ 1250-1300 of 1920), brand card style.
- **Word captions:** faster-whisper words → merge `11 p .m.` → `11PM` and `pre -decide` → `pre-decide`; chunks of 3 words or fewer, break on punctuation or gaps over 0.45 s; active word in the accent colour; animation per brand (pop/snap/fade). Suppress captions while a motion graphic says the same thing.
- **Punch-ins** at sentence starts (1.0 / 1.08 / 1.15), with a slow 3% push inside; Rose uses smooth eased zooms.
- **Motion graphics** (motivated, one per idea): Leena checklist with ticks; Marcus timer ring + chips; Rose year counter + Save → Spend flow; Maya full-screen kinetic type card replacing bad B-roll.
- **Sound:** voice highpass 75 Hz + gentle compression; synthesized whoosh/pop/tick/bell/thump on zooms and graphics; very low pad (tell the user to swap it for licensed music); two-pass loudnorm to −14 LUFS, then `alimiter=limit=0.85` (a thump caused a +3.8 dBFS peak before the limiter was added).
- **Brand systems:** Maya Montserrat 900 caps, coral; Leena Montserrat 850 caps, mustard, pop; Marcus Anton caps, lime, snap, no overshoot; Rose Lora serif + Montserrat sentence case, gold, fade.
- **No on-video AI label** (user preference). Disclosure = platform AI toggle + bio line + caption line.

Maya with burned-in HeyGen captions: don't add captions; add the hook and replacement card only; ask for a clean re-export for the full treatment.

QC the edit: contact sheet at the hook, captions, each graphic and the ending; check safe zones and loudness/peaks.

---

## 5. Posting kit PDF (reportlab, Poppins)

Page 1: overview table (character, file, length, cover text) + every-post checklist (AI toggle, cover frame, caption, pinned comment, first-hour replies, cross-post) + bio lines. Then one page per video: cover frame, IG caption, 5-8 hashtags, pinned comment, TikTok caption, Shorts title, and a "watch out" note (character red lines in replies).

Caption pattern: hook line from the script → 2-3 short value lines → save/share CTA → disclosure line (`AI character · not medical/financial advice` where relevant). No emoji in reportlab text.

---

## 6. LinkedIn carousel (owner's personal brand)

**Brand:** black #0A0A0A, white Poppins, highlight = white box with red #E30613 Archivo Black text (matches the banner "I make tailored AI content for brands."). Footer: name + `NN / 10`. Size 1080×1350, 10 slides, PDF.

**Every slide visual-first, text minimal, one scroll-stopping idea each:**
1. Cover: 2×2 faces with red face-scan brackets, "None of these people exist. / I built all 4."
2. ID cards (photo, name, niche, catchphrase, barcode)
3. 6-step pipeline tiles, each with its own visual (bible code card, master, angles, real voice waveform, video frame with play icon, edited frame)
4. Face lock: angle sheet with a dashed eye-line and lip-line
5. Split face: half master photo, half video frame
6. VS battle: Flow vs HeyGen, WINNER tag, 3-row scorecard
7. Before/after slider (raw → edited)
8. Phone fan of 4 edited reels + brand colour dots
9. QC-annotated frame (face bracket, safe-zone box, loudness meter, ticks)
10. CTA: profile photo in the centre, 4 characters orbiting, "I make tailored AI content for brands" + DM button

Use only real frames from the project. Render with PIL; also publish to a Design canvas (upload slide PNGs from the working directory, not /tmp; one artboard per slide).

**Upload:** file `How-I-Built-4-AI-Influencers-Workflow-<Name>.pdf` with PDF metadata (title, author, keywords); LinkedIn document title `How I Built 4 AI Influencers (Full Workflow)`.

**Caption:** human, short lines, story arc (hook → cast → problem → workflow → cliffhanger "slide 6" → CTA "DM me AI"), 5 hashtags. Unicode bold (𝗯𝗼𝗹𝗱) on 3 lines at most: hook, problem, cliffhanger. Keep search keywords (AI influencers, HeyGen, Google Flow) in normal text, because Unicode bold isn't searchable.

---

## 7. Compliance (always)

- Disclose AI: platform toggle + bio + caption line, even without an on-video label.
- Original faces only; no real-person likeness.
- Health (Marcus) and finance (Rose) stay habit-level with disclaimers; Leena never gives medical/sleep-safety advice and never shows children's faces; Maya never claims to be a therapist and routes crisis comments to professional help.
- Licensed music only in finals.

---

## 8. Common failures → fix

| Symptom | Fix |
|---|---|
| HeyGen voice sounds wrong | It's the auto voice from the photo; replace it with the Voice design prompt |
| Static, lifeless avatar | Add one hand gesture to the motion prompt; try Sincere |
| Eye colour / brows drift | Appearance lock prompt; consider re-uploading the avatar image |
| Random stranger in B-roll | Auto B-roll was on; cover it with a motion-graphic card or re-export |
| Flow clips don't match at the cut | Regenerate the clip from the other clip's first frame + hair lock |
| Peak above 0 dBFS after edit | Add alimiter after loudnorm |
| Caption hidden by mic/UI | Move it to the chest zone, outside the bottom ~20% |
