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
