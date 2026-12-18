---
name: anymachine
description: AnyMachine pipeline for building and rigging working mechanical 3D models in Blender (walkers, robots, hinged props, soft goods) with every control a 0-1 parameter. Use when the user wants a mechanical model that moves, or names AnyMachine.
---
# AnyMachine (runs from the clone)
Clone: `F:\video-editor\repos\pdf-skills\apekshik_anymachine` (MIT). Read `PIPELINE.md` first, then the closest example folder (`stilt`, `quadruped`, `spider`, `hardsurface`, `backpacks`).
- Large media (.glb, .blend, images, video) were left out of the checkout. Fetch one when needed: `git -C <clone> show HEAD:<path> > <file>`.
- Blender: `F:\Blender\blender-5.3.0-windows-x64\blender.exe` (or the `blender-mcp` skill).
- The reinforcement-learning parts (`rl/`) need a GPU; skip them on this laptop.
