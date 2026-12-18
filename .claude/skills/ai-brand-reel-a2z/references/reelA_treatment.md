# Reel A "Sunday plans?" - director's treatment (2026-12-10)

## Idea in one line
Every Karachi family group fights about Sunday plans. Ocean Mall is the one answer the whole group agrees on.
Feeling: "yeh toh meri family hai" (recognition) -> laugh at the chaos -> warm relief. The viewer comments and tags.

## Creative rules
- **Contrast is the story:** chaos (fast, bouncy, noisy) vs. the answer (still, premium, calm).
  Motion personality: **Playful** for the chat (150-300 ms, ease-out-back, 10-15% overshoot) -> **Premium** for the brand finale (450-600 ms, no overshoot).
- **World:** not a dark chat screen. A warm cream studio (#F6EFE5) with soft key light from the top left, contact shadows and a shallow depth of field. Feels like a toy commercial, not a screenshot.
- **The phone:** a real 3D phone (charcoal #222222 rounded body), generic chat design, no WhatsApp/iMessage look.
- **Colour = character** (taken from the brand book's meaning for each colour):
  | Member | Bubble | 3D prop next to the bubble | Why |
  |---|---|---|---|
  | Beta (me) | charcoal | - | the one asking |
  | Ammi | Ocean Red | shopping bag | red = offers |
  | Abbu | paper white + charcoal text | steaming plate | food |
  | Bhai | Ocean Green | game controller | green = activity |
  | Choti | Ocean Yellow | carousel horse | yellow = fun |
  | Dadi | cream + gold rim | AC snowflake + prayer mat | comfort |
  The props are low-poly 3D toys in brand colours, built in code, so everything looks like one world.
- **Bubbles are 3D slabs** (rounded, about 4 cm thick): each one lifts off the screen and floats in space around the phone.
- **Type:** headline Bodoni (Bodoni MT is not on this PC, so use free *Bodoni Moda* as a stand-in or get the font from the client); chat text Segoe UI Semibold (installed). Max 2 lines per bubble.
- **Safe area:** everything important between 270 px from the top and 675 px from the bottom, 72 left / 160 right.

## Shot by shot (15 s, 30 fps, 1080x1920)
| # | Time | Picture | Camera | Sound |
|---|---|---|---|---|
| 1 Hook | 0-1.5 s | Tight on the phone screen. A banner "The Family · 6 new messages" buzzes. Bodoni line at the top: "Every family group on a Saturday night:" | Macro, phone slightly tilted, small push-in | Phone vibration (haptic buzz), a soft room tone |
| 2 Ask | 1.5-2.5 s | Beta: "So... Sunday plans?" charcoal bubble lifts off the screen | Slow pull back starts, phone tilts 12° | Send "tick" |
| 3 Answers | 2.5-7.5 s | Ammi, Abbu, Bhai, Choti, Dadi answer one by one. Each: typing dots 0.3 s, bubble pops 0 -> 104 -> 100% from its tail, its 3D prop jumps out beside it, bubbles stack in depth around the phone | Pull back continues; beats speed up: 1.0 / 0.9 / 0.8 / 0.7 / 0.6 s (comedy accelerando) | Each member has their own pop pitch (a small sound signature per character), music in on a light playful beat, one pop per beat |
| 4 Chaos | 7.5-9 s | Five "typing..." at once, bubbles overlap and wobble, the phone shakes (3 oscillations). Gag: "Abbu is typing..." never finishes | Handheld jitter, slight crash zoom | Buzzes layered, music builds |
| 5 Silence | 9-11 s | **Everything freezes in mid-air.** Dadi's voice note glides to the centre, waveform plays, subtitle: "Ocean Mall. Everyone's happy." | Camera locks, dead still | **Hard cut to silence**, then only Dadi's voice (empty silence makes it land) |
| 6 Answer | 11-13 s | All bubbles and props fly together along three curved paths = the logo's red/yellow/green sweep, into a 3D Ocean Mall tower that rises from the floor; its windows light up gold. "Sorted." in Bodoni Italic | Camera rises and arcs around the tower (premium ease, no bounce) | Whoosh, music drops into a warm full chord |
| 7 End card | 13-15 s | Cream card, logo (master artwork), "One visit. A whole day out.", small red/yellow/green accent bar. Hold 2 s | Still | Soft brand chime, music tail |
Works with the sound off too: every beat can be read on screen.

## Sound
- Hierarchy: Dadi's voice > pops/buzz > music. Mix for phones, about -14 LUFS, limiter at -1 dB.
- Music: a light, playful royalty-free track at 100-110 BPM; we line the pops up to its beats (`beat-sync`).
- Dadi's voice: **best is a real recorded voice** (someone on your team, 3 seconds, phone recording is fine). Kokoro (free, local) is a fallback, but it has no convincing elderly voice.

## Copy (English)
- Caption: "Who's who in your family group? Tag them 👇" · #OceanMall #Karachi #SundayPlans
- Pinned comment: "Ammi, Abbu, Bhai, Choti or Dadi: which one are you?"

## How we build it (our tools)
1. **Style frames first:** 3 stills (hook, chaos, tower) from Remotion -> your approval.
2. Code: `studio/reel-studio/src/styles/ChatFamily.tsx`, `@remotion/three` + drei (RoundedBox, Text with Segoe/Bodoni font files), every move driven by `useCurrentFrame()` + `spring()`, seeded randomness for the shake.
3. Look: light depth of field, soft bloom only on the tower windows, 2% film grain, vignette.
4. Render 720p review in the background (CPU, several minutes), self-QC with `watch`, then the final 1080x1920 to `output/`.
5. Audio: pops/buzz from our SFX pack (`assets/sfx`), music + mix with `background-music` / `audio-polish`.

## Never
Real chat-app branding · all messages at once · fading text · more than 2 lines per bubble · logo stretched or recoloured · text inside the bottom 675 px.
