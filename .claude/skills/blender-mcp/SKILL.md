---
name: blender-mcp
description: Let Claude drive Blender (build 3D scenes, materials, lighting, cameras, render stills/animations) through the MCP for Blender server (ahujasid/mcp-for-blender). Use when the user wants a 3D scene, product render or animation made in Blender, or asks to connect Blender to Claude.
---

# MCP for Blender

Source: `F:\video-editor\repos\mcp-for-blender` (GPL-3.0, cloned 2026-12-07; README has the full tool list).

## Status on this laptop (installed + tested 2026-12-07)
- Blender 5.3.0 **portable** at `F:\Blender\blender-5.3.0-windows-x64\blender.exe` (the `portable\` folder keeps prefs/addons on F:, not in AppData on C:).
- Addon `blender_mcp.py` installed in `portable\scripts\addons` and enabled; it starts its socket server (port 9876) when Blender opens with its window (not in `--background` mode).
- MCP server registered for this project in `F:\video-editor\.mcp.json` (`uvx mcp-for-blender`, `DISABLE_TELEMETRY=true`, uv cache on F:). Tested: socket `get_scene_info` answered with the default scene.
- To use: open Blender (`Start-Process F:\Blender\blender-5.3.0-windows-x64\blender.exe`), then the `blender` MCP tools are available in a Claude Code session started in `F:\video-editor` (approve the project MCP server once when asked). If they are missing, the session needs a restart.
- Update later: `uvx mcp-for-blender update` (then re-run `install-addon --addons-dir <portable>\scripts\addons`).
- Never run the `irm ... | iex` one-line installer from the README.

## Use in the pipeline
- Build the scene with the tools, render frames/MP4 to `work/<job>/blender/` (Eevee is faster on integrated graphics; keep 1080p, low samples for drafts).
- Then composite/insert with our FFmpeg pipeline or Remotion. Lighting ideas: `cinematic-lighting` skill.
- The server can run arbitrary Python inside Blender: save the .blend before big changes. Asset downloads (Poly Haven, Sketchfab, Hyper3D) only with the user's OK; Hyper3D/Sketchfab may need their keys.
