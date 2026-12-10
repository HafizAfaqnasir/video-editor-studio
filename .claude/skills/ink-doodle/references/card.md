## Faceless explainers: Ink Doodle
A drawing that makes itself. Thin black ink lines with a human wobble draw a simple scene, flat colour floods in behind the lines, and a handwritten caption finishes it. Use it for faceless explainers, storytelling beats, 'imagine this' moments.

### The look
- Palette: warm paper #F7F1E3, ink #1A1A1A, flat fills from a small set: tomato #E4572E, sky #76B7E5, butter #F3C969, sage #8DB48E. Max three fills per scene.
- Type: Caveat Bold for the caption, Patrick Hand for small labels.
- Layout: one clear scene in the middle 60% of the frame, generous paper around it, caption above or below the drawing, bottom fifth empty paper.
- Texture: paper fibre texture, ink lines 5-7 px with slight width variation, fills slightly offset from the lines (misregistered by 4-6 px) like a risograph.

### How it moves
- Lines draw on along their paths (stroke-dashoffset per path) in a believable drawing order: big shapes first, then details, then the face. Each path takes 6-12 frames with ease-in-out.
- Line wobble: re-jitter path points every 3 frames ('line boil'), tiny amplitude (1-2 px), seeded.
- Fills flood in 4 frames after their outline closes, like a marker pass (a quick wipe in the stroke direction).
- The figure does one small action at the end (a wave, a jump, a head turn) on 2s (animated every 2 frames).
- Caption writes on letter by letter, then everything holds still apart from the line boil.

### Never
- Perfectly smooth vector lines or gradients.
- Fading anything in: lines draw, fills wipe.
- Detailed realistic drawing. Round head, simple body, few lines.
- Copying a known character or cartoon.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion hand-drawn ink doodle of [MY SCENE] on warm paper #F7F1E3. Thin wobbly black #1A1A1A ink lines draw on along their paths in drawing order with a subtle seeded line boil every 3 frames; flat fills (max three of tomato #E4572E, sky #76B7E5, butter #F3C969, sage #8DB48E) wipe in slightly off-register after each outline closes. A round-headed stick figure does one small action on 2s at the end. Caption "[MY CAPTION]" writes on in Caveat Bold. No fades, no gradients.
```
