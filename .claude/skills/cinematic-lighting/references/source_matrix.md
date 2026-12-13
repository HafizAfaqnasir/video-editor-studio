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
