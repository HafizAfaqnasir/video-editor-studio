---
name: "bp110-style-video-production"
description: "Produce BP110 (@bullet_proof1105)-style videos: one actor in many AI roles, Urdu/Hindi moral parables, AI backgrounds, captions and multi-face thumbnails, Shorts or long-form."
---

# BP110-Style Video Production

Use when the user wants to plan, script, shoot/generate, edit or package a video in the style of the YouTube channel BP110 (@bullet_proof1105, "BULLETPROOF"): one actor plays every role through AI face transformations, in short moral parables. For building the characters themselves, use the `one-face-character-bank` skill first; this skill covers everything from story to upload.

Reply in the user's language (often Roman Urdu). Write all image/video prompts in English, in code blocks.

## 1. What BP110 does (observed Nov 2026)

Facts from the channel (About panel, Videos and Shorts tabs, frames sampled from 4 videos):
- Pakistan, joined 14 Apr 2025, ~99.4K subs, 45 videos (11 long-form, 34 Shorts), ~1.19M views.
- Long-form carries the views: 11 videos ≈ 620K (avg ~56K; top: "The Chicken Merchant – Systemic Trap" 4:05, 156K). 34 Shorts ≈ 492K (avg ~14.5K; top "The Cost of Ignoring Mistakes" 87 s, 29K).
- Long-form length 1:33–16:09 (most 4–11 min). Shorts ~60–90 s.
- Cadence irregular (bursts, then gaps).

Observed production pattern (probable, not confirmed by the creator):
1. One real actor is filmed separately for each role (plain wall / green screen or a real location).
2. Each role's face is AI-transformed: elder, woman in hijab/dupatta, caricature (big nose, wide grin), sharp "rich" version, bearded man, rogue with moustache, grey-haired outsider ("Tomo"); a few non-human (wolf/animal heads, alien).
3. The actor is keyed onto AI-generated painterly stills (vintage village, barn, stone hall, palace courtyard, jail, shop). Garbled AI signage is visible in backgrounds.
4. Several takes of the same actor are composited into one frame for group shots (Chicken Merchant 1:35: three "different" men).
5. Dialogue in Hindi/Urdu, one line per shot; Devanagari subtitles burned in (Shorts: top area, black box).
6. Mostly static camera, medium close-ups, eye level; hard cuts on each line.

Tools are NOT confirmed. Treat Veo/Flow, Kling, Runway, Nano Banana, Midjourney, FLUX, CapCut, Premiere as possible; never state them as what BP110 uses.

## 2. Originality and platform rules (always apply)

- Copy the FORMAT (one actor, many faces, parable + twist + lesson, thumbnail system). Never copy their stories, dialogue, character names (e.g. "Tomo"), titles, thumbnails or clips — reused content blocks monetisation and risks strikes.
- Only use faces of people who consented (normally the user's own face).
- Tick YouTube "Altered or synthetic content" = Yes on upload.
- Make it locally specific (e.g. Karachi homes, bazaars, shops, family dynamics) so it is clearly the user's own channel.

## 3. Story formula

Every episode is a parable about one vice or virtue: greed, pride, ego, patience, doubt, gratitude, honesty, envy.

Structure (Short, 60–90 s, 6–10 shots):
1. **Hook (0–3 s):** a sharp line mid-conflict or a striking claim ("Tees din mein paisa double.").
2. **Setup:** who wants what (1–2 shots).
3. **Conflict:** two roles clash or a temptation is accepted (2–4 shots).
4. **Reversal:** the trap closes, the truth comes out, or the fool is proven right (1–2 shots).
5. **Lesson:** one quotable line, often from the elder (1 shot). End on silence or a look, not a CTA speech.

Long-form (4–10 min): same arc stretched into 3 acts with a narrator-hero speaking to camera between scenes, 25–60 shots, a mid-point twist, and a final lesson monologue.

Titles: 2–4 word moral phrase + one emoji (🗿 💀 🫠 🕊️), e.g. "The Price of Greed💀", "Double Paisa🗿". Long-form adds "| [Channel] | [Brand]".

## 4. Script prompt (reusable)

```
Write an original Urdu (Roman Urdu) parable for a YouTube [Short of 60–90 seconds | long video of N minutes].
Theme: [vice/virtue].
Cast (use only these): [list of locked roles with one-line personality each].
Locations (use only these): [list].
Structure: 0–3s hook line, setup, conflict, reversal, one-line lesson at the end.
Rules: one line of dialogue per shot, max 12 words; [6–10 | N] shots; natural Karachi speech; no narration over the lesson line.
Output a table: Shot # | Speaker | Location | Framing | Emotion | Dialogue | Duration (4–8 s).
Then give 3 title options (2–4 words + emoji) and one thumbnail text (2–3 words, mark the red word).
```

## 5. Shot list rules

- One speaker per shot. Medium close-up (chest up) is the default; eye level; mostly static.
- Confrontation = one three-shot or two-shot composite; reactions = singles.
- Each location gets a main view and a reverse view so dialogue can cut both ways.
- 4–8 s per shot; durations follow the line length (≈ 2.5 words/second).
- Keep each role's costume and side-specific tells identical across shots (write them into every prompt).

## 6. Two production paths

### Path A — Full AI (fastest)
1. Scene still per shot: ingredients = role headshot + role body sheet + location image.
```
The [man/woman] in Image 1 (face) wearing the clothes from Image 2, in the place from Image 3. Same face, same age, same clothes; do not change [him/her]. [Continuity tells]. [Action], [emotion]. Medium close-up, eye level, light matching the place. Real photo, 9:16.
```
2. Approve the still (likeness, costume, light), then image-to-video (Veo in Flow, or Kling), 4–8 s:
```
Static camera, medium close-up. The [role] from the start frame [small action], then says in Urdu, [tone]: "[line]". Natural blinks and small head movements. Same face, clothes and light as the start frame. Realistic, no morphing, no camera movement.
```
3. Group shots: generate each role separately on the same location, or generate one still with up to 3 role headshots as ingredients and keep it a static shot.

### Path B — Film yourself + face transform (most BP110-like, most believable acting)
1. Phone on tripod at chest height, plain wall or green screen, soft window light from one side, same framing for every role.
2. Perform each role in its costume, one line per take, leave 1 s before and after.
3. Apply the role's face per clip with a video face-swap/restyle tool, using that role's locked headshot as the target face.
4. Remove background (green-screen key or AI background removal), place on the AI location still; match light direction and colour; add slight blur to the background.
5. Group frames: layer separate takes side by side, feet/edges hidden by the frame.

## 7. Voice

- Record every line in the user's own voice (quiet room, phone close, no reverb).
- Differentiate roles with a voice changer or pitch/speed: elder deeper and slower, comic higher and faster, villain low and smooth, mother/sister via a consistent female voice model.
- Keep one fixed voice setting per role for the whole series.
- If using the video model's own audio, check it matches the role every time; otherwise replace it.

## 8. Editing (CapCut/Premiere)

1. Assemble shots in script order; hard cuts on each line; trim dead air.
2. Captions: Urdu/Hindi (or Roman Urdu) burned in; Shorts at the top third in a black box, long-form at the bottom; high contrast, max 2 lines.
3. Sound: room/street ambience per location, small foley (cup, door, coins), one sting on the reversal, soft music only under the lesson line.
4. Light colour grade so all shots share one warm palette.
5. Export Shorts 1080×1920, long-form 1920×1080, 24/30 fps.
6. QC: face drift between shots, costume continuity, lip-sync, caption errors, hook within 3 s.

## 9. Thumbnails

- 2–4 role variants of the same face side by side, each with a different emotion (proud / serious / laughing / shocked), faces large and sharp.
- Dark, warm painterly background related to the story.
- 2–3 word title in bold white or yellow, with one word in red.
```
YouTube thumbnail, 16:9. The [N] people from the [N] images side by side, each with the exact face from their image. [Left: emotion], [middle: emotion], [right: emotion]. Dark warm painterly background of [story place]. Big bold white text at the bottom: "[TITLE]" with the word "[RED WORD]" in red. High contrast, faces sharp and large.
```

## 10. Publishing plan

- Start with 3 pilots: a 60 s Short (2 roles), a 90 s Short (3 roles with a group shot), a 3–4 min long-form story.
- Publish 2–3 days apart; compare average view duration and swipe-away rate, not views alone.
- Turn the winner into a template (same cast, same locations, new vice/virtue each episode).
- Long-form is where BP110's views concentrate; aim for at least one long-form story per 4–6 Shorts once the pipeline is stable.

## 11. Asset minimum before episode 1

- Locked role headshots (base + 6–8 variants) and body sheets (see `one-face-character-bank`).
- 3 locations with reverse views (e.g. courtyard, shop, street).
- One fixed voice setting per role.
- A caption style preset and a thumbnail template.
