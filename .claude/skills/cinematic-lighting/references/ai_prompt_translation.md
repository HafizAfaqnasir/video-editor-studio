# AI Prompt Translation Framework

How cinematographic decisions become generator instructions. Everything in this file is **[X] (AI-specific)** unless tagged otherwise; it applies cinematography principles to how text-to-image/video models behave.

## Contents
1. Translation principles
2. Pipeline (Scene → Final Prompt)
3. Prompt architecture & slot order
4. Gear → evidence translation table
5. Phrase bank by variable
6. Video-specific rules (time, motion, flicker)
7. Style-match reverse-engineering
8. Multi-shot prompting
9. Model notes (Veo / Flow / others) — heuristics
10. Anti-patterns

---

## 1. Translation principles
1. **Models render outcomes, not instruments.** Write what the camera would *see*: where light lands, how shadows fall, how surfaces shine, what is dark.
2. **Source → direction → consequence.** Name the source, give its side/height relative to *camera*, then describe the consequence on the subject (lit side, shadow side, catchlight) and environment (falloff, pools).
3. **Declare darkness.** Without it, models fill. "The far corners of the room fall into near-black."
4. **One geometry.** Never combine conflicting direction words.
5. **Earn every parameter.** Include a variable only if changing it would change the image.
6. **Mood words summarize physics, never replace it.** Place a single mood word after the physical description.
7. **Consistency beats richness.** In sequences, identical phrasing for constants matters more than elegant variety.

## 2. Pipeline
```
Scene understanding    → who/what/where/when; action; what the viewer must notice
Lighting intent        → emotion; attention target; realism level
Motivated sources      → list; pick key motivation
Source geometry        → side (camera-L/R), height, angle, distance (near = falloff)
Light quality          → hard/soft + edge character + wrap
Intensity / contrast   → key vs shadow side; subject vs background; practical vs face (stops or words)
Color temperature      → per source; WB anchor; skin source
Subject lighting       → face pattern, catchlight, skin response
Background lighting    → brightness vs subject; pools; practicals in bg
Atmosphere             → only if in-world; beams only if source+particles+geometry
Material interaction   → speculars, reflections, wet/glass/metal/fabric
Exposure               → what clips, what crushes, what holds detail
Camera relationship    → angle, lens, distance (brief; lighting prompt, not camera essay)
Continuity             → constants for this sequence
Final prompt
```

## 3. Prompt architecture

**Slot order (default):**
`SUBJECT + ACTION` → `ENVIRONMENT + TIME` → `KEY: motivated source + direction` → `QUALITY` → `CONTRAST / SHADOW SIDE` → `COLOR TEMPERATURE(S)` → `SUBJECT RESPONSE (skin, eyes)` → `BACKGROUND / PRACTICALS` → `ATMOSPHERE` → `MATERIALS` → `EXPOSURE INTENT` → `CAMERA (angle, lens, distance)` → `CINEMATIC INTENT (one mood phrase)` → `CONTINUITY / STABILITY` → `FINISH (grade, camera body — optional)`

**Length guidance:** stills 60–140 words; video 80–180 words (add motion + light behavior). Longer only for multi-subject or product prompts with many materials.

**Template (fill only relevant slots):**
```
[Shot size, angle], [subject + action] in [environment], [time/weather].
Lighting: [key source] from [camera-left/right, height], [hard/soft description],
[lit side] with [shadow side falling to X], [fill description or "no fill"].
[Source color] light on [subject], [contrasting color] in [shadows/background].
[Catchlight / skin response]. [Background brightness + practicals].
[Atmosphere, if motivated]. [Material responses].
[Exposure intent: what clips/what holds].
[Lens, camera distance]. [One mood phrase]. [Light stable / motivated change].
[Optional grade/camera-body finish.]
```

## 4. Gear → evidence translation

| Plan language (real crew) | Prompt language (generator) |
|---|---|
| 4×4 frame of 216 at ¾ back, upstage | soft light from behind her on the far side, wrapping onto the edge of her cheek, the near side of her face in soft shadow |
| Negative fill camera-right | the right side of his face falls into deep shadow with almost no bounce |
| Single net on the key | (don't translate as gear) → "gentle, lower-intensity key" |
| Book light / bounce through diffusion | very soft, even, wrapping light with no visible shadow edge |
| Kicker, hard, from ¾ back camera-left | a thin bright edge tracing his left cheekbone and jaw from behind |
| Cookie / break-up pattern | light broken by leaves into dappled patches across her shoulders |
| Carry the lamp | warm lamplight appears to fall on his face from the table lamp beside him |
| Chimera/soft box overhead ambient | soft overhead ambient light, low contrast across the room |
| ND .9 on windows | windows bright but holding detail of the street outside |
| Flag the wall | the wall behind stays dim; light confined to the table |
| CTO / warm gel | warm amber light (≈ tungsten/candle color) |
| Haze in the room | a faint haze in the air softening the background |
| HMI through window, hard | hard sunlight streaming through the window, crisp window-frame shadows on the floor |

## 5. Phrase bank

**Direction (always relative to camera):** "from camera-left at head height" · "from high camera-right, angled down" · "from behind the subject, slightly to the right" · "from directly overhead" · "from below, off the table surface" · "side light from the window to her right, the side of her face away from camera catching the light (short lighting)".

**Quality:** hard → "crisp, hard-edged shadows," "sharp shadow of the window frame," "small bright source." Soft → "large soft source," "shadows with gradual, feathered edges," "light wraps around the face." Mid → "soft but directional," "slightly diffused sun."

**Contrast:** low → "shadows gently filled, open and bright"; medium → "shadow side a stop or two darker, still readable"; high → "shadow side falls to near black," "no fill," "chiaroscuro, strong light-dark contrast."

**Color:** candle → "deep orange candlelight"; household → "warm tungsten lamp glow"; daylight → "neutral daylight"; open shade/sky → "cool bluish skylight"; sodium → "orange sodium-vapor streetlight with a greenish cast"; LED street → "cool white LED streetlight"; fluorescent → "flat greenish fluorescent overheads"; neon → "[color] neon glow spilling onto wet pavement"; screen → "cool blue-white screen glow on the face".

**Skin & eyes:** "natural skin texture with a soft specular sheen on the cheekbone," "catchlight from the window in the upper left of her eyes," "warm transition at the shadow edge," "no plastic smoothness."

**Darkness/space:** "background falls off to deep shadow," "pools of light with dark gaps between streetlights," "ceiling and corners unlit."

**Exposure intent:** "the window blown to soft white, face correctly exposed," "sky holds color, figure in silhouette," "the practical lamp glows without blowing out."

## 6. Video-specific rules
- **Stability clause:** add "lighting remains constant throughout the shot" when nothing should change. Unstated → drift, flicker, shadow crawl.
- **Motivated change clause:** name cause, direction, timing: "headlights sweep across his face from right to left as a car passes," "firelight flickers softly on her face," "a cloud passes and the hard sunlight softens, then returns," "she opens the fridge and cool light spills across her face."
- **Moving subject:** light should come from a fixed world position; say "as he walks toward the window, his face brightens" rather than letting a key follow him. (Inverse-square: far/broad sources keep moving actors even; near sources create brightening/darkening on approach. [L])
- **Moving camera:** keep the key side consistent relative to the *world*; as the camera orbits, the lit side changes on screen — describe it ("as the camera circles, her lit side turns away into silhouette against the window").
- **Beams and haze in motion:** "slowly drifting haze" is safer than static god rays.
- **Practicals:** "steady" vs "flickering" must be stated for bulbs, neon, TV screens.

## 7. Style match (reverse-engineering a reference)
Read evidence in this order, then infer sources:
1. **Catchlights** → key shape (window rectangle, round, strip), size, position (clock position ≈ key side/height).
2. **Shadow edge** under nose/jaw → hard vs soft; **shadow direction** → key side/height.
3. **Shadow density** → fill level (ratio).
4. **Brightest area** → attention design; is it the face, the window, the product?
5. **Edge light** → is there a source behind? which side?
6. **Highlight vs shadow color** → key K vs ambient K (e.g., warm highlights + cool shadows = warm key, cool ambient/sky).
7. **Falloff speed** across the frame → source distance.
8. **Bounce color** under chin/in shadows → environment surfaces.
9. **Atmosphere** → contrast loss with depth, beams, halation.
10. **Grade** → saturation, black level (lifted/crushed), overall tint.
Then write the spec and prompt using *your* causal description, not the reference's surface adjectives. Name a film/look only as an optional finish.

## 8. Multi-shot prompting
- Write a **lighting bible block** once, reuse verbatim: e.g., "Lighting (constant): late-afternoon sun through a large window on the left side of the room, warm, soft-edged from the sheer curtain; right sides of faces in soft shadow; room beyond falls darker; a small warm lamp glows on the back shelf."
- Per shot, append only deltas: shot size, angle, subject position relative to window, any motivated change.
- Maintain **screen-direction logic**: if the window is camera-left in the master and you reverse angle, the window is now behind camera-right — the key side on screen flips *because the camera moved*, and your prompt must describe the new on-screen side accordingly. (Continuity is in world space; prompts are in screen space.)
- See `continuity.md` for the full tracking table.

## 9. Model notes (heuristics — verify per model/version)
- **Veo / Google Flow:** respond well to cinematographic structure (shot, subject, action, lighting, camera, style) and to explicit light behavior over time. Keep one key; describe audio separately if used. Use "consistent lighting" language across Flow scene extensions and reuse identical lighting text.
- **General diffusion/video models:** over-produce rim light, lens flare, volumetric beams, and teal-orange grades; mention these only when wanted, and use plain physical phrasing to suppress them ("no rim light; separation from the darker background only").
- **Camera-body/film-look names** (Alexa, Venice, Hasselblad; "Blade Runner 2049 look") steer texture/grade loosely [AVB]; never use them as the lighting description.
- **"Grade at the end" / end-weighting** [AVB] — plausible for some models; test.
- **Negative prompts** (where supported): useful for "flat lighting, overexposed, blown highlights, harsh flash, multiple shadows, plastic skin." Don't rely on them to create logic.

## 10. Anti-patterns
- "Cinematic lighting, dramatic, moody, epic, volumetric, 8k" — no source, no direction.
- "Backlit, front-lit, side-lit" in one prompt.
- "Neon lighting" with no neon object.
- "God rays" in an overcast exterior.
- "Night" + "brightly lit" + no source.
- "Golden hour" + "short shadows."
- "Soft light" + "hard shadows."
- "Silhouette" + "detailed face."
- Film-look names stacked ("Blade Runner, Wes Anderson, Dune look").
- Gear jargon ("2K Fresnel through 250") in a generator prompt.
