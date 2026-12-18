---
name: "dlh-kids-rhymes-production"
description: "End-to-end production of DLH Kids Rhymes videos (ages 0-5, ABCD and counting, 3D cartoon, Afrobeat): locked characters, asset prompts, song, Google Flow shots, QC and full edit. Use for any DLH rhyme video."
---

# DLH Kids Rhymes: Full Production Playbook

This is the complete, tested workflow from the first rhyme video, "ABC Jump & Sing (A to M)". Read `dlh-client-brief` first. Work **one step at a time**: give one prompt, wait for the user's result, QC it, then give the next. Talk in Roman Urdu; write prompts in English.

---

## 0. Series status

- **Episode 1 (done, v2 delivered):** ABC Jump & Sing, letters **A to M**, 2:15 (3.5 s banner intro + 2:11.6 song). Remaining: replace the M placeholder with a real S17 shot, and check the "brr" line in the song at about 1:16.
- **Episode 2 (next):** **N to Z**, same characters, set, structure and edit system. The end card already teases "Next time: N to Z!".
- **Later:** 1-2-3 counting rhymes, using the same kids and playroom.

Why A–M and not A–Z in one video: toddlers need about 5 seconds per letter. 26 letters would not fit 2 minutes with an intro, chorus and end card, and the series split doubles episodes.

## 1. Locked assets (never regenerate; reuse these files)

All images are 16:9 on a plain mid-gray background, in an original 3D animated children's feature-film style.

| File | What |
|---|---|
| `Kofi_Headshot.png`, `Kofi_Sheet_Full.png`, `Kofi_Sheet.png` (headless) | Kofi |
| `Amara_Headshot.png`, `Amara_Sheet_Full.png`, `Amara_Sheet.png` | Amara |
| `Leo_Headshot.png`, `Leo_Sheet_Full.png`, `Leo_Sheet.png` | Leo |
| `Kids_Lineup.png` | All three, heights locked (Leo was shrunk to about 75% in post) |
| `Playroom_34View.png` (book-cover text blurred out), `Playroom_Reverse.png` | The set |
| `S02_Frame.png`, `S03a_Frame.png` | Real frames from approved clips, all eyes open; best room and lighting references for video |
| `DLH_KidsTV_Banner_ABC.png` | 16:9 thumbnail and intro banner |
| `gfx/logo.png` | Client logo cut into a circular sticker |

### Character bible (paste word for word)
- **KOFI (always LEFT in group shots):** 5-year-old boy, about 108 cm, warm light-brown skin, round friendly face, short tight curly dark-brown hair, big warm dark-brown eyes, sunny-yellow **SHORT** overalls (legs end above the knees, rolled cuffs, two round buttons on the straps, front bib pocket), red-and-white striped short-sleeve t-shirt, **white ankle socks**, white sneakers with red laces. He is the hero.
- **LEO (always CENTER):** 2-year-old toddler, about 86 cm, clearly the smallest (his head reaches the others' chins or noses), fair skin with rosy cheeks, very round baby face, wavy light-blond hair with a **curl on the forehead**, big round light-blue eyes, two tiny front teeth, bright orange t-shirt, navy shorts, navy velcro sneakers with orange accents.
- **AMARA (always RIGHT):** 5-year-old girl, same height as Kofi, warm deep-brown skin, two round fluffy black **afro-puff buns, each with TWO small lime-green ball bobbles**, baby hairs, big dark-brown eyes with long lashes, purple short-sleeve dress with a white Peter Pan collar, lime-green leggings, purple sneakers.
- **Playroom:** cream walls, two large windows with white sheer curtains on the **left**, **rainbow-arch bookshelf** (purple, yellow, lime, sky blue) as the anchor, round pastel play mat (sky blue, pink, yellow rings), **purple** bean bag, wooden toy box on wheels, basket of soft balls. Soft morning daylight **only from the left windows**.

### Global style prefix (start every image prompt with this)
```
GLOBAL STYLE: Original 3D animated children's feature-film style, soft rounded shapes, chubby child proportions, big expressive eyes with bright catchlights, soft subsurface skin, fine fabric texture, bright cheerful palette (60% warm cream and soft pastels, 30% sunny yellow and purple, 10% lime-green accent), soft even daylight, gentle soft shadows, clean and friendly, safe and warm mood.
```

## 2. Asset creation order (for any new character, set or prop)

1. Style prefix.
2. Headshot: face only, gray background, 16:9, one face, full head with space above the hair.
3. Full sheet: front, 3/4 and profile, gray background. Attach the headshot as identity reference and an existing sheet as layout and scale reference.
4. Headless sheet: erase heads (and hair puffs) with an edit prompt, or with gray boxes in Canva/PIL (safer, because nothing else changes).
5. Lineup to lock heights. Fix heights in post if the model makes them equal.
6. Location: 3/4 angle, empty, anchor object, open floor space, **no text** (blur any book titles), light from one side.
7. Reverse view of the location.
8. Props: only if needed. Objects like apple and ball are added as edit graphics, not AI props.

For a stylized new kid, attach `Kofi_Headshot.png` as a **style reference only** and write: "Use the uploaded image ONLY as a style reference... Create a completely different character with her own face."

## 3. Song (Suno) — make it before any video

Cuts follow the song, so the song comes first.

### Structure that works (about 2:10 at 92–94 BPM)
Intro (soft, kalimba) → Chorus → Verse 1 (6 letters) → Chorus → Verse 2 (7 letters) → Dance break (instrumental) → Outro.

- **Each letter gets TWO lines**, and the second line is the action the kid performs. One line per letter made the song 1:19 and far too fast.
- Phonics must be correct: use short-vowel words (I = **Igloo**, not Ice cream; U = Umbrella; O = Octopus).
- **Chorus:** "Jump up high and touch the sky, / A, B, C, we say hi! / Clap, clap, turn around, / Letters make a happy sound!"
- **Outro:** "A to M, hooray, hooray! / More letters next time, let's play!"

**Style of Music:**
```
children's nursery rhyme, slow mellow Afrobeat, 92 BPM, unhurried relaxed groove, warm kalimba and marimba, soft shakers, gentle talking drum, round warm bass, cheerful kids choir echoes, clear friendly young female lead vocal, slow clear diction with small pauses between lines, simple sing-along melody, bright and happy, clean mix
```
Use custom mode and generate 4–6 versions. Choose one that is 1:50–2:10 long. Download as WAV and check every line (transcribe it). Fix bad lines with **Replace Section**, not a full regenerate. Paid plan only.

After that: master to -14 LUFS (`loudnorm=I=-14:TP=-1.5`), measure the tempo (episode 1: 93.96 BPM, beat 0.6385 s, so one letter = 8 beats = 5.11 s), and map every line's start time.

## 4. Shot plan (letter video)

| Slot | Shot |
|---|---|
| Intro | S01 empty playroom push-in → S02 kids run in from the right and wave |
| Chorus | S03a crouch, jump, arms to the sky, wave → S03b two claps, one slow turn in place, ta-da |
| Letters | One shot per letter; rotate Kofi solo / Amara solo / Leo solo / group |
| Chorus 2 | Overhead shot (the camera looks down, the mat becomes a target, kids reach up to the lens) + reuse S03b |
| Dance break | Montage, 4 beats per cut, of the best unused moments |
| Outro | Ta-da + waves |

**Letter actions used in episode 1 (mime only, hands empty):** A Kofi picks an apple from above · B trio bounce an invisible ball · C Amara cat ears + paws + meow · D Leo duck waddle · E trio curl into eggs, peek, POP jump · F Kofi fish hands + fish face · G Amara counts 3 grapes on her fingers · H Leo taps his head, salute · I trio shiver "brr" + group hug · J Kofi holds a pretend cup, cheers, thumbs-up · K Amara runs on the spot holding a kite string · L Kofi ROAR + Leo tiny "rawr" · M trio point up at the moon.

**Layout rule (keeps space for graphics):** Kofi solo = LEFT third, graphics on the right. Amara solo = RIGHT third (she drifts to the centre, so push hard), graphics on the left. Leo solo = LEFT third. Group = wide shot with kids small in the lower half, graphics across the top.

## 5. Google Flow: Ingredients to Video (the user's chosen mode)

- Max **3 ingredients**. Group shots: `S03a_Frame.png` + `Kids_Lineup.png` + `Kofi_Sheet_Full.png` (the last one locks Kofi's SHORT overalls; without it the model gave him long trousers). Solo: frame + headshot + full sheet. Two-kid shot: frame + both full sheets (leave out the lineup or the third kid appears).
- Use the newest Veo model (Quality or Omni), 8 s, 16:9, 3 takes.
- In every prompt: reference roles first ("Image 1 is…"), then the shot (size, lens, camera height, movement), then the frame position for the kid and where empty space must stay, then a second-by-second action timeline, then the character block, then lighting (left windows), mood, motion, and **Audio: no music, no singing; only [footsteps, giggles, meow…]**.
- In the negatives always include: real objects for the mimed thing, text/letters/logo, swapped positions, outfit changes, long trousers on Kofi, Leo as tall as the others, beige bean bag, extra fingers, sliding feet, music, cuts.

### Safety-filter rules (Google blocks some kids prompts)
A solo-girl prompt with eating, mouth, cheeks bulging, "mmm" and body framing was blocked. So for solo shots:
- Call them "a friendly cartoon character" in "a cheerful 3D animated cartoon scene in the style of a preschool educational show".
- No eating or drinking to the mouth, no lips or mouth detail, no body descriptions, no age plus body framing. Use "full shot".
- Turn eating into showing: count the grapes, "cheers" a pretend cup, thumbs-up.
- If it is still blocked: drop the third ingredient, or give the action to another kid.

## 6. QC every take (contact sheet at 2 fps, check before accepting)

- Face matches the headshot; outfit matches the bible (Kofi's shorts and socks!).
- Positions: Kofi left, Leo centre, Amara right; Leo smallest.
- No real props (apple, grapes, cup, hat). A kite string turned out to be useful, so keep good accidents.
- Graphic space stays empty; the bean bag is purple; no new furniture.
- Hands and fingers; feet don't slide; no slow-motion floating.
- Pull a reference frame with **all eyes open** from approved clips for the next shots.
- Accept partial clips: use only the clean seconds (for example, S11 3.0–8.0 s avoided a real grape).

## 7. Edit system (built in Python + ffmpeg; repeat for every episode)

1. **Timeline:** snap every cut to the beat grid, one letter = 8 beats. Use exact frame counts at 24 fps, so the whole video is frame-accurate to the song.
2. **Letter graphics:** sticker style in Fredoka 700 with a white outline, soft shadow and top gloss.
   - Big "Aa" pops at letter onset minus 0.12 s with an easeOutBack overshoot.
   - The object (Noto emoji SVG rendered with cairosvg, white halo) pops 1.25 s later, with the word ("Apple", first letter coloured) just after it.
   - Everything bobs on the beat and scales out 0.25 s before the cut.
   - Palette cycles purple, orange, sky blue, pink, lime, yellow.
   - Positions: solo-left kid → graphics stacked on the right (x 1390); solo-right → on the left (x 530); group → across the top (letter x 440, object x 960, word x 1650, y 150–165), clear of the corner logo.
3. **Special moves:** the ball bounces each 2 beats beside the kids; the egg wobbles, cracks (SFX) and vanishes on the kids' POP; snow falls for the igloo; stars twinkle for the moon; the kite sways on the clip's string; the juice box sits in Kofi's cupped hands.
4. **Dance break:** A–M recap letters pop one every 2 beats along the bottom, building the alphabet.
5. **Outro:** "Hooray!" sticker.
6. **End card:** blurred playroom with a lavender gradient and white rounded panel; logo, tagline, website, phone, email, "Next time: N to Z!", sparkles, ding.
7. **Intro:** a 3.5 s banner (opens from white, slow push), then a zoom-through into the kids with blur, crossfading into the first frame of S01 so it merges with no jump. Song starts after the intro.
8. **Corner logo:** top-left, about 160 px, white ring, fades in 0.5 s after the intro, hidden on the end card.
9. **Sound design:** song at full level; clip audio bed at 0.2–0.55 (giggles, meow, quack, roar; lower the roar a bit); synthesized original SFX (pop on letter, sparkle on object, thump per ball bounce, crack, boing, shimmer, ding, whoosh); limiter; final about -14 LUFS, true peak -1.5 dB.
10. **In-edit fixes:** CapCut "shake" or SFX when an action reads weakly (the shiver); move graphics instead of regenerating when kids fill the frame.

## 8. Banner and thumbnail (16:9)

Use the flyer content in the video's style. Left: wavy purple panel with logo, multicolour "DLH Kids TV", "Learn. Sing. Explore." and a yellow episode pill ("ABC Jump & Sing! Letters A to M"). Right: a real approved frame of the three kids waving in the playroom, with sparkles. Never use the flyer's real-child photos.

## 9. Lessons learned (don't repeat these)

- Song lyrics with one line per letter came out too short; always use two lines.
- Frames-to-Video end frames and Veo camera framing drift; Ingredients plus a real approved frame as Ingredient 1 holds the room best.
- Without the outfit sheet, Kofi's overalls became trousers.
- When the camera faces the window wall, the model invents new furniture; keep camera directions toward the rainbow wall.
- Reverse-angle shots flip screen positions and confuse toddlers; use an overhead shot for variety instead.
- Leaving the empty playroom out of the ingredients is fine once a real frame exists.