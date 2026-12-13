# How to use this folder (capabilities stay in the folder, not in your Claude)

All ~916 skills live in **`.claude/skills/`** inside this repo. Claude Code loads these
as **project skills** — they work **only while this folder is open**. They are NOT added
to your global Claude account, so any other folder or session does not get them. Open the
folder → capabilities. Open something else → they are gone. That is the whole design.

## Desktop (Claude Code on your computer)
1. Clone once: `git clone https://github.com/HafizAfaqnasir/video-editor-studio`
2. Open **that folder** in Claude Code (or `cd` into it and run `claude`).
3. The skills in `.claude/skills/` are active immediately — nothing installed globally.
4. For the heavy **tools** (ffmpeg, WhisperX, ComfyUI, Blender, models), run the
   project setup once: `setup.ps1` (Windows) — see `SETUP.md`. These install into this
   folder / your machine for this project, not into Claude.
5. Optional extra skills from public repos (still folder-scoped):
   `bash tools/install_extra_skills.sh` — it writes into **this folder's**
   `.claude/skills/`, never your global `~/.claude/skills`.

## Web (claude.ai/code)
1. New session → Repository: **video-editor-studio** → Environment: **video-editor-studio**.
2. The skills are already in the repo, so they load for this project only.
3. The environment's setup script installs the heavy tools into the cloud container for
   this project. Nothing touches your account-wide Claude.

## Keep it out of global Claude
- Do **not** copy `.claude/skills/*` into `~/.claude/skills` — that would make them global.
- Private client/paid skills are intentionally **not** in this public repo (see `.gitignore`);
  keep those in a separate **private** repo and open that folder when you need them.
