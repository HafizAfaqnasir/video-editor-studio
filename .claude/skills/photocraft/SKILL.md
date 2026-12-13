---
name: photocraft
description: Use PhotoCraft, the free open-source Photoshop-style editor installed on this PC, for layered images and PSD files (thumbnails, posters, product cut-outs, batch edits, format conversion). Use when the user names PhotoCraft, needs a PSD or layered file, or wants a thumbnail they can keep editing.
---
# PhotoCraft 0.24.6 (early alpha)
App: `F:\ArtCraft\photocraft\photocraft.exe`. CLI: `photocraft-cli.exe` in the same folder. MCP server `photocraft` (headless; reads `F:\video-editor`, writes only to `work/photocraft`). Docs: `repos/guide-skills/storytold_photocraft/docs`.
- `convert in.png out.psd` (tested), `info file.psd`, `batch` for a folder, `commands` for the engine commands, `run` to apply them in order.
- Keep the layered file (.psd or .pcraft) and export a flat PNG/JPG beside it. Never overwrite the user's original.
- Open the result and look at it before showing it: the app is an alpha.
