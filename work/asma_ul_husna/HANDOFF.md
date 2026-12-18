# Asma-ul-Husna LinkedIn edit — handoff (2026-12-10)

## Goal
Edit the LinkedIn video (a young man reciting all 99 names of Allah, 2:18, 480x848) into a "world-class
production house" 4:5 LinkedIn video: hook, typography (Arabic name + Urdu + English meaning),
motion design, grade, SFX, and the Coke Studio Asma-ul-Husna nasheed in the background.
Reply to the user in Roman Urdu.

## Done (v3)
- Source: `input/reference/li_video/li_video.mp4` (downloaded from https://lnkd.in/p/dmpF5pcA).
  References: `input/reference/asma_cokestudio.mp4`, `input/reference/asma_animated.mp4`.
- Remotion comp **AsmaLi2** (1080x1350, 30 fps, 4233 frames = 3 s hook + 138.1 s) in
  `studio/reel-studio/src/asma/`: `AsmaLi2.tsx`, `names.ts` (99 names ar/tr/ur/en/mood),
  `timesLi.ts` (start second of each name in the recitation), `faceLi.ts` (face tracking for auto-reframe).
  Layout: hook "٩٩" + question + name montage -> Act 1 mihrab (names 1-33) -> beads fly to a string,
  Act 2 full-frame (34-66) -> iris to circle, Act 3 wall of names (67-99) -> outro ayah 42:11.
- Graded video: `studio/reel-studio/public/asma/bg.mp4`.
- Audio: `work/asma_ul_husna/voice.wav` (clean voice, starts at 0 — delay 3 s in the mix),
  `music_edit.wav` (Coke Studio **instrumental only**, Demucs, cut so breaks land on act changes),
  `sfx2.wav` (bead clicks, hook booms/ticks, risers + booms at 56.14 s and 91.75 s, outro shimmer),
  `mix2.wav` (final mix v3, -14 LUFS).
- Renders: `work/asma_ul_husna/v3_noaudio.mp4` (picture only), `asma_v3_review.mp4` (grain + mix2, 138 MB),
  `asma_v3_phone.mp4` (720p, 24 MB, sent to user).
- Demucs stems: `work/asma_ul_husna/stems/coke.wav` (full mix), `stems/htdemucs/coke/{vocals,no_vocals}.wav`.
  Demucs venv: `tools/demucs-venv`.
- Scripts (scratchpad, may be lost on reboot): `music_edit.py <src.wav> <out.wav>` (cut list: out 3.0+ <- src
  16-68.1, 69.1-102.8, 149.9-177, 128-144.3, 195.1-203 snapped to beats; reversed swell as hook riser),
  `sfx2.py`, `face_track.py`.

## Next step (user chose option A)
Background = the **full Coke Studio nasheed WITH Atif Aslam's vocals**, softly under the boy's voice; the boy's voice stays in front.
1. Run the same cut list on the full mix: `music_edit.py work/asma_ul_husna/stems/coke.wav work/asma_ul_husna/nasheed_edit.wav`
   (recreate the script from the cut list above if the scratchpad is gone).
2. Mix like mix2 (voice: adelay 3000, EQ -2 dB@180, +2.5 dB@3.2k, light aecho), but nasheed louder than
   before (about -5 dB instead of -9), EQ dip around 3 kHz, gentle sidechain duck (ratio ~2) so the
   reference feel is clearly audible; sfx2 at -11 dB; loudnorm I=-14 TP=-1.5; alimiter level=false.
3. Remux with no video re-encode: `ffmpeg -i asma_v3_review.mp4 -i mix3.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest asma_v4_review.mp4`,
   plus a 720p phone copy (<30 MB) to send.
4. Stop for review. Remind once: Coke Studio music is copyrighted (LinkedIn may mute/remove it).

## v4 done (2026-12-10) — audio only, awaiting review
- `nasheed_edit.wav` = full Coke Studio mix (with Atif's vocals), same cuts as `music_edit.wav` (beats taken from no_vocals so the cut points are identical; script `nasheed_edit.py` <src> <out> <beat_src>).
- `mix3.wav`: voice as mix2; nasheed -7 dB (not -5: at -5 the voice was only 0-2.5 LU over the bed), EQ -5 dB @3k (1.3 oct) and -2 dB @1.2k, sidechaincompress thr 0.04 ratio 2.2; sfx2 -11 dB; 2-pass loudnorm -14 LUFS linear, alimiter 0.84 level=false. Result -14.0 LUFS, TP -1.5. Voice over bed: +7.0 / +3.3 / +4.8 / +5.6 LU (hook-act1 / act2 / act3 / outro).
- `asma_v4_review.mp4` (v3 picture copied + mix3), `asma_v4_phone.mp4` (v3 phone picture copied + mix3, 25 MB, sent).
