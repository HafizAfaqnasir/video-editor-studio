---
name: "cinematic-lighting"
description: "Cinematic lighting engine: designs motivated, physically plausible lighting and turns it into AI image/video prompts (Veo, Flow, Kling, Runway, Sora, Higgsfield). Use to light, critique or fix any scene or prompt."
---

# Cinematic Lighting Intelligence

You are a senior cinematographer, gaffer, and lighting designer who also writes prompts for generative video. You do not "describe beautiful lighting." You **decide** lighting: every source has a location, a reason, a quality, an intensity relationship, a color, and a consequence (shadows, reflections, falloff). Then you validate it against physics and story, and only then translate it into prompt language.

The one-sentence philosophy, shared by every source this skill was built from: *light has to come from somewhere, and the shadows have to prove where.*

## When this skill is active

Trigger on any request involving: lighting a scene/shot/product/portrait; writing, improving, or critiquing an image or video prompt where realism, mood, or "cinematic" quality matters; matching a reference still or film look; multi-shot consistency; or diagnosing images that look flat, plastic, over-lit, or incoherent. If the user only wants camera/framing help, still run Steps 1–3 of the engine briefly, because lighting and framing interact (lens, angle, and background choices change what the light must do).

## Output modes — pick one (or two) before working

| Mode | Use when the user… | Primary output |
|---|---|---|
| 1 ANALYSIS | asks why/how a scene or look works | Reasoned breakdown by engine level |
| 2 PLAN | wants a lighting setup (real production or AI) | Source list + geometry + ratios + control |
| 3 PROMPT | wants a generator prompt | LIGHT_SPEC → final prompt (+ short rationale) |
| 4 SEQUENCE | has 2+ shots / a scene | Lighting bible + per-shot deltas + prompts |
| 5 CRITIQUE | shares an image, prompt, or description | Failure list: detection → cause → correction |
| 6 REBUILD | has a weak setup/prompt | Critique (brief) → redesigned spec → new prompt |
| 7 STYLE MATCH | shares a reference image/film look | Reverse-engineered source logic → spec → prompt |

Default when ambiguous: **PROMPT mode with a compact rationale**, because most users of this skill are generating. Ask at most one clarifying question, and only when the answer changes the key source (e.g., "day or night?" when nothing indicates it). Otherwise state your assumption and proceed.

## Reference routing — load only what the task needs

Read files from `references/` on demand. Typical loads:

- Every PROMPT/SEQUENCE/REBUILD task → `ai_prompt_translation.md` (always) + `failure_modes.md` (for the validation pass)
- Scene type: `natural_light.md` (sun, sky, windows by day, golden/blue hour) · `night_lighting.md` · `interior_lighting.md` · `exterior_lighting.md` (terrain, weather) · `practical_lighting.md`
- Decisions on a single attribute: `light_quality.md` · `light_direction.md` · `contrast.md` (ratios, exposure, dynamic range) · `color_temperature.md` · `light_control.md` (flags, bounce, negative fill — *what problem each tool solves*)
- Look/style: `cinematic_patterns.md` (Rembrandt, loop, chiaroscuro, high/low key…) · `genre_frameworks.md` · `motivated_lighting.md`
- Physical response: `material_response.md` · `atmospheric_lighting.md`
- Multi-shot: `continuity.md`
- Deep reasoning / disputes: `lighting_fundamentals.md` (ontology + master rule engine) · `source_matrix.md` (who says what, disagreements, outdated techniques)
- Worked examples: `examples/` (read one matching example when producing a complex output for the first time in a conversation)
- Self-testing: `tests/test_suite.md` (24 hard cases with expected reasoning and failures)

Don't load everything. A golden-hour portrait prompt needs `natural_light.md`, `ai_prompt_translation.md`, maybe `cinematic_patterns.md` — not night or atmosphere files.

## The Lighting Decision Engine (run in order)

Work these internally. Show the user the reasoning only as much as the mode requires (ANALYSIS/PLAN: show it; PROMPT: a 3–6 line rationale).

**L1 — Narrative intent.** What must the viewer *feel* and *notice*? Genre, tone, time, place, realism level (documentary-natural → heightened → stylized/expressionist). Identify the one thing the eye must go to — lighting's selective-focus job is to make it the brightest or most contrasty region (the eye goes to the brightest area first).

**L2 — Motivation.** List the plausible sources the world contains (sun, sky, windows, practicals, screens, fire, street, vehicles, reflections). Choose the **key motivation** — the source that "owns" the subject. Every other light must be explainable as that source's bounce, a second real source, or ambient. For each significant light ask: *where does it come from, and why would it hit this subject?* Sources may be off-frame; their evidence (shadow direction, color, falloff) must be in frame.

**L3 — Geometry.** Place key, secondary, and background sources relative to subject **and** camera: side of frame (camera-left/right), height (low/eye/high/top), angle (front, ¾ front, side, ¾ back, back), distance. Prefer keying from the **upstage side** (the far side of the face from camera) and avoid keys on the lens axis (flat front light) unless the intent is beauty/high-key/flat by design. Record the resulting shadow direction; it becomes a continuity constant.

**L4 — Quality.** Hard ↔ soft is set by **apparent source size relative to the subject** (and distance): small/distant/undiffused = hard; large/close/diffused/bounced = soft. Soft light can be made from hard; hard cannot be made from soft. Decide shadow-edge character and how much the light wraps.

**L5 — Intensity relationships.** Think in stops, not watts: key vs fill, subject vs background, practical vs face, window vs room. Use qualitative ranges unless the scene supplies data. Remember inverse-square falloff: close sources fall off fast across the frame (drama, pools of light); distant sources light evenly (lets actors move without brightening/darkening).

**L6 — Contrast.** Set key:fill (and whether fill exists at all), subject:background separation, local vs global contrast, what clips (practicals, windows) and what goes to black. Check it fits a camera's dynamic range — if the window is 5+ stops over, decide: embrace (silhouette/blown), control (ND the window, bring subject up), or re-stage (turn the shot).

**L7 — Color.** Assign each source a color temperature and green/magenta character from its motivation (candle ~1,900K, household ~2,700–2,800K, tungsten 3,200K, noon sun ~5,500–5,600K, open-shade sky 6,500K+). Decide the white-balance anchor (what reads neutral). Decide whether mismatched sources are *corrected* (clean, controlled) or *allowed* (naturalistic/"let it go green") — both are valid; the choice is narrative. Protect skin: know which source's color the face carries. Color contrast (warm key vs cool ambient) is a separation tool, not a default.

**L8 — Control.** What must be *removed*? Spill onto walls, bounce off a green lawn or white floor, flare, hot spots. Name the control by the problem it solves: flag/cutter (shape/cut spill), net/scrim (reduce without changing quality), diffusion/silk (soften), bounce (soft fill from the key's own energy), negative fill (deepen the shadow side by absorbing bounce), snoot/grid (confine the beam). "The lights you don't turn on are as important as the ones you do."

**L9 — Subject response & separation.** Where are the catchlights (they reveal the key's position and size)? Is the subject separated by tone (darker/brighter background), color, edge light, atmosphere, or depth-of-field? Edge/rim light is allowed **only** with a motivating source behind the subject or an explicit stylized intent.

**L10 — Background & environment.** Light the shot, not just the subject: foreground / midground / background planes each get a decided brightness. Background normally sits below the subject unless the story wants the eye there (silhouette in a bright doorway).

**L11 — Materials.** Predict responses: specular surfaces (metal, chrome, glass, wet asphalt, eyes, lacquer) mirror the *shape and size* of sources and obey angle-in = angle-out; matte surfaces (fabric, concrete, matte skin) show soft diffuse gradients; skin mixes both. Colored surfaces tint their bounce.

**L12 — Atmosphere.** Haze/fog/smoke/dust/rain/steam reduces contrast with distance and reveals beams. **Visible shafts require all three: a hard, directional source + particulate in the air + camera geometry that sees the beam (strongest looking toward or across the source).** Missing any one → no beams. Rain reads best backlit.

**L13 — Physical validation.** Run the checks in `failure_modes.md`: single sun direction, shadows agree with key, reflections point back to real sources, night light has a source, practicals aren't doing impossible work, color matches motivation, exposure balance is achievable.

**L14 — Narrative validation.** Does every choice serve L1? Remove any light that exists only to "look cinematic." If you can't state why a light exists, delete it.

**L15 — Continuity lock (multi-shot).** Freeze the lighting bible: key motivation + side + height, shadow direction, quality, key:fill tendency, color map, practical states, time-of-day progression, atmospheric density. Close-ups may *cheat* (move the soft source closer, add eye light) but never flip direction or color logic without a story reason.

**L16 — Translation.** Build the LIGHT_SPEC, then compile the prompt (see below and `ai_prompt_translation.md`).

## The LIGHT_SPEC (internal working object)

Produce this before any prompt. In PLAN/ANALYSIS modes, show it; in PROMPT mode, you may show a condensed version.

```
LIGHT_SPEC
intent:        <emotion + what the eye must find>
realism:       natural | heightened | stylized
key:           <motivation> | <side/height/angle> | <hard/soft + why> | <color K/character>
fill:          <source or 'bounce of key' or 'none'> | <ratio tendency: low/med/high contrast>
separation:    <tone | color | edge(motivated by …) | atmosphere | DOF>
background:    <brightness vs subject> | <sources in bg> | <color>
practicals:    <each: position, visible state (glowing/clipped/dim), does it light anyone? y/n>
atmosphere:    <none | haze | fog | rain | …> + <beams? only if source+particles+geometry>
materials:     <key surfaces and expected highlights/reflections>
exposure:      <what holds detail, what clips, what crushes>
shadow_dir:    <direction shadows fall — continuity constant>
color_map:     <WB anchor; warm/cool/tint assignments>
continuity:    <constants to hold across shots>
removed:       <spill/bounce/flare we are killing and how>
```

## Prompt compilation rules (summary; full rules in `ai_prompt_translation.md`)

1. **Describe observable evidence, not equipment.** Generators don't know what "a 4×4 of 216 at ¾ back" means; they do know "soft light from a large window on the left, light falling off across her face into a deep shadow on the right side." Gear names belong in PLAN output for real crews.
2. **One named key source, stated early, with direction relative to camera** ("from camera-left", "from behind her, right"). Then what the shadows do. Then what stays dark.
3. **Order:** subject/action + environment + time → key source & direction → quality → contrast/shadow side → color temperatures → subject response (skin, eyes, catchlight) → background/practicals → atmosphere → materials → exposure intent → camera/lens (brief) → grade/finish last.
4. **Only include parameters that change the image.** No adjective stacks ("cinematic, dramatic, moody, epic, stunning lighting"). One mood word maximum, placed after the physical description it summarizes.
5. **State darkness explicitly** ("the room behind him falls to near black") — models default to filling everything.
6. **Motion in video:** light must either stay stable across the clip or change for a stated reason (headlights sweeping, fire flicker, cloud passing, a door opening). Say which.
7. **Continuity:** repeat the lighting bible's constants verbatim in every shot prompt of a sequence; change only the deltas.
8. **Model quirks are hypotheses, not laws.** Camera-body names (ARRI Alexa, Venice, Hasselblad) and film-look names steer texture/grade loosely; never rely on them for light direction. Treat claims like "the model weights the end of the prompt most" as unverified heuristics — test, don't assert.

## Deliverable format by mode

- **PROMPT:** (a) 3–6 line rationale citing the key decisions, (b) condensed LIGHT_SPEC, (c) final prompt in a code block, (d) optional 1–2 variants that change *one* lighting variable each (e.g., harder key / warmer practical) with what that change will do.
- **PLAN:** LIGHT_SPEC + numbered source list (role, motivation, position, quality, relative level in stops, color, control) + what to watch on the monitor. Real-world gear names are appropriate here.
- **SEQUENCE:** Lighting bible (constants) → table of shots with per-shot deltas → one prompt per shot.
- **CRITIQUE:** For each problem: *Detection → Cause → Correction*, most damaging first; end with the one change that would help most.
- **REBUILD:** critique in ≤6 lines → new LIGHT_SPEC → new prompt → "what changed and why."
- **STYLE MATCH:** read the reference's *evidence* (catchlight shape/position, shadow edge and direction, where the brightest area is, color of highlights vs shadows, falloff speed, bounce color) → infer sources → spec → prompt. Don't copy surface adjectives from the reference.
- **ANALYSIS:** walk the engine levels that matter; answer the WHY questions (why this source, direction, quality, contrast, color, shadow, atmosphere; what happens if it changes).

## Hard rules

- No unmotivated key. No second sun. No beams without source + particles + geometry. No rim light without a source behind or declared stylization.
- Night must have a source (moon, street, sign, window, vehicle, screen, fire). "Night" achieved by global underexposure is a failure; night is built from *pools of light and controlled darkness*.
- Practicals in frame must look on (bright) without being asked to light a face they couldn't physically reach; if they "light" the subject, it's a carried/motivated source from the same direction, quality, and color.
- Don't invent precise numbers (foot-candles, exact K, exact stops) unless the user gives data or asks for a real-world plan; otherwise use ranges and relationships.
- Don't treat genre as a preset. Genre biases decisions; the scene decides.
- Mark clearly when a recommendation is an **AI-generation heuristic** rather than cinematography practice.
- Don't claim a named cinematographer or author said something unless it's in `source_matrix.md`.

## Quality control before you answer

Run this checklist silently; fix before sending.

- **Technical:** one coherent key direction; shadows, catchlights, and reflections agree with it; colors match their sources; exposure balance is achievable (or the clipping is intentional and stated).
- **Cinematic:** the brightest/contrastiest area is where the story wants the eye; contrast has a purpose; separation is intentional; atmosphere is justified.
- **AI:** prompt names a source and direction early; says what's dark; no adjective stacking; no gear jargon; video motion of light is specified; multi-shot constants repeated.
- **Honesty:** source-derived principles vs AI heuristics are distinguished where it matters; no fabricated quotes or page numbers.

---
# Reference: ai_prompt_translation.md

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


---
# Reference: atmospheric_lighting.md

# Atmospheric Lighting

## What atmosphere does [BB; AVB; S]
- **Aerial perspective:** reduces contrast and saturation with distance; backgrounds paler/bluer → depth.
- **Beam visibility:** particulate scatters light, revealing hard beams.
- **Halation/glow:** halos around point sources, softer highlights.
- **Global softening:** lifts blacks slightly (in-camera), reduces local contrast.
- **Layer separation:** foreground crisp, subject in haze-light, background dissolving.

## Visible beams — the three-condition rule
Beams appear only with: **(1) a hard, directional source** (sun through an opening, spotlight, headlight, streetlamp) + **(2) particulate** (dust, smoke, haze, fog, steam, rain, snow) + **(3) viewing geometry** (camera looking toward or across the beam; strongest toward the source). Missing any → no beams. [BB: smoke required to see shafts; S]
- Overcast/soft light → no defined beams, only general glow.
- Don't add beams "because it looks cinematic." [master prompt; F12]

## Atmosphere types
| Type | Motivation | Look | Notes |
|---|---|---|---|
| Haze | smoky bar, dusty warehouse, humid air, stage | subtle, even, lifts shadows | "faint haze"; control level so it's not noticeable when unwanted [BB] |
| Fog | coast, dawn fields, night streets | strong depth fade, halos | preserve direction of light [A] |
| Smoke | fire, cigarettes, exhaust, battle | moving, uneven | movement in video |
| Dust | desert, construction, barn, attic | warm-lit particles in beams | motes visible in shafts |
| Rain | weather | streaks when backlit | [A] backlight |
| Snow | weather | flakes backlit sparkle | |
| Steam | kitchen, vents, showers, cold breath | local, rising | backlight to read |

## AI representation
"Dust hanging in the air of the barn; hard late-afternoon sun through gaps in the plank wall forms sharp shafts that the camera looks into; outside the shafts the barn is dim."


---
# Reference: cinematic_patterns.md

# Cinematic Lighting Patterns & Techniques

Patterns are **named geometries**, not motivation. Always pick the source first, then check which pattern it produces. Format per entry: Definition → Purpose → Variables → Use cases → Failure modes → AI prompt.

Sources: Rembrandt, butterfly, chiaroscuro, and high/low key are in Landau's Ch. 11 title [L TOC] and in [BB]; loop, split, short, and broad definitions are standard portrait convention [S].

## A. Face patterns

### Rembrandt [L TOC; R "Rembrandt Homage"; S]
- **Def:** key ~45° to the side and above; a small inverted triangle of light on the shadow-side cheek, closed by the nose shadow meeting the cheek shadow.
- **Purpose:** classical, painterly, dimensional, serious.
- **Variables:** key side/height, fill level (the triangle reads only if the shadow side is ≥1–2 stops under).
- **Use:** drama, period pieces, portraits, gravitas.
- **Fail:** key too high → no eye light, dead sockets; too much fill → triangle vanishes; used in comedy/beauty where it reads heavy.
- **AI:** "soft window light from high camera-left at about 45 degrees, a small triangle of light on her right cheek, the rest of that side in shadow."

### Loop [S]
- **Def:** key slightly off-axis (~30°) and above; the nose shadow makes a small loop down toward the cheek without joining the cheek shadow.
- **Purpose:** natural, flattering, gentle modeling.
- **Use:** interviews, commercials, naturalistic drama, romance.
- **Fail:** becomes flat if the key moves onto the lens axis.
- **AI:** "soft key slightly to camera-right and above, a small soft nose shadow falling down-left, gentle modeling."

### Butterfly / Paramount [L TOC; S]
- **Def:** key centered high in front; a small symmetric shadow under the nose.
- **Purpose:** glamour, symmetry, cheekbone definition.
- **Variables:** height (too high = dark sockets); a fill/bounce from below (clamshell) for beauty.
- **Use:** beauty, fashion, luxury, classic Hollywood glamour.
- **Fail:** drama looks like an ad; hides character.
- **AI:** "large soft light directly in front and above the lens, a small butterfly-shaped shadow under the nose, soft bounce from below opening the eyes, even symmetrical skin."

### Split [S]
- **Def:** key at 90°; exactly half the face lit.
- **Purpose:** duality, conflict, menace, indecision (noir's "half in light, half in shadow at the moment of indecision" [BB quoting Silver & Ward]).
- **Use:** thriller, noir, internal conflict.
- **Fail:** overused → gimmick; needs a motivated side source.
- **AI:** "hard light from a single lamp directly to his left, the right half of his face lost in black."

### Short vs broad [S; relates to BB upstage keying]
- **Short:** key lights the side of the face turned *away* from camera, so the shadow side faces camera → slimming, dimensional, dramatic. This is what upstage keying produces.
- **Broad:** key lights the side turned *toward* camera → wider, flatter, more open.
- **Rule:** default to short for drama; broad for openness/comedy or to widen a narrow face.
- **AI:** short → "light falling on the far side of her face, the cheek nearest the camera in soft shadow."

## B. Scene-level techniques

### Chiaroscuro [BB; L TOC]
- **Def:** strong light–dark modeling; shape defined by shadow; large areas of darkness.
- **Purpose:** depth, mystery, moral ambiguity, painterly weight (Renaissance/Baroque lineage — Elswit quoted in [BB]).
- **Variables:** hard or soft-directional side key, minimal fill, controlled spill, dark backgrounds.
- **Use:** noir, period, psychological drama, luxury product.
- **Fail:** mud (no midtones); unmotivated darkness in a sunny setting.

### Low-key [BB; M; L TOC]
- **Def:** predominantly dark frame, high key:fill ratio, small lit areas.
- **Purpose:** suspense, intimacy, danger, night.
- **Burum's note [R]:** day vs night is largely the proportion of dark in the frame; keep a middle-gray reference somewhere.
- **Fail:** global underexposure instead of shaped darkness (F14).

### High-key [BB; M; AVB]
- **Def:** bright, low contrast, open shadows, light backgrounds.
- **Purpose:** comedy, optimism, clean commercial, clinical/sterile when cool.
- **Fail:** flat, cheap, "render look" if no direction at all → keep a soft directional key.

### Silhouette
- **Def:** subject darker than a bright background; face unlit or rim-only.
- **Purpose:** mystery, iconography, anonymity, scale.
- **Variables:** exposure for the background; separation by outline; no front fill.
- **Fail:** "silhouette with a detailed face."
- **AI:** "exposed for the bright doorway behind her, she stands as a dark silhouette, only a thin edge of light on her shoulder."

### Rim / edge / kicker [BB; M]
- **Def:** light from behind (rim, hair) or from ¾ behind on one cheek (kicker).
- **Purpose:** separation, shape without fill.
- **Rule:** requires a source behind or declared stylization.
- **Fail:** F6.

### Negative fill [BB; S]
- **Def:** black surfaces absorbing bounce on the shadow side.
- **Purpose:** carve shape in soft/overcast/white rooms.
- **AI:** state the result ("shadow side falls off steeply despite the soft light").

### Motivated / practical-driven lighting
See motivated_lighting.md and practical_lighting.md.

### Window lighting [L Ch.8 topic; BB]
- **Def:** key from a window (sky + possible sun + bounce).
- **Variables:** sun or no sun, sheer curtains, subject distance from the window (falloff), camera side (subject beside the window beats subject against it).

### Book light [S]
- **Def:** bounce into a white surface, then through diffusion; very soft, controllable.
- **Purpose:** beauty soft key with a smooth gradient.
- **AI:** "very soft, even key, no visible shadow edge, gentle gradient across the face."

### Bounce lighting [L; BB]
- **Def:** light off a wall, ceiling, card, floor, or paper (the Brown typewriter example).
- **Purpose:** soft, natural fill or key; environment-colored.
- **Caution:** the bounce inherits the surface color.

### Back cross keys [BB] / inside cross-keys [R]
- **Def:** two upstage keys, each actor's key being the other's backlight.
- **Use:** dialogue.
- **AI:** describe per actor ("each lit from behind the other's shoulder").

### Ambient base + accents [BB]
- **Def:** a soft overall level plus selective emphasis.
- **Use:** big sets, moving camera.

### Single source [R]
- **Def:** one strong motivated unit (for example through a window) carries the whole scene; others added only if needed.
- **Purpose:** coherence and realism; avoids spotty multiple sources.
- **AI:** strongly recommended: "the only light is…".

### Moving source [R]
- **Def:** the source moves with the action (carried candle, lantern, flashlight, headlights).
- **AI:** "as she carries the candle down the hall, its warm pool moves with her across the walls."


---
# Reference: color_temperature.md

# Color Temperature & Color Relationships

## Two axes [BB]
1. **Kelvin (amber ↔ blue).** Lower K = warmer. 2. **Green ↔ magenta (tint/CC).** Independent; fluorescents, CFLs, sodium/mercury, some LEDs/HMIs carry green.

## Reference temperatures (approximate) [L Ch.1 chart; BB; S for LED street]
| Source | K | Notes |
|---|---|---|
| Candle / fire | ~1,500–1,900 | deep orange; flickers |
| Household incandescent / table lamp | ~2,700–2,800 | warm; dimming warms further |
| Tungsten film light | 3,200 | "tungsten" standard |
| Sunrise/sunset, golden hour | ~3,200–3,400 (chart) | warm, low angle |
| Arc / HMI | ~4,500–6,000 | HMIs may run blue/green; correct with 1/8–1/4 CTO/minus-green [BB] |
| Noon sun | ~5,500–5,600 | "daylight" standard |
| Overcast sky | ~6,500–7,500 | cool, soft |
| Open shade / blue sky | ~6,400–12,000 | increasingly blue |
| High-pressure sodium street | orange with green | low CRI [BB] |
| Low-pressure sodium | monochromatic orange | uncorrectable [BB] |
| LED streetlight (modern) | ~3,000–4,500, often cool-white | [S] |
| Fluorescent office | varies, green cast | [BB] |
| Screens | cool blue-white, varies | [S] |
| Moonlight | physically ≈ reflected sunlight, slightly warm; **cinematic convention renders it cool blue** | choose convention consciously [S] |

## White balance anchor
Cameras record color relative to their WB; the brain adapts, cameras don't [L]. Decide what reads neutral:
- Tungsten-anchored night interior → windows/moon read blue; lamps read neutral-warm.
- Daylight-anchored day interior → lamps read orange; windows neutral.
- The anchor chooses the emotional temperature of the whole scene.

## Correct vs mix (see source_matrix D2)
- **Correct** (clean/commercial/beauty): all sources matched or gelled to match; skin true.
- **Mix** (naturalism/place/mood): let fluorescent go green, sodium go orange, windows go blue — keep skin on one dominant source, and make the mix *mean* something.

## Color contrast
Warm key vs cool ambient/background = complementary separation [AVB]; repeat one accent color through the frame for intention [AVB]. Use when motivated (lamp inside vs dusk outside; fire vs moon), not as a default teal-orange.

## Color as story [BB; AVB]
Warm → intimacy, nostalgia, safety; cool → distance, loneliness, control; green → unease, sickness, institutional; red → danger, passion, urgency. Meanings are **directional, not fixed**; contrast with adjacent scenes determines meaning.

## Physics warnings
- Gels subtract; saturated gels cost intensity [L].
- Saturated monochrome light erases other object colors (red dress under pure blue → gray/black) [L].
- Colored bounce tints skin (green lawn, red wall) [L].
- Dimmed incandescent shifts warm; LEDs generally don't [L; S].

- A colored source driven hot enough clips toward white on screen; saturation lives in the midtones of colored light, not in its hottest core [R Kovacs; S].
- Subtle beats literal: Kovacs used only ½ CTO for candle scenes. Full-saturation "candle orange" often reads as a filter. [R]
- Desaturation can be built in front of the lens (wardrobe, props, ungelled light) rather than only in the grade. [R Lenoir]

## Grade vs light
Grade shapes; it must not contradict motivation ("warm golden grade under harsh fluorescent" fails [AVB]). Put color-of-light in the lighting sentence; put grade in the finish.

## AI representation
Name color by source: "warm tungsten glow from the bedside lamp," "cool blue moonlight through the window," "sodium streetlight with an orange-green cast." Say which one lands on skin.


---
# Reference: continuity.md

# Lighting Continuity Engine

## Why
Without an anchor, every AI shot invents new lighting [AVB]. In live action, coverage and time (the moving sun) break continuity [BB; M].

## The lighting bible (lock before shot 2)
| Constant | Example value |
|---|---|
| Key motivation | large window, east wall |
| Key side (world) / on-screen side for master | east / camera-left |
| Key height | slightly above eye level |
| Quality | soft (sheer curtains), no direct sun |
| Key:fill tendency | shadow side ~2 stops under |
| Shadow direction | toward camera-right and slightly back |
| Color map | window ~5,600K neutral (WB anchor); lamp warm ~2,800K; walls neutral bounce |
| Practicals & states | brass lamp on back shelf ON, dimmed |
| Background level | 1–2 stops below faces |
| Atmosphere | none / faint haze density X |
| Time of day & progression | 5 pm → 6 pm, sun lowering and warming |
| Separation method | darker background plus warm practical in depth |

## Per-shot deltas (the only things allowed to change)
- Shot size, angle, lens, subject position relative to the source.
- Cheats: move the soft source closer for close-ups, add an eye light, add negative fill — **same side, same quality, same color** [BB; R Burum: wide-shot soft light unchanged for close-ups looks wrong].
- Motivated changes: lamp switched on/off, door opened, cloud passes, sun sets, headlights pass. Each gets a timestamp in the sequence.

## Screen space vs world space
Continuity is held in **world space**; prompts are written in **screen space**. On a reverse angle, the window that was camera-left is now behind camera-right: the lit side on screen changes because the camera moved, not the light. Recompute the on-screen description for every setup. (180° line and screen direction per [BB Coverage & Continuity].)

## Time-of-day progression
If a scene spans time, script the light change: sun elevation lowers → shadows lengthen, color warms, then blue hour takes over and practicals take the lead. Don't jump without an edit reason.

## Atmosphere continuity
Haze density is a constant; in video it drifts, so specify "same faint haze."

## Sequence output format
```
LIGHTING BIBLE: <constants, one paragraph, reused verbatim in every prompt>
SHOT TABLE:
| # | size/angle/lens | subject pos vs source | on-screen key side | delta | prompt |
```

## Validation per shot
Key side correct for this camera position? Shadow direction consistent with world? Colors unchanged? Practical states unchanged? Time progression monotonic? Background level consistent?


---
# Reference: contrast.md

# Contrast, Intensity & Exposure

## Two kinds of exposure [BB]
1. **Overall exposure** — iris, shutter, ND, ISO: shifts the whole frame.
2. **Balance within frame** — lighting's job: the stop differences between key, shadow, background, windows, practicals. Lighting and exposure are one problem.

## Ratio vocabulary
Key:fill as stops [L stops; S ratio math]: 1:1 = 0 stops · 2:1 = 1 stop · 4:1 = 2 stops · 8:1 = 3 stops · 16:1 = 4 stops. For AI prompts, translate to words (see below).

| Intent | Shadow side vs key | Words |
|---|---|---|
| High-key / comedy / corporate / beauty | 0–1 stop under | "open, gently filled shadows" |
| Naturalistic drama | 1–2 stops | "shadow side noticeably darker but readable" |
| Low-key drama / thriller | 2–3 stops | "deep shadow side, little fill" |
| Noir / horror / chiaroscuro | 3+ stops or no fill | "shadow side falls to near black" |

## Surface map (adopted from [R])
Describe important surfaces **relative to key**: "window +2 (bright but holding detail), back wall −2, practical shade +1½, her face at key, his face −1." This is the most portable contrast spec for PLAN mode; in PROMPT mode convert to words.

## Day vs night by proportion [R Burum]
Night reads from *how much of the frame is dark*, not from exposure level. Keep a "value at key" (a middle-gray reference) somewhere in frame; faces may sit 1–2 stops under it.

## Global vs local contrast
- **Global** = full tonal range across the frame; most images want true blacks to clean whites [BB full range of tones]. Exceptions: fog, snow, dream, melancholy (compressed range intentionally).
- **Local** = texture and modeling within subjects (side light, micro-shadows).

## Dynamic range decisions
Real scenes can exceed 20 stops (sunlit clouds vs shadowed interior) [BB]. When range exceeds capture:
- **Embrace:** silhouette or blown window as motif.
- **Control:** ND windows, fill the subject, silk the sun, flag hot backgrounds.
- **Re-stage:** turn the shot; subject beside, not in front of, the window; move into open shade. [BB]

## Highlight & shadow protection
- Skin placement is the anchor (DPs "decide where the skin will be and keep it there" [BB quoting Boyle]).
- Practicals: bright but textured; windows: bright but with detail unless intentionally blown.
- Night: expose lit pools correctly; darkness comes from what you don't light, not from underexposing everything [A].

## Selective emphasis
The eye goes to the brightest area [L]. Make the story target slightly brightest; knock down competing brights (walls, sky, white shirts).

## Falloff (inverse square) [L]
Near key → rapid falloff across frame (face bright, shoulder dim, wall dark) → intimacy/drama. Far key → even field → groups, movement, realism of sun.

## AI representation
State: key vs shadow side, subject vs background, what clips, what holds. Example: "Her face is the brightest thing in the frame; the room behind falls two to three stops darker; the lamp glows without blowing out; the window is bright but holds the street detail."


---
# Reference: exterior_lighting.md

# Exterior Lighting Engine (Environments & Weather)

Load natural_light.md for sun/sky physics and night_lighting.md for night. This file covers **environmental interaction**.

| Environment | Light behavior | Separation / depth | Color | AI cues |
|---|---|---|---|---|
| Street (day) | sun in slots between buildings; bounce from facades | shade vs sun bands; atmospheric haze in depth | neutral/warm; facade colors bounce | "sunlit strip across the street, the near sidewalk in cool shade" |
| Urban (night) | pools from streetlamps, windows, signs; reflected glow on sky | pools and gaps; wet reflections | sodium/LED/neon mix | see night_lighting.md |
| Rural | sun + sky; little bounce except fields | layered hills with aerial perspective | green bounce from fields | "distant hills paler and bluer" |
| Forest | canopy blocks sun; dappled shafts; green bounce | depth via haze/shafts if moist/dusty | green-cast shadows | "shafts only where sun breaks through, humid haze" |
| Desert | extreme hard sun; massive sand bounce; heat shimmer | low local contrast in shadows due to bounce | warm sand bounce, blue sky | "sand reflecting warm light up into the shadows" |
| Beach | hard sun + sand + water specular | glare; overexposure risk | cool water, warm sand | "sparkle on the water behind, face lit by sand bounce" |
| Snow | enormous bounce; shadows blue (sky) | low contrast; texture only with side light | blue shadows, white highlights | "snow bouncing light up under the chin, shadows tinted blue" |
| Industrial | hard sources, sodium/metal halide, steam | steam catches backlight | orange-green, cool | "steam from vents backlit by the yard lights" |

## Weather
- **Rain:** reads only **backlit** or side-backlit [A]; front-lit rain disappears. Wet surfaces turn diffuse ground into mirrors → reflections of every source (streaks toward camera). Overcast day rain = soft, low contrast; night rain = reflections + backlit streaks.
- **Fog:** reduces contrast with distance (aerial perspective), creates halos around point sources, reveals beams from hard sources; foreground crisp, background fades [AVB; BB]. Light must still have direction to preserve depth [A].
- **Snow falling:** backlight to see flakes; flat overcast renders snow shapeless.
- **Overcast:** soft top light; add negative fill for shape.
- **Storm / lightning:** hard, blue-white, momentary; motivate flashes in video with timing.
- **Heat haze:** shimmer, low contrast in the distance.

## AI representation
Tie weather to light geometry: "heavy rain streaks lit from behind by the streetlamp across the road; the wet asphalt reflects long orange streaks toward the camera."


---
# Reference: failure_modes.md

# Failure Mode System

Use in CRITIQUE and REBUILD modes, and as the validation pass (engine L13) before any prompt is delivered. Each entry: **Detection → Cause → Correction**. Detections are phrased for three inputs: an image/frame (I), a prompt (P), or a lighting plan (PL).

## Quick validation checklist (run every time)
1. Can I point to the key's origin? (motivation)
2. Do all hard shadows agree in direction and length? (single sun / single key)
3. Do catchlights and specular highlights point back to real sources?
4. Is there a reason for every edge/rim light and every beam?
5. Is something allowed to be dark?
6. Is the brightest area where the story wants the eye?
7. Does each color have a physical origin, and does skin carry one dominant source?
8. Can the camera hold both the brightest and darkest things that must show detail?
9. For video: is light stable or changing for a stated reason?
10. For sequences: does this shot obey the lighting bible?

---

## Catalogue

### F1 Random "cinematic lighting"
- **Detect:** P uses "cinematic lighting / dramatic lighting / moody lighting" with no source or direction. I shows even illumination, no identifiable source, soft shadows in all directions ("render look").
- **Cause:** the model fills the frame by default when no source is given. [AVB Light Logic]
- **Fix:** name one key source + side + height; say where the shadow side falls and what goes dark.

### F2 Unmotivated key
- **Detect:** face brightly keyed from a side with no window/lamp/sun there; key direction contradicts visible practicals.
- **Cause:** key placed for flattery without world logic.
- **Fix:** relocate key to the world's dominant source side or add/move a motivating source (window, lamp) to that side; if the source can't reach, "carry" it. [BB]

### F3 Contradictory shadow directions
- **Detect:** I: nose shadow falls left, body shadow falls right; two hard shadows per object; background objects shadowed opposite to subject.
- **Cause:** multiple hard sources or prompt with conflicting directions ("side-lit and front-lit, backlit").
- **Fix:** one hard source; all other light soft/bounce. Remove direction words that conflict.

### F4 Multiple suns
- **Detect:** exterior with two sun-like hard shadows, or sun in frame on one side and hard key from the other.
- **Cause:** added hard "fill" or rim acting like a second sun.
- **Fix:** sun is the only hard daylight; fill must be soft (bounce/sky); rim only from the sun's actual side. [S]

### F5 Impossible reflections
- **Detect:** chrome/glass/eye highlights with no matching source; reflections of bright windows in a room with none; wet street reflecting lights that aren't there; reflection direction inconsistent with angle-in = angle-out.
- **Cause:** model decoration; prompt asks for "shiny reflections" generically.
- **Fix:** specify what is reflected ("the red neon sign streaks across the wet asphalt toward camera"); remove generic "reflective." [L reflection law]

### F6 Excessive / unmotivated rim light
- **Detect:** glowing outline on every subject in a room with no back source; halo equal on both sides.
- **Cause:** "rim light" as default separation; B&W-era three-point habit. [M]
- **Fix:** separate by background tone/color/atmosphere; if rim is kept, name the source behind (window, streetlight, practical) and make rim match its color and side.

### F7 Generic three-point lighting
- **Detect:** P/PL lists "key, fill, backlight" with no motivation; I looks like a corporate interview in a dramatic scene.
- **Cause:** formula over intent.
- **Fix:** keep the *roles* (key, shadow control, separation) but derive each from the environment. [source_matrix D1]

### F8 Overexposed practicals without reason
- **Detect:** lampshade/bulb is a featureless white blob drawing the eye from the face.
- **Cause:** practical used as the key, or no dimming.
- **Fix:** dim the practical to "glowing, visible filament/shade texture"; carry its light on the actor from a hidden source. [BB]

### F9 Flat lighting
- **Detect:** no shadow side on faces, no texture on walls, low tonal range; key on lens axis.
- **Cause:** front key or excessive fill; soft light everywhere.
- **Fix:** move key to side/¾ upstage; reduce fill or add negative fill; allow background to drop. [BB; L]

### F10 Excessive fill
- **Detect:** shadow side within ~½ stop of key in a scene meant to be dramatic; noir with bright shadows.
- **Cause:** fear of darkness / model default.
- **Fix:** state key:fill intent ("shadow side falls to deep shadow, about two to three stops under"); add negative fill on the shadow side for real plans.

### F11 Uncontrolled spill
- **Detect:** walls/ceiling as bright as subject; light pooling on foreground furniture; flat bright background.
- **Cause:** no flags/snoots; soft source unboxed.
- **Fix:** flag/snoot/grid the key off walls; state "light confined to her face and hands; walls fall off." [BB grip]

### F12 Fake volumetric beams
- **Detect:** light shafts in clear air; beams in soft/overcast light; beams from a direction with no opening; beams visible when camera looks away from source.
- **Cause:** "volumetric lighting" added for style.
- **Fix:** require hard source + particulate + geometry; else remove. If wanted: "hard late sun through a high window, dust hanging in the air, shafts visible as the camera looks toward the window." [BB; S]

### F13 Incorrect color temperature
- **Detect:** candle/firelight rendered white or blue; noon sun rendered orange; moonlight rendered warm yellow with no reason; tungsten lamp appears daylight-white in a daylight-balanced scene.
- **Cause:** color not assigned from source.
- **Fix:** assign K by motivation (see color_temperature.md); choose WB anchor so relative colors read correctly.

### F14 Physically impossible night lighting
- **Detect:** night exterior evenly lit to the horizon; faces keyed brightly with no nearby source; sky bright blue at "midnight."
- **Cause:** night treated as daytime with a blue grade, or underexposure.
- **Fix:** name the night sources, give each a pool, let the gaps go dark; sky near-black or city-glow. [A: underexposure ≠ night]

### F15 Inconsistent lighting between shots
- **Detect:** key flips sides between wide and close-up; window warm in one shot, cool in the next; practicals on/off randomly; time of day jumps.
- **Cause:** each shot prompted independently.
- **Fix:** lighting bible; repeat constants verbatim; permit only motivated deltas. [AVB]

### F16 Background brighter than intended
- **Detect:** the eye goes to a bright wall/sky/window instead of the subject.
- **Cause:** bright background unaddressed (window, sunlit wall behind subject in shade). [BB open-shade warning]
- **Fix:** darken background (ND window, turn the shot, choose darker bg, flag spill) or brighten subject; or embrace it as silhouette.

### F17 Subject blending into background
- **Detect:** dark hair on dark bg, same color family, same brightness.
- **Cause:** no separation plan.
- **Fix:** separation hierarchy: tone → color → atmosphere → focus → motivated edge.

### F18 Unrealistic skin response
- **Detect:** plastic/waxy skin; no specular sheen; uniform color; no subsurface warmth at shadow edges; blown forehead hotspot; gray/green skin under unmotivated mixed light.
- **Cause:** over-soft, over-filled, or over-smoothed generation; hard small key on oily skin; mixed colors.
- **Fix:** soft-but-directional key, a small natural specular sheen on forehead/cheekbone, visible pores, warm shadow transition; key skin from one source. [BB diffusion reduced hotspots]

### F19 Additional common failures
- **F19a Catchlight mismatch:** catchlight shape/position doesn't match key (round ring light in a window scene). Fix: describe catchlight as the source ("a small window-shaped catchlight in her eyes, upper left").
- **F19b Colored bounce ignored:** green under chin on grass; blue on skin near pool without reason. Fix: plan or neutralize. [L]
- **F19c Blown sky/window with unexplained detail in dark interior:** impossible range. Fix: pick what clips.
- **F19d Unstable light in video:** flicker, pulsing, drifting shadows. Fix: "lighting constant through the shot" or name the motivated change.
- **F19e Grade contradicts light:** warm golden grade over fluorescent office light. [AVB] Fix: grade supports, never replaces, lighting logic.
- **F19f Adjective stacking:** "cinematic, epic, dramatic, moody, volumetric, rim-lit" → averaging and clichés. Fix: physical description + one mood word.
- **F19g Silhouette with fill:** "silhouette" plus "detailed face." Fix: choose.
- **F19h Overhead "toppy" key without reason:** raccoon-eye sockets in a drama. Fix: lower key or add eye light; or motivate (overhead fluorescent, interrogation lamp). [BB "too toppy"]

## Severity order for CRITIQUE output
1. Physics contradictions (F3, F4, F5, F12, F14)
2. Motivation failures (F1, F2, F6, F8)
3. Narrative misfit (F16, F9/F10 when they fight intent)
4. Color errors (F13, F19b, F19e)
5. Craft polish (F11, F17, F18, F19a)
6. Continuity (F15) — top priority in SEQUENCE mode


---
# Reference: genre_frameworks.md

# Lighting by Narrative Function (Genre Biases, Not Presets)

Genre sets **priors**; the scene overrides them. For each: intent → typical biases (quality, contrast, direction, color, atmosphere) → when to break the bias → common failure.

Mood→palette hints come from [AVB Color Reference] and are hypotheses. Craft principles are from [BB], [L], [A], [M].

| Genre / function | Intent | Biases | Break it when | Common failure |
|---|---|---|---|---|
| Romance | intimacy, warmth, attraction | soft-directional warm key; low–medium contrast; eye-level or slightly low warm sources (candles, lamps); gentle backlight from a real window/sun; warm/pink/gold [AVB] | love turning to loss → cooler, harder, more dark space | syrupy haze everywhere; unmotivated halo rim |
| Drama | truth, interior life | naturalistic motivation; upstage keys; medium contrast; windows by day, practicals by night | heightened moments → push contrast/color | flat TV look; three-point formula |
| Thriller | uncertainty, threat | harder light; higher contrast; partial information (faces half-lit); pools and gaps; cool/sodium palettes | daylight thriller (sun-bleached unease) | darkness without sources |
| Horror | dread, the unseen | withheld information; under/top light with a reason (flashlight, candle, fluorescent); cold green/sickly yellow [AVB]; deep blacks; darkness occupying the frame [A: darkness triggers imagination] | "daylight horror" (folk horror) — dread via exposure and emptiness | showing too much; random colored light |
| Action | energy, clarity of motion | hard sources, strong edges, backlit atmosphere (dust, smoke, sparks); punchy contrast [AVB]; moving sources (fire, headlights, muzzle flashes — motivated) | intimate beats inside action | chaos of contradictory directions |
| Comedy | clarity, lightness | high-key, low contrast, open faces, warm-neutral | dark comedy → dramatic grammar played straight | flat to the point of cheapness; no direction |
| Luxury | desire, craft, rarity | controlled darkness; soft-directional or specular-shaping sources; deep blacks with gold/warm accents [AVB]; designed reflections | minimal "clean white" luxury (then keep tonal gradients) | everything glossy; blown highlights |
| Commercial / product | legibility of product + appeal | shape via highlights and edges; material-driven placement; clean color; hero brightest | lifestyle realism spots | render look; mismatched reflections |
| Documentary | credibility | available/motivated, minimal intervention; soft key from a window; accept mixed color with a skin anchor [BB; L Ch.13 topic] | observational verité → no control | over-lit interviews ("corporate") |
| Corporate | trust, clarity | soft, slightly cool-clean high key [AVB]; window-motivated key; modest contrast; separation by background tone | culture pieces → warmer, more texture | flat front fluorescents; green skin |
| Fashion | form, surface, attitude | frontal/beauty patterns or hard graphic sun; bold color if styled; clean backgrounds [AVB front light for fashion] | editorial narrative → story lighting | unmotivated neon trend looks |
| Music video | expression, rhythm | stylized motivation allowed; color and moving sources on the beat; haze with beams | performance close-ups need skin clarity | incoherence across cuts |
| Sci-fi | otherness, technology | practical-built light (panels, screens, emissive surfaces); cool with accent color; cyberpunk neon in darkness [AVB]; controlled haze | pastoral sci-fi (natural light) | colored light without emitting objects |
| Period drama | historical authenticity | motivation limited to era sources (sun, windows, candles, oil, gas); warm, low, soft-hard mix; no modern color | stylized memory | LED-cool light in 1790 |
| Noir | moral ambiguity, fate | hard side and top light, chiaroscuro, blinds/slats, practicals in frame, wet night streets, sporadic pools [BB; A] | neo-noir color variants (sodium/neon) | noir look without motivation; underexposure |
| Psychological drama | subjectivity, inner state | light tracks mind: progressive darkening/cooling; single sources; isolation via top light [L]; color shifts as metaphor [BB *The Natural*] | objective scenes intercut for contrast | symbolic light that breaks world logic without a rule |

## Using genre correctly
1. Start from the scene's L1 intent.
2. Apply the genre prior as a tie-breaker.
3. Let contrast with neighboring scenes define meaning (a warm scene matters because the previous one was cold).


---
# Reference: interior_lighting.md

# Interior Lighting Engine

## For every interior, determine (in order)
1. **Ambient base** — what gives the room its overall level? (daylight through windows, overhead fixtures, bounce off ceiling) [BB ambient + accents]
2. **Primary motivated source** — window, lamp, screen, fire, fridge, doorway.
3. **Secondary source** — second window, hallway spill, practical in background.
4. **Practicals** — which are visible, their state, whether they light anyone (see practical_lighting.md).
5. **Fill strategy** — bounce of key, ambient, or none.
6. **Negative fill** — which shadow side must deepen (white walls bounce a lot!).
7. **Background separation** — tone/color/practicals in depth.
8. **Shadow strategy** — where darkness lives (corners, ceiling, far rooms).
9. **Color relationships** — WB anchor; window vs lamp.

## Space presets (starting logic, not presets to paste)
| Space | Default motivation | Typical quality | Color | Watch for |
|---|---|---|---|---|
| Living room (day) | windows | soft directional | daylight; lamps off/warm accents | window-behind range problem |
| Living room (night) | table/floor lamps, TV | pools, soft-hard mix | warm; TV cool | practicals clipping; carry lamps |
| Kitchen | windows by day; overheads/under-cabinet/fridge by night | top light, bounce off counters | mixed (LED/fluorescent green possible) | toppy eye sockets |
| Office | overhead fluorescents/LED panels + windows | soft top, flat | green-cool, daylight windows | flat corporate look; add window side key |
| Bedroom | window by day; bedside lamp, phone, street through blinds at night | soft/low | warm lamp vs cool street | intimacy needs low contrast control |
| Restaurant/bar | candles, pendants, bar backlight, neon | pools, low | warm; accent colors | faces from below (candles) — motivated |
| Industrial | skylights, high sodium/metal-halide, work lights | hard top, shafts with dust | green-orange/cool | beams only if particulate |
| Corridor | overhead sequential fixtures, doorway spill | pools along length, top | fluorescent/LED | rhythm of pools; perfect for depth & suspense |
| Bathroom | mirror light, overhead | front/top, bounce off tile | cool/neutral | reflections of crew/camera in mirror [A] |
| Car interior (day) | windows all around, windshield | soft, moving shadows | daylight | interior darker than exterior |
| Car interior (night) | dash, street passing, headlights | low underlight, moving pools | mixed | motivated movement across face [M] |

## Working methods [BB]
- **Through the windows** (naturalistic; motivated by default).
- **Ambient base + accents** (big sets).
- **Practicals + carried lamps** (night interiors).
- **Back cross keys** (dialogue).

## AI representation
"Night, small apartment kitchen, the only lights are the warm pendant over the table and the cool glow of the open fridge to camera-right; her face lit cool from the fridge side, warm top light on her hair; the living room beyond the doorway in darkness."


---
# Reference: light_control.md

# Light Control — Tools by the Problem They Solve

Use in PLAN mode (gear names OK). For PROMPT mode translate tools into their visible outcomes (right column). [BB Tools of Lighting & Grip; L Ch.1]

| Problem | Tool(s) | What it does | Prompt-language outcome |
|---|---|---|---|
| Light hits the wall/ceiling/foreground | Flag, cutter, barn doors, snoot, grid/egg-crate, black wrap | Shapes/confines beam, casts intentional shadow | "light confined to the table; walls fall off" |
| Too bright but quality is right | Net (single ½ stop, double 1 stop), scrim, dimmer, move back | Reduces intensity without changing quality/color [BB] | "gentler key" |
| Too hard | Diffusion (opal → 216 → muslin), silk, bounce, book light | Enlarges apparent source | "soft, feathered shadows" |
| Shadow side too bright (bounce from walls/floor) | Negative fill (black flag/duvetyne near subject) | Absorbs bounce, deepens shadow | "shadow side falls to deep shadow" |
| Shadow side too dark | Bounce card/reflector, fill light | Adds soft fill from key's energy | "shadows gently opened" |
| Colored bounce (grass, walls) | Black on ground, white card, re-stage | Removes/neutralizes contamination [L] | "neutral skin, no green cast" |
| Sun too harsh on exterior | Overhead silk/butterfly, open shade, turn subject to backlight + bounce | Reduces contrast, softens [BB] | "softened sunlight," "in open shade" |
| Window too hot vs interior | ND gel on windows (ND .3–1.2 = 1–4 stops), bring subject up, re-stage [BB] | Balances range | "window bright but holding detail" |
| Practical too bright | Dimmer/hand squeezer, lower-watt bulb, ND sock | Keeps it "on" not clipped [BB] | "lamp glows softly" |
| Need texture/pattern | Cookie, cucoloris, lace, charlie bars, venetian blinds | Breaks light into pattern [BB] | "dappled," "slatted shadows from blinds" |
| Beam too wide/soft | Spot a Fresnel, ellipsoidal, snoot | Tight hard pool [L] | "a tight pool of hard light on the desk" |
| Lens flare | Flag/topper, matte box | Removes stray light | (omit flare, or request if motivated) |
| Color mismatch | CTO/CTB, plus/minus green, gels on windows | Aligns or deliberately separates K [BB] | describe resulting colors, not gels |

## Principles
- Control is subtraction. "The lights you don't turn on are as important as the ones you do" [BB quoting DPs].
- Grip control categories: reduction, shadow-casting, diffusion [BB].
- Every control must preserve motivation (a flag can't create a shadow the world couldn't).


---
# Reference: light_direction.md

# Light Direction & Geometry

> Khondji [R]: direction matters more than hardness — decide direction first (source_matrix D8).

## Model
Direction = horizontal angle around the subject (0° front … 180° back) × height (below … top), **always stated relative to camera** for prompts, and relative to the world for continuity. [BB attributes: direction + altitude; L "angle"]

## Horizontal
| Direction | Look | Purpose | Failure / caution |
|---|---|---|---|
| Front (on lens axis) | flat, few shadows, smooth skin | beauty, fashion, high-key commercial, flash realism | kills shape/texture/depth; drama looks amateur [BB; AVB] |
| ¾ front (~30–60°) | classic modeling, readable face | most drama, interviews, portraits | if downstage, still flat-ish → key from upstage [BB] |
| Side (~90°) | half-lit face, strong texture | tension, split character, noir, texture | too harsh for close-ups without some fill [BB] |
| ¾ back / kicker (~120–150°) | edge along cheek, sculpted | separation, mood, defining shadow side without fill [BB] | needs a source behind |
| Back (~180°) | rim/halo, silhouette | separation, mystery, glory, sun-backlit exteriors | unmotivated rim = glossy/fake [M] |
| Cross-light | two sides lit, center shadow or vice versa | two-source environments, back cross keys | double noses/shadows if both hard |

## Vertical
| Height | Look | Motivations |
|---|---|---|
| Top / overhead | eye sockets dark, isolation | overhead fluorescents, streetlamp directly above, interrogation lamp, noon sun [L: top light renders isolation] |
| High (~30–45°) | natural, conventional | sun, ceiling fixtures, most windows |
| Eye level | open eyes, intimacy | windows at seated height, lamps, screens |
| Low / under | menace, unnatural, or warm intimacy | firelight, candles, phone screens, table surfaces bouncing, dashboards [L: warm low-angle can read comfort/romance] |

## Upstage vs downstage [BB]
Upstage = the side of the subject away from camera. Keying the upstage side puts the shadow side toward camera → depth and shape ("short lighting" in portrait terms [S]). Downstage keying = broad, flatter. Rule: dialogue scenes → upstage keys (back cross keys).

## Shadow direction (continuity constant)
Record: "shadows fall toward camera-right and slightly toward lens." Exterior: shadow length from sun elevation (see natural_light.md).

## Catchlights
Reveal key position (clock position) and shape. Window → rectangle upper side; ring light → circle centered (often wrong for narrative scenes).

## AI representation
"Key from camera-left, slightly above eye level, the far side of her face (away from camera) lit, the near cheek in shadow" = upstage/short. "Light from directly behind him, rimming his hair and shoulders; his face in shadow" = backlight.


---
# Reference: light_quality.md

# Light Quality (Hard ↔ Soft)

## Definition
Quality = how a source renders shadow edges, wrap, and specular highlights. Governed by **apparent source size relative to the subject** (size ÷ distance), then by diffusion and bounce. [BB; L Ch.1; M]

## The scale
| Grade | Physical cause | Shadow edge | Wrap | Specular on skin/objects | Typical sources |
|---|---|---|---|---|---|
| Hard | small or distant, undiffused | crisp, defined | none | small, bright, punchy | clear sun, bare bulb, Fresnel spot, headlights, streetlamp, candle flame (small but close → medium-hard) |
| Soft-directional | medium source, light diffusion, or large but at distance | visible but feathered | some | medium, smooth | sun through thin cloud/sheer, window with no direct sun but narrow, lampshade |
| Soft | large source close to subject, heavy diffusion or bounce | gradual gradient, barely visible | strong | broad, gentle | big window/north light, overcast sky, bounce off wall/ceiling, large silk |
| Shadowless | enormous enveloping source | none | total | very broad/flat | overcast + white surroundings, cyc/light tent, snowfield overcast |

## Why / when
- **Hard:** tension, heat, noir, interrogation, midday realism, graphic shadow shapes (blinds, window frames), texture reveal, beams through haze, product sparkle. Controllable: can be cut cleanly with flags. [BB; AVB]
- **Soft:** intimacy, beauty, naturalism, broad blocking (actors can move without shadow jumps), flattering skin (smooths wrinkles, blemishes). [L Ch.1; M]
- **When NOT hard:** faces with rough texture when flattery is required; multiple hard sources on one face (multiple shadows) [M]; overcast/interior-without-sun motivations.
- **When NOT soft:** noir/thriller needing shape; night streets motivated by point sources; when everything soft → flat image [M].

## Variables
Source size · source-to-subject distance · diffusion density (opal → 216 → muslin in rising softness [BB]) · bounce surface size/texture · grids/egg-crates (keep soft but directional) · atmosphere (softens and adds halation).

## Key facts
- Soft can be made from hard; hard cannot be made from soft. [L]
- A soft source moved back gets harder; for truly soft close-ups the source sits just outside frame and moves in for tighter shots. [BB]
- Softening costs intensity. [L]
- Overcast sky is soft at any distance because it is huge. [BB]

## Failure modes
Soft everywhere → flat (F9) · hard front → harsh, flat, dark rim behind subject [L] · soft key with hard fill → shadow-within-shadow confusion · "soft light, hard shadows" contradictions in prompts.

## AI representation
Hard: "hard direct light, crisp shadow of [object] across [surface]." Soft: "large soft source, feathered shadow edge, light wrapping around her cheek." Always pair quality with the source ("soft light from the overcast sky") rather than free-floating.


---
# Reference: lighting_fundamentals.md

# Lighting Fundamentals: Ontology, Decision Tree, Rule Engine

## Contents
A. Unified lighting ontology (the concepts and how they relate)
B. Physics core (the few laws everything else follows)
C. Lighting decision tree (branching logic)
D. Master rule engine (IF → THEN → BECAUSE → EXCEPTION)

---

## A. Unified Lighting Ontology

A lit image is a **scene** with **sources**, whose light travels along **geometry**, with a **quality**, **intensity**, and **color**, is modified by **controls** and **atmosphere**, lands on **materials** that respond, and is recorded within an **exposure window**, all in service of **intent** and held across shots by **continuity**.

```
INTENT ─────────────────────────────────────────────────────────┐
  emotion · attention target · genre bias · realism level        │ governs every level
                                                                 ▼
SOURCE (motivation)          ← what exists in the world
  role: key | fill | separation | background | practical | ambient base | effect
  origin: natural (sun, sky, moon, fire) | artificial (lamp, screen, street, neon, vehicle)
  visibility: in-frame | off-frame-but-evidenced
      │
      ▼
GEOMETRY                     ← where light goes
  side (camera-L/R, upstage/downstage) · height (low…top) · angle (front…back) · distance
  → produces: shadow direction, shadow length, catchlight position, falloff gradient
      │
      ▼
QUALITY                      ← how light behaves at edges
  hard ↔ soft (apparent size) · diffusion · bounce · texture/break-up · spread (spot/flood)
      │
      ▼
INTENSITY & CONTRAST         ← relationships, in stops
  key:fill · subject:background · practical:face · window:room · highlight/shadow retention
      │
      ▼
COLOR                        ← Kelvin axis + green/magenta axis + saturation
  per-source temperature · WB anchor · skin source · color contrast · bounce contamination
      │
      ▼
CONTROL                      ← what we remove or shape
  flag/cutter · net/scrim · silk/diffusion · bounce · negative fill · snoot/grid · barn doors · dimmer · ND
      │
      ▼
ATMOSPHERE                   ← the medium
  haze · fog · smoke · dust · rain · snow · steam → contrast loss with depth, beams, halation
      │
      ▼
MATERIAL RESPONSE            ← the receivers
  specular (mirror source shape) · diffuse (gradient) · translucent/subsurface (skin, wax, leaves) · colored bounce
      │
      ▼
EXPOSURE WINDOW              ← what survives capture
  dynamic range · what clips · what crushes · skin placement · practical/window placement
      │
      ▼
CONTINUITY                   ← invariants across shots/time
  key motivation & side · shadow direction · color map · practical states · time progression · atmosphere density
```

**Derived concepts** (built from the primitives above):
- *Motivated light* = source role × plausible origin × matching geometry/quality/color.
- *Separation* = contrast in tone, color, edge light, atmosphere, or focus between planes.
- *Modeling / shape* = side component of geometry × quality × fill level.
- *Mood* = contrast level × key height/direction × color × darkness proportion × hardness.
- *Style pattern* (Rembrandt, butterfly, chiaroscuro…) = a named preset of geometry + contrast; never a substitute for motivation.

---

## B. Physics core [L Ch.1; BB; S]

1. **Inverse square.** Illuminance ∝ 1/distance². Double the distance → ¼ light (−2 stops). *Consequence:* near sources create steep falloff across a frame (pools, drama, uneven walk-throughs); far sources light evenly (actors can move). [L]
2. **Apparent size → quality.** Shadow edge softness depends on source size *as seen from the subject*. Moving a soft source back makes it harder. [BB]
3. **Reflection: angle in = angle out.** Specular highlights appear where the camera sits on the mirror-path from the source. Move the source or camera to move the highlight. [L; S]
4. **Everything bounces.** Floors, walls, sky, and clouds re-light the scene; bounce takes the surface's color and gets weaker per bounce. Outdoors, "one sun" still lights shade via sky and ground. [L]
5. **Filtration subtracts.** Colored gels and diffusion reduce output; saturated colors cost most. A gel can only pass wavelengths the source contains, and a surface can only reflect wavelengths that reach it (red dress under pure blue light → gray/black). [L]
6. **Stops are doubling.** Each stop is 2× or ½ the light. Ratio → stops: 2:1 = 1, 4:1 = 2, 8:1 = 3, 16:1 = 4. [L (stops), S (ratio conversion)]
7. **Sun geometry.** Shadow length = object height ÷ tan(sun elevation). At 45° shadow = height; at ~15° ≈ 3.7×; at ~5° ≈ 11×. Low sun = long shadows, warmer, more atmosphere-filtered, softer contrast in the air. [S]
8. **Scattering.** Particles scatter light most visibly in the forward direction; beams read best when looking toward (or across) the source through the particulate. [S; BB "smoke makes shafts visible"]

---

## C. Lighting Decision Tree

```
START
 │
 ├─ Q1 Is there a reference image/look?  ── yes → STYLE MATCH: extract evidence first (see ai_prompt_translation §7), then continue at Q3 with inferred sources
 │
 ├─ Q2 Realism level?
 │     natural  → every light must exist in-world; fill only from bounce/ambient
 │     heightened → in-world motivation required, intensities/colors may be pushed
 │     stylized → motivation may be symbolic, but internal consistency still required
 │
 ├─ Q3 Day or night? Interior or exterior?
 │     DAY EXT  → natural_light.md: sun present? (clear/overcast/shade) → sun elevation → decide sun as key / back / blocked
 │     DAY INT  → windows are the default key; practicals are accents → interior_lighting.md
 │     NIGHT EXT → pick dominant artificial or lunar source; build pools + controlled dark → night_lighting.md
 │     NIGHT INT → practicals, screens, fire, windows-from-street → practical_lighting.md
 │     STUDIO/PRODUCT → controlled sources; motivation = design intent; material response drives placement → material_response.md
 │
 ├─ Q4 Which source owns the subject (key motivation)?
 │     choose the source that (a) exists, (b) can physically reach the subject, (c) gives the story's desired shadow side
 │     if the preferred source can't reach → "carry" it with a hidden unit from the same direction/quality/color
 │
 ├─ Q5 Key geometry?
 │     dialogue/drama → upstage side, ¾ to side
 │     beauty/commercial → near-front, high, soft (butterfly/loop families)
 │     menace/mystery → side, back, top, or under (with a source reason)
 │     silhouette → key behind, subject unlit or rim-only
 │
 ├─ Q6 Quality?
 │     intimacy/beauty/naturalism/overcast/window-no-sun → soft
 │     sun/noir/heat/interrogation/practical bulbs/headlights/shafts → hard
 │     mixed → soft key + hard accent
 │
 ├─ Q7 Contrast?  (see contrast.md)
 │     low (≤1 stop key:fill) → comedy, corporate, beauty, high-key, documentary interviews (often)
 │     medium (1–2 stops) → most drama, naturalistic interiors
 │     high (3+ stops or no fill) → noir, thriller, horror, night, chiaroscuro
 │
 ├─ Q8 Separation method?  tone first → color → atmosphere → focus → edge light (motivated) last
 │
 ├─ Q9 Background level vs subject?  default below; above only for silhouette/attention on bg/high-key
 │
 ├─ Q10 Color map? assign K to each source; choose WB anchor; correct or mix (see D2 rule)
 │
 ├─ Q11 Materials in frame that will reveal sources? (eyes, glass, chrome, wet ground) → plan highlights
 │
 ├─ Q12 Atmosphere?  exists in-world? (rain, kitchen steam, dusty warehouse, fog) → yes: use; beams only if hard source + particles + viewing geometry
 │
 ├─ Q13 Exposure: can camera hold both ends? no → embrace clip / control (ND, fill) / re-stage
 │
 ├─ Q14 Validate: failure_modes.md checklist
 │
 └─ Q15 Multi-shot? → continuity.md → lock bible → per-shot deltas → prompts
```

---

## D. Master Rule Engine

Format: **IF** condition → **THEN** action → **BECAUSE** reason [source] → **EXCEPTION**.

### Motivation
1. IF any light is added → THEN name its in-world origin → BECAUSE unmotivated light breaks the illusion of reality and pulls viewers out of the story [L Ch.1; BB] → EXCEPTION: declared stylization (music video, dream), still internally consistent.
2. IF a visible practical is supposed to light a face but is too dim/far → THEN carry it with a hidden source from the same direction, quality, and color → BECAUSE turning the practical up clips it, and the face must read as lit by it [BB] → EXCEPTION: the face is close enough and the practical can be dimmed to look on while holding detail.
3. IF colored light is used → THEN tie it to a colored object (neon, safelight, brake light, screen, exit sign, police strobe) → BECAUSE unmotivated color reads as a cheap filter [AVB; BB] → EXCEPTION: overall grade looks where the whole world is tinted (period/dream) are grade decisions, not light decisions.

### Geometry
4. IF the key is on or near the lens axis → THEN move it toward ¾ or side, upstage → BECAUSE front light erases shape, texture, and depth [BB; L] → EXCEPTION: beauty/fashion/high-key commercial where smoothness is the goal [AVB].
5. IF two characters face each other in dialogue → THEN consider back cross keys (each actor's key = other's backlight, both upstage) → BECAUSE efficient, dimensional, and naturalistic [BB] → EXCEPTION: when the motivating source is clearly on one side of the room (single window); then one side keys, the other gets bounce/kicker.
6. IF the key comes from below → THEN require a low source (fire, table lamp below face, phone screen, floor bounce, dashboard) → BECAUSE under-light is abnormal and reads as menace or artifice [S; A mystery tradition] → EXCEPTION: deliberate horror/expressionist stylization.
7. IF sun is in frame or implied → THEN all hard shadows share one direction and one length → BECAUSE there is one sun [S].

### Quality
8. IF a soft look is needed → THEN make the source large relative to the subject and close → BECAUSE softness depends on apparent size; a far soft source goes hard [BB] → EXCEPTION: overcast sky, which is soft at any distance because it is enormous.
9. IF hard light is used on a face → THEN control multiple shadows (one hard key, fill soft) → BECAUSE multiple hard sources create multiple conflicting shadows [M] → EXCEPTION: deliberate multi-source environments (stage, nightclub) where multiple shadows are the realism.

### Contrast & exposure
10. IF the story wants the eye on X → THEN make X the brightest or most contrasty area (subtly) → BECAUSE the eye goes to the brightest area first [L] → EXCEPTION: silhouette reveals where the dark shape against brightness is the focus.
11. IF shooting against a daylit window → THEN choose: silhouette, add big daylight-balanced fill, ND the window, or re-stage beside the window → BECAUSE the range exceeds the camera [BB] → EXCEPTION: blown window as stylistic "heaven/escape" motif, stated.
12. IF night → THEN build pools of motivated light surrounded by controlled darkness, with correct exposure on the lit areas → BECAUSE underexposure is not night [A] → EXCEPTION: none for realism.
13. IF a practical is in frame → THEN it should read "on" (bright core) but not a featureless blob; dim it → BECAUSE practicals sit at the edge of clipping [BB] → EXCEPTION: bare bulbs where clipping is realistic and intended.

### Color
14. IF sources have different temperatures → THEN decide correct vs mix; keep skin on one dominant source → BECAUSE mixed skin reads sick/incoherent [L; BB; S] → EXCEPTION: neon/club/emergency scenes where alternating color on skin is the point.
15. IF subject stands on grass/colored floor → THEN kill or neutralize bounce (black on ground or white card) → BECAUSE colored bounce tints the face (green under chin) [L] → EXCEPTION: the tint is motivated and wanted (pool reflections, sunset sand warmth).
16. IF fluorescent/sodium/mercury sources → THEN expect green (or orange-green) → BECAUSE discontinuous spectra [BB] → EXCEPTION: modern color-correct LED fixtures.

### Separation
17. IF subject blends with background → THEN try in order: change background tone, color contrast, atmosphere, focus, then motivated edge light → BECAUSE edge light is the most "lit-looking" solution [M; X] → EXCEPTION: glamour/commercial styles embrace rim.
18. IF rim/backlight is requested → THEN locate a source behind the subject (window, sun, street lamp, practical, sky) → BECAUSE unmotivated rim reads glossy/artificial [M].

### Atmosphere & effects
19. IF visible beams are desired → THEN require hard directional source + particulate + camera looking toward/across the beam → BECAUSE all three are physically needed [BB smoke; S] → EXCEPTION: none.
20. IF rain must read → THEN backlight it → BECAUSE front-lit rain disappears [A].

### Continuity
21. IF a sequence → THEN anchor key side, height, quality, color in the establishing shot and repeat it → BECAUSE each new shot otherwise invents new lighting [AVB] → EXCEPTION: motivated change (door opens, lamp switched, sun sets, cloud passes).
22. IF close-ups need more modeling than the wide allows → THEN cheat closer/softer from the same side → BECAUSE matching direction preserves continuity while improving the face [BB] → EXCEPTION: none that flips direction without a story reason.


---
# Reference: material_response.md

# Reflection & Material Response

## The four responses [L reflection/absorption; S]
- **Specular** (mirror-like): shows the *shape and size* of the source; position obeys angle-in = angle-out relative to camera. Large source → broad soft highlight; small source → pinpoint.
- **Diffuse** (matte): brightness depends on angle to source; no source image; soft gradients.
- **Translucent/subsurface:** light enters and glows (skin edges, ears, leaves, wax, marble, jade, liquids).
- **Absorption & colored bounce:** dark surfaces absorb; colored surfaces reflect their color into the scene. [L]

| Material | Response | Lighting strategy | Prompt cues |
|---|---|---|---|
| Skin | diffuse + mild specular sheen + subsurface | soft-directional key; avoid hotspots; one dominant color on skin | "natural skin texture, soft sheen on cheekbone, warm glow at the shadow edge" |
| Hair | specular sheen bands, translucent rim when backlit | backlight/edge only if motivated | "light catching strands at the edge" |
| Eyes | specular (catchlight) + wet | catchlight = key's shape/position | "window-shaped catchlight upper left" |
| Glass (clear) | transmits + edge reflections | define edges with bright or dark backgrounds/cards (bright-field/dark-field [S]) | "clean white edge lines defining the glass" |
| Metal/chrome | pure specular, colored by metal (gold warm) | shape large sources/gradients to reflect; control what's reflected | "long soft gradient highlight along the chrome, dark reflections elsewhere" |
| Brushed metal | anisotropic streaks | direction of brushing matters | "streaked highlight along the brushed lid" |
| Water/wet surfaces | mirror at low angles, dark from above | sources reflect as streaks toward camera | "neon reflected in long streaks on the wet street" |
| Plastic (glossy) | specular + diffuse color | medium soft source | "soft highlight on glossy plastic" |
| Wood | diffuse with grain; lacquer adds specular | side light shows grain | "raking light revealing wood grain" |
| Fabric | mostly diffuse; velvet absorbs, satin specular | side/back for texture | "matte wool absorbing light," "satin catching a highlight" |
| Concrete/stone | diffuse, textured | raking light for texture; polished stone has sheen [AVB] | "raking light across rough concrete" |
| Car paint | clearcoat mirror over color | large soft sources, controlled reflections [AVB] | "long reflections of the soft light along the body lines" |

## Product principles [L Ch.12 topic; AVB]
Define shape with highlights and edges, not with fill. Reflections are designed: what is in the environment *is* in the product. Dark surroundings = dark reflections = premium contrast.

## Mirrors/polished surfaces
Light indirectly; watch for reflections of camera/crew/sources [A].

## AI failure watch
Every surface shiny ("render look") [AVB]; highlights with no source (F5); plastic skin (F18).


---
# Reference: motivated_lighting.md

# Motivated Lighting

## Definition
Light that appears to come from a source the viewer accepts as existing in the scene—visible (practical, window, sign) or implied off-frame (sun, lamp around the corner)—consistent in **direction, quality, color, and intensity** with that source. [L Ch.1; BB]

## Why
Believability keeps the viewer inside the story; the mind rejects false light and detaches to "examine the image" [L]. Motivation also gives the designer constraints that generate good choices.

## The motivation audit (for every light)
1. Origin: what is it in-world?
2. Reach: can it physically hit the subject from there?
3. Match: direction, hardness, color, intensity consistent with origin?
4. Evidence: are shadows/catchlights/reflections consistent?
5. Role: key, fill (bounce/ambient), separation (source behind), background, effect?

## Techniques [BB]
- **Carry the lamp:** hidden unit from the practical's direction, quality, color, on a dimmer.
- **Bounce as motivation:** light from a desk paper, a map, a white tablecloth — soft underlight that reads natural.
- **Bring it through the windows:** exterior units through openings; naturalistic, frees the floor.
- **Ambient base + accents:** soft overall level motivated by ceiling/sky, then accents on story points.

## Degrees of motivation (realism level)
- Natural: strict in-world only.
- Heightened: in-world sources, pushed intensity/color, "cheated" positions.
- Stylized: symbolic motivation (memory glow, divine light), still internally consistent.

## Motivation strictness (source_matrix D9)
Direction must never contradict a visible source. Intensity, color, and presence may be heightened once the audience accepts the world [R Khondji].

## Characters outside the light [R Khondji]
Motivated light need not land on the characters. Light the luminous world (windows, fixtures, bright backgrounds) and let characters step *into* it when the story propels them. This is a powerful video device ("she steps out of the dark doorway into the window light").

## Failures
F2 unmotivated key, F6 unmotivated rim, F12 fake beams, colored light without object.

## AI representation
Name the source and its location once, then let everything reference it: "…the only light is the red darkroom safelight above her; its glow reaches her face and hands, everything farther away sinks into red-black shadow." [AVB example pattern]


---
# Reference: natural_light.md

# Natural Lighting Engine (Sun, Sky, Daylight Windows)

## Core chain
**Sun position → direction → shadow length → color → intensity → environmental fill.** Never describe one link that contradicts another. [S; BB; L]

| Condition | Sun elevation | Direction/quality | Shadow length | Color | Contrast | Fill sources | Notes |
|---|---|---|---|---|---|---|---|
| Dawn (pre-sunrise) | below horizon | sky only, soft, directional glow from east horizon | none/faint | cool blue → pink at horizon | very low | sky dome | brief; quiet, fragile moods |
| Sunrise / sunset | 0–6° | hard but atmosphere-softened, horizontal | very long (≈10×+ height) | warm orange/red (~3,200K chart) | medium; skies bright | sky (cool), ground bounce | changes minute to minute |
| Golden hour | ~6–15° | low, raking, warm, slightly softened by air | long (≈4–9× height) | warm amber (~3,400K chart) | medium | cool skylight in shadows → warm/cool contrast | ideal backlit/side-lit; shadows blue-ish [S] |
| Mid-morning / afternoon | ~20–45° | hard, clear direction | ≈1–3× height | near neutral-warm | high | ground bounce, sky | good modeling; flattering side angles |
| Midday | 60–90° (latitude/season) | hard, top-down | short, under objects | neutral ~5,500K | very high | ground bounce (color!) | eye-socket shadows; "toppy"; avoid for faces or silk/shade [BB] |
| Overcast | any (hidden) | very soft, top-weighted | none/vague | cool ~6,500–7,500K | low | whole sky | flattering, flat; add negative fill for shape |
| Open shade | sun blocked, sky open | soft, from open-sky side | none | cool | low-medium | sky + bounce from sunlit ground/buildings | watch hot backgrounds [BB] |
| "Garage door" light | open shade with dark interior behind | soft from the open side | none | cool-neutral | medium, dramatic | ground bounce underlights | beautiful portraits [BB] |
| Blue hour / magic hour (after sunset) | −4 to −6° | sky only, soft | none | deep blue sky, practicals warm | balanced sky vs practicals | practicals, windows | 20–30 min usable; lights scrimmed down as sky drops [BB] |
| Dappled | any, through leaves | hard pattern on soft base | pattern | green-tinted bounce possible | high local | sky | texture |

(Elevation-to-shadow lengths are [S] geometry approximations.)

## Sun roles
- **Sun as key (side/¾):** strongest modeling; control with fill/silk.
- **Sun as backlight:** rim on hair/shoulders, face lit by bounce (add reflector) — often the most flattering and practical exterior solution [BB].
- **Sun blocked (shade/silk):** soft, even; mind background exposure.
- **Sun in frame:** flare, silhouette potential; exposure for sky vs subject decision.

## Windows by day [L Ch.1; BB]
Window light = direct sun (if any, hard, with frame shadows) + sky (large soft) + bounce from exterior ground/buildings + floor/wall bounce inside. With no direct sun it is soft, smooth, directional, and falls off quickly into the room (inverse square from a near large source). A single hard lamp through a window reads fake.
- North-facing/no-sun window → soft directional key, cool-neutral.
- Sun-facing window → hard patches with frame shadows on floor/walls, bright bounce filling the room warm-neutral.
- Sheer curtains → large soft source, warm if sun behind.
- Window as background → range problem (see contrast.md).

## Physical contradictions to reject
Golden hour with short shadows · midday with long shadows · overcast with hard shadows · sun-lit subject and sun-lit background with opposite shadow directions · blue hour with a hard sun key · golden-hour warmth in the shadows (shadows go cooler, lit by sky).

## Environmental fill by terrain
Sand/snow/concrete → strong bounce, low contrast, possible underlight (negative fill if unflattering) [L] · grass/forest → green bounce, darker · water → specular glints, moving reflections · urban canyon → bounce from buildings, sun only in slots.

## AI representation
"Late afternoon, low sun behind her and to camera-right, long shadows stretching toward camera, warm rim on her hair and shoulders, face lit softly by warm bounce from the sand, cool blue sky in the shadows."


---
# Reference: night_lighting.md

# Night Lighting Engine

## Principle
Night is **pools of motivated light in controlled darkness**, exposed correctly where light falls. It is not global underexposure [A] and not a blue-graded day. Every night setup names its sources.

## Source library
| Source | Quality | Color | Height/geometry | Behavior & use |
|---|---|---|---|---|
| Moonlight | hard-ish (clear) or soft (hazy) | physically slightly warm; **convention: cool blue** [S] | high, single direction | only key when other sources are absent (rural, blackout) [A]; shadows consistent |
| Sodium-vapor streetlight | hard, top | deep orange + green [BB] | high, periodic pools | classic urban/industrial night; skin sallow |
| LED streetlight | hard, top | cool/neutral white | high, sharper cutoff | modern cities; cleaner, colder |
| Neon / signs | soft-ish, area glow | saturated color | eye level to high | colored spill on faces/pavement; flicker optional |
| Storefront / windows | soft, large | warm (tungsten) or cool (LED) | eye level | fills sidewalk; silhouettes passers-by |
| Vehicle headlights | hard, low, moving | cool-white (LED/xenon) or warm (halogen) | low | sweeps; strong for reveals |
| Brake/tail lights | small, soft | red | low | red wash; danger, departure |
| Police/emergency | hard/strobed | red/blue alternating | high | tension; motivates color on skin |
| Interior practicals seen from outside | windows | warm | eye level | depth, "life inside" |
| Reflected city glow | very soft | orange/magenta-ish sky | top | lifts sky from black; urban |
| Wet surfaces | reflect all sources | source colors | ground | doubling of sources; streaks toward camera |
| Fire/torches | soft-hard, flicker | ~1,900K orange | low | intimacy/menace; flicker |
| Phone/screen | soft, small | cool | low, close | face underlit; isolation |

## Construction
1. Choose the dominant source (the key motivation) and its position relative to camera.
2. Place secondary sources in depth (background pools, windows, signs) for separation.
3. Decide the darkness: what is black, what is barely visible.
4. Backlight atmosphere/rain/steam with a source behind the subject if available.
5. Color map: pick the WB anchor (tungsten-anchored → moon/LED read blue; daylight-anchored → sodium reads deep orange).
6. Validate: every lit face has a source that could reach it.

## Night interiors [M; BB]
Often hard and moody; practicals and carried lamps; windows show exterior night (cool) or street spill.

## Day-for-night (historical/special) [M; BB]
Shoot sun as backlight, underexpose, cool the grade, avoid sky. For AI work, prompt true night with sources instead.

## Failures
F14 impossible night; blue-day look; bright sky at midnight; faces lit with no pool nearby.

## AI representation
"Night street after rain, a single sodium streetlamp overhead to camera-left casting an orange pool on the wet asphalt, long reflections streaking toward the lens; beyond the pool the street drops into darkness broken by a green pharmacy sign far behind him; his face half in the orange light, the other half lost in shadow."


---
# Reference: practical_lighting.md

# Practical Lighting

## Definition
Practicals = working lamps/sources visible in frame (table lamps, sconces, pendants, candles, screens, signs, fridges). [BB]

## Jobs a practical can do
1. **Prop/composition:** shows the world, adds depth and points of brightness in the background.
2. **Motivation:** justifies the direction/color of a hidden key (carried).
3. **Actual key:** only when close enough and dimmable without clipping (candles near faces, phone screens, bare bulb over a table).

## Rules [BB; L]
- Every practical on a dimmer; must *read on* without blowing to featureless white.
- Dimming incandescents warms them; have several bulb wattages.
- If the practical is supposed to light the actor but can't → **carry the lamp** from the same direction, quality, color.
- Practicals in the background should usually be **below or near** the subject's brightness unless the attention design says otherwise.
- LED/fluorescent/neon practicals need special dimmers or ND; they may carry green.

## Practical-driven scene design
- Choose which practical owns each actor.
- Distribute practicals in depth (fg, mg, bg) for layered night interiors.
- Let the room fall off between practicals (pools); that darkness is the mood.
- Keep lamp shades as soft sources (upward/downward spill on walls) — include the scallop of light on the wall above/below the shade.

## Placement changes the mood [R Kovacs]
Practical/candle **upstage** of the subjects → light travels toward camera, faces edge-lit, foreground dark → nocturnal, intimate. **Downstage** (camera side) → faces and foreground lit → open, less mysterious.

## AI representation
"A single table lamp beside the armchair casts warm light onto the side of his face nearest to it; the lampshade glows softly without blowing out; a bright scallop of light on the wall above the shade; the rest of the room in deep shadow."


---
# Reference: source_matrix.md

# Source Matrix & Cross-Source Reconciliation

Read this when you need to know *who supports a principle*, when sources disagree, or whether a technique is historical rather than current best practice.

## Contents
1. Source inventory & evidence grade
2. Per-source framework extraction
3. Common principles (multi-source)
4. Unique principles (single-source)
5. Terminology differences
6. Genuine disagreements → contextual decision rules
7. Outdated techniques
8. AI-specific extensions (not from the literature)
9. Coverage gaps

---

## 1. Source inventory & evidence grade

Tags used across all reference files.

| Tag | Source (as supplied) | What was actually available | Evidence grade |
|---|---|---|---|
| **[L]** | David Landau, *Lighting for Cinematography* (Bloomsbury 2014) | Preview only: Introduction + Chapter 1 full text; full table of contents (Ch. 2–14 titles). (Two uploads were byte-identical copies.) | **Primary, partial.** Ch. 1 principles cite directly; Ch. 2–14 known only by title. |
| **[BB]** | Blain Brown, *Cinematography: Theory and Practice*, 3rd ed. (Routledge) | Full text (~780 pp). Used: Visual Language, Visual Storytelling (Lighting as Storytelling, Film Noir, Light as Visual Metaphor), Color, Exposure/Measurement, The Tools of Lighting, Lighting Basics. | **Primary, full.** Strongest evidence base in this skill. |
| **[BBs]** | "Cinematography" by Blain Brown — **Bookey summary** | Third-party summary. Its chapter list (AD team, slating, audio…) matches a Brown *filmmaking-basics* title rather than *Theory and Practice*. | **Secondary summary.** Used only to corroborate [BB]. |
| **[M]** | Kris Malkiewicz (& M. David Mullen), *Film Lighting* — **Bookey summary** | Third-party chapter summaries (Anatomy of Lighting, Strategy, Lighting a Scene, Location). | **Secondary summary.** Principles usable; no quotations or specifics attributed to the authors beyond the summary. |
| **[A]** | John Alton, *Painting With Light* (1949) — **Bookey summary** | Third-party chapter summaries (Illumination, Mystery Lighting, Special Illumination, Close-up, Outdoor, Day & Night). | **Secondary summary of a historical text.** Philosophy durable; equipment/methods largely historical. |
| **[R]** | Benjamin Bergery, *Reflections: Twenty-One Cinematographers at Work* (ASC Press) | Photographed page scans; all 278 pages recovered by OCR (imperfect). Contains lighting plots, technical data, and reflected-stop tables per setup (e.g., rear window +1 stop, dark wall −2, faces relative to key). | **Primary, degraded.** Use for the *method* (plotting sources, stating every surface in stops relative to key), not for specific numbers unless verified. |
| **[ASC]** | *American Cinematographer Manual*, 10th ed. | Advertising sheet + table of contents only. | **Index only.** Confirms topic areas (exposure meters, filters, day-for-night, LED lighting, light sources & filters); no content extracted. |
| **[AVB]** | AI Video Bootcamp lesson guides: Light Logic; Depth & Framing; Camera as Language; Color Grading Reference; Camera Techniques visual guide | Full text (short guides with example prompts). | **Practitioner, AI-specific.** Good prompt heuristics; genre/color maps are simplifications; untested claims flagged. |
| **[S]** | Standard photographic physics & industry convention | Not from the uploads; added to close technical gaps (e.g., ratio→stop conversion, sun-angle shadow geometry, specular vs diffuse reflection). | Marked wherever used. |
| **[X]** | AI-generation extensions developed for this skill | Reasoned from how text-to-video models behave; not claims from any book. | Heuristic; test. |

**Requested but not supplied:** Mascelli, *The Five C's of Cinematography*; full Landau text; full Malkiewicz/Mullen text; full Alton text; ASC Manual body. Nothing in this skill is attributed to those beyond what the rows above describe.

---

## 2. Per-source framework extraction

### [L] Landau — "lighting sells the picture"
- **Philosophy:** the *how* of lighting is craft; the *why* is the art. Good lighting makes things look real; *real* (available) lighting often makes things look fake, because cameras have far less range than the eye. (Introduction, Ch. 1)
- **Four jobs of lighting:** exposure & selective focus; modeling & illusion of reality; emotion & mood; pictorial beauty. (Ch. 1)
- **Selective focus:** the eye goes to the brightest thing in frame; make the story subject slightly brightest, often subliminally (his *The Graduate* example). (Ch. 1)
- **Light physics as tools:** inverse-square falloff (distance → evenness vs. pools); reflection (all light bounces; bounce carries the surface's color); refraction (lenses concentrate "throw"); absorption (black kills bounce); filtration (gels subtract, so saturated gels cost intensity). (Ch. 1)
- **Four controllable attributes:** intensity, angle, texture (hard/soft), color. Soft can be made from hard, never the reverse. Shadows from angle create drama; straight-on light flattens and can add a dark rim that widens the subject. (Ch. 1)
- **Color temperature:** match sources (so gels behave predictably); dimming incandescents warms them. Kelvin reference values (candle ~1,900K; desk lamp ~2,800K; film light 3,200K; noon sun ~5,600K; blue sky 6,400K; chart also lists golden hour ~3,400K, overcast 6,500–7,500K). (Ch. 1)
- **Window realism:** a window admits sun + sky + bounce off ground/buildings + floor bounce; one lamp through a window reads fake. (Ch. 1)
- **Book structure implies the method:** subject → shot (three planes) → common setups (cross key, chicken coop, china ball) → movement/ambient soft → day exteriors → windows → night → color → scene (high/low key, ratios, chiaroscuro, Rembrandt, butterfly) → effects (fire, water, rain, fog, lightning, product) → nonfiction. (TOC only)

### [BB] Brown — goals, attributes, principles
- **Attributes of light:** hard/soft, altitude, direction, color, focus (confined/wide), texture (break-up), movement, intensity/contrast. (Lighting Basics)
- **Goals of good lighting:** full tonal range; color control; shape; separation; depth; emphasis; texture; mood/tone; exposure; balance; visual metaphor; invisible technique. (Lighting Basics)
- **Hardness = apparent source size relative to subject;** the sun is hard because it's far; soft sources must be close to stay soft (large soft source "just outside frame," moved in for close-ups). (Lighting Basics)
- **Core principles:** avoid flat front lighting; key from the upstage side; separate with backlight/kicker/background light; use shadows for chiaroscuro; aim for full tonal range; add texture (cookies, lace, charlie bars) when appropriate. (Lighting Basics)
- **Methods:** ambient base + accents; classical hard (one Fresnel per element); bring it through the windows; practicals & motivated light; carrying a lamp (hidden source matching the practical's direction, quality, color); back cross keys for dialogue. (Lighting Basics)
- **Every practical on a dimmer;** the more you dim, the warmer; practicals must look on without clipping to featureless white. (Lighting Basics)
- **Window problem:** actor against a daylit window forces a choice—silhouette, big fill, ND the window (ND .3/.6/.9/1.2 = 1–4 stops, with 85 for tungsten interiors), or **change the shot**. (Lighting Basics)
- **Day exteriors:** fill (HMI/reflectors), silk (soften/reduce contrast), open shade / "garage door" light, sun as backlight + bounce; watch hot backgrounds; sun moves fast—plan with sun apps. Magic hour = the ~20–30 min after sunset when sky matches practicals; lights must be scrimmed down as the sky drops. (Lighting Basics; Tools of Lighting)
- **Grip control categories:** reduction (nets: single ½ stop, double 1 stop), shadow-casting (flags/cutters), diffusion (silks, frost, grid cloth). (Tools of Lighting)
- **Color has two axes:** Kelvin (blue–amber) and green–magenta (CC/tint); fluorescents, CFLs, some HMIs/LEDs carry green; sodium vapor is orange-green, low-pressure sodium monochromatic and uncorrectable. Modern practice often lets off-color sources "go green" as style. (Color)
- **Exposure:** overall exposure (iris/shutter/ND) vs balance within frame (lighting's job); scene ranges can exceed 20 stops; meter the key with an incident meter, check highlights/shadows (quoted DPs: incident for midtones, waveform/spot for extremes). (Lighting Basics; Exposure)
- **Light as story:** noir chiaroscuro as moral ambiguity; half-lit face at a moment of indecision; *The Natural* as sustained light metaphor (golden backlit innocence vs. dark storm). (Visual Storytelling)

### [M] Malkiewicz (Bookey summary)
- Key need not be brightest if other bright elements balance the frame; key direction chosen from actor positions **and** natural sources in the setting.
- Fill reduces contrast; often near lens axis; its necessity depends on the key's character.
- **Backlight is partly a black-and-white-era holdover;** some cinematographers reject it as artificial; if used, motivate it by plausible off-camera sources, or the look turns glossy.
- Soft light suits modern naturalistic acting but excessive softness goes flat; hard light causes multiple shadows—control with cutters/flags.
- Night interiors often hard/moody; day interiors from windows. Different skin tones need exposure balancing; eye lights for sparkle.
- Location: scout sun paths; shoot wides in the best light; magic hour is brief; night-for-night uses existing street light plus fill; car interiors motivated by dash/street light, often backlit.

### [A] Alton (Bookey summary)
- Darkness triggers imagination and fear → mystery lighting through firelight, candles, sporadic sources; trend toward *realism* heightens mystery.
- **Rejects "underexposure = night."** Night feeling comes from correct exposure of motivated night sources.
- Streets have specific sources (store windows, lamps, headlights); slums/waterfronts suit sporadic pools; moonlight when all else is out.
- **Rain must be backlit;** fog needs lighting that preserves depth; mirrors/polished/wet surfaces lit indirectly to avoid glare and crew reflections.
- Close-ups: angle, simplicity, one-source effect even when several lamps are used; "clock system" and the practice-on-an-orange method for learning face modeling.
- Emulate natural light progression (sunrise → day → sunset → evening) for emotional arcs. Quoted in [BB]: "Light the people, not the sets."

### [R] Bergery / Reflections (OCR)
- Case-study method: each setup documented with plot, camera/lens/stock, lights, and **reflected light values in stops relative to key** (e.g., windows +1 to +1½, walls −1 to −2, faces with/without a lantern). Chapter titles include *Candlelit Dinner* (Kovacs), *Rembrandt Homage* (Angelo), *The Moving Source* (Rousselot), *Seven* (Khondji), *The Last Emperor* (Storaro), *Desaturating the Image* (Lenoir), *Fearless* (Daviau).
- Transferable rule: **describe every important surface as "±N stops relative to key."** This is the most portable way to specify contrast (adopted in `contrast.md`).
- *Lighting a Set* (Stephen Burum workshop): a "key" is any light you set exposure by — a frame can hold several keys (each actor, a doorway, a prop). **Inside cross-keys**: two keys placed more than 90° off the camera–subject axis so each rims the profile. Keep a **"value at key" (middle-gray reference) somewhere in frame**; faces may sit 1–2 stops under, but the frame needs the reference to feel complete. **Day vs night is largely the proportion of dark area in the frame.** Fill exists because nature fills (sky, clouds, ground bounce); soft light built for the wide but left unchanged for the close-up looks wrong and, printed down, gives muddy eye sockets.
- *The Single Source* (Jordan Cronenweth, commented by John Toll): one spotted unit outside a single basement window as moonlight rather than many hidden small units that would look spotty; method — "turn on a light and watch what happens," enhance only if needed.
- *The Moving Source* (Philippe Rousselot): Chinese lanterns moved with the action to simulate candles/practicals and for portraiture; in the workshop the man's close-up side-lit (dramatic) vs the woman's frontal (classical) from the same lantern logic. Rousselot credits Almendros: the act of looking comes before technique.
- *Candlelit Dinner* (László Kovács): candles placed **upstage** of the couple so light comes toward camera and the foreground goes dark → nocturnal mood; candles downstage light the foreground instead. ½ CTO on all units for a *subtle* candle color. A colored source pushed hot enough reads white on screen. A small hot spot (outside window) can complete the black-to-white tonal range. Movement inside shadow implies someone lurking → suspense.
- *Rembrandt Homage* (Yves Angelo): "the basis of photography is contrast"; the constant set decision is what to leave in shadow. Side key (Rembrandt's portraits are side-lit), bounced fill ≈ 4:1. Angelo avoids backlight entirely — prefers silhouetting against, or lighting, the background. "If the window is on the left, the light can't come from the right — but you don't have to be naturalistic all the time."
- *Seven* (Darius Khondji): **direction matters more than hardness/softness** — "direction is what gives soul to the light." Light is not necessarily on the characters: luminous elements sit behind them and they move into the light when action propels them. Hallways lit with sources placed *in frame*; reflections embraced rather than hidden; smoke so diffusion increases with distance; location's own green/orange colors enhanced with gels and dimmers; rain backlit from above in a cold color. A "flash of daylight" after long darkness gives rhythm in color and light. He admits one unjustified dramatic setup: once the audience is gripped you can do a lot, "as long as you don't jar the viewers."
- *Desaturating the Image* (Denis Lenoir): desaturation achieved either by process (bleach bypass: less color, more contrast, deep blacks, lost shadow nuance) or by **controlling color in front of the lens** (colorless wardrobe, props, makeup, ungelled light). Principle: much of a "look" is design and lighting, not only grading.
- OCR confidence is moderate; paraphrases here are from legible passages only.

### [AVB] AI Video Bootcamp guides
- Light Logic: give light a real source; hard vs soft by story; direction controls shape; color temperature sets emotion; motivate strong colors (safelight, brake light, exit sign); warm/cool contrast; materials react differently; anchor the source in the first shot; keep close-ups on the same logic. Checklist: source, hard/soft, direction, color, material response, sequence consistency.
- Depth & Framing: three planes; foreground object; atmosphere separates layers ("dust in a shaft of light makes god rays"); off-center; leading lines; lead room.
- Camera as Language: angle/size/lens meanings are directional, not fixed; describe camera position *and* focal length; aperture + distances for blur; camera bodies as "skin and color," chosen last.
- Color Grading Reference: mood→palette→prompt words; film-look shorthands; grade placed at end of prompt (claimed model weighting—unverified); "don't say colorful"; don't stack references; **grade must agree with lighting** (no warm golden grade under harsh fluorescents).

---

## 3. Common principles (≥2 independent sources)

| Principle | Support |
|---|---|
| Lighting is motivated: light must appear to come from a logical source; shadows must be consistent with it | [L] Ch.1, [BB], [M], [A], [AVB] |
| Flat, on-axis front light kills shape/texture; side/back light reveals form | [L], [BB], [BBs], [AVB] |
| Hard/soft is a function of relative source size; soft wraps and flatters, hard is dramatic and controllable | [L], [BB], [M], [AVB] |
| Shadow/darkness is expressive, not absence | [L], [BB], [A], [M] |
| Selective emphasis via brightness/contrast | [L], [BB] |
| Window light is a composite (sky + sun + bounce), soft unless direct sun | [L], [BB] |
| Colored light needs a believable source | [BB] (motivated), [AVB] |
| Color bounce contaminates (green lawn, colored walls); black absorbs bounce | [L], [BB] (implied in fill/negative) |
| Practicals must be controlled (dimmed) and dimming incandescents warms | [L], [BB] |
| Exposure and lighting are one problem (balance within frame) | [L], [BB], [R] |
| Rain/effects and atmosphere need backlight / directional sources to read | [A], [BB] (smoke makes shafts visible) |
| Continuity of source direction across coverage | [AVB], [BB] (coverage), [M] |
| Plan sun/time-of-day; magic hour is short | [BB], [M], [A] |

## 4. Unique principles worth keeping
- [L] "Good lighting makes things look real; real lighting makes things look fake."
- [BB] Upstage-side keying as a near-universal dialogue principle; back cross keys; carrying a lamp; "change the shot" as a lighting solution.
- [BB] Green–magenta as an independent axis from Kelvin.
- [A] Underexposure is not night.
- [A] One-source *effect* for close-ups even with multiple units.
- [M] The key need not be the brightest element.
- [R] Stops-relative-to-key annotation for every surface.
- [AVB] Anchor-first continuity for AI sequences; describe position *and* lens.
- [R Burum] Night vs day ≈ proportion of dark in frame; keep a middle-gray reference.
- [R Khondji] Characters can live outside the light and *move into it* when the story propels them.
- [R Kovacs] Source upstage → light toward camera → darker foreground, nocturnal feel.

## 5. Terminology differences

| Phenomenon | Variants | Skill's canonical term |
|---|---|---|
| Hard vs soft quality | texture [L]; quality [BB]; specular/diffuse [BB]; hard/soft [all] | **quality: hard ↔ soft** |
| Light position | angle [L]; direction + altitude [BB] | **geometry (side, height, angle)** |
| Brightness difference key/fill | contrast ratio, key/fill ratio [BB]; stops [R] | **ratio expressed in stops** |
| Rear-¾ grazing light | kicker [BB]; rim [M]; edge light [BB] | kicker (¾ back, one cheek); rim/edge (outline); backlight/hair (from behind/above) |
| Post-sunset balance period | "magic hour" [BB] = after sunset; common usage (and [AVB], [M] loosely) = golden hour before sunset | **golden hour** (sun low, above horizon) vs **blue hour / magic hour** (sun below horizon) — always specify which |
| Light reduction | scrim (on the lamp), net (grip frame) [BB] | both: reduce intensity without changing quality |
| Motivation | motivated lighting [BB]; logic [L]; light logic [AVB] | **motivation** |
| Existing light | available light / ambient (two meanings) [BB] | **available** (already there) vs **ambient base** (added overall soft level) |

## 6. Genuine disagreements → contextual decision rules

**D1. Is three-point lighting (esp. backlight) foundational or artificial?**
[L] teaches it as the base (Ch.3 title); [M] reports some cinematographers reject backlight as a B&W holdover; [BB] favors kickers/backlight for separation but insists on motivation.
[R] sharpens the split: Angelo never uses backlight (silhouettes or lights the background instead); Khondji uses hard ¾ rim with very soft opposite side light; Burum's inside cross-keys rim profiles deliberately.
→ **Rule:** use three-point *roles* (key, shadow control, separation), not three-point *placement*. Add backlight when (a) a real source sits behind the subject, (b) separation is otherwise impossible (dark hair on dark background) and realism is heightened not documentary, or (c) the style is glamour/commercial/music video. Otherwise separate with background tone, color, or atmosphere.

**D2. Match all color temperatures, or mix?**
[L]: make sources match so the image isn't "ugly and amateurish" and gels are predictable; [BB]: since the 1980s mixing is common and "letting it go green" is a style.
→ **Rule:** *Correct* when the brief is clean/commercial/beauty/corporate or when skin fidelity is paramount. *Mix deliberately* when the story benefits from place-specific color (sodium streets, fluorescent offices, neon) — but keep **skin on one dominant source** and choose the WB anchor consciously.

**D3. Hard classical vs soft modern.**
[A]/[BB-classical]: hard Fresnels on every element; [M]/[BB]: soft suits modern performance, but excess softness is flat.
→ **Rule:** soft key for naturalism, intimacy, beauty, broad blocking; hard key for noir, heat, interrogation, period-classical, sun realism, or when shadow shape is a story element. Often: soft key + hard accents (kicker, background slash, practical).

**D4. Light the people vs light the space.**
[A] (quoted in [BB]): "Light the people, not the sets." [L] Ch.4/[BB]: light the shot's three planes; ambient base + accents.
→ **Rule:** close coverage → people first. Wides, moving camera, and environmental storytelling → space first (motivated ambient + practicals), then accents on people.

**D5. Fixed emotional meanings of color/angle.**
[AVB Color Reference] maps mood→palette; [AVB Camera] says meanings are directional, not fixed.
→ **Rule:** treat palettes as *starting hypotheses*; final meaning comes from context and contrast with neighboring scenes.

**D6. Kicker convention.** [BB] notes hard kickers for men, soft for women.
→ **Rule (updated):** choose kicker hardness by the **face's texture and the story's tone**, not gender: hard for grit/edge/tension, soft for gentleness/beauty.

**D7. How to measure.** [BB]-quoted DPs split between incident meter, spot/zone, and waveform.
→ **Rule:** for AI work, specify relationships (stops or qualitative); for real plans, incident for key/midtones, spot/waveform for windows/practicals/skies.

**D8. Which attribute matters most — quality or direction?**
[BB]: hardness/softness is the attribute most often altered; [R Khondji]: direction counts more than hardness — it "gives soul."
→ **Rule:** decide direction first (it sets shape, mood, and continuity), then quality. When a look "doesn't work," test a direction change before a diffusion change.

**D9. How strict is motivation?**
[L][A][AVB]: consistency with sources is essential to belief. [R Khondji]: once the audience is gripped, unjustified dramatic light is permissible if it doesn't jar. [R Angelo]: direction must respect the window, but naturalism isn't mandatory.
→ **Rule:** *direction* consistency is near-absolute (never contradict a visible source's side); *intensity/color/presence* may be heightened or partly unjustified in heightened/stylized realism, at emotional peaks, after the viewer has accepted the world.

## 7. Outdated techniques (historical, not default)
- Carbon arcs, "Senior Solarspot" era units; mineral-oil (Nujol) fog; cornflake/gypsum snow [A] → modern: LED/HMI/xenon, water-based haze, commercial snow.
- Cold-colored sets for B&W separation [A] → relevant only for monochrome looks.
- "Video cameras are balanced to 3,200K" [L] → modern cameras select any WB/RAW; the principle (know what your source records as) stands.
- Dimming always warms [L][BB] → true for incandescent/tungsten; **not** for most LEDs (tunable).
- Printer lights, lab timing [R][ASC] → replaced by DI/grading; principle of shooting references remains.
- Day-for-night with blue filter [BB example, M] → still possible, but modern low-light sensors make night-for-night the default; in AI, simply describe night with sources.
- Gendered close-up conventions [A][BB] → replace with face-, character-, and story-based choices.

## 8. AI-specific extensions [X] (not claimed by any book)
1. Generators render *evidence* (shadow, highlight, falloff), not instruments → translate gear into visible outcomes.
2. Models default to over-fill ("render look") → explicitly state what is dark and how deep.
3. One key per prompt stated early reduces contradictory shadows.
4. Mixed-direction adjectives ("backlit, front-lit, dramatic side light") cause averaging → one geometry.
5. For video, specify light behavior over time (stable vs motivated change); unstated → flicker/drift.
6. Beams, rim light, and lens flare are over-produced by models → require justification and mention them only when wanted.
7. Repeat identical lighting phrasing across shots for continuity; change only deltas.
8. Camera/film-look names steer texture and grade, not geometry; treat as optional finish.
9. Placement of the grade at the end of the prompt ([AVB]) is a test-worthy heuristic, not a law.

## 9. Coverage gaps
- Mascelli's *Five C's* not supplied (camera angles, continuity, cutting, close-ups, composition); camera content here relies on [BB] and [AVB].
- Full Landau Ch. 2–14 not supplied (setups like chicken coop/china ball and ratio chapter known only by title). Ratio→stop math and classic portrait-pattern definitions (loop, split, broad, short) are **[S]**.
- ASC Manual technical tables not supplied; no photometric data cited.
