## Tech and sci-fi: Hologram
An object rebuilt in light. A projector disc on a dark floor beams up a cyan wireframe of the subject, which rotates slowly while data labels tick in beside it. Use it for tech, futures, product reveals, anything that should feel 'next level'.

### The look
- Palette: near-black blue #03070D background, hologram cyan #3FE0FF, deep cyan #0A8FB3 for back faces, white-hot #E9FCFF for rim highlights, one warning amber #FFB020 for a single callout.
- Type: Rajdhani SemiBold caps for labels, JetBrains Mono for numbers.
- Layout: projector disc in the lower third (above the empty bottom fifth), the hologram floats above it at frame centre. Labels on thin leader lines left and right.
- Texture: additive glow (bloom) on all lines, horizontal scanlines at 4 px pitch moving upward, faint volumetric beam cone from disc to object, dust specks in the beam.

### How it moves
- 0-1 s: the disc lights up ring by ring, the beam cone grows upward.
- 1-2.5 s: the object builds from bottom to top as wireframe edges trace on (a horizontal scan plane sweeps up and leaves edges behind it).
- Object turns slowly (about 25 degrees over the clip) on a real 3D camera; edges facing away are dimmer.
- Labels: leader line draws, then numbers count up in mono. Every ~1.2 s a 2-frame glitch: a horizontal slice shifts 8-20 px and the cyan splits into RGB.
- Last 0.8 s: steady, only the scanlines and dust keep drifting.

### Never
- Solid shaded surfaces. It is light and edges, with a faint fill at most 12% opacity.
- Constant heavy glitching. Glitches are short and rare.
- Rainbow colour. Cyan family plus one amber.
- Flat 2D drawings pretending to be 3D: use @remotion/three with real geometry.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion + @remotion/three animation: a glowing cyan (#3FE0FF) wireframe hologram of [MY OBJECT] projected from a disc on a near-black #03070D floor. Disc lights ring by ring, a volumetric beam rises, a scan plane sweeps up and builds the wireframe edge by edge. The object turns ~25 degrees, back edges dimmer, bloom on all lines, 4 px upward scanlines, rare 2-frame RGB glitches. Callouts [MY LABELS] on leader lines in Rajdhani + JetBrains Mono, one in amber #FFB020. Hold still for the last 0.8 s.
```
