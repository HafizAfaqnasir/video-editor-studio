---
name: anymachine
description: AnyMachine (apekshik/anymachine) - a step-by-step pipeline for an agent to build working, rigged, animated machines and complex hard-surface objects (walkers, spiders, helicopters, lifeboats, laptops) in Blender from a concept painting, one Python build script per object. Use when the user wants a moving machine, mech, robot, vehicle or detailed hard-surface prop modelled in Blender, or names AnyMachine.
---

# AnyMachine (local copy)

Source: /home/user/app.txt/video-editor-studio/repos/web/apekshik_anymachine

Read `PIPELINE.md` first: part 1 is machines that move (rig, hydraulics, animation), part 2 is complicated static objects.
Worked examples, each with its build script, refs, renders and notes: `stilt/`, `spider/`, `quadruped/`, `laptop/`, `backpacks/`, `hardsurface/`, `rl/`.

Blender here: `blender` (4.0, apt) - run headless with `blender --background --python <script>`; for the live MCP use Xvfb and the blender-linux MCP server.
The person chooses the design and approves each stage, as PIPELINE.md says. Paid GPU rendering or image generation needs the user's OK first.
