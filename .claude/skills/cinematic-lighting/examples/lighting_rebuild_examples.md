# Lighting Rebuild Examples (CRITIQUE & REBUILD modes)

## R1 — Weak prompt
**Input:** "Cinematic portrait of a detective in his office at night, dramatic moody lighting, volumetric light, rim light, neon, 8k, ultra realistic."

**Critique (Detection → Cause → Correction)**
1. **F1:** no source or direction → the model will fill evenly → name the key source.
2. **F12:** "volumetric light" without source or particulate → cut it, or justify it with a desk lamp and cigarette smoke.
3. **F6:** rim light with no source behind → use the window behind him with street light.
4. **Colored light without an object:** "neon" → a sign outside the window.
5. **F19f:** adjective stack → one mood phrase.

**Rebuilt LIGHT_SPEC**
- Key: green-shaded desk lamp, low, camera-right. Hard-ish, warm, lighting his hands and the underside of his face.
- Separation: red neon sign outside the rain-streaked window behind him, giving a red edge on shoulder and hat.
- Atmosphere: cigarette smoke → only the beam from the lamp shade reads.
- Darkness: the room.

**Rebuilt prompt**
```
Medium shot, night, a detective sits at a cluttered desk in a dark office. His only key is a green-shaded desk lamp at his right, low and close, throwing warm light onto his hands, the papers, and the underside of his face; the rest of his face falls into shadow under the hat brim. Behind him, a rain-streaked window shows a red neon sign outside, laying a thin red edge along his shoulder and hat. Cigarette smoke drifts through the lamp's light. The office walls and corners stay in deep shadow. 40mm lens, eye level. Tense. Lighting steady, the neon flickers faintly.
```

**What changed:** every light now has an object; the rim is explained by the neon; beams are limited to smoke under the lamp; darkness is declared.

## R2 — Image critique (described)
**Input:** A generated image of a woman on a beach at sunset. Her face is evenly bright from the front, her shadow falls toward the sun, the sky is orange, and there is a hot rim on both sides of her head.

- **F4/F3:** the frontal key contradicts a sun in front of the camera, and the shadow points toward the sun, which is impossible. **Fix:** the sun as backlight, shadow toward camera, face lit by sand bounce.
- **F6:** a bilateral rim implies two backlights. **Fix:** a single rim on the sun side.
- **F13:** the skin is neutral-white under an orange sunset. **Fix:** warm bounce on the face, with a cooler sky fill on the shadow side.
- **One best fix:** make the sun a backlight and let bounce light the face.

## R3 — Real-world plan rebuild
**Input plan:** "Interview: key light on the camera left, fill light on the camera right at the same power, backlight, white wall behind."

- **Problems:** F9/F10 flat (equal fill); F16 bright white wall; F7 formula.
- **Rebuild:**
  - Soft key through a large diffusion on the far (upstage) side of the subject's eyeline.
  - Fill = a bounce card at −1½ stops, or negative fill for drama.
  - Drop the wall 2 stops: flag the key off it, and add a practical lamp in the background for depth.
  - Backlight only if a window or practical motivates it; otherwise separate with tone.
