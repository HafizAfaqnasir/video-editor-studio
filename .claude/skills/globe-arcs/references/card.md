## Global reach: Globe Arcs
One place reaching the world. A dark globe made of thousands of dots turns slowly; glowing arcs launch from the home city and land on destinations with a ripple. Use it for global customers, travel, shipping, 'people from X countries watched this'.

### The look
- Palette: background #05070B with a faint radial glow #0D1622 behind the globe; land dots #5B6B80; ocean has no dots; arcs orange #FF7A1A with a white-hot head #FFE6CC; home marker #FFFFFF; atmosphere rim #2B6CFF at low opacity.
- Type: Inter Tight Bold for the stat, IBM Plex Mono caps for city labels.
- Layout: globe 95% of frame width, centre around 45% height; stat in the upper area; bottom fifth empty.
- Texture: dots are tiny spheres/points (about 8,000-12,000) sampled from a real land mask; arcs have additive glow; thin atmosphere halo.

### How it moves
- Globe rotates slowly (about 30 degrees over the clip) on a slight tilt so the home city turns to face camera at ~1 s.
- Arcs: each is a great-circle curve lifted off the surface (height proportional to distance). The glowing head travels over 0.6 s with a fading trail; a ring ripple expands where it lands. Launch them ~0.35 s apart.
- City labels pop up at each landing (scale 0->100% in 5 frames).
- The stat counts up as arcs land and locks on the final value.
- Last 0.8 s: rotation eases to a stop, arcs stay drawn and glowing.

### Never
- A textured photo-Earth. It is dots and light only.
- Straight lines across the globe: arcs must follow the sphere.
- Arcs all launching at once.
- Wrong geography: use real latitude/longitude for every city.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion + @remotion/three animation: a dark globe of ~10,000 land dots (#5B6B80, from a real land mask) on #05070B with a thin blue atmosphere rim, rotating slowly so [MY HOME] faces camera. Orange (#FF7A1A) glowing great-circle arcs launch from [MY HOME] 0.35 s apart to [MY PLACES] (real lat/long), each landing with a ring ripple and a mono city label. The stat "[MY STAT]" counts up in Inter Tight Bold. Ease the rotation to a stop and hold for the last 0.8 s.
```
