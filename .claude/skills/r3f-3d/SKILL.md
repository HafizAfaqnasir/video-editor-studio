---
name: r3f-3d
description: 3D motion graphics in code with three.js, React Three Fiber, React Three Rapier (physics - falling, colliding, stacking, shattering objects) and React Postprocessing (bloom/glow, depth of field, chromatic aberration, noise, vignette, glitch) rendered through Remotion. Use when the user wants a 3D scene, 3D logo/text, physics animation, glowing neon 3D look or filters on a 3D render.
---

# three.js + R3F + Rapier + Postprocessing (in Remotion)

Source clones for reading docs/examples (all MIT, cloned 2026-12-07):
- `repos/three.js` (examples in `examples/`, docs in `docs/`)
- `repos/react-three-rapier` (`readme.md` = full API; demos in `demo/src`)
- `repos/react-postprocessing` (`docs/` per effect)

## Where to build
`studio/reel-studio` has everything installed (2026-12-07): remotion 4.0.548, react 18, three 0.169, @remotion/three, @react-three/fiber 8.18, drei 9.122, @react-three/rapier 1.5 (+ @dimforge/rapier3d-compat), @react-three/postprocessing 2.19 + postprocessing.
**Working example (tested):** `src/r3f-test/` (`PhysicsGlow`: 5 neon cubes fall, bounce and land, Bloom glow). Copy its pattern.
`npx remotion render src/r3f-test/index.ts PhysicsGlow out/x.mp4 --gl=angle --browser-executable=<chrome.exe in cache/puppeteer>`

## Rules for video (deterministic frames)
- Use `<ThreeCanvas>` from `@remotion/three`; drive everything from `useCurrentFrame()`, never from `useFrame` clock time or `Date.now()`.
- **Physics: bake it, don't run `<Physics>` live.** Tested: `<Physics paused>` + `step()` does NOT move the bodies in Remotion renders (bodies are created after the frame is captured). Instead, like `src/r3f-test/PhysicsGlow.tsx`: `delayRender` -> `await RAPIER.init()` (`@dimforge/rapier3d-compat`) -> build the world, `world.timestep = 1/fps`, step once per frame and record every body's translation+rotation -> `continueRender` -> each frame set `<mesh position quaternion>` from `poses[frame]`. Deterministic and works with parallel rendering. For long/heavy sims, bake to a JSON file once and `staticFile()` it.
- Postprocessing: `<EffectComposer>` with `Bloom` (glow), `DepthOfField`, `ChromaticAberration`, `Noise`, `Vignette`, `Glitch`. Keep it light on the UHD 620.
- Render: `npx remotion render ... --gl=angle --browser-executable=<chrome.exe in cache/puppeteer>`; render a still first (`npx remotion still`) and look at it.
- Then composite into the edit (`motion-graphics` skill / `scripts/edit_video.py`).
