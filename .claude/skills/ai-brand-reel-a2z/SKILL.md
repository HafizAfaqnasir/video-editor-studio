---
name: ai-brand-reel-a2z
description: A to Z playbook for a realistic AI brand reel for a client (worked example: Ocean Mall "Sunday plans?", Dec 2026) - client intake and research, relatable out-of-the-box idea, director's treatment, Google Flow Storyboard Studio assets, Omni ingredients-to-video batch, Remotion edit with chat/caption motion graphics, sound mix, expert frame-by-frame QC (glitches, extra hands, duplicate frames), client fixes and delivery. Use when the user wants a client reel, "is client ke liye reel banao", a realistic AI ad/short, or to redo / fix / QC a reel made this way.
---

# AI brand reel, A to Z

Built from the Ocean Mall Reel A job (2026-12-10 to 12-11): v1 3D animation -> client asked for realistic -> Flow footage -> Remotion edit -> client QC feedback (glitches, Dadi's 3 hands, no real mall) -> v4 delivered.
Every file of that job is in `work/ocean_mall/` and the reusable code is copied into `scripts/` here. Full prompts are in `references/`.

Reply in Roman Urdu when the user writes Roman Urdu. All on-screen text in the reel is English unless the user says otherwise.

## 0. Hard rules (never skip)
- **Ask before spending credits** (Flow, HeyGen, Higgsfield) and before downloading files the user did not point to. A link or file the user gives in chat = approval to fetch it.
- **Flow browser/account**: the user names it each time (Ocean Mall used Salman's Chrome). Never guess.
- **Never AI-generate the "real" place/product** the client wants shown as real (mall, store, product). Use client footage. If only client-made AI footage exists, use it but tell the user it is AI.
- **Material marked "ideas only"** (e.g. a next-month content calendar) gives ideas and facts, never scripts, captions or frames.
- Music/SFX must be ours, royalty-free or generated (ACE-Step) - see CLAUDE.md.
- **Stop at human review.** Send a 720p review and wait.
- Tell the user to switch on the platform's **AI label** when uploading.
- Facts on screen (floors, timings, offers, dates) only after the client confirms them.

## 1. Intake and research (one folder per client: `work/<client>/`)
1. Look at everything the client sent, frame by frame (`ffmpeg -vf fps=2,scale=160:-2,tile=12x6` contact sheets), PDFs page by page.
2. Write `work/<client>/STYLE_NOTES.md`: reference reels' shot table (time / what happens), cut rate, look, characters, on-screen text, brand colours (hex), fonts, logo rules, safe area, tone, campaign names. Template: `references/ocean_mall_style_notes.md`.
3. Logo: convert `.ai`/`.pdf` to SVG + 2400 px transparent PNG into `assets/logos/<client>/`. Note if the wordmark is dark (needs a light card behind it). Never recolour it.
4. Audit their socials (views vs reactions/shares, what formats they post). Ocean Mall: 37.9K IG followers but 0.03% engagement, no questions in captions -> every reel must earn a comment, tag or share.
5. Save a project memory pointer (`memory/<client>-client.md`) that says "read STYLE_NOTES.md first".

## 2. The idea: relatable, digestible, out of the box
- First ideas are often "pretty brand film". The user wants **relatable** ideas from everyday life of the audience (Karachi families), with one job each: comment, tag or share.
- Give 3 strong ideas + 2 backups, each with: hook, 4-6 beats, twist, caption question. Example winners: "Family group: Sunday kahan chalein?", "Abbu ki bench", "Sirf 5 minute".
- Chosen Ocean Mall idea (Reel A): family WhatsApp-style group argues about Sunday plans -> chaos -> Dadi's voice note "Ocean Mall. Everyone's happy." -> family leaves -> real mall -> end card.
- Write the plan into `work/<client>/REELS_PLAN.md`.

## 3. Director's treatment (before any render)
Act as an award-level creative director: read `motion-design`, `motion-director`, `chat-thread`, `sound-design` skills, then write `work/<client>/reel<X>_treatment.md`:
- Core insight (one line), shot list with seconds, on-screen text per beat, sound per beat (character pops, freeze/silence beat, payoff hit), type and colour rules, safe area, what is generated vs client footage.
- Comedy rhythm: each reply lands a bit faster than the last; one running gag ("Abbu is typing..." longest); a hard silence before the punchline.

## 4. Flow: assets (Storyboard Studio)
Use the `flow-shorts-film-director` skill for the UI flow. What worked:
- New project -> Storyboard Studio -> style Realistic -> paste the script in screenplay form (scenes, English).
- **Write every asset prompt yourself** (no Autofill). Identity first, wardrobe words identical in every prompt, one motivated light, real skin texture, plain backdrop for characters, **empty** locations, props as product shots, "No text, no logos".
- Ocean Mall set: 6 characters (Beta, Ammi, Abbu, Bhai, Choti, Dadi), 7 locations (one apartment at night), 2 props (coral-red phone = signature detail in every shot, wooden tasbeeh). Full prompts: `references/flow_asset_prompts.md`; production bible (global style prefix, cast, screen direction): `references/flow_bible.md`.
- Long text typed into Flow drops characters -> paste via clipboard instead.
- QC assets (faces, clothes, ethnicity, no text) before frames/video. Memory rules: one asset per turn when giving prompts to the user, prompts in a code block, name AND send the reference images.

## 5. Flow: video (ingredients -> video)
- Model: Omni Flash (user picked 1.1/1.2 Flash; longer = pricier tier), 9:16, ingredients mode (always attach references), 6-8 s per shot, one batch. Get a yes before the batch.
- Prompt spine per shot: `FORMAT · INGREDIENTS · SCENE · CAMERA · ACTION (beats by second) · LIGHT · SOUND · LOCK · AVOID`. One camera move, one action, diegetic sound only, **no on-screen text** (chat bubbles come in the edit). Full 8 prompts: `references/flow_video_prompts.md`.
- Dialogue shot: write the exact line with accent and "Lip movement matches her words exactly".
- The user downloads the 1080p files and sends them. Copy into `work/<client>/reel<X>/flow_clips/V1_<name>.mp4 ...`.

## 6. Clip QC (before editing)
For every clip: specs (`ffprobe`: 1080x1920, fps, audio), a 10-frame strip, and a **dense 4 fps sheet of the part you will use**. Check:
- hands and fingers (count hands! Dadi's V6 had a third hand fixing her glasses from 2.0 s), face drift, readable text/logos on screens, wardrobe/prop colour, steam or objects covering faces, phone screen visible when it should not be.
- Speech: WhisperX the dialogue clip, note word times (Dadi: "Ocean Mall. Everyone's happy." at 1.77-4.52 s).
- Choose in/out points that avoid every defect. Cutting around it is free; regenerating costs credits.

## 7. Edit (Remotion, `studio/reel-studio`)
Code: `scripts/edit_v2.py`, `scripts/RealFamily.tsx`, `scripts/Root.tsx` (originals in `work/ocean_mall/reelA/` and `studio/reel-studio/src/ocean/`).
1. `edit_v2.py` cuts + grades each segment into `public/<client>/flow/<id>.mp4` (silent) and writes `src/<client>/reelA_edit.json` (frame `from`/`frames` per segment, mall, end). SEGS = (id, source, in s, length s).
   - **Frame-accurate trims only**: `-vf trim=start_frame=A:end_frame=A+N,setpts=PTS-STARTPTS,<grade>`. Using `-ss` before `-i` + `fps=24` duplicated the first 2-3 frames of every shot = stutter at every cut (client called it "glitches").
   - Grade: `eq=contrast=1.05:saturation=0.95:gamma=0.98,colorbalance=rs=0.015:bs=-0.02:rm=0.01:bm=-0.01`.
   - Client place shot: optional file `public/<client>/flow/mall.mp4`; JSON `file:null` shows a placeholder so nothing ships by accident.
2. Composition (24 fps, 1080x1920): OffthreadVideo per segment + React overlays:
   - hook line (Bodoni) 0-1.5 s; group header pill; chat bubbles stacking up from the safe-area floor (y 1245), typing dots before each message, colour + pop per character; chaos (shake, counter 12 -> 99+, 10 "is typing" pills); freeze banner; voice-note bubble with waveform + word-timed caption (key word in yellow brand box); payoff replies; white flash into the place shot; super "Sunday. Sorted." placed in the sky so it never covers the building sign; cream end card (logo, line, tri-colour bars, location) crossfading from the last 10 frames of the place shot (no dip to black), logo animating only after the crossfade, hold >= 2 s.
   - Brand: red #E3262B, yellow #FFC928, green #79BC43, charcoal #222222, cream #F6EFE5; Bodoni Moda (free stand-in for Bodoni MT) + Segoe UI; safe area top 270, bottom 675, left 72, right 160.
3. Render (CPU laptop):
   ```
   export npm_config_cache="F:/video-editor/cache/npm"
   npx remotion render src/ocean/index.ts OceanRealFamily out/ocean/v2/full --sequence --image-format=png --gl=angle --concurrency=1 --browser-executable="F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe" --timeout=180000
   ```
   **concurrency=1 always.** 2 Chrome tabs gave "tiled" frames (top strip repeated down the frame), 22 of 40 bad; 1 tab = 0. Full 755 frames take ~20-25 min; run in the background. Test a frame range first (`--frames=612-700`).

## 8. Sound (`scripts/mix_v2.py`)
numpy mix from the JSON timings: clip production sound levelled per shot (-30 dB RMS, chaos 0.6, quiet beat 0.7), dialogue normalised to 0.9 peak, phone buzzes on the hook, typing ticks + a pop pitched per character (Beta 1.0, Ammi 1.18, Abbu 0.82, Bhai 1.05, Choti 1.38, Dadi 0.74), chaos pops/buzzes/whoosh, record click + beeps around the voice note, whoosh + chord on the place shot, chime on the logo. Music (ACE-Step, own) cuts dead at the silence beat and returns on the payoff, -24 dB RMS. Final: `loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89`.

## 9. Encode
```
ffmpeg -framerate 24 -i out/.../element-%03d.png -i audio/mix_v2.wav -filter_complex "[0:v]noise=alls=5:allf=t,vignette=angle=PI/6,format=yuv420p[v]" -map "[v]" -map 1:a -c:v libx264 -preset slow -crf 17 -r 24 -c:a aac -b:a 256k -movflags +faststart -shortest final/<Name>_vN.mp4
```
Then an upload copy (`-crf 21 -maxrate 12M`, ~30 MB, into `output/`) and a 720p review (`-crf 23`, ~7 MB; this one also goes to phone, which has a 30 MB limit).
This ffmpeg build has no `-pattern_type glob` and no `-vsync`: use `%03d` and `-fps_mode`.

## 10. Expert QC (every version, before sending)
1. `scripts/tilecheck.py <png folder>`: finds tiled frames. Flat frames (white flash, blank cream) are false positives - open them to confirm.
2. Frame-diff scan of the encode (54x96 gray): list jumps > 12 away from cuts (must be real motion: bouncing, shake, flash ramps), frozen frames (diff < 0.05) in moving shots, black frames, first-frame motion of each shot > 0 (no duplicate frame at cuts), frame count = JSON total.
3. Contact sheet 1 frame/s of the whole reel + sheets around every cut and the end crossfade.
4. Anatomy on every used segment (4 fps).
5. Captions vs speech times, text spelling, safe area.
6. Loudness -14 +/- 1 LUFS, true peak <= -1 dB; specs 1080x1920, fps, duration.
Report what was checked and what was found, plainly.

## 11. Client feedback loop
Map each client complaint to a root cause before fixing:
| Complaint | Root cause found | Fix |
|---|---|---|
| "Glitches beech beech mein" | (a) Chrome tiled frames from concurrency 2, (b) duplicate first frames from `-ss` cuts | concurrency 1 + PNG sequence; frame-accurate trims |
| "Dadi ke 3 haath" | V6 2.0-4.6 s third hand | use V6 0.15-1.9 s, start V7 earlier, retime captions + mix (no Flow, no credits) |
| "End mein Ocean Mall missing" | placeholder | client Drive footage: `Ocean_Mall_reel-tower.mp4` frames 127-191 (golden-hour Ocean Tower front with sign), scaled to 1080x1920 + light unsharp |
Client Drive files: fetch with Chrome `drive.google.com/uc?export=download&id=<id>` (lands in Downloads), list with the Google Drive connector (`'<folderId>' in ancestors`).

## 12. Delivery
- Files: master `work/<client>/reel<X>/final/<Name>_vN.mp4`, upload copy in `output/`, review 720p. Send with SendUserFile (files > 30 MB do not reach phone; send the review then).
- Message: what changed per client point, QC numbers, anything still AI or unconfirmed, "AI info" label reminder.

## Ocean Mall Reel A timeline (v4, 24 fps, 755 frames = 31.46 s)
| Seg | Frames | Content |
|---|---|---|
| s1 Beta | 0-81 | hook text, "So... Sunday plans?" |
| s2 Ammi | 82-143 | "There's a sale on!" |
| s3 Abbu | 144-208 | long typing gag, "As long as the food is good." |
| s4 Bhai | 209-276 | "Gaming. Non-negotiable." |
| s5 Choti | 277-335 | "SWINGS!!!" |
| c1-c6 chaos | 336-371 | 6 x 6-frame cuts, counter to 99+ |
| s6 Dadi | 372-413 | silence, "99+ new messages", glasses down |
| s7 voice note | 414-531 | "Ocean Mall. Everyone's happy." |
| s8 family | 532-615 | "Done." "Fine. I'm in." "YAAAY" "Getting the car." |
| mall | 616-680 | Ocean Tower, "Sunday. Sorted." |
| end | 681-754 | logo, "One visit. A whole day out.", CLIFTON, KARACHI |
Caption: "Who's who in your family group? Tag them 👇 #OceanMall #Karachi #SundayPlans"

## Files map
- `work/ocean_mall/`: STYLE_NOTES.md, REELS_PLAN.md, reelA_treatment.md, drive/ (client Drive videos), brand/, ref/
- `work/ocean_mall/reelA/`: flow_clips/, flow_*_prompts.md, flow_bible.md, edit_v2.py, mix_v2.py, tilecheck.py, audio/, music/, final/, qc_flow/
- `studio/reel-studio/src/ocean/`: RealFamily.tsx (v2+ realistic), FamilyChat.tsx (v1 3D), Root.tsx, reelA_edit.json; `public/ocean/flow/`
- Deliverable: `output/OceanMall_ReelA_SundayPlans_v4_upload.mp4`
