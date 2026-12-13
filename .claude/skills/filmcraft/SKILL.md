---
name: filmcraft
description: Use FilmCraft, the free open-source timeline video editor installed on this PC (Premiere-style), to build an editable project (.fcproj) from a cut, adjust or export it from the command line or MCP, or hand the user an edit they can change by hand. Use when the user names FilmCraft, wants a Premiere-like timeline, or wants an editable project instead of only an MP4.
---
# FilmCraft 0.21.1
App: `F:\ArtCraft\filmcraft\filmcraft.exe`. CLI: `F:\ArtCraft\filmcraft\filmcraft-cli.exe`. MCP server `filmcraft` (headless) in `.mcp.json`. Docs: `repos/guide-skills/storytold_filmcraft/docs` (start with `agents.md`).
- Find a command: `filmcraft-cli commands <word> --json` (748 commands), `describe <id>`. Times accept `seconds=`.
- Tested flow: `--save-as work/<job>/edit.fcproj import <files>` -> a `run` script with `file.newSequence {"fromItem":1}` and `timeline.place {"item":2,"track":"V1","seconds":4}` with `--project <p> --save` -> `inspect sequence` -> `export out.mp4`.
- Export on this laptop is software-only, about 4-5 fps at 1080x1920 (4 s of video took 30 s). Our FFmpeg pipeline stays the default for final masters; use FilmCraft for editable timelines.
- Headless FilmCraft can write anywhere the user can: save only under `work/` or `output/`, never over raw footage.
- The docs describe a newer build; in 0.21.1 `mcp` runs headless by default. To work in a visible window: start `filmcraft.exe --control 9886`, then use `filmcraft-cli --bridge 127.0.0.1:9886 <command>` (not tested yet).
