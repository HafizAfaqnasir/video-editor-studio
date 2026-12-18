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
