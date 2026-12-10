# Asma-ul-Husna — edit plan (draft, 2026-12-10)

## Reference analysis (A to Z)

| | Video 1: "Asma-ul-Husna (99 Names)" (eAlimTech) | Video 2: Coke Studio Special, Atif Aslam |
|---|---|---|
| Length / format | 3:32, 1200x720, 12 fps, AV1 | 3:24, 1280x608 (2.1:1 cinemascope), 25 fps |
| Look | Static space background (blue earth horizon + stars), palette navy #102050 / #001030 | Black stage, single warm top light, gold dust; palette black + amber #907040 / #604020 |
| Typography | Gold 3D-bevel Arabic calligraphy, centre; transliteration + English meaning (serif) under it. Name simply swaps every ~1.2-2 s, no animation | Gold calligraphy that **forms from / dissolves into gold particles** beside the singer, light rays behind it; English meaning as small subtitle in the letterbox bar |
| Edit | 25 scene changes (only the name swap), ~7 cuts/min, watermark top + bottom | One-take feel (0 hard cuts detected), slow push-ins, rack focus, close-ups of hands / face |
| Audio | Chant, -16.2 LUFS, LRA 4.1 (flat), peak -1.0 dB | Full production, -14.0 LUFS, LRA 12.2 (big dynamics), peak +0.4 dB (clips) |
| Music | ~143.5 BPM (71.8 felt), steady | ~143.5 BPM, 3 sections with 3 breaks (≈0:55, 1:45, 2:35) then outro, sparse intro 0:00-0:15 |

**What both do well:** gold calligraphy = the hero; meaning always on screen.
**What both miss:** meaning is in English only (no Urdu), names just appear (no "why" of each name), no grouping, no sense of progress through 99, no sound for each name.

## Our edit — "Noor ka Tasbeeh" (out of the box)

Concept: the whole video is a **99-bead tasbeeh of light**. Each name is "counted" — a bead lights, a soft tasbeeh click sounds, and the name is *written by light* (stroke-reveal of the calligraphy), then its meaning appears.

1. **Intro (0-15 s):** darkness, one gold bead, "هُوَ اللّٰهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ" writes itself; 99 beads fade in around a ring.
2. **Each name (~1.5-2 s, locked to the music beat):**
   - Arabic name: stroke-reveal + glow bloom (not a plain swap), big, centre.
   - Number "1/99" small on the ring; that bead lights up and stays lit.
   - Meaning in **Urdu (Nastaliq)** + English, kinetic: slides up out of the light line.
3. **Chapters by meaning, colour shifts with them:** Rahmat (mercy, Ar-Rahman…) = warm gold; Qudrat (power, Al-Jabbar, Al-Qahhar…) = deep amber/red; Ilm (knowledge, Al-Alim, Al-Khabir…) = cool blue-white; Takhleeq (creation, Al-Khaliq, Al-Bari…) = emerald; Noor/Baqa (An-Nur, Al-Baqi…) = white light.
4. **Breaks in the music (the 3 quiet spots):** camera pulls back, whole ring visible with all lit beads so far — a "breath".
5. **Outro:** all 99 beads lit, ring turns into an Islamic 8-point star, "اللّٰہ" in the centre, fade to black.

Background: black + subtle Islamic geometric pattern (slow rotate), gold dust particles, light rays — original, not copied from either video. No people, no watermark.

## Sound design
- Soft **tasbeeh bead click** on every name (synthesised, low, -24 dB under the music), small shimmer on the 3 chapter changes, low warm drone in intro/outro, reverb tail at the end.
- No "pop/whoosh" meme sounds (wrong tone for this content).
- Master: -14 LUFS, true peak -1 dB (fix the +0.4 dB clipping of the Coke Studio audio).

## Build
HyperFrames (HTML + GSAP) in `studio/`, Arabic font Amiri / Traditional Arabic, Urdu Jameel Noori/Noto Nastaliq; render 1920x1080 (or 1080x1920 for reels), then mix in FFmpeg. Name timings taken from the audio track (onsets) + checked by eye.

## Open questions (need the user's answer)
1. Audio: Coke Studio track (copyright = YouTube Content ID claim; fine for personal/WhatsApp, not monetisable) vs. a rights-free nasheed / own recitation.
2. Format: 16:9 YouTube, 9:16 reel, or both.
3. Meaning language: Urdu + English, Urdu only, or English only.
