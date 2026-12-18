# 97_STUDIO_ai-characters-shorts-prompts - AI characters and influencers, face-consistent character bank, shorts/clipping, OpenMontage, video prompt libraries, LinkedIn carousel

> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

Contents: one-face-character-bank, ai-influencer-director, ai-influencer-production-pipeline, opus-video-prompts, gta-clipper-skill, ai-clipping-operator, openmontage, linkedin-carousel, dlh-kids-rhymes-production, dlh-classroom-series



==================================================
# SKILL: one-face-character-bank
==================================================

---
name: "one-face-character-bank"
description: "Build a BP110-style one-actor AI character bank: lock a real person's face, then derive family, comic and villain roles that stay recognisable, plus sheets and locations."
---

# One-Face Character Bank (BP110 method)

Use when the user wants a YouTube skit channel where ONE real person (usually the user) plays every role — father, sister, mother, grandfather, comic servant, rich man, villain — and each role is the same face with AI "makeup". Also use for any request to make a character from the user's own photos with exact likeness in Google Flow / Nano Banana "ingredients".

Reply in the user's language (often Roman Urdu). Write every image prompt in English, in code blocks, ready to paste.

## 0. What the BP110 format actually is (research, Nov 2026)

@bullet_proof1105 (BP110, Pakistan, ~99K subs, 11 long-form + 34 Shorts): one real actor filmed per role, AI face transformation per role (older, female, caricature, "foreign" businessman), keyed onto AI-generated painterly backgrounds, Hindi/Urdu one-line-per-shot dialogue, burned-in subtitles, moral parable + twist + one-line lesson. Thumbnails: 2–4 variants of the same face + 2–3 word title with one red word. Key insight: variants keep the actor's bone structure, eyes, brows and nose; only hair, beard, age marks and costume change. Copy the FORMAT, never their scripts, names, scenes or clips.

## 1. Golden rules (learned the hard way)

1. **Edit, don't re-invent.** "Same man wearing makeup for a role" works; "a 55-year-old man" makes a stranger.
2. **Never over-describe the face.** Long face descriptions make the model draw its own face. Say "copy exactly from the ingredient"; describe only what changes.
3. **One look only.** If the photos show two looks (e.g. full beard vs trimmed goatee), pick one and exclude the other, or the model blends a third face.
4. **Master face first in the ingredient list.** The model weighs Image 1 most.
5. **Chain derived roles from the nearest locked role, alone:** Base → Sister → Mother; Base → Father → Grandfather. Put ONLY the parent role in the ingredients; describe the costume in text. If an older rejected attempt is also an ingredient, the model edits that instead.
6. **One change per pass** when likeness slips: face first, then clothes, then props.
7. **Ageing: small steps and little of it.** Too much age = lost likeness. If the face widens, go 45 first, then 55 from that result.
8. **Face-lock references need open eyes and a level head.** Keep squint/smug versions as `_Expression` files for thumbnails only.
9. **Lock tells, not adjectives:** "not neater, not thicker beard", "not wider nose", "not fuller face", "must look 21" — AI tends to age, tidy and widen faces.
10. **Ignore reference noise explicitly:** coloured room light, grain, lift reflections, earbuds, very close selfies (big nose), video-call screenshots.
11. **Download at 2K.** 512 px results make blurry, drifting faces later.
12. Disclose "Altered or synthetic content" on YouTube; only use faces of people who consented (the user's own).

## 2. Ingredient selection

Choose 3–10 photos of ONE look: clear front, 3/4 left, 3/4 right, profiles, daylight preferred. Reject extreme close-ups, heavy filters, other hair/beard styles, low-res screenshots. Tell the user which to drop and why.

## 3. Step A — Master base headshot (multi-ingredient)

Flow → Images → Nano Banana Pro · 4:5 · 4 images · all chosen photos.

```
TASK:
All the ingredient images show the same one real person, photographed on different days, in different light, with different cameras. Make one new photo of this exact man. This will be his main character master image.

HOW TO USE THE INGREDIENT IMAGES:
- Learn his real face from all of them together: eyes, eyebrows, nose, lips, face shape, jawline, ears and skin colour. Copy them exactly.
- Ignore the differences between the photos: room light colour, grain, reflections, earbuds, clothes, backgrounds.
- Ignore any very close-up photo (it makes the nose look bigger).
- [Ignore photos with the other look, e.g. a short trimmed goatee.]

HIS LOOK:
- Age: [real age]. He must look exactly that young. Not older.
- Beard: [as in most photos], natural, slightly uneven. Not neater, not sharper, not thicker.
- Hair: [his real hair].
- Glasses: [his glasses], eyes clearly visible.

OUTPUT:
Head and shoulders, front view, looking straight at the camera, calm normal face, mouth closed. Plain white t-shirt. Plain light grey background. Soft even daylight from the front, no harsh shadows, no glare on the glasses. Real photo, natural skin with pores, normal colours, no filter.

AVOID:
different person, mixed face, older look, neat sharp beard, [other look], short flat hair, beauty filter, smooth plastic skin, cartoon, text.
```

Fix pass (edit the best result, add 2 real photos as refs):
```
EDIT Image 1. Keep his face exactly as it is in Image 1 — same eyes, nose, lips, face shape, skin, glasses, age and expression.
Change only two things, to match his real photos in Image 2 and Image 3:
1. Hair: [real hair texture and shape].
2. Beard: [real fullness and coverage].
Keep the clothes, background and light. Real photo.
Avoid: changing the face, [the drift].
```
Lock as `M00_Base_Headshot`.

## 4. Step B — Role template (from M00 + refs)

Ingredients: Image 1 = M00 + the good reference photos. 4:5 · 4 images.

```
═══ TASK ═══
All the ingredient images show the same one real man. Image 1 is his master face.
Make a version of HIMSELF playing [ROLE] — like this same actor in costume and [light / ageing / comedy] makeup, about [AGE]. It must still be clearly him: anyone who knows him must recognise him in one second.

═══ HOW TO USE THE INGREDIENT IMAGES ═══
- Learn his real face from ALL the images together.
- Ignore room light, grain, reflections, earbuds, clothes, backgrounds, very close-up photos and the other look.

═══ LOCKED — SAME AS HIS FACE ═══
- Eyes, eyebrow shape, nose shape and size, lips, ears, skin tone: exactly his.
- Face structure and width: exactly his. Do not make it fuller, rounder or wider.

═══ COSTUME & MAKEUP (change only these) ═══
1. [hair]
2. [beard]
3. [age marks / exaggeration]
4. [glasses]
Nothing else changes.

═══ WARDROBE ═══
[garments with fabric and colour]

═══ SIGNATURE DETAIL ═══
[one prop that defines the character]

═══ EXPRESSION & POSE ═══
Head and shoulders, front view, head level, eyes open looking straight at the camera. [emotion + one-line personality].

═══ CAMERA & LIGHT ═══
Eye level, 85mm portrait look, face sharp. Plain light grey background. Soft even daylight from slightly left of camera. No glare on the glasses.

═══ STYLE ═══
Real photo, natural skin with pores, real hair and fabric texture, normal colours, no filter.

═══ AVOID ═══
a different person, random [role] face, wider nose, fuller face, different eyes, closed eyes, beauty filter, cartoon, text.
```

### Proven role fills (Pakistani family-skit cast)

| ID | Role | Key changes | Signature |
|---|---|---|---|
| V01 Abba Ji (~50–55) | Strict, kind father | same hairstyle mostly grey, white temples; same beard salt-and-pepper; light forehead lines, crow's feet, under-eye bags; same glasses; off-white kurta + brown wool waistcoat | blue pen in chest pocket |
| V03 Chotu (comic servant, same age) | Cheeky, talks back | realistic caricature: nose ~40% bigger round tip, wide toothy grin, slightly bigger ears, flat messy hair with one strand up, patchy stubble + thin moustache, same glasses cracked with tape on bridge; checked flannel over olive kurta, dust patch | pencil behind ear |
| V04 Seth Sahab (~40) | Proud rich owner | hair oiled back, beard trimmed short and lined, few grey temples, thin gold glasses; black shalwar kameez, maroon waistcoat with gold buttons, gold watch, red-stone ring | expensive phone |
| V06 Jaggu (~30) | Smooth villain | hair slicked back with a few strands, short boxed beard + curled thin moustache, eyebrow scar, gold tooth, no glasses; black shalwar kameez, charcoal shawl on one shoulder, silver chain bracelet; deeper shadow on one side | toothpick |
| V05 Chhota Bhai (~16) | Makes the mistake | no beard, faint teen moustache, rounder softer face, few pimples, messy hair over forehead, no glasses; light green kurta, black thread bracelet, earphones | small cricket bruise on cheekbone |
| Optional | Dubai Wala Bhai (~35, outsider trap-setter); Hero/brand look (sunglasses + black blazer, for banner/thumbnail) | | |

Comedy too weak? Edit pass: "make his nose about 30% bigger with a rounder bulbous tip, cheeks fuller pushed up by the grin; still a real photo, not a mask." Too broken? Lower the percentages.
Eyes squinted on a good result? Edit pass: "head level, eyes fully open, same eye shape as Image 2 (M00)", and keep the squint version as `_Expression`.

## 5. Step C — Derived roles (chain, single ingredient)

**Sister (from M00):** female twin — keep eyes, brow shape (slightly thinner), nose, lips, face structure, skin spots, same age; remove beard/moustache, softer jaw, slimmer neck, light kajal, no glasses; black cotton-jersey hijab, charcoal kameez with white neckline embroidery; calm small smile. If brows come out thin/straight, edit: "make her eyebrows thicker and fuller with a slight natural arch, same shape as Image 2 (M00)".

**Mother (ingredient = Sister ONLY):**
```
EDIT this photo. Same woman — make her about 27 years older, about 48.
KEEP: face shape and width, eyes, eyebrow shape, nose shape and size, lips, skin tone and spots.
ADD ONLY AGEING: soft lines at eyes and mouth, light under-eye darkness, cheeks very slightly softer, a few grey brow hairs.
COSTUME: cream cotton dupatta over the head, printed maroon floral kameez, grey knitted cardigan, thin gold reading glasses, thin gold bangle.
Head level, eyes open, worried but loving small smile. Plain light grey background, soft even light. Real photo.
Avoid: a different woman, wider face, bigger nose, very old look, heavy makeup, cartoon, text.
```
Do NOT add the man's photos (beard/jaw leak). Only if likeness is weak, add M00 as Image 2 with: "use Image 2 ONLY to match eye, eyebrow and nose shape; take nothing else — no beard, no male jaw."

**Grandfather (ingredient = Father ONLY):**
```
EDIT this photo. Same man — make him about 20 years older, about 72.
KEEP EXACTLY: face shape and width (long face, not wide, not round), eyes, eyebrow shape, nose shape and size, lips, ears, skin tone. Do not make the nose bigger.
ADD ONLY AGEING: deeper forehead lines and crow's feet, deeper nose-to-mouth lines, a few age spots, slightly hollow cheeks, droopy eyelids; his same beard shape longer to the upper chest and fully white; bushy white-grey brows same shape.
COSTUME: white crocheted topi, thick old brown plastic glasses, white kurta, brown wool shawl, black tasbeeh in right hand.
Head level, eyes open, stern wise face. Plain light grey background, soft even light. Real photo.
Avoid: wider face, rounder face, bigger nose, a different old man, cartoon, text.
```

## 6. Step D — Sheets

Full-body sheets make faces tiny and eyes mushy; keep the face lock in the headshot and use sheets for body/clothes only. If a multi-view sheet fails, make each view separately (front, side, 3/4, back) and join them in Canva/CapCut.

Body sheet (ingredient = that role's headshot only, 16:9):
```
Character sheet of the [man/woman] in the image. Same face, same age, same hair, same beard, same glasses, same clothes. Do not change [him/her].
4 full-body views side by side, same size: front, three-quarter left, side facing left, back. Head to feet visible.
Outfit, same in every view: [full outfit + footwear].
Standing relaxed, arms down. Plain light grey background, soft even light. Real photo.
Avoid: different face, different clothes or shoes in any view, mirrored views, cartoon, text.
```
Optional face sheet (5 large head close-ups: front, 3/4 L, profile, 3/4 R, back) when eyes must stay sharp across angles. Headless body sheet edit: "Remove the heads from all views; keep bodies and outfit identical."

## 7. Step E — Locations (no people)

9:16 for Shorts, 16:9 for long-form; no ingredient.
```
Empty [PLACE], Karachi, Pakistan, [time of day]. Three-quarter angle, eye level, 24mm wide lens.
Foreground: [object near lens]. Midground: [main set dressing]. Background: [far details].
Light: [one motivated source + direction], soft shadows, light dust/haze.
Lived-in, slightly cluttered, real. No people, no readable text, no signboards, no logos. Realistic photo, natural muted colours, slight film grain.
```
Starter set: L01 Aangan (courtyard, charpai, water drum, yellow walls, golden diagonal sun), L02 Dukaan (general store, wooden counter with calculator + khata + steel cup, packed shelves, open shutter, tube light), L03 Gali (narrow street, motorbike, balconies, hanging wires, chai stall, sunset haze). Make a `_Reverse` of each: first line "Reverse angle of the same place, looking from the opposite side", with the first image as ingredient.

## 8. Step F — Scenes and video

Scene still: ingredients = role headshot + role body sheet + location. "The man in Image 1 (face) wearing the clothes from Image 2, in the place from Image 3. Same face, same age, same clothes. [action + emotion]. Medium close-up, eye level, light matches the place. Real photo, 9:16." Repeat continuity tells (e.g. "scar through his right eyebrow"). Then use the approved still as the image-to-video start frame (Veo/Flow, Kling), 4–8 s per line, one speaker per shot, dialogue in quotes. See `bp110-style-video-production` for script, voice, edit and thumbnails.

## 9. QC on every result

- Likeness score (rough %) and what drove it: eyes, brow shape, nose size, face width, beard, hair texture.
- Age reads right? (AI ages and widens faces by default.)
- Costume and signature details present? Note side-specific details for continuity (which eyebrow, which lens).
- Eyes open enough for a lock? Resolution 2K?
- Names: `M00_Base_Headshot`, `V01_Abba_Headshot`, `V02_Dada_Headshot`, `V03_Chotu_Headshot`, `V04_Seth_Headshot`, `V05_ChhotaBhai_Headshot`, `V06_Jaggu_Headshot`, `V08_Behen_Headshot`, `V09_Ammi_Headshot`; extras `_Expression`, `_alt`; locations `L01_Aangan`, `L01_Aangan_Reverse`.
- Fix with the smallest edit that solves it; never restart a role that is 80%+ right.

## 10. Folder layout

```
OneFace_Character_Bank/
  00_INDEX.md                      (cast table + continuity notes)
  01_References_Real/BEST_use_these/
  01_References_Real/AVOID_different_look/
  02_Characters_LOCKED/            (only these go into scene ingredients)
  03_Alternates_Expressions/
  04_Rejected/                     (reason in the file name)
  05_Body_Sheets/  06_Locations/  07_Scenes/
```

## 11. Order of work

1. Choose references (one look) → M00 → fix pass → lock.
2. Sister from M00; Father from M00 + refs; then Mother from Sister, Grandfather from Father.
3. Comic, rich man, villain, younger brother from M00 + refs.
4. Body sheets → 3 locations (+ reverses) → first story scenes → video.
5. First story style: a greed/pride parable (e.g. "Double Paisa": villain sells a get-rich scheme, father is tempted, mother worries, comic exposes it, grandfather's one-line lesson).



==================================================
# SKILL: ai-influencer-director
==================================================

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


==================================================
# SKILL: ai-influencer-production-pipeline
==================================================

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



==================================================
# SKILL: opus-video-prompts
==================================================

---
name: opus-video-prompts
description: Search two prompt libraries of code-made videos (703 community prompts from awesome-opus5-5-videos + 18 curated Chinese prompts / 54 cases from opus-video-prompts) to find a proven prompt for a motion graphic, explainer, 3D scene, lyric video, product launch or hand-drawn animation, then adapt it. Use when the user wants ideas or a ready prompt for a code-rendered video ("aisa video banao jaisa viral hua tha", "koi prompt do").
---

# Opus video prompt packs

- `F:\video-editor\repos\awesome-opus5-5-videos` (MIT): `prompts/*.md` (703, one per creator post), `data/videos.json` (index with category, links), README sections Motion graphics / Explainers / 3D scenes / Games.
- `F:\video-editor\repos\opus-video-prompts` (Chinese, no license file: use as reference only, don't republish its text): `prompts/` (18 full prompts), `cases.json` (54 cases, tech route per case), README has writing tips (写法经验).

## How to use
1. Grep both by topic/technique: `Grep pattern="three.js|lyric|explainer|product" path=repos/awesome-opus5-5-videos/prompts`, and read `data/videos.json` / `cases.json` for category filters.
2. Show the user 2-3 matches (title, creator, what it makes, link to the original post), let them pick.
3. Adapt the chosen prompt to their topic, brand and our engines: Remotion (`studio/`, `studio/reel-studio`), HyperFrames, Clawd p5 kit (`clawd-animation`), three.js (`r3f-3d`), pixelfx, lemo-opuscar styles. Render with the engine's own skill.
4. Credit the original creator if the user posts a close remake.



==================================================
# SKILL: gta-clipper-skill
==================================================

---
name: gta-clipper-skill
description: Turn any livestream or long video link (YouTube live/VOD, Twitch VOD, Kick, etc.) into ready-to-post viral vertical shorts (9:16, burned-in captions, hook text). Use when the user pastes a stream/video link and asks for shorts, reels, clips, or "is stream se viral shorts banao".
---

# Stream → Viral Shorts Clipper

The user pastes a stream link. You download it, transcribe it, find the most
engaging moments, and render each one as a finished 1080x1920 short with
word-by-word captions. Work in a `work/<stream-id>/` folder next to this skill
(or the user's current folder) and deliver the shorts in `shorts/`.

All scripts live in `scripts/` inside this skill folder. Call them with
`python3 <skill-dir>/scripts/<name>.py`. Speak to the user in the language they
used (Hinglish is fine) and keep progress updates short, like:

- ✓ Stream download ho raha hai…
- ✓ Transcribe kar raha hoon…
- ✓ High-engagement moments mile: N
- ● Shorts edit ho rahe hain (3/N)…

## Step 0 — Setup check (first run only)

```bash
python3 scripts/check_setup.py
```

If anything is missing, run the install command it prints
(`pip install -r requirements.txt` and install ffmpeg). Don't continue until it
says everything is OK.

## Step 1 — Download the stream

```bash
python3 scripts/download.py "<URL>" --out work/<id>
```

- Downloads best quality up to 1080p as `work/<id>/source.mp4`, plus
  `info.json` and, when the platform has it, live chat replay (`chat.json`).
- For very long streams (3h+), ask the user if they want only a section, then
  pass `--section 01:00:00-02:30:00`. If they don't answer, do the whole thing.
- If a download fails because of sign-in/age/region, tell the user and ask them
  to pass browser cookies: `--cookies-from-browser chrome`.

## Step 2 — Transcribe

```bash
python3 scripts/transcribe.py work/<id>/source.mp4 --model small
```

Writes `transcript.json` (word-level timestamps) and `transcript.txt`
(compact `[hh:mm:ss] text` lines for you to read). Use `--model medium` for
Hindi/Hinglish-heavy streams if the machine is fast enough; `--language hi`
forces Hindi. On a GPU it auto-uses CUDA.

## Step 3 — Find the high-engagement moments

First get the objective signals:

```bash
python3 scripts/find_hype.py work/<id>
```

This writes `hype.json` and prints the top windows ranked by a combined score of:
audio loudness spikes (screaming, laughing, explosions), speech excitement
(fast talk, caps-worthy words), and chat activity spikes (if `chat.json` exists).

Then **read `transcript.txt` yourself** around each candidate window (and skim
the whole thing for moments the signals missed). Pick the best clips using
`references/viral-rules.md`. Default target: 8–15 clips for a 2–4h stream,
fewer for short videos. Each clip:

- 20–59 seconds (sweet spot 25–45s).
- Starts on the hook — the first 1–2 seconds must be the most interesting
  line or action. Cut setup; never start on "so, uh…".
- Ends right after the payoff/punchline. No trailing dead air.
- Is understandable with zero context.

Write `work/<id>/clips.json`:

```json
[
  {
    "id": 1,
    "start": "01:12:05.4",
    "end": "01:12:41.0",
    "hook": "COPS KO CHAKMA DE DIYA 😂",
    "title": "Cops ko aise chakma diya 😂 #gta5",
    "reason": "loud spike + chat spam + funny payoff",
    "score": 9
  }
]
```

`hook` is the big text shown at the top for the first ~3 seconds (max ~6
words, all caps OK, 1 emoji max). Snap `start`/`end` to word boundaries from
`transcript.json` so no word is cut in half.

## Step 4 — Render the shorts

```bash
python3 scripts/make_shorts.py work/<id> --layout blur
```

Layouts:
- `blur` (default, safe for anything): full 16:9 frame centered on a blurred
  zoomed copy of itself.
- `crop`: center crop to 9:16 — good when the action is in the middle.
- `facecam`: streamer cam on top, gameplay on the bottom. Needs the cam
  position as fractions of the frame:
  `--facecam 0.72,0.68,0.27,0.30` (x,y,w,h). To find it, run
  `python3 scripts/make_shorts.py work/<id> --snapshot` and look at
  `work/<id>/snapshot.jpg`, then estimate the box.

Other useful flags: `--only 3,5` (re-render some clips), `--no-captions`,
`--caption-color yellow`, `--font "Montserrat"`.

Output: `work/<id>/shorts/short_01.mp4 …` with loudness-normalised audio,
word-by-word highlighted captions in the lower-middle safe zone, and the hook
title at the top.

## Step 5 — Check and deliver

1. Run `python3 scripts/make_shorts.py work/<id> --preview` — it writes a
   contact sheet `shorts/preview.jpg` (3 frames per short). Look at it: captions
   readable, nothing important cropped, hook not covering faces. Fix and
   re-render with `--only` if needed.
2. Write `shorts/posting-kit.md`: for each short — title (<70 chars), a 1–2
   line description, 5–8 hashtags, and the best clip to post first.
3. Tell the user where the `shorts/` folder is, how many shorts were made, and
   which 3 you'd post first and why. Don't recap every step.

## Notes

- Only clip streams the user owns or has permission to repost. If the link is
  clearly someone else's channel, mention that reposting needs the creator's
  permission (clipping for the creator / with credit is common practice).
- Long streams: transcription is the slow part (~5–15 min per hour of video on
  a laptop CPU with `small`). Tell the user roughly how long it'll take.
- Everything runs locally; nothing is uploaded anywhere.



==================================================
# SKILL: ai-clipping-operator
==================================================

---
name: ai-clipping-operator
description: Clip-operator playbook and local scripts for viral short-form clipping — finding viral moments (comment mining + transcript scoring), hook/caption/loop editing rules, clips.json + clipforge.py rendering (9:16, word-pop captions, grades, B-roll split, music bed), QA checklist, account warm-up, Tier-1 targeting, Whop/Content Rewards campaign vetting, and clipping-agency/retainer pricing and outreach. Use whenever the user talks about clipping as a business or workflow — picking campaigns, writing hooks or captions, scoring clips before posting, posting strategy, US/UK views, or pitching creators — even if they don't say 'skill'. For simply turning a stream link into shorts, gta-clipper-skill is the faster path.
---

# AI Clipping & Viral Content Operator — Master Skill

`SKILL_DIR` = the folder this file is in. Scripts: `scripts/clipforge.py` (transcribe + render), `scripts/mine_comments.py` (comment timestamp mining).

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

python SKILL_DIR/scripts/mine_comments.py mining/VIDEO_ID.info.json
```

`mine_comments.py` is bundled at `scripts/mine_comments.py` in this skill folder.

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
python SKILL_DIR/scripts/clipforge.py transcribe source/VIDEO_ID.mp4 --model medium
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
python SKILL_DIR/scripts/clipforge.py render source/VIDEO_ID.mp4 clips.json --out out/ \
  [--music music/bed.mp3 --music-vol 0.10]
```

Full source: `scripts/clipforge.py` (in this skill folder). Run it from there:
`python SKILL_DIR/scripts/clipforge.py ...`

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



==================================================
# SKILL: openmontage
==================================================

---
name: openmontage
description: Run OpenMontage, the open-source agentic video production system (pipelines for explainers, product ads, talking-head, shorts, cinematic, reference-video remakes). Use only when the user names OpenMontage or asks for one of its pipelines; normal edits go to edit-video / make-video.
---
# OpenMontage (runs from the clone)
Engine: `F:\video-editor\repos\pdf-skills\OpenMontageInc_OpenMontage` (AGPL-3.0: fine for making videos; don't ship or host its code as your own product).
1. Dot-source `F:\video-editor\tools\f-drive-env.ps1`, then work with that folder as cwd.
2. Read its `AGENT_GUIDE.md`, pick the pipeline in `pipeline_defs/`, and follow its stage skills (`skills/`, `.agents/skills/`).
3. Python: `F:\video-editor\repos\pdf-skills\.venv\Scripts\python.exe` wherever it says `python`. Never install into the main `.venv`.
4. This laptop has no NVIDIA GPU: use stock, Remotion, HyperFrames and cloud tools, not the local GPU models.
5. Ask in chat before any paid API call, upload or publish. The user adds API keys to `.env` themselves.
6. Keep the project's human review stop; copy finals to `F:\video-editor\output`.



==================================================
# SKILL: linkedin-carousel
==================================================

---
name: linkedin-carousel
description: Turn a finished AI video project (UGC ad, mascot ad, AI film) into a thumb-stopping, visual-first LinkedIn carousel (PDF, 1080x1350) for Hafiz Afaq Nasir's personal brand "I make tailored AI content for brands" - positioning, out-of-box concept, hook, story arc, slides built from real project frames and cutouts, HTML render, QC, caption and posting kit. Use when the user asks for a LinkedIn carousel, a case-study post, or "is video ka carousel banao".
---

# LinkedIn carousel (personal brand)

Owner: Hafiz Afaq Nasir, linkedin.com/in/hafizafaqnasir. Banner line: **"I make tailored AI content for brands."**
Reply in Roman Urdu; slide text and caption in English.

## 1. Positioning (lock before any slide)
- **Who:** an AI content director who turns a brand's *real* product into ads, mascots, UGC and films without a shoot.
- **Promise:** your real product, your exact label, cinema-level craft, made from photos.
- **Proof style:** show the work and the problem solved. Never claim numbers that were not measured (views, sales, hours, cost) unless the user gives them.
- **Enemy:** "AI slop": melted labels, drifting faces, plastic look. Every carousel shows one real failure and how it was beaten. That is the trust engine.
- **Audience:** founders, brand and marketing managers, agencies, reading on a phone, about 2 seconds per slide.
- Pillars: case study, the fix for one AI failure, before/after, my workflow, tool battle, one shot behind the scenes.

## 2. Concept first (the out-of-box pass)
Before slides, write 3 concepts and pick one. Kill the default ("Here's my workflow, 10 steps").
Lenses that work: **the product narrates its own story** (first person, speech bubbles), a **police lineup** of failed AI versions, a **film strip** of the clips, **exploded layers** in 3D perspective, **breaking the frame** (a cutout bursting out of a phone or past the slide edge), a **tool battle scorecard**, a **"wanted" poster** for the bug.
The concept must be ownable by this project and readable without the caption.

## 3. Visual brand system
| Token | Value |
|---|---|
| Canvas | 1080 x 1350 (4:5); keep text 60 px from the edges; nothing but the swipe cue in the bottom 110 px |
| Background | `#0b0b0b` near-black with 4-5% film grain |
| Type | Poppins 600-800 headlines (Century Gothic Bold fallback), Poppins 400 body; 3-9 word headlines, one subline max |
| Highlight | ONE per slide: white box, red `#e3120b` Archivo Black (Arial Black fallback), 3 px dark-red hard shadow, exactly like the banner |
| Accent | red `#e3120b` only: stamps, arrows, dashed guides, step numbers; grey `#8a8a8a` labels |
| Images | real frames, real failures, transparent cutouts of the hero; at least 60-70% of the slide is visual |
| Counter | `03/09` top right; swipe cue bottom right on all but the last slide |
| Never | stock photos, emoji, invented results, more than one red box, paragraphs |

## 4. Hook library (cover)
1. Pattern break with the hero: "This bottle talks." / "None of these people exist."
2. Impossible input -> output: "1 product photo. A 30-sec ad."
3. The failure: "AI kept rewriting this label."
4. Contrarian rule: "I never let AI draw the product."
5. First person from the product: "Hi. I'm a bottle. I just got my first ad."
Cover = one huge real visual + hook + highlight + swipe cue; it must work as a feed thumbnail.

## 5. Story arc (8-10 slides)
Hook -> the brief / raw input -> the failure (most saved slide) -> the turn (one rule) -> 2-4 process slides, one visual idea each -> the detail nobody sees (before/after) -> result (phones) -> CTA (profile photo, banner line, one action like `DM me "BOTTLE"`).
Every slide ends with a reason to swipe; slide 3 or 4 is a cliffhanger.

## 6. Workflow
1. **Proof:** pull real frames with ffmpeg into `work/carousel_<job>/assets/`; keep failed generations (they are content); make transparent cutouts of the hero when a matte exists (`work/super_albumin/matte/cut.py` style).
2. **Facts sheet:** only verified facts (length, clip count, tools). No invented metrics.
3. **Rights:** the client's brand on LinkedIn needs the client's OK; tell the user before posting.
4. **Plan table:** slide, concept device, visual, headline, highlight word.
5. **Build:** one `carousel.html` (each slide a `section.slide` 1080x1350, Google Fonts Poppins + Archivo Black, wait for `document.fonts.ready`) and `render.mjs` (Puppeteer from `studio/node_modules`, caches on F:) -> `slides/NN.png`; join PNGs into the PDF with PIL. Optional PIL helpers: `scripts/carousel_kit.py`.
6. **QC:** contact sheet at 360 px wide (phone feed size): headline readable, one focal point, one red box, nothing in the outer 60 px, no spelling errors, every claim true, AI disclosed.
7. **Posting kit** `post.md`: PDF name with keywords, document title, caption, first comment. Never post for the user.

## 7. Caption pattern
```
<hook, 1 line, matches the cover>

<the brief, 1 line>
<the failure, 1 line>
<the turn, 1 line>

<the lesson>

<CTA: DM me "BOTTLE" / comment "workflow">
#AIvideo #AIads #ProductMarketing #GoogleFlow #PersonalBranding
```
Unicode bold on at most 2 lines, never on search keywords.

## 8. Failure map
| Problem | Fix |
|---|---|
| Looks like a blog post | cut text to the headline, image 60%+ |
| Thumbnail unreadable | headline >= 74 px, max 2 lines |
| Every slide looks the same | alternate devices: full-bleed, lineup, layers, strip, split, phones |
| Fake-looking proof | only real frames and real failures |
| Fonts fell back | check `render.mjs` log "fonts loaded"; needs internet for Google Fonts |



==================================================
# SKILL: dlh-kids-rhymes-production
==================================================

---
name: "dlh-kids-rhymes-production"
description: "End-to-end production of DLH Kids Rhymes videos (ages 0-5, ABCD and counting, 3D cartoon, Afrobeat): locked characters, asset prompts, song, Google Flow shots, QC and full edit. Use for any DLH rhyme video."
---

# DLH Kids Rhymes: Full Production Playbook

This is the complete, tested workflow from the first rhyme video, "ABC Jump & Sing (A to M)". Read `dlh-client-brief` first. Work **one step at a time**: give one prompt, wait for the user's result, QC it, then give the next. Talk in Roman Urdu; write prompts in English.

---

## 0. Series status

- **Episode 1 (done, v2 delivered):** ABC Jump & Sing, letters **A to M**, 2:15 (3.5 s banner intro + 2:11.6 song). Remaining: replace the M placeholder with a real S17 shot, and check the "brr" line in the song at about 1:16.
- **Episode 2 (next):** **N to Z**, same characters, set, structure and edit system. The end card already teases "Next time: N to Z!".
- **Later:** 1-2-3 counting rhymes, using the same kids and playroom.

Why A–M and not A–Z in one video: toddlers need about 5 seconds per letter. 26 letters would not fit 2 minutes with an intro, chorus and end card, and the series split doubles episodes.

## 1. Locked assets (never regenerate; reuse these files)

All images are 16:9 on a plain mid-gray background, in an original 3D animated children's feature-film style.

| File | What |
|---|---|
| `Kofi_Headshot.png`, `Kofi_Sheet_Full.png`, `Kofi_Sheet.png` (headless) | Kofi |
| `Amara_Headshot.png`, `Amara_Sheet_Full.png`, `Amara_Sheet.png` | Amara |
| `Leo_Headshot.png`, `Leo_Sheet_Full.png`, `Leo_Sheet.png` | Leo |
| `Kids_Lineup.png` | All three, heights locked (Leo was shrunk to about 75% in post) |
| `Playroom_34View.png` (book-cover text blurred out), `Playroom_Reverse.png` | The set |
| `S02_Frame.png`, `S03a_Frame.png` | Real frames from approved clips, all eyes open; best room and lighting references for video |
| `DLH_KidsTV_Banner_ABC.png` | 16:9 thumbnail and intro banner |
| `gfx/logo.png` | Client logo cut into a circular sticker |

### Character bible (paste word for word)
- **KOFI (always LEFT in group shots):** 5-year-old boy, about 108 cm, warm light-brown skin, round friendly face, short tight curly dark-brown hair, big warm dark-brown eyes, sunny-yellow **SHORT** overalls (legs end above the knees, rolled cuffs, two round buttons on the straps, front bib pocket), red-and-white striped short-sleeve t-shirt, **white ankle socks**, white sneakers with red laces. He is the hero.
- **LEO (always CENTER):** 2-year-old toddler, about 86 cm, clearly the smallest (his head reaches the others' chins or noses), fair skin with rosy cheeks, very round baby face, wavy light-blond hair with a **curl on the forehead**, big round light-blue eyes, two tiny front teeth, bright orange t-shirt, navy shorts, navy velcro sneakers with orange accents.
- **AMARA (always RIGHT):** 5-year-old girl, same height as Kofi, warm deep-brown skin, two round fluffy black **afro-puff buns, each with TWO small lime-green ball bobbles**, baby hairs, big dark-brown eyes with long lashes, purple short-sleeve dress with a white Peter Pan collar, lime-green leggings, purple sneakers.
- **Playroom:** cream walls, two large windows with white sheer curtains on the **left**, **rainbow-arch bookshelf** (purple, yellow, lime, sky blue) as the anchor, round pastel play mat (sky blue, pink, yellow rings), **purple** bean bag, wooden toy box on wheels, basket of soft balls. Soft morning daylight **only from the left windows**.

### Global style prefix (start every image prompt with this)
```
GLOBAL STYLE: Original 3D animated children's feature-film style, soft rounded shapes, chubby child proportions, big expressive eyes with bright catchlights, soft subsurface skin, fine fabric texture, bright cheerful palette (60% warm cream and soft pastels, 30% sunny yellow and purple, 10% lime-green accent), soft even daylight, gentle soft shadows, clean and friendly, safe and warm mood.
```

## 2. Asset creation order (for any new character, set or prop)

1. Style prefix.
2. Headshot: face only, gray background, 16:9, one face, full head with space above the hair.
3. Full sheet: front, 3/4 and profile, gray background. Attach the headshot as identity reference and an existing sheet as layout and scale reference.
4. Headless sheet: erase heads (and hair puffs) with an edit prompt, or with gray boxes in Canva/PIL (safer, because nothing else changes).
5. Lineup to lock heights. Fix heights in post if the model makes them equal.
6. Location: 3/4 angle, empty, anchor object, open floor space, **no text** (blur any book titles), light from one side.
7. Reverse view of the location.
8. Props: only if needed. Objects like apple and ball are added as edit graphics, not AI props.

For a stylized new kid, attach `Kofi_Headshot.png` as a **style reference only** and write: "Use the uploaded image ONLY as a style reference... Create a completely different character with her own face."

## 3. Song (Suno) — make it before any video

Cuts follow the song, so the song comes first.

### Structure that works (about 2:10 at 92–94 BPM)
Intro (soft, kalimba) → Chorus → Verse 1 (6 letters) → Chorus → Verse 2 (7 letters) → Dance break (instrumental) → Outro.

- **Each letter gets TWO lines**, and the second line is the action the kid performs. One line per letter made the song 1:19 and far too fast.
- Phonics must be correct: use short-vowel words (I = **Igloo**, not Ice cream; U = Umbrella; O = Octopus).
- **Chorus:** "Jump up high and touch the sky, / A, B, C, we say hi! / Clap, clap, turn around, / Letters make a happy sound!"
- **Outro:** "A to M, hooray, hooray! / More letters next time, let's play!"

**Style of Music:**
```
children's nursery rhyme, slow mellow Afrobeat, 92 BPM, unhurried relaxed groove, warm kalimba and marimba, soft shakers, gentle talking drum, round warm bass, cheerful kids choir echoes, clear friendly young female lead vocal, slow clear diction with small pauses between lines, simple sing-along melody, bright and happy, clean mix
```
Use custom mode and generate 4–6 versions. Choose one that is 1:50–2:10 long. Download as WAV and check every line (transcribe it). Fix bad lines with **Replace Section**, not a full regenerate. Paid plan only.

After that: master to -14 LUFS (`loudnorm=I=-14:TP=-1.5`), measure the tempo (episode 1: 93.96 BPM, beat 0.6385 s, so one letter = 8 beats = 5.11 s), and map every line's start time.

## 4. Shot plan (letter video)

| Slot | Shot |
|---|---|
| Intro | S01 empty playroom push-in → S02 kids run in from the right and wave |
| Chorus | S03a crouch, jump, arms to the sky, wave → S03b two claps, one slow turn in place, ta-da |
| Letters | One shot per letter; rotate Kofi solo / Amara solo / Leo solo / group |
| Chorus 2 | Overhead shot (the camera looks down, the mat becomes a target, kids reach up to the lens) + reuse S03b |
| Dance break | Montage, 4 beats per cut, of the best unused moments |
| Outro | Ta-da + waves |

**Letter actions used in episode 1 (mime only, hands empty):** A Kofi picks an apple from above · B trio bounce an invisible ball · C Amara cat ears + paws + meow · D Leo duck waddle · E trio curl into eggs, peek, POP jump · F Kofi fish hands + fish face · G Amara counts 3 grapes on her fingers · H Leo taps his head, salute · I trio shiver "brr" + group hug · J Kofi holds a pretend cup, cheers, thumbs-up · K Amara runs on the spot holding a kite string · L Kofi ROAR + Leo tiny "rawr" · M trio point up at the moon.

**Layout rule (keeps space for graphics):** Kofi solo = LEFT third, graphics on the right. Amara solo = RIGHT third (she drifts to the centre, so push hard), graphics on the left. Leo solo = LEFT third. Group = wide shot with kids small in the lower half, graphics across the top.

## 5. Google Flow: Ingredients to Video (the user's chosen mode)

- Max **3 ingredients**. Group shots: `S03a_Frame.png` + `Kids_Lineup.png` + `Kofi_Sheet_Full.png` (the last one locks Kofi's SHORT overalls; without it the model gave him long trousers). Solo: frame + headshot + full sheet. Two-kid shot: frame + both full sheets (leave out the lineup or the third kid appears).
- Use the newest Veo model (Quality or Omni), 8 s, 16:9, 3 takes.
- In every prompt: reference roles first ("Image 1 is…"), then the shot (size, lens, camera height, movement), then the frame position for the kid and where empty space must stay, then a second-by-second action timeline, then the character block, then lighting (left windows), mood, motion, and **Audio: no music, no singing; only [footsteps, giggles, meow…]**.
- In the negatives always include: real objects for the mimed thing, text/letters/logo, swapped positions, outfit changes, long trousers on Kofi, Leo as tall as the others, beige bean bag, extra fingers, sliding feet, music, cuts.

### Safety-filter rules (Google blocks some kids prompts)
A solo-girl prompt with eating, mouth, cheeks bulging, "mmm" and body framing was blocked. So for solo shots:
- Call them "a friendly cartoon character" in "a cheerful 3D animated cartoon scene in the style of a preschool educational show".
- No eating or drinking to the mouth, no lips or mouth detail, no body descriptions, no age plus body framing. Use "full shot".
- Turn eating into showing: count the grapes, "cheers" a pretend cup, thumbs-up.
- If it is still blocked: drop the third ingredient, or give the action to another kid.

## 6. QC every take (contact sheet at 2 fps, check before accepting)

- Face matches the headshot; outfit matches the bible (Kofi's shorts and socks!).
- Positions: Kofi left, Leo centre, Amara right; Leo smallest.
- No real props (apple, grapes, cup, hat). A kite string turned out to be useful, so keep good accidents.
- Graphic space stays empty; the bean bag is purple; no new furniture.
- Hands and fingers; feet don't slide; no slow-motion floating.
- Pull a reference frame with **all eyes open** from approved clips for the next shots.
- Accept partial clips: use only the clean seconds (for example, S11 3.0–8.0 s avoided a real grape).

## 7. Edit system (built in Python + ffmpeg; repeat for every episode)

1. **Timeline:** snap every cut to the beat grid, one letter = 8 beats. Use exact frame counts at 24 fps, so the whole video is frame-accurate to the song.
2. **Letter graphics:** sticker style in Fredoka 700 with a white outline, soft shadow and top gloss.
   - Big "Aa" pops at letter onset minus 0.12 s with an easeOutBack overshoot.
   - The object (Noto emoji SVG rendered with cairosvg, white halo) pops 1.25 s later, with the word ("Apple", first letter coloured) just after it.
   - Everything bobs on the beat and scales out 0.25 s before the cut.
   - Palette cycles purple, orange, sky blue, pink, lime, yellow.
   - Positions: solo-left kid → graphics stacked on the right (x 1390); solo-right → on the left (x 530); group → across the top (letter x 440, object x 960, word x 1650, y 150–165), clear of the corner logo.
3. **Special moves:** the ball bounces each 2 beats beside the kids; the egg wobbles, cracks (SFX) and vanishes on the kids' POP; snow falls for the igloo; stars twinkle for the moon; the kite sways on the clip's string; the juice box sits in Kofi's cupped hands.
4. **Dance break:** A–M recap letters pop one every 2 beats along the bottom, building the alphabet.
5. **Outro:** "Hooray!" sticker.
6. **End card:** blurred playroom with a lavender gradient and white rounded panel; logo, tagline, website, phone, email, "Next time: N to Z!", sparkles, ding.
7. **Intro:** a 3.5 s banner (opens from white, slow push), then a zoom-through into the kids with blur, crossfading into the first frame of S01 so it merges with no jump. Song starts after the intro.
8. **Corner logo:** top-left, about 160 px, white ring, fades in 0.5 s after the intro, hidden on the end card.
9. **Sound design:** song at full level; clip audio bed at 0.2–0.55 (giggles, meow, quack, roar; lower the roar a bit); synthesized original SFX (pop on letter, sparkle on object, thump per ball bounce, crack, boing, shimmer, ding, whoosh); limiter; final about -14 LUFS, true peak -1.5 dB.
10. **In-edit fixes:** CapCut "shake" or SFX when an action reads weakly (the shiver); move graphics instead of regenerating when kids fill the frame.

## 8. Banner and thumbnail (16:9)

Use the flyer content in the video's style. Left: wavy purple panel with logo, multicolour "DLH Kids TV", "Learn. Sing. Explore." and a yellow episode pill ("ABC Jump & Sing! Letters A to M"). Right: a real approved frame of the three kids waving in the playroom, with sparkles. Never use the flyer's real-child photos.

## 9. Lessons learned (don't repeat these)

- Song lyrics with one line per letter came out too short; always use two lines.
- Frames-to-Video end frames and Veo camera framing drift; Ingredients plus a real approved frame as Ingredient 1 holds the room best.
- Without the outfit sheet, Kofi's overalls became trousers.
- When the camera faces the window wall, the model invents new furniture; keep camera directions toward the rainbow wall.
- Reverse-angle shots flip screen positions and confuse toddlers; use an overhead shot for variety instead.
- Leaving the empty playroom out of the ingredients is fine once a real frame exists.


==================================================
# SKILL: dlh-classroom-series
==================================================

---
name: "dlh-classroom-series"
description: "DLH Virtual Classroom series (ages 5-13): fraction lessons Video 2 and Video 3, teacher and student characters, live-online-class format, curriculum mapping and storyboard rules. Use for any DLH classroom or lesson video."
---

# DLH Virtual Classroom Series

Read `dlh-client-brief` first. This series teaches one curriculum topic per 2-minute video for ages 5–13. The client loved the fractions storyboard ("beautiful… it fits the second part of what we want to do"). Work step by step with the user in Roman Urdu; prompts in English.

Full history lives in the claude.ai chat "Skill creator" (2–28 Oct 2026). Search it for exact prompts, sheets and storyboard files when needed.

---

## 1. Curriculum source

- Client file: **`DLH_2026_Detailed_Curriculum_Syllabus_For_Teachers.xlsx`**, sheet **`DETAILED_CLASS_SYLLABUS`**. Always pick the topic from this sheet, by grade, unit and weeks, and say which row you used in the message to the client (not on the storyboard pages).
- Done so far:
  - **Video 2:** Grade 3, Unit 5, "Fractions as Numbers". Title "What Is a Fraction?"
  - **Video 3:** Grade 3, Unit 6 (row 34, Weeks 21–24), "Fraction Equivalence/Comparison". Title "Which Fraction Is Bigger?"
- Pick next topics in a logical sequence (same grade, next unit), or as the client asks (for example, Grade 1–2 addition).

## 2. Video 2: "What Is a Fraction?" (done)

- **Format:** photorealistic teacher in an **empty** modern elementary classroom with a blank whiteboard. No students in frame.
- **Teacher:** friendly African-American woman in her early 30s, warm deep-brown skin, natural black curly hair in a neat low bun, gold studs, navy blazer, lavender blouse, lime-green lapel pin (brand colours). Named Ms. Ella in the storyboard doc. Check the chat for the final name, because later work calls the teacher Ms. Ada.
- **Locked refs:** R1 teacher sheet, R2 classroom plate B (teaching position, blank board), R3 classroom plate A (3/4 establishing), R4 props sheet, R5 DLH logo (edit only).
- **Built on** 24 scenes from 5 locked start frames (F1 wide, F2 medium at board, F3 MCU with right-side panel, F4 close-up, F5 pointing at board).
- **Lesson flow:** logo sting → hook ("Have you ever shared a pizza?") → whole pizza cut into 4 → 1/4 → denominator (bottom = how many equal parts) → numerator (top = how many we have) → number line 0, 1/4, 2/4, 3/4, 1 → practice (2/6) → teaser ("Which is bigger: 1/2 or 1/4?") → enrollment CTA.
- **Edit:** a 4K edit was done in Python: whiteboard tracked and fraction graphics composited behind the teacher's hand, face restoration (GFPGAN/CodeFormer) locked to the sheet, procedural sound mix, end card.
- **Promo:** a "Spot the AI" Facebook post in English and Roman Urdu.

## 3. Video 3: "Which Fraction Is Bigger?" (storyboard approved style)

- **Format:** a **live online class**, matching DLH's real Zoom classes. Teacher **Ms. Ada** teaches from her home studio; students **Zara, Tobi and Liam** join from their own homes (kitchen, dining table, living-room study corner, **never bedrooms**) on a laptop or tablet with pencil and paper. Each student has signature colours and home clothes; use their locked sheets from the chat.
- **Two kinds of shots:**
  1. **Screen shots:** a "DLH Live Class" gallery (teacher big, students in small tiles), raise-hand icon, screen-share graphics (pizzas, fraction strips).
  2. **Physical shots:** a student at home in front of the laptop, writing in a notebook, holding paper up to the camera.
- **Teaching hook:** a real misconception. Tobi says 1/4 is bigger "because 4 is bigger than 2". Ms. Ada turns it into the class's "aha": same pizza, more pieces, smaller pieces. Liam asks about 2/4 vs 1/2, which leads to equivalent fractions. Zara answers the final check (1/3 vs 1/6).
- **Storyboard (14 panels, about 2:05):** title → class gallery welcome → Ms. Ada with two paper pizzas → Tobi's wrong answer → class reacts → screen share 1/2 vs 1/4 → Liam "Ohhh!" → pencil writes 1/2 → everyone holds up 1/2 → fraction strips rule ("bigger bottom number, smaller piece") → Liam raises hand → 1/2 and 2/4 line up (equivalent) → Zara answers 1/3 → goodbye, tiles leave, CTA.
- Each home location has planted fraction details (pizza drawings on the fridge, a quarter-marked clock, fraction strips).

## 4. Rules that apply to every classroom video

- **AI never draws UI, text, numbers or answers.** Generate webcam views and laptop screens **empty**. The Zoom-style UI, fractions, number lines and paper answers are added in the edit, so they stay sharp and correct.
- **Characters are reused across the series:** the same teacher and the same three students. New wardrobe only when the setting changes. This builds a recognizable DLH world and saves credits.
- **Kids-policy safety:** no bedrooms; keep students in shared family spaces; use neutral, school-like actions.
- **Pedagogy:** one concept per video, built from a real misconception or question, with a student question driving the next step, a quick "show me" check, a teaser for the next topic, and the enrollment CTA.
- **Math check before delivery:** verify every number and statement against the grade standard.
- **Storyboards:** PNG pages, ultra-visual, minimal text, "For approval · rough visuals, not final frames". Put the curriculum row and reasoning in the message.
- **Length:** about 2:00 (2-minute pricing at $100). Earlier specs said 5 minutes; current agreement is 2 minutes.
- **Voices:** ElevenLabs (paid plan) with a fixed voice per character. Lip-sync on talking shots; music low under dialogue.
- **End card:** DLH logo, "Enrollment is now open!", website, phone, tagline. Small logo watermark in the top-left corner, same as the rhymes series.

## 5. Production workflow (per episode)

1. Pick the topic from the Excel syllabus and tell the user which row.
2. Script: 2 minutes, teacher, students, misconception, aha, check, teaser.
3. Storyboard PNG for the client, then wait for approval.
4. Reuse locked character and location sheets; make only new props or locations.
5. Start frames and clips (Ingredients or Frames in Google Flow), with QC as in `dlh-kids-rhymes-production` section 6.
6. Voices, then edit: UI and graphics in post, sound mix to -14 LUFS, end card.
7. Draft to the client, then 3–4 revision rounds.
