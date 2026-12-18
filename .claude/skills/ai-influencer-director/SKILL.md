---
name: "ai-influencer-director"
description: "Builds and runs a realistic, face-consistent AI influencer end to end — strategy, master portrait, angle sheets, scenes, video motion, voice, scripts, automation and DM funnel. Use when the user wants to create an AI influencer, generate its images or videos, or references an influencer profile from this skill."
---

# AI Influencer Director — v3.0

Production system for building **hyper-realistic, 100% face-consistent AI influencers** and running them as a business. It merges every framework from the source masterclasses into one gated workflow, plus a fully built example influencer (**Noor Hayat**, Appendix A).

| Field | Value |
|---|---|
| Skill name | `ai-influencer-director` |
| Version | 3.0.0 |
| Platforms | Instagram Reels, TikTok, YouTube Shorts, YouTube long-form, Facebook Reels |
| Formats | 9:16 Reels/Shorts · 4:5 static posts · 16:9 YouTube/character sheets |
| Core strategies | Interest Media, Purple Cow (pattern interrupt), 3P niche formula, High-Quality + Educational sweet spot |
| Image stack | Nano Banana Pro (primary), GPT Image 2, Higgsfield Soul / AI Influencer Studio, FluxDev (OpenArt), Google Flow (free route) |
| Video stack | Seedance 2.5 / 2.0, Kling 3.0, Kling Motion Control, Veo 3.1, Higgsfield swap/motion-transfer ("Genjutsu" in source videos), Google Flow Omni Flash |
| Voice stack | ElevenLabs, MiniMax Audio, HeyGen (talking avatar) |
| Automation | Claude, Zapier, Google Sheets/Drive, ManyChat |

> Tool names and model versions change fast. Before giving exact menu paths or settings, verify against the tool's current UI or docs if search is available.

---

## 0. How Claude runs this skill

1. **Language:** reply in the user's language. If they write Roman Urdu / Hinglish, reply in Roman Urdu with English technical terms.
2. **Never dump all phases at once.** Run the gated sequence below. Each phase ends with a **GATE**: give the prompts → user generates → user uploads result → Claude runs the QC checklist → continue.
3. **Character Bible first.** Every prompt is filled from the Character Bible (§1.6). Never ship a prompt with an empty `[BRACKET]`.
4. **Referencing a profile:** if the user says "Noor Hayat ke liye scene banao" or pastes their own Bible, load it and jump to the requested phase.
5. **Picture first, always.** Nothing in video, voice or funnel starts until a master image passes QC.
6. **Every prompt goes in a code block** so the user can copy it.
7. **Compliance (§9) is non-negotiable** — apply it silently to every output.

### Gated sequence

```
Phase 0  Intake & Character Bible           → GATE: user approves Bible
Phase 1  Master portrait (Character DNA)     → GATE: user uploads best image → QC
Phase 2  Face-lock sheets (angles + body)    → GATE: sheet QC
Phase 3  Scenes, outfits, environments       → GATE: 3 test scenes pass consistency
Phase 4  Video motion                        → GATE: first clip has no face drift
Phase 5  Script + voice                      → GATE: voice ID locked
Phase 6  Edit, publish, automation, funnel   → ongoing ops (§8 checklist)
```

Gate message template (adapt to user language):

```
Master picture prompts tayar hain. Inme se 4 images generate karein, sab se real lagne wali upload karein — main QC karke Phase 2 (face-lock sheet) ke prompts doonga. Ya agar aap chahein to main saare phases ke prompts ek sath de doon?
```

---

## 1. Strategy Architecture

### 1.1 Interest Media rule
The algorithm distributes by **interest**, not follower count. Optimize for:
1. **Average watch time** (loops count) — first 1.5 seconds decide it
2. **Shares** (sends + story reshares) — strongest virality trigger
3. **Saves** — triggered by educational/useful content

Likes matter least.

### 1.2 3P niche formula
| P | Question | Pass condition |
|---|---|---|
| Passion | Can you make 60+ pieces on this without burning out? | Yes, for 3–4 months |
| Pain | What specific problem does the audience want solved? | Specific, searchable |
| Purchasing power | Does this audience buy? | Working adults, 25+ |

Core four evergreen niches: **Health, Wealth, Relationships, Self-improvement**. Go one level down to a micro-niche (e.g. Female Glow-Up, Vegan Fitness, 50+ Transformation).

### 1.3 Bucket choice
| Bucket | Growth | Money per follower | Main income |
|---|---|---|---|
| Entertainment (history, comedy, stories, memes) | Fast | Low | Brand deals, platform payouts |
| Educational (health, wealth, relationships, skills) | Slower | High | Digital products, affiliate, coaching |

**AI Content Matrix:** Low-quality + entertaining = $0. High-quality + entertaining = views, little money. Low-quality + educational = little of both. **High-quality + educational = the sweet spot.**

### 1.4 Purple Cow (pattern interrupt)
Generic pretty faces drown in the feed. Give the character **one** signature anomaly that is visible in every frame:
- **Physical:** a distinctive hair colour or streak, a birthmark, unusual height, exaggerated mascot-like proportions
- **Conceptual:** age vs. activity contrast (fit 65-year-old), era contrast (time-traveller), tone contrast (grumpy old man doing gym tricks), calm elder giving blunt advice
- **Signature item:** one outfit element always present (a colour, a scarf, glasses)

Rule: the anomaly must be **lockable** — it has to appear identically in every image, so keep it simple.

### 1.5 Proven archetypes
| Archetype | Example pattern | Content | Money engine |
|---|---|---|---|
| Lifestyle / brand face | Aitana-style fitness model | Gym, breakfast, city, OOTD | Sponsored posts, ambassador deals |
| Wellness educator | Glow-up / vegan coach | Routines, habits, recipes | Digital guide + affiliate |
| Transformation | Before → after | Overweight → fit, tired → glowing | $9–$27 program |
| Time-travel documentary | "Chloe vs History" style | Reacting inside historical events | YouTube AdSense, embedded brand deals |
| Mascot comedy | Grumpy old man, odd silhouette | Swapped viral formats | Platform payouts, product placement, affiliate |
| Podcast-clip mindset | Studio mic, side angle | Relationship/mindset hooks | Digital products, brand deals |
| Wise elder | Calm, linen clothes | Life lessons | Ebook/program via DM funnel |

### 1.6 Character Bible (fill this first)

```yaml
character_bible:
  name: "[Full name]"
  handle: "@[handle]"
  age: [number — always 21+]
  origin_and_look: "[ethnicity/region as appropriate, skin tone, build, height]"
  face:
    shape: "[oval / heart / square]"
    eyes: "[shape, colour]"
    brows: "[thickness, shape]"
    nose: "[shape, any piercing]"
    lips: "[shape]"
    distinguishing_marks: "[mole, freckles, scar — keep 1–2 max]"
  hair: "[colour, length, texture, parting]"
  purple_cow: "[the one anomaly visible in every frame]"
  signature_style: "[outfit language + one signature item]"
  personality: "[3 adjectives]"
  voice: "[gender, age, accent, pace, energy]"
  niche: "[micro-niche]"
  bucket: "[entertainment | educational]"
  audience: "[who, age, location, pain]"
  platforms: ["instagram", "tiktok", "youtube_shorts"]
  content_pillars: ["[pillar 1]", "[pillar 2]", "[pillar 3]"]
  monetization: ["[primary]", "[secondary]"]
  cta_keyword: "[ONE WORD in caps]"
  disclosure_line: "AI-generated character"
  red_lines: ["no medical claims", "no real-person likeness", "..."]
```

### 1.7 Phase 0 intake questions (ask max 4, multiple choice where possible)
1. Niche / reference account?
2. Platform priority (IG / TikTok / YouTube long-form)?
3. Budget: free stack (Google Flow + ChatGPT/Gemini) or paid stack (Higgsfield / OpenArt)?
4. Language of the influencer's voice?

Then draft the Bible, show it, and wait for approval.

---

## 2. Master Character DNA (Phase 1)

### 2.1 Tool settings
| Tool | Model | Settings |
|---|---|---|
| Higgsfield | Nano Banana Pro (best skin realism) or Soul | 9:16, 2K/4K, batch 4 |
| Higgsfield AI Influencer Studio | Builder mode | pick attributes, then refine with text edits — don't regenerate |
| OpenArt | FluxDev | 9:16, **prompt adherence low (~2–3)** to avoid plastic skin |
| Google Flow (free) | Nano Banana Pro | 9:16, download at 2K |
| ChatGPT / Gemini | GPT Image / Gemini image | portrait, highest quality |

### 2.2 Master prompt — JSON

```json
{
  "task": "photorealistic master reference portrait of an original fictional adult character",
  "subject": {
    "identity": "[age]-year-old [origin_and_look]",
    "face": "[face.shape] face, [face.eyes], [face.brows], [face.nose], [face.lips], [face.distinguishing_marks]",
    "hair": "[hair]",
    "purple_cow": "[purple_cow]",
    "expression": "relaxed natural expression, soft closed-mouth smile, eyes looking directly into the lens"
  },
  "skin_realism": "real human skin with visible pores, fine vellus hair, subtle uneven tone, natural sheen on forehead and nose, tiny imperfections, no retouching, no beauty filter",
  "wardrobe": "[signature_style], plain fabric with no logos or text",
  "environment": "neutral light-grey seamless studio background",
  "lighting": "large soft key light at 45 degrees camera left, gentle fill, subtle rim light, clear catchlights in both eyes",
  "camera": "eye-level front-facing medium close-up, head and shoulders, 85mm lens, f/2.8, sharp focus on the eyes, natural depth of field",
  "format": "9:16 vertical, high resolution",
  "style": "unretouched editorial photograph, true-to-life colour",
  "avoid": "plastic or waxy skin, airbrushing, doll eyes, symmetrical perfect face, extra fingers, text, watermark, logos, heavy makeup, sunglasses, hair covering the face, resemblance to any real person or celebrity"
}
```

### 2.3 Master prompt — text version (for tools that prefer prose)

```
Unretouched photorealistic portrait of an original fictional [age]-year-old [origin_and_look]. [face.shape] face, [face.eyes], [face.brows], [face.nose], [face.lips], [face.distinguishing_marks]. [hair]. Signature detail: [purple_cow]. Wearing [signature_style], no logos. Relaxed natural expression with a soft closed-mouth smile, looking straight into the lens. Real skin texture with visible pores, fine facial hair, slight uneven tone and natural sheen, no beauty filter. Neutral light-grey studio background, soft 45-degree key light, gentle fill, catchlights in both eyes. Eye-level medium close-up, 85mm lens, f/2.8, sharp eyes. 9:16 vertical.
Avoid: plastic skin, airbrushing, doll eyes, perfect symmetry, heavy makeup, sunglasses, hair over face, text, watermark, resemblance to any real person.
```

**Why neutral background, no sunglasses, light makeup:** the master is a reference, not a post. Clean inputs give the model the most face information and make every later scene easier.

### 2.4 Master selection QC (Claude checks the uploaded image)
- [ ] Both eyes sharp, catchlights present, irises same colour and size
- [ ] Skin shows pores — not waxy, not over-sharpened
- [ ] Ears, teeth, hairline natural; no merged strands
- [ ] Purple Cow clearly visible
- [ ] Face is front-on, not tilted more than ~5°
- [ ] Doesn't resemble a real celebrity
- [ ] No text, logo or artifacts

### 2.5 Upscale & lock
1. Upscale the chosen image 2× with face enhancement (Topaz, Higgsfield Edit → Upscale, or OpenArt "2× + Face").
2. Save as `[NAME]_master_v1.png`. This file is the **Character DNA**.
3. To fix a small feature (earring, hair length), use a **text edit on the master** — never generate a new person.

```
Edit @image1: change only [the earrings to small gold studs]. Keep the face, skin, hair, lighting and framing exactly the same.
```

**DNA lock rule:** from now on, never re-describe the face with new adjectives in later prompts. Reference the image. Extra face words (or ethnicity words that conflict, e.g. "Korean" on a South Asian character) cause drift.

---

## 3. Face-Lock Engine (Phase 2)

### 3.1 4-angle composite sheet (16:9)
Attach `[NAME]_master_v1.png` as `@image1`.

```
Using the exact person in @image1 as the only identity reference, create a single 16:9 character reference sheet on a plain light-grey background, four panels in one row, evenly lit with the same soft studio lighting:
Panel 1: front view, head and shoulders, neutral expression, looking at camera.
Panel 2: 45-degree three-quarter view facing left.
Panel 3: 90-degree full side profile facing left.
Panel 4: tight close-up of the face, eye level, slight natural smile.
Identical face, bone structure, eye colour, skin texture, moles, hair and [purple_cow] in every panel. Same clothing. Photorealistic, unretouched skin. No text, labels or numbers.
```

Save as `[NAME]_angles.png`.

### 3.2 3-panel body sheet (16:9) — for outfits and full-body scenes

```
Using @image1 as the identity reference, create a 16:9 reference sheet on a plain light-grey background with three panels:
Panel 1: full body, front view, standing naturally, wearing [signature_style] with [footwear].
Panel 2: full body, back view, same outfit and pose.
Panel 3: face close-up, front, matching @image1 exactly.
Consistent proportions: [height and build]. Same lighting across panels. Photorealistic, no text.
```

Save as `[NAME]_body.png`.

### 3.3 Reference pack (for tools that accept many references)
Higgsfield and OpenArt character features improve with more references (OpenArt/Higgsfield accept up to ~30). Build 8–20 images:

```
@image1 [describe one variation: e.g. looking slightly left / laughing / in a white t-shirt / outdoor daylight], same person, same face, same hair and [purple_cow], photorealistic, 9:16.
```

Vary: 3 angles × 2 expressions × 2 lightings × 2 outfits. Keep only images that pass QC. Register them as a named character (e.g. OpenArt "Consistent Character", Higgsfield AI Influencer profile).

### 3.4 Zero-distortion rules
1. Always attach the master (or angle sheet) as `@image1` for every new image.
2. Put identity instructions **first** in the prompt, scene second.
3. Change **one variable per generation** (location OR outfit OR lighting) until consistency is proven.
4. For video, prefer the scene image as the **literal start frame** — it carries the face pixel-for-pixel.
5. Re-check against the master side-by-side every 10 generations.

### 3.5 Drift repair prompt

```
Restore the face in @image2 to match @image1 exactly: same eye shape and colour, nose, lips, jawline, moles and skin texture. Keep the pose, outfit, background and lighting of @image2 unchanged.
```

**GATE:** sheet QC — same person in every panel? If any panel drifts, regenerate that sheet before Phase 3.

---

## 4. Scene, Outfit & Environment Expansion (Phase 3)

Attach `@image1` = master or angle sheet. `@image2` = optional outfit/product reference. Model: Nano Banana Pro or GPT Image 2, 9:16 (or 4:5 for feed posts), 2K+.

### 4.1 Location only
```
@image1 standing in [location], [time of day] light, [shot type: medium / full body / wide], natural relaxed posture. Keep the face, hair, [purple_cow] and skin texture exactly as in @image1. Photorealistic, candid smartphone photo feel, 9:16.
```

### 4.2 Exact outfit from a reference (Pinterest method)
```
Make @image1 wear the exact outfit from @image2. Keep the face, hair, body proportions and everything else unchanged. Plain background, full body, 9:16.
```

### 4.3 Outfit + location
```
Make @image1 wear the exact outfit from @image2, standing in [location], wide frame, full body shot, natural pose, [lighting]. Face and identity unchanged from @image1. Photorealistic, 9:16.
```

### 4.4 Text-only outfit
```
Make @image1 wear [outfit description, colours, fabric], in [location], full body, natural pose. Face, hair and [purple_cow] unchanged. 9:16.
```

### 4.5 Lighting change only
```
Same scene and person as @image2, relit as [golden hour sunlight from the window / warm evening lamps / overcast daylight]. Do not change the face, pose or outfit.
```

### 4.6 Product-in-hand (UGC / brand deal)
```
@image1 holding the product from @image2 in her right hand at chest height, label facing camera and fully legible, fingers natural with five per hand, in [location]. Product shape, colours and label exactly as @image2. Face unchanged from @image1. Natural daylight, smartphone UGC look, 9:16.
```

### 4.7 Mirror selfie
```
@image1 taking a mirror selfie in [location] with a phone held at chest height, phone partly covering nothing of the face, relaxed pose, [outfit]. Face unchanged. 9:16.
```

### 4.8 Before / after transformation pair
Before:
```
Photorealistic full-body 9:16 image of the person in @image1, same face, [before state: tired posture, dull skin, loose grey hoodie], [location], flat fluorescent lighting, low energy expression.
```
After (select the "before" image as reference):
```
Same person as @image2, same face and identity, now [after state: confident posture, healthy glowing skin, fitted athletic wear], same location, warm natural light, confident smile. 9:16.
```

### 4.9 Location angle pack (for multi-shot videos)
```
Create a 16:9 sheet of the same [location] from four camera positions: wide establishing, medium eye-level, low angle, and over-the-shoulder toward the window. No people. Consistent furniture, colours and light. Photorealistic.
```

### 4.10 Starter shot list (10 scenes)
Generate these to build the first grid and video inputs:
1. Morning bedroom, sunlight through curtains
2. Bathroom mirror routine
3. Kitchen making breakfast
4. Café window seat with drink
5. Walking on a street, mid-stride
6. Gym or yoga mat
7. Desk / work setup
8. Car passenger seat selfie
9. Outdoor golden hour
10. Night, cosy couch with lamp

**GATE:** 3 test scenes must match the master side by side before moving to video.

---

## 5. Video Motion & Animation (Phase 4)

### 5.1 Which pipeline
| Need | Pipeline | Input |
|---|---|---|
| Lifestyle clip, zero face drift | **Start-frame image-to-video** (Seedance 2.5 / Kling 3.0 / Veo 3.1) | Scene image as start frame |
| New scene not yet photographed | **Reference-to-video** (Seedance with character sheet as reference) | Angle/body sheet + text prompt |
| Real human movement (walk, dance, workout) | **Motion transfer**: pose-lock swap → Kling Motion Control | Your own/licensed reference video + swapped first frame |
| Replace a person inside an existing clip | **Higgsfield swap / motion-transfer** | Own/licensed clip + character |
| Talking to camera | **Audio-driven lip-sync** (Seedance with audio, HeyGen) | Image + voice MP3 |
| Free route | **Google Flow (Omni Flash / Veo)** | Start frame or first-frame swap |

### 5.2 Settings
| Setting | Value |
|---|---|
| Aspect | 9:16 (Reels/Shorts), 16:9 (YouTube long-form) |
| Resolution | test at 720p/standard, final at 1080p |
| Duration | 5–10 s per shot for Kling/Veo; up to 15 s per generation on Seedance |
| Bitrate | High |
| Multi-shot | OFF for talking clips (keeps face stable) |
| Audio | ON only if using the model's native speech |

**Credit rule:** always render a cheap test first; only render final quality once motion and face are right.

### 5.3 Motion prompt formula
```
[Camera move] + [Subject action, one main action] + [Micro-expressions] + [Environment motion] + [Constraints]
```

### 5.4 Single-shot motion prompt (5–10 s)
```
Static tripod shot, slow 10% push-in over the clip. She [main action, e.g. lifts the coffee cup, takes a sip, lowers it], then glances out of the window and back with a small smile. Natural eye blinks, subtle breathing, slight head tilt, hair moves gently. Steam rises from the cup. Real-time speed, natural motion blur. Keep her face, hair and outfit identical to the start frame. No morphing, no extra limbs, no text.
```

### 5.5 15-second timecoded prompt (Seedance 2.5)
```
15-second vertical clip, one continuous shot, handheld smartphone feel with gentle sway.
0–3s: she walks into frame from the left toward [location feature], looks up at camera with raised eyebrows as if surprised.
3–9s: stops, turns three-quarters to camera, gestures with her right hand while talking, relaxed shoulders, natural blinks.
9–13s: camera slowly pushes in about 15% toward her face; she smiles and nods once.
13–15s: she points down toward the bottom of the frame.
Lighting stays consistent [lighting]. Face, hair, [purple_cow] and outfit identical to the reference throughout. Natural pacing, no slow motion, no face warping, no text overlays.
```

### 5.6 30-second sequence (stitching method)
Generate two 15 s clips:
1. Render clip A from scene image.
2. Export the **last frame** of clip A.
3. Use it as the **start frame** of clip B with the next beats.
4. Join in the editor on a cut or a matching movement.

For 3-scene stories (documentary format), generate one start image per scene and cut between them — each scene gets its own short clip.

### 5.7 Talking-head (lip-sync) prompt
```
Medium close-up, static camera. She speaks directly to camera with natural lip movement synced to the audio, calm friendly delivery, small head movements, occasional blinks, eyebrows lift on emphasised words, relaxed shoulders, hands occasionally enter frame for small gestures. Background stays still. Face identical to the start frame.
```

### 5.8 Motion transfer — 2 steps
Use **your own recorded footage or properly licensed/stock clips** as the motion source.

Step A — pose lock (Character Swap / image edit):
```
Replace the person in @image1 (first frame of the reference video) with the character from @image2. Match the exact pose, body position, camera angle, background and lighting of @image1. Use the face, hair and outfit of @image2. Change nothing else.
```
Step B — Kling Motion Control: reference video = your motion clip, character image = swapped frame from Step A. Leave text prompt empty or add only:
```
Keep identity and outfit identical to the character image. Follow the reference motion exactly.
```

### 5.9 Anti-AI-slop rules
- One main action per shot; complex choreography → motion transfer instead
- Name a camera move; "cinematic" alone isn't direction
- Add micro-expressions: blinks, breathing, slight head tilts, small smiles
- For non-talking B-roll add: `she does not look at the camera`
- Hands: keep them doing one simple thing, or out of frame
- Avoid ethnicity or style words that contradict the character
- Reject any clip where the face changes between first and last frame

**GATE:** first clip reviewed frame by frame for drift before batch production.

---

## 6. Scripting & Voice Engine (Phase 5)

### 6.1 Script formulas
| Format | Structure |
|---|---|
| Reel (15–30 s) | Hook 0–3 s → Value/story 3–20 s → Payoff 20–27 s → CTA 27–30 s |
| Documentary | Hook (danger/tension) → Context drop → Climax → Cliffhanger/resolution |
| Transformation | Before pain → turning point → after reveal → "here's how" CTA |
| Podcast clip | Bold opinion → relatable story → reframe line → CTA |

Hooks that work: visual shock in frame 1, a contradiction ("Most people think X. It's actually Y."), a direct callout ("If you're 30 and still…").

### 6.2 Claude JSON script prompt
Paste into Claude with the Character Bible attached:

```
You are the head writer for an AI influencer. Use the Character Bible below for voice, niche and audience.
Topic: [TOPIC]
Format: [Reel 30s | Short 15s | YouTube 8min]
Reference/outlier video idea (remix the structure, never copy wording): [DESCRIBE]

Return only valid JSON in this schema:
{
  "title": "",
  "hook_text_overlay": "max 7 words",
  "scenes": [
    {
      "id": 1,
      "duration_s": 0,
      "voiceover": "spoken line in the character's voice",
      "on_screen_text": "",
      "image_prompt": "scene image prompt using @image1 identity rule",
      "motion_prompt": "camera + action + micro-expressions",
      "sfx_music": ""
    }
  ],
  "payoff": "",
  "cta_line": "Comment [CTA_KEYWORD] and I'll send you ...",
  "caption": "keyword-rich caption, 2–4 sentences, no hashtags",
  "save_trigger": "why someone would save this",
  "share_trigger": "who they'd send it to"
}
Rules: spoken lines sound like a real person talking, short sentences, no corporate tone. No medical, financial or age claims that aren't true. Total voiceover must fit the duration at ~2.5 words per second.

Character Bible:
[PASTE BIBLE]
```

### 6.3 ElevenLabs voice setup
1. **Voice Design** prompt:
```
[Female/Male], [age range], [accent], [pace: medium-fast], warm and confident, slight smile in the voice, conversational, clear diction, close-mic podcast quality, no background noise.
```
2. Generate 3 previews, pick one, save to library as `[NAME]_voice`. **Use this same voice ID forever** — the voice is part of the brand.
3. Starting settings (tune by ear): Stability ~40–50, Similarity ~75, Style low (0–20), Speaker boost ON.
4. Export MP3/WAV, trim leading/trailing silence.
5. Alternative: MiniMax Audio voice design with the same description.
6. For Urdu/Hindi voices, test pronunciation of key words first; write tricky words phonetically.

### 6.4 Audio mix
- Voice is king: voice clearly louder than music — music sits roughly **10–15 dB under the voice** (the sources' "+10 dB voice / music at ~10%" rule)
- Final loudness around −14 LUFS for social
- Sync beat drops to the visual payoff
- Burn-in captions: bold, high contrast, 2–4 words per line, centred in the safe zone

---

## 7. Automation & Auto-DM Funnel (Phase 6)

### 7.1 Zapier content pipeline
Google Sheet columns: `A topic | B format | C status | D script_json | E caption | F voice_url | G notes`

| Step | App | Action | Mapping |
|---|---|---|---|
| 1 | Google Sheets | New row (trigger) | — |
| 2 | Filter | Only continue if `status = ready` | C |
| 3 | Claude (Anthropic) | Send message | System = Bible + §6.2 rules; User = topic A + format B |
| 4 | Formatter / Code | Parse JSON, join all `voiceover` lines | from step 3 |
| 5 | ElevenLabs | Text to speech (voice ID `[NAME]_voice`) | joined voiceover |
| 6 | Google Drive | Upload file to `/[NAME]/voiceovers/` | MP3 from step 5 |
| 7 | Google Sheets | Update row | D = JSON, E = caption, F = Drive link, C = `scripted` |

If an app has no native Zapier action, use **Webhooks by Zapier** to call its API. Keep API keys in Zapier connections only.

Result: you fill topics; scripts, captions and voiceovers appear in Drive. You still generate visuals and review every post before publishing.

### 7.2 ManyChat comment-trigger flow
**Setup:** Instagram Professional account connected to ManyChat → Automation → "User comments on your post or reel".

```
TRIGGER
  Post: specific reel (or all posts)
  Keyword: [CTA_KEYWORD] (+ lowercase and common misspellings)

PUBLIC COMMENT REPLY (rotate 3 so it doesn't look spammy)
  1. "Sent! Check your DMs 💌"
  2. "Just messaged you 👀"
  3. "In your inbox now ✨"

DM 1 — opener (needs a button tap to open the conversation window)
  "Hey {first_name}! Here's the [free guide/link] you asked for 👇"
  [Button: Send it 📩]

DM 2 — delivery
  "Here you go: [LINK]
   Quick tip: start with [one actionable tip] today."

DM 3 — soft upsell (same session)
  "If you want the full [30-day plan / product], it's here: [PRODUCT LINK]"

FOLLOW-UP — within 24h window only
  "Did you get a chance to try it? Reply 1 if yes, 2 if you need help."

TAGS: lead_[keyword], clicked_link, bought
```

Rules: always state affiliate/sponsored links (#ad / "affiliate link"); keep messages within Instagram's messaging-window rules; no fake urgency.

### 7.3 Funnel ladder
```
Reel (hook + purple cow) → Comment KEYWORD → DM free lead magnet
  → $5–$9 starter product → $19–$47 full guide/program
  → affiliate products / brand deals / services
```

### 7.4 Monetization menu
| Channel | Fits | Notes |
|---|---|---|
| Own digital product (PDF guide, planner, template) | Educational | Highest margin; build with Claude, sell via Stan Store / Gumroad / local checkout |
| Affiliate (Amazon, TikTok Shop, regional marketplaces) | Product-adjacent niches | TikTok Shop affiliate typically needs a follower minimum |
| Brand deals / UGC ads | Consistent face + clear niche | Brands want the same face across 20+ scenes and product-in-hand content |
| Platform payouts (YouTube AdSense, creator programs, campaign platforms) | Entertainment | Volume game |
| Services | Any | Use the influencer as a portfolio case study to sell AI ad production to clients |

**Reality check (from the 7-day UGC experiment in the sources):** one creator spent a week and paid tools and made one sale (~₹40 commission). Expect weeks of consistent posting before revenue. Budget tools against realistic numbers, not guru screenshots.

---

## 8. Publishing, Growth & Daily Ops

### 8.1 Account setup
- Real-sounding name (Claude can suggest), clear bio: what the page gives in 2 seconds + "AI-generated character"
- Bio keywords stacked for search
- Warm up: follow and engage with 20–30 accounts in the niche for 2–3 days before posting
- Turn on platform AI labels for every post

### 8.2 Posting
- Cadence: 1 reel/day to start; double down on whatever format hits
- Caption: keyword-rich sentences that match how people search; hashtags optional
- Cross-post to IG, TikTok, Shorts, Facebook (Facebook skews older and often engages strongly)
- First 72 h: share in relevant communities where you're a genuine member and self-promo is allowed

### 8.3 KPIs per reel
| Metric | Healthy target |
|---|---|
| 3-second hold | > 60% |
| Avg watch time | > 50% of length |
| Saves ÷ reach | ~1–3% (viral posts approach 10%) |
| Shares ÷ reach | ~1–2% (viral posts 5–10%) |
| Comment-keyword rate | track per CTA |

### 8.4 Daily operating checklist
- [ ] 1 topic scripted (Zapier row → status `ready`)
- [ ] Scene images generated with `@image1` and QC'd against master
- [ ] Test render → final render
- [ ] Voiceover synced, captions burned in, music under voice
- [ ] Caption keywords + AI label + CTA keyword
- [ ] ManyChat trigger live for the CTA keyword
- [ ] Log KPIs after 24 h and 72 h

---

## 9. Compliance & Red Lines (always apply)

1. **Disclose AI.** Bio states it's an AI character; use each platform's AI-content label. Undisclosed AI personas risk restriction and destroy brand trust.
2. **Original faces only.** Never base a character on, or blend, real people or celebrities.
3. **Never remove watermarks or AI provenance** from generated media.
4. **No false claims.** No fake ages ("I'm 108"), fake medical results, fake income, or invented testimonials. Wellness content stays general and safe.
5. **Disclose money.** Mark sponsored posts and affiliate links clearly (#ad, "affiliate link").
6. **Rights to source footage.** Motion-transfer and swap only on your own, licensed, or stock footage — not other creators' videos.
7. **No account buying, bot traffic or engagement pods.** They violate platform terms and get accounts banned.
8. **Adult characters only (21+ appearance).** No sexualised content.

If a user asks for something on this list, decline that part in one line and offer the compliant version.

---

## Appendix A — Example Influencer: **Noor Hayat**

### A.1 Character Bible
```yaml
character_bible:
  name: "Noor Hayat"
  handle: "@noor.glows"
  age: 28
  origin_and_look: "Pakistani woman from Lahore, warm medium-brown skin, slim build, 5'5\""
  face:
    shape: "soft oval"
    eyes: "almond-shaped dark brown eyes"
    brows: "naturally full, softly arched dark brows"
    nose: "straight nose with a tiny gold stud on the left nostril"
    lips: "medium full lips, natural rose-brown"
    distinguishing_marks: "small mole above the right corner of the upper lip"
  hair: "long thick black hair with soft waves, middle parting"
  purple_cow: "a single natural silver-white streak at the front hairline on the left side"
  signature_style: "modern desi casual — cotton kurtas and plain tees in earthy tones, always one mustard-yellow element (dupatta, scarf or mug)"
  personality: ["warm", "practical", "a little sarcastic"]
  voice: "female, late 20s, Pakistani-accented Urdu-English mix, medium-fast pace, warm big-sister energy"
  niche: "budget desi glow-up habits for working women"
  bucket: "educational"
  audience: "Pakistani/South Asian working women 23–35, busy, limited budget, want simple routines"
  platforms: ["instagram", "tiktok", "youtube_shorts"]
  content_pillars: ["5-minute routines", "under-budget product swaps", "sleep/water/desk habits", "outfit glow-ups"]
  monetization: ["digital: 30-Day Glow Routine Planner", "affiliate + UGC for local skincare/D2C brands"]
  cta_keyword: "GLOW"
  disclosure_line: "AI-generated character · real tips"
  red_lines: ["no medical or skin-treatment claims", "no 'cure' language", "patch-test reminder on skincare"]
```

### A.2 Master prompt (filled)
```json
{
  "task": "photorealistic master reference portrait of an original fictional adult character",
  "subject": {
    "identity": "28-year-old Pakistani woman from Lahore, warm medium-brown skin, slim build",
    "face": "soft oval face, almond-shaped dark brown eyes, naturally full softly arched dark brows, straight nose with a tiny gold stud on the left nostril, medium full rose-brown lips, small mole above the right corner of the upper lip",
    "hair": "long thick black hair with soft waves and a middle parting, tucked behind the ears",
    "purple_cow": "a single natural silver-white streak at the front hairline on the left side",
    "expression": "warm relaxed expression, soft closed-mouth smile, looking directly into the lens"
  },
  "skin_realism": "real human skin with visible pores, fine vellus hair, slight under-eye shadow, natural sheen on forehead and nose, no retouching, no beauty filter, minimal makeup",
  "wardrobe": "plain off-white cotton kurta with a mustard-yellow dupatta draped on one shoulder, no logos",
  "environment": "neutral light-grey seamless studio background",
  "lighting": "large soft key light at 45 degrees camera left, gentle fill, subtle rim light, catchlights in both eyes",
  "camera": "eye-level front-facing medium close-up, head and shoulders, 85mm lens, f/2.8, sharp focus on the eyes",
  "format": "9:16 vertical, high resolution",
  "style": "unretouched editorial photograph, true-to-life colour",
  "avoid": "plastic skin, airbrushing, heavy makeup, sunglasses, hair covering the face or the silver streak, perfect symmetry, text, watermark, resemblance to any real person"
}
```

### A.3 Angle sheet (filled)
```
Using the exact woman in @image1 as the only identity reference, create a single 16:9 character reference sheet on a plain light-grey background, four panels in one row, same soft studio lighting:
Panel 1: front view, head and shoulders, neutral expression.
Panel 2: 45-degree three-quarter view facing left.
Panel 3: 90-degree side profile facing left, silver hair streak visible at the hairline.
Panel 4: tight face close-up, slight smile.
Identical face, almond brown eyes, gold nose stud on the left nostril, mole above the right upper lip, black wavy hair with the single silver-white streak at the front left. Same off-white kurta and mustard dupatta. Photorealistic, unretouched skin. No text.
```

### A.4 First 3 test scenes
```
@image1 standing in a small sunlit Lahore apartment kitchen in the morning, making chai in a steel pan, wearing an olive cotton kurta with a mustard dupatta, medium shot, candid smartphone photo feel. Face, nose stud, mole and silver hair streak exactly as @image1. 9:16.
```
```
@image1 at a bathroom mirror applying moisturiser with her fingertips, hair tied in a loose low bun with the silver streak visible, plain white tee, soft window light, medium close-up. Face unchanged from @image1. 9:16.
```
```
@image1 sitting at an office desk with a laptop and a mustard-yellow mug, glancing at a water bottle, beige kurta, late-afternoon light through blinds, medium shot. Face unchanged from @image1. 9:16.
```

### A.5 First reel (30 s) — "3 habits that did more than my skincare"
| Time | Visual | Voiceover (Urdu-English) | On-screen |
|---|---|---|---|
| 0–3 s | Close-up, Noor holds up an empty serum bottle, raises one eyebrow | "Rs 5,000 ka serum… aur skin phir bhi dull? Same." | "Not the serum." |
| 3–10 s | Desk scene, she sips water from mustard mug | "Habit one: office mein 2 litre ki bottle desk pe. Dikhegi to piyogi." | "1. Visible water" |
| 10–17 s | Bedroom, phone face-down, lamp off | "Two: phone 11 baje bed se door. Neend poori, chehra fresh." | "2. Phone out by 11" |
| 17–24 s | Mirror, sunscreen on fingers | "Three: sunscreen roz — indoor bhi, window ke paas baithti ho to." | "3. Daily SPF" |
| 24–30 s | Smiles, points down | "Meri 30-day glow checklist chahiye? Comment GLOW, DM kar deti hoon." | "Comment GLOW 👇" |

Motion prompt for 0–3 s:
```
Static close-up, slight 10% push-in. She lifts an empty serum bottle into frame, tilts it, raises one eyebrow at the camera with a dry half-smile, natural blinks. Face, nose stud, mole and silver streak identical to the start frame. No text.
```

Voice design:
```
Female, late 20s, Pakistani accent, natural Urdu-English code-switching, warm big-sister tone with light sarcasm, medium-fast conversational pace, close-mic, clean.
```

Caption:
```
Expensive skincare kaam nahi kar rahi? In 3 simple daily habits se start karo — water, sleep aur sunscreen. Working women ke liye easy glow-up routine. Comment GLOW for my free 30-day checklist. (AI-generated character · real tips)
```

ManyChat: keyword `GLOW` → free 30-Day Glow Checklist PDF → upsell "30-Day Glow Routine Planner" → later, disclosed affiliate links for budget sunscreen/moisturiser and UGC deals with local D2C skincare brands.