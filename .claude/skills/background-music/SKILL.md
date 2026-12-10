---
name: background-music
description: Add background music under the dialogue - local file or a yt-dlp download of a track the user has rights to - looped, faded, low volume and auto-ducked under the voice. Use for music beds.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Background music

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\music.py --job <job> --file assets\music\<track>.mp3
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\music.py --job <job> --url "<link the user gave>"
```
- Only royalty-free / licensed music (YouTube Audio Library, NCS-style tracks with their attribution rules, the user's own). Ask the user for the link; don't pick random YouTube songs - Content ID will claim them.
- With no args it uses preset `music.file`, else the first file in `assets/music/`.
- Preset `music`: `volume_db` (-24 default; -18 louder, -30 quieter), `duck` (sidechain under voice at render), `fade_sec`.
