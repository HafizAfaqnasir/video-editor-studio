---
name: storyboard-plan
description: Beat map + static storyboard before any graphics are built - decide which words get a graphic, B-roll or SFX and which stay on the talking head, then stop for director approval. Use after rough-cut and before motion-graphics/broll-sfx, or when the user asks for a beat map or storyboard.
---

Project folder: F:\video-editor. Job files live in `work/<job>/`.

# Storyboard & beat map (director approval loop)

Inputs: `work/<job>/cut_words.json` (from `rough-cut`), `presets/styleguide.md` (from `brand-style`, if any), the user's brief.

## Rules
- A graphic is placed **only** when the speaker says a number, a list, a named concept, a tool/website/brand, or a strongly visual keyword. Everything else stays on the A-roll (talking head).
- One idea per beat. A graphic lands on the first frame of its keyword and holds 1.2-4 s.
- The talking head should be visible at least ~50% of a YouTube video (less for shorts); never two full-screen cutaways back to back without a reason.
- Every graphic entry gets one soft SFX (pop/click/whoosh - see `sfx`), not every caption.
- Real websites/tools mentioned -> a web capture (see `broll-sfx`). Abstract ideas -> motion graphic or AI B-roll.

## Steps
1. Read all of `cut_words.json`. Mark the keywords.
2. Write `work/<job>/beatmap.json`:
   ```json
   {"fps": 23.976, "beats": [
     {"n": 1, "start": 3.42, "end": 6.10, "words": "three mistakes", "kind": "counter|list|text_card|stamp|lower_third|web_capture|ai_broll|aroll",
      "layout": "overlay|fullscreen|split", "content": "3 MISTAKES", "sfx": "pop", "notes": "highlight word green"}
   ]}
   ```
   Times are in the **cut** timeline (cut_words.json), seconds.
3. Write `work/<job>/storyboard.md`: a table `# | time | words | what is on screen | sfx`, then one line per beat.
4. Make stills: for each beat grab the A-roll frame at its start
   (`ffmpeg -ss <t> -i work/<job>/cut.mov -frames:v 1 -vf scale=480:-2 work/<job>/board/beat_<n>.jpg`) and build a contact sheet
   (`ffmpeg -pattern_type glob ...` or `-i beat_%02d.jpg -vf tile=4x3`). Optionally publish the board as an HTML page for easy review.
5. **Stop.** Show the user the storyboard table + sheet and ask for approval. Apply changes to `beatmap.json` and save repeated feedback into the preset via `learn-preset`.
