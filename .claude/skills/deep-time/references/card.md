## Big ideas: Deep Time
The viewer is made to feel small. A slow, heavy camera pulls back through space (or back through time) while a giant counter rolls, then everything stops on one line of text. Use it for history, science, 'how long ago', scale and perspective hooks.

### The look
- Palette: space black #04040A, star white #F4F1E8, nebula dust in muted violet #3A2A5C and teal #1C4B55 at low opacity, sun gold #FFB347, counter text #EDE7DA.
- Type: Cormorant Garamond Light for the caption (sentence case, large), Space Grotesk Medium with tabular numbers for the counter, Space Mono caps for small units ("YEARS AGO", "LIGHT-YEARS").
- Layout: the scene fills the frame; counter centred in the upper third; caption appears in the middle at the end; bottom fifth stays dark and empty.
- Texture: three star layers with parallax, soft bloom on bright bodies, light grain, gentle chromatic fringe at frame edges.

### How it moves
- One continuous camera move, exponential: starts close on [MY START], accelerates outward (or back), and decelerates hard into [MY END]. Use a log scale so huge distances read smoothly.
- Planets/objects pass the camera with parallax and correct lighting from the sun (real 3D spheres in @remotion/three).
- The counter rolls with motion blur on digits, slows with the camera and locks on the final value.
- At 3.6 s the caption fades up letter by letter (the one style where a soft reveal is allowed: 4 frames per letter), the camera is still for the last second.

### Never
- Cartoon planets or flat clip-art.
- A constant-speed camera (it must feel like acceleration and arrival).
- Busy colourful nebulae. Space is mostly black.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion + @remotion/three cinematic deep-time scene: the camera starts close on [MY START] and pulls away on an exponential (log-scale) move, passing real lit 3D bodies with three parallax star layers, and decelerates hard into [MY END]. A big Space Grotesk counter rolls with motion-blurred digits and locks on the final value; at 3.6 s the caption "[MY CAPTION]" reveals in Cormorant Garamond Light. Space black #04040A, faint violet/teal dust, sun gold #FFB347, bloom and grain. Still for the last second.
```
