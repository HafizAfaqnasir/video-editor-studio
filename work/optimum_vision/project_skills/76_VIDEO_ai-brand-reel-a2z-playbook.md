---
name: ai-brand-reel-a2z
description: A to Z playbook for a realistic AI brand reel for a client (worked example: Ocean Mall "Sunday plans?", Dec 2026) - client intake and research, relatable out-of-the-box idea, director's treatment, Google Flow Storyboard Studio assets, Omni ingredients-to-video batch, Remotion edit with chat/caption motion graphics, sound mix, expert frame-by-frame QC (glitches, extra hands, duplicate frames), client fixes and delivery. Use when the user wants a client reel, "is client ke liye reel banao", a realistic AI ad/short, or to redo / fix / QC a reel made this way.
---

# AI brand reel, A to Z

Built from the Ocean Mall Reel A job (2026-12-10 to 12-11): v1 3D animation -> client asked for realistic -> Flow footage -> Remotion edit -> client QC feedback (glitches, Dadi's 3 hands, no real mall) -> v4 delivered.
Every file of that job is in `work/ocean_mall/` and the reusable code is copied into `scripts/` here. Full prompts are in `references/`.

Reply in Roman Urdu when the user writes Roman Urdu. All on-screen text in the reel is English unless the user says otherwise.

## 0. Hard rules (never skip)
- **Ask before spending credits** (Flow, HeyGen, Higgsfield) and before downloading files the user did not point to. A link or file the user gives in chat = approval to fetch it.
- **Flow browser/account**: the user names it each time (Ocean Mall used Salman's Chrome). Never guess.
- **Never AI-generate the "real" place/product** the client wants shown as real (mall, store, product). Use client footage. If only client-made AI footage exists, use it but tell the user it is AI.
- **Material marked "ideas only"** (e.g. a next-month content calendar) gives ideas and facts, never scripts, captions or frames.
- Music/SFX must be ours, royalty-free or generated (ACE-Step) - see CLAUDE.md.
- **Stop at human review.** Send a 720p review and wait.
- Tell the user to switch on the platform's **AI label** when uploading.
- Facts on screen (floors, timings, offers, dates) only after the client confirms them.

## 1. Intake and research (one folder per client: `work/<client>/`)
1. Look at everything the client sent, frame by frame (`ffmpeg -vf fps=2,scale=160:-2,tile=12x6` contact sheets), PDFs page by page.
2. Write `work/<client>/STYLE_NOTES.md`: reference reels' shot table (time / what happens), cut rate, look, characters, on-screen text, brand colours (hex), fonts, logo rules, safe area, tone, campaign names. Template: `references/ocean_mall_style_notes.md`.
3. Logo: convert `.ai`/`.pdf` to SVG + 2400 px transparent PNG into `assets/logos/<client>/`. Note if the wordmark is dark (needs a light card behind it). Never recolour it.
4. Audit their socials (views vs reactions/shares, what formats they post). Ocean Mall: 37.9K IG followers but 0.03% engagement, no questions in captions -> every reel must earn a comment, tag or share.
5. Save a project memory pointer (`memory/<client>-client.md`) that says "read STYLE_NOTES.md first".

## 2. The idea: relatable, digestible, out of the box
- First ideas are often "pretty brand film". The user wants **relatable** ideas from everyday life of the audience (Karachi families), with one job each: comment, tag or share.
- Give 3 strong ideas + 2 backups, each with: hook, 4-6 beats, twist, caption question. Example winners: "Family group: Sunday kahan chalein?", "Abbu ki bench", "Sirf 5 minute".
- Chosen Ocean Mall idea (Reel A): family WhatsApp-style group argues about Sunday plans -> chaos -> Dadi's voice note "Ocean Mall. Everyone's happy." -> family leaves -> real mall -> end card.
- Write the plan into `work/<client>/REELS_PLAN.md`.

## 3. Director's treatment (before any render)
Act as an award-level creative director: read `motion-design`, `motion-director`, `chat-thread`, `sound-design` skills, then write `work/<client>/reel<X>_treatment.md`:
- Core insight (one line), shot list with seconds, on-screen text per beat, sound per beat (character pops, freeze/silence beat, payoff hit), type and colour rules, safe area, what is generated vs client footage.
- Comedy rhythm: each reply lands a bit faster than the last; one running gag ("Abbu is typing..." longest); a hard silence before the punchline.

## 4. Flow: assets (Storyboard Studio)
Use the `flow-shorts-film-director` skill for the UI flow. What worked:
- New project -> Storyboard Studio -> style Realistic -> paste the script in screenplay form (scenes, English).
- **Write every asset prompt yourself** (no Autofill). Identity first, wardrobe words identical in every prompt, one motivated light, real skin texture, plain backdrop for characters, **empty** locations, props as product shots, "No text, no logos".
- Ocean Mall set: 6 characters (Beta, Ammi, Abbu, Bhai, Choti, Dadi), 7 locations (one apartment at night), 2 props (coral-red phone = signature detail in every shot, wooden tasbeeh). Full prompts: `references/flow_asset_prompts.md`; production bible (global style prefix, cast, screen direction): `references/flow_bible.md`.
- Long text typed into Flow drops characters -> paste via clipboard instead.
- QC assets (faces, clothes, ethnicity, no text) before frames/video. Memory rules: one asset per turn when giving prompts to the user, prompts in a code block, name AND send the reference images.

## 5. Flow: video (ingredients -> video)
- Model: Omni Flash (user picked 1.1/1.2 Flash; longer = pricier tier), 9:16, ingredients mode (always attach references), 6-8 s per shot, one batch. Get a yes before the batch.
- Prompt spine per shot: `FORMAT · INGREDIENTS · SCENE · CAMERA · ACTION (beats by second) · LIGHT · SOUND · LOCK · AVOID`. One camera move, one action, diegetic sound only, **no on-screen text** (chat bubbles come in the edit). Full 8 prompts: `references/flow_video_prompts.md`.
- Dialogue shot: write the exact line with accent and "Lip movement matches her words exactly".
- The user downloads the 1080p files and sends them. Copy into `work/<client>/reel<X>/flow_clips/V1_<name>.mp4 ...`.

## 6. Clip QC (before editing)
For every clip: specs (`ffprobe`: 1080x1920, fps, audio), a 10-frame strip, and a **dense 4 fps sheet of the part you will use**. Check:
- hands and fingers (count hands! Dadi's V6 had a third hand fixing her glasses from 2.0 s), face drift, readable text/logos on screens, wardrobe/prop colour, steam or objects covering faces, phone screen visible when it should not be.
- Speech: WhisperX the dialogue clip, note word times (Dadi: "Ocean Mall. Everyone's happy." at 1.77-4.52 s).
- Choose in/out points that avoid every defect. Cutting around it is free; regenerating costs credits.

## 7. Edit (Remotion, `studio/reel-studio`)
Code: `scripts/edit_v2.py`, `scripts/RealFamily.tsx`, `scripts/Root.tsx` (originals in `work/ocean_mall/reelA/` and `studio/reel-studio/src/ocean/`).
1. `edit_v2.py` cuts + grades each segment into `public/<client>/flow/<id>.mp4` (silent) and writes `src/<client>/reelA_edit.json` (frame `from`/`frames` per segment, mall, end). SEGS = (id, source, in s, length s).
   - **Frame-accurate trims only**: `-vf trim=start_frame=A:end_frame=A+N,setpts=PTS-STARTPTS,<grade>`. Using `-ss` before `-i` + `fps=24` duplicated the first 2-3 frames of every shot = stutter at every cut (client called it "glitches").
   - Grade: `eq=contrast=1.05:saturation=0.95:gamma=0.98,colorbalance=rs=0.015:bs=-0.02:rm=0.01:bm=-0.01`.
   - Client place shot: optional file `public/<client>/flow/mall.mp4`; JSON `file:null` shows a placeholder so nothing ships by accident.
2. Composition (24 fps, 1080x1920): OffthreadVideo per segment + React overlays:
   - hook line (Bodoni) 0-1.5 s; group header pill; chat bubbles stacking up from the safe-area floor (y 1245), typing dots before each message, colour + pop per character; chaos (shake, counter 12 -> 99+, 10 "is typing" pills); freeze banner; voice-note bubble with waveform + word-timed caption (key word in yellow brand box); payoff replies; white flash into the place shot; super "Sunday. Sorted." placed in the sky so it never covers the building sign; cream end card (logo, line, tri-colour bars, location) crossfading from the last 10 frames of the place shot (no dip to black), logo animating only after the crossfade, hold >= 2 s.
   - Brand: red #E3262B, yellow #FFC928, green #79BC43, charcoal #222222, cream #F6EFE5; Bodoni Moda (free stand-in for Bodoni MT) + Segoe UI; safe area top 270, bottom 675, left 72, right 160.
3. Render (CPU laptop):
   ```
   export npm_config_cache="F:/video-editor/cache/npm"
   npx remotion render src/ocean/index.ts OceanRealFamily out/ocean/v2/full --sequence --image-format=png --gl=angle --concurrency=1 --browser-executable="F:/video-editor/cache/puppeteer/chrome/win64-158.0.8127.88/chrome-win64/chrome.exe" --timeout=180000
   ```
   **concurrency=1 always.** 2 Chrome tabs gave "tiled" frames (top strip repeated down the frame), 22 of 40 bad; 1 tab = 0. Full 755 frames take ~20-25 min; run in the background. Test a frame range first (`--frames=612-700`).

## 8. Sound (`scripts/mix_v2.py`)
numpy mix from the JSON timings: clip production sound levelled per shot (-30 dB RMS, chaos 0.6, quiet beat 0.7), dialogue normalised to 0.9 peak, phone buzzes on the hook, typing ticks + a pop pitched per character (Beta 1.0, Ammi 1.18, Abbu 0.82, Bhai 1.05, Choti 1.38, Dadi 0.74), chaos pops/buzzes/whoosh, record click + beeps around the voice note, whoosh + chord on the place shot, chime on the logo. Music (ACE-Step, own) cuts dead at the silence beat and returns on the payoff, -24 dB RMS. Final: `loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89`.

## 9. Encode
```
ffmpeg -framerate 24 -i out/.../element-%03d.png -i audio/mix_v2.wav -filter_complex "[0:v]noise=alls=5:allf=t,vignette=angle=PI/6,format=yuv420p[v]" -map "[v]" -map 1:a -c:v libx264 -preset slow -crf 17 -r 24 -c:a aac -b:a 256k -movflags +faststart -shortest final/<Name>_vN.mp4
```
Then an upload copy (`-crf 21 -maxrate 12M`, ~30 MB, into `output/`) and a 720p review (`-crf 23`, ~7 MB; this one also goes to phone, which has a 30 MB limit).
This ffmpeg build has no `-pattern_type glob` and no `-vsync`: use `%03d` and `-fps_mode`.

## 10. Expert QC (every version, before sending)
1. `scripts/tilecheck.py <png folder>`: finds tiled frames. Flat frames (white flash, blank cream) are false positives - open them to confirm.
2. Frame-diff scan of the encode (54x96 gray): list jumps > 12 away from cuts (must be real motion: bouncing, shake, flash ramps), frozen frames (diff < 0.05) in moving shots, black frames, first-frame motion of each shot > 0 (no duplicate frame at cuts), frame count = JSON total.
3. Contact sheet 1 frame/s of the whole reel + sheets around every cut and the end crossfade.
4. Anatomy on every used segment (4 fps).
5. Captions vs speech times, text spelling, safe area.
6. Loudness -14 +/- 1 LUFS, true peak <= -1 dB; specs 1080x1920, fps, duration.
Report what was checked and what was found, plainly.

## 11. Client feedback loop
Map each client complaint to a root cause before fixing:
| Complaint | Root cause found | Fix |
|---|---|---|
| "Glitches beech beech mein" | (a) Chrome tiled frames from concurrency 2, (b) duplicate first frames from `-ss` cuts | concurrency 1 + PNG sequence; frame-accurate trims |
| "Dadi ke 3 haath" | V6 2.0-4.6 s third hand | use V6 0.15-1.9 s, start V7 earlier, retime captions + mix (no Flow, no credits) |
| "End mein Ocean Mall missing" | placeholder | client Drive footage: `Ocean_Mall_reel-tower.mp4` frames 127-191 (golden-hour Ocean Tower front with sign), scaled to 1080x1920 + light unsharp |
Client Drive files: fetch with Chrome `drive.google.com/uc?export=download&id=<id>` (lands in Downloads), list with the Google Drive connector (`'<folderId>' in ancestors`).

## 12. Delivery
- Files: master `work/<client>/reel<X>/final/<Name>_vN.mp4`, upload copy in `output/`, review 720p. Send with SendUserFile (files > 30 MB do not reach phone; send the review then).
- Message: what changed per client point, QC numbers, anything still AI or unconfirmed, "AI info" label reminder.

## Ocean Mall Reel A timeline (v4, 24 fps, 755 frames = 31.46 s)
| Seg | Frames | Content |
|---|---|---|
| s1 Beta | 0-81 | hook text, "So... Sunday plans?" |
| s2 Ammi | 82-143 | "There's a sale on!" |
| s3 Abbu | 144-208 | long typing gag, "As long as the food is good." |
| s4 Bhai | 209-276 | "Gaming. Non-negotiable." |
| s5 Choti | 277-335 | "SWINGS!!!" |
| c1-c6 chaos | 336-371 | 6 x 6-frame cuts, counter to 99+ |
| s6 Dadi | 372-413 | silence, "99+ new messages", glasses down |
| s7 voice note | 414-531 | "Ocean Mall. Everyone's happy." |
| s8 family | 532-615 | "Done." "Fine. I'm in." "YAAAY" "Getting the car." |
| mall | 616-680 | Ocean Tower, "Sunday. Sorted." |
| end | 681-754 | logo, "One visit. A whole day out.", CLIFTON, KARACHI |
Caption: "Who's who in your family group? Tag them 👇 #OceanMall #Karachi #SundayPlans"

## Files map
- `work/ocean_mall/`: STYLE_NOTES.md, REELS_PLAN.md, reelA_treatment.md, drive/ (client Drive videos), brand/, ref/
- `work/ocean_mall/reelA/`: flow_clips/, flow_*_prompts.md, flow_bible.md, edit_v2.py, mix_v2.py, tilecheck.py, audio/, music/, final/, qc_flow/
- `studio/reel-studio/src/ocean/`: RealFamily.tsx (v2+ realistic), FamilyChat.tsx (v1 3D), Root.tsx, reelA_edit.json; `public/ocean/flow/`
- Deliverable: `output/OceanMall_ReelA_SundayPlans_v4_upload.mp4`


---
# Reference: flow_asset_prompts.md

# Reel A realistic - Flow asset prompts (Visual Description fields)
Rules used: identity first, one motivated light, real skin texture, wardrobe text identical to the script, no text/logos. Characters as clean reference portraits (consistency), locations empty (no people), props as product shots.

## CHARACTERS
### Beta
Photorealistic reference portrait of Beta, a slim 22-year-old Pakistani young man from Karachi, warm wheatish-brown skin, oval face, messy short black hair, light stubble, dark brown eyes, relaxed half-smirk. Wears a plain heather-grey cotton hoodie. Medium shot from the chest up, facing camera, slight three-quarter turn, plain warm-grey backdrop, soft window light from the left, natural skin texture with pores, 50mm lens, true colour, fine film grain. No text, no logos, no jewellery.

### Ammi
Photorealistic reference portrait of Ammi, a 48-year-old Pakistani mother from Karachi, warm round face, kind laugh lines, wheatish skin, dark hair with a few greys pulled into a low bun, small gold stud earrings. Wears a mustard-yellow printed lawn kameez with a small floral print, a maroon chiffon dupatta draped over one shoulder, thin gold bangles on her wrist. Medium shot from the chest up, facing camera, warm smile, plain warm-grey backdrop, soft window light from the left, natural skin texture, 50mm lens, fine film grain. No text, no logos.

### Abbu
Photorealistic reference portrait of Abbu, a 55-year-old Pakistani father from Karachi, medium build, thinning salt-and-pepper hair combed back, thick salt-and-pepper moustache, clean-shaven chin, brown reading glasses resting low on his nose, serious but gentle expression. Wears a plain white cotton kurta. Medium shot from the chest up, facing camera, plain warm-grey backdrop, soft window light from the left, natural skin texture with age lines, 50mm lens, fine film grain. No text, no logos.

### Bhai
Photorealistic reference portrait of Bhai, a 17-year-old Pakistani teenage boy from Karachi, lean, curly dark hair, faint teenage moustache, confident grin. Wears a plain black crew-neck t-shirt with a black over-ear gaming headset resting around his neck. Medium shot from the chest up, facing camera, plain warm-grey backdrop, soft window light from the left, natural skin texture, 50mm lens, fine film grain. No text, no logos, no brand marks on the headset.

### Choti
Photorealistic reference portrait of Choti, an 8-year-old Pakistani girl from Karachi, round cheerful face, big brown eyes, gap-toothed laugh, black hair in two pigtails tied with yellow bobbles. Wears soft pink cotton pyjamas with a small white star print. Medium shot from the chest up, facing camera, plain warm-grey backdrop, soft window light from the left, natural skin texture, 50mm lens, fine film grain. No text, no logos.

### Dadi
Photorealistic reference portrait of Dadi, a 75-year-old Pakistani grandmother from Karachi, small frame, soft deep wrinkles, kind but sharp eyes, silver hair under a loosely draped white chiffon dupatta, round thin gold-rim glasses. Wears a beige cotton shalwar kameez and holds a wooden tasbeeh (prayer beads) in her left hand. Medium shot from the chest up, facing camera, knowing slight smile, plain warm-grey backdrop, soft window light from the left, natural aged skin texture, 50mm lens, fine film grain. No text, no logos.

## LOCATIONS (empty sets, night, same apartment)
### Beta's Bedroom
Empty small bedroom in a middle-class Karachi apartment at night, single bed with crumpled grey cotton sheets and two pillows, plain off-white wall, a backpack on a chair, curtains half drawn with faint orange streetlight outside. Lit only by a dim cool blue glow on the pillow and a faint warm lamp in the corner, deep soft shadows. Eye-level wide shot, 35mm, realistic, fine film grain. No people, no text, no logos.

### Kitchen
Empty small tiled kitchen in a Karachi apartment at night, white-and-cream wall tiles, a two-burner gas stove with a steel pot gently steaming, spice jars and a steel rack, a tea pan beside it. One warm 2700K bulb overhead, shadows falling down, light steam catching the light. Eye-level wide shot, 35mm, realistic, fine film grain. No people, no text, no logos.

### Lounge
Empty living room in a middle-class Karachi apartment at night, beige fabric sofa with embroidered cushions, a wooden side table with a cup of chai and a saucer, a patterned rug, framed calligraphy-style art blurred on the wall. Warm table lamp on the left plus flickering blue TV glow on the opposite wall. Eye-level wide shot, 35mm, realistic, fine film grain. No people, no readable text, no logos.

### Gaming Desk
Empty teenage boy's desk corner at night, a monitor showing a blurred paused colourful game (no readable text), a black game controller on the desk, an energy drink can without branding, posters blurred on the wall, a green RGB LED strip under the desk shelf casting green light. Dark room otherwise. Eye-level medium-wide shot, 35mm, realistic, fine film grain. No people, no text, no logos.

### Choti's Room
Empty young girl's bedroom at night, a single bed with a pink star-print bedsheet and soft toys, warm fairy lights strung across the wall, a small study table with crayons. Warm golden fairy-light glow, soft shadows. Eye-level wide shot, 35mm, realistic, fine film grain. No people, no text, no logos.

### Dadi's Room
Empty elderly woman's room at night, a low wooden takht covered with a white sheet and white bolster cushions, a folded prayer mat on one side, a small wooden table with a steel glass of water and a white AC remote, a split AC unit on the wall above. Warm table lamp light, calm and tidy. Eye-level wide shot, 35mm, realistic, fine film grain. No people, no text, no logos.

### Front Door
Empty entrance hallway of a Karachi apartment at night, a wooden front door slightly open, a shoe rack with family sandals, khussas and sneakers, a small mirror and key hook on the wall. One warm hallway ceiling light, soft shadows. Eye-level wide shot, 35mm, realistic, fine film grain. No people, no text, no logos.

## PROPS
### Coral-Red Phone
Product shot of a modern smartphone in a matte coral-red silicone phone case (warm red-orange, close to #E3262B), screen on with a soft blank glowing chat-app-style interface with no readable text, lying at a slight angle on a plain warm-grey surface. Soft studio light from the left, gentle reflection on the screen, 85mm, realistic. No logos, no brand marks, no text.

### Wooden Tasbeeh
Product shot of a traditional wooden tasbeeh (Islamic prayer beads), 33 round dark-brown polished wooden beads on a string with a small tassel, coiled loosely on a plain cream cloth. Soft warm light from the left, natural wood grain visible, 85mm macro, realistic. No text, no logos.


---
# Reference: flow_bible.md

# Reel A realistic - Flow production bible (2026-12-11)

GLOBAL STYLE PREFIX: night interiors of one middle-class Karachi apartment . practical light only: warm table lamps (2700K) + cool phone-screen glow on faces . 35-50mm handheld documentary realism, eye level, shallow depth of field . palette 60 warm cream/wood, 30 soft teal shadows, 10 Ocean red/yellow/green accents . fine film grain, true skin tones, no text, no logos.
SIGNATURE DETAIL: every character's phone has the same coral-red phone case; every phone screen glows.
SCREEN DIRECTION: phones held in the right hand, everyone looks slightly down-left at the screen.

## Cast (wardrobe text kept word for word)
- BETA: Pakistani young man, 22, slim, messy black hair, light stubble, grey hoodie.
- AMMI: Pakistani mother, 48, warm round face, hair in a low bun, mustard printed lawn kameez, maroon dupatta over one shoulder, thin gold bangles.
- ABBU: Pakistani father, 55, salt-and-pepper moustache, white cotton kurta, brown reading glasses low on his nose.
- BHAI: Pakistani teen boy, 17, curly hair, black t-shirt, black gaming headset around his neck.
- CHOTI: Pakistani girl, 8, two pigtails with yellow bobbles, pink cotton pyjamas with stars.
- DADI: Pakistani grandmother, 75, soft wrinkles, white chiffon dupatta loosely over silver hair, round gold-rim glasses, beige shalwar kameez, wooden tasbeeh in her left hand.

## Locations
- BEDROOM_BETA: dark room, bed with crumpled grey sheets, phone glow only.
- KITCHEN: small tiled kitchen, steel pot steaming on a gas stove, warm bulb.
- LOUNGE: living room, beige sofa, side table with a cup of chai, TV glow on the walls.
- GAMING_DESK: teen's desk, monitor with a paused game (no readable text), RGB strip light in green.
- CHOTI_ROOM: girl's room, pink bedsheet with stars, fairy lights on the wall.
- DADI_ROOM: wooden takht with white cushions, prayer mat folded on the side, AC remote and a steel glass of water on a small table.
- FRONT_DOOR: apartment entrance, shoe rack, warm hallway light.

## Shots (frame prompts are in the script scenes)
1 BETA types · 2 AMMI reads and grins · 3 ABBU one-finger typing · 4 BHAI pauses game · 5 CHOTI bouncing · 6 DADI lowers glasses and reads · 7 DADI records the voice note · 8 whole family at the front door, ready to go.
Real Ocean Mall exterior/atrium and the end card are added in the edit (client footage), never generated.


---
# Reference: flow_video_prompts.md

# Reel A realistic - Omni Flash 1.1 video prompts (ingredients -> video, 9:16, 8 s each)
Spine: FORMAT · INGREDIENTS · SCENE · CAMERA · ACTION (beats by second) · LIGHT · SOUND · LOCK · AVOID.
One main camera move, one main action, diegetic sound only. On-screen text/chat bubbles are added in the edit.

## V1 - Beta starts it (ingredients: Beta, Beta's Bedroom, Coral-Red Phone)
Vertical 9:16 photoreal night scene, 8 seconds, handheld documentary realism. Use the ingredient images exactly: Beta (same face, messy black hair, stubble, grey hoodie), Beta's bedroom, and the coral-red phone. SCENE: Beta lies on his back on crumpled grey sheets in his dark Karachi bedroom, holding the coral-red phone above his face with both hands. CAMERA: top-down close-up from above the bed, very slow push-in toward his face. ACTION: 0-3 s he types with both thumbs, bored; 3-5 s he pauses, a mischievous half-smirk; 5-6 s he taps send; 6-8 s the phone buzzes in his hands and he raises his eyebrows, waiting. LIGHT: the phone screen is the key light, cool blue on his face; faint warm lamp in the corner; orange streetlight through the curtain. SOUND: soft thumb taps, a single message send swoosh, phone vibration buzz, quiet room tone, distant Karachi traffic. LOCK: keep his face, hoodie, phone case colour and room identical to the ingredients. AVOID: readable text on screen, logos, extra fingers, warped hands, face morphing, music, subtitles.

## V2 - Ammi (ingredients: Ammi, Kitchen, Coral-Red Phone)
Vertical 9:16 photoreal night scene, 8 seconds, handheld documentary realism. Use the ingredient images exactly: Ammi (same face, low bun, mustard printed lawn kameez, maroon dupatta, gold bangles), the kitchen, and the coral-red phone. SCENE: Ammi stands at the gas stove stirring a steaming steel pot with a ladle in her right hand, the coral-red phone in her left. CAMERA: medium close-up at eye level, slow handheld drift in. ACTION: 0-2 s she stirs; 2-3 s the phone buzzes, she glances down; 3-5 s she stops stirring, reads, her eyes widen and she breaks into a big excited grin; 5-8 s she sets the ladle down and types fast with her thumb, bangles jingling. LIGHT: one warm 2700K bulb overhead, steam catching the light, cool phone glow on her chin. SOUND: pot simmering, ladle on steel, phone buzz, bangles jingling, fast thumb taps. LOCK: same face, clothes, bangles, kitchen and phone as the ingredients. AVOID: readable text, logos, warped hands, extra fingers, face drift, music, subtitles.

## V3 - Abbu (ingredients: Abbu, Lounge, Coral-Red Phone)
Vertical 9:16 photoreal night scene, 8 seconds, handheld documentary realism, gentle comedy. Use the ingredient images exactly: Abbu (same face, salt-and-pepper moustache, white kurta, brown reading glasses low on his nose), the lounge, and the coral-red phone. SCENE: Abbu sits on the beige sofa, a cup of chai on the side table, TV glow on the wall. CAMERA: static medium shot at eye level, slight lean in. ACTION: 0-2 s the phone buzzes, he lifts it to arm's length and squints over his glasses; 2-6 s he types very slowly and seriously with one index finger, pausing to search for each letter; 6-8 s he presses send firmly with one finger and nods to himself, satisfied. LIGHT: warm table lamp from the left, flickering cool TV glow from the right, phone glow on his glasses. SOUND: faint TV murmur, single slow taps, a sip-free quiet room, small satisfied hum. LOCK: same face, kurta, glasses, sofa and phone. AVOID: readable text, logos, warped hands, extra fingers, face drift, music, subtitles.

## V4 - Bhai (ingredients: Bhai, Gaming Desk, Coral-Red Phone)
Vertical 9:16 photoreal night scene, 8 seconds, handheld documentary realism. Use the ingredient images exactly: Bhai (same face, curly hair, black t-shirt, black headset around his neck), the gaming desk, and the coral-red phone. SCENE: Bhai sits at his desk in green RGB light holding a game controller, the coral-red phone face-up beside the keyboard. CAMERA: medium close-up from the side of the monitor, quick small handheld push-in on the action. ACTION: 0-2 s he plays intensely; 2-3 s the phone buzzes and lights up; 3-4 s he slams the controller down and snatches the phone; 4-7 s he types fast with both thumbs, total confidence; 7-8 s he looks up with a cocky grin, like it is decided. LIGHT: green RGB strip under the shelf, cool monitor glow, phone glow on his face. SOUND: muffled game sounds from the headset, controller clack on the desk, phone buzz, rapid thumb taps. LOCK: same face, clothes, headset, desk and phone. AVOID: readable text on the monitor or phone, logos, warped hands, extra fingers, face drift, music, subtitles.

## V5 - Choti (ingredients: Choti, Choti's Room, Coral-Red Phone)
Vertical 9:16 photoreal night scene, 8 seconds, handheld documentary realism, joyful. Use the ingredient images exactly: Choti (same face, two pigtails with yellow bobbles, pink star pyjamas), her room with fairy lights, and the coral-red phone. SCENE: Choti kneels on her bed on the pink star bedsheet holding the coral-red phone with both hands. CAMERA: medium shot at her eye level, gentle handheld following her bounce. ACTION: 0-2 s she reads, gasps with excitement; 2-5 s she bounces up and down on her knees, pigtails flying, giggling; 5-8 s she types with both thumbs, tongue poking out in concentration, then hugs the phone to her chest. LIGHT: warm golden fairy lights behind her, soft bokeh, cool phone glow on her face. SOUND: bed springs squeaking, giggles, fast little taps, phone buzz. LOCK: same face, pigtails, bobbles, pyjamas, room and phone. AVOID: readable text, logos, warped hands, extra fingers, face drift, music, subtitles.

## V6 - Dadi reads the chaos (ingredients: Dadi, Dadi's Room, Coral-Red Phone, Wooden Tasbeeh)
Vertical 9:16 photoreal night scene, 8 seconds, slow and calm, documentary realism. Use the ingredient images exactly: Dadi (same face, white chiffon dupatta, round gold-rim glasses, beige shalwar kameez), her room with the wooden takht, the coral-red phone and the wooden tasbeeh. SCENE: Dadi sits on the takht against white cushions, the tasbeeh in her left hand, the coral-red phone in her right; the phone keeps buzzing. CAMERA: static medium close-up at eye level, very slow push-in. ACTION: 0-3 s the phone buzzes again and again, she keeps turning tasbeeh beads, unbothered; 3-5 s she slowly lowers her glasses down her nose and looks at the screen; 5-8 s one eyebrow rises, a tiny knowing smile, she exhales through her nose as if to say "these children". LIGHT: warm table lamp from the right, soft shadows, phone glow on her glasses. SOUND: repeated phone buzzes, soft click of tasbeeh beads, AC hum. LOCK: same face, dupatta, glasses, tasbeeh, takht and phone. AVOID: readable text, logos, warped hands, extra fingers, face drift, music, subtitles.

## V7 - Dadi's voice note (ingredients: Dadi, Dadi's Room, Coral-Red Phone, Wooden Tasbeeh)
Vertical 9:16 photoreal night scene, 8 seconds, intimate, documentary realism. Use the ingredient images exactly: Dadi (same face, white dupatta, round gold-rim glasses, beige shalwar kameez), her room, the coral-red phone and the wooden tasbeeh. SCENE: close-up of Dadi on the takht. CAMERA: static close-up at eye level, locked off, shallow depth of field. ACTION: 0-2 s she lifts the coral-red phone close to her mouth and presses and holds the record button with her thumb; 2-6 s calm, warm, final, she says in a soft elderly Pakistani English accent: "Ocean Mall. Everyone's happy."; 6-8 s she releases the button, lowers the phone and gives a small satisfied smile, the tasbeeh still in her other hand. LIGHT: warm lamp light on her face, gentle rim light on the dupatta, phone glow on her chin. SOUND: her voice only, clear and close, faint AC hum, a soft record beep at start and end. Lip movement matches her words exactly. LOCK: same face, dupatta, glasses, tasbeeh and phone. AVOID: any other dialogue, readable text, logos, warped hands, face drift, music, subtitles.

## V8 - Family heads out (ingredients: Beta, Ammi, Abbu, Bhai, Choti, Dadi, Front Door) - if fewer ingredient slots, use Dadi, Choti, Abbu, Ammi + Front Door
Vertical 9:16 photoreal night scene, 8 seconds, warm handheld documentary realism, happy ending. Use the ingredient images exactly for every family member: Abbu (white kurta), Ammi (mustard kameez, maroon dupatta), Beta (grey hoodie), Bhai (black t-shirt, headset), Choti (pink star pyjamas, pigtails), Dadi (white dupatta, gold-rim glasses), and the apartment entrance with the shoe rack. SCENE: the whole family at the front door getting ready to go out. CAMERA: wide shot at eye level from inside the hallway, slow pull back as they move toward the open door. ACTION: 0-3 s everyone slips on sandals by the shoe rack, laughing; Abbu jingles the car keys; Ammi fixes her dupatta in the small mirror; 3-6 s Choti grabs Dadi's hand; Beta and Bhai fist-bump; 6-8 s Dadi leads the way out of the door with a satisfied smile and everyone follows. LIGHT: one warm hallway ceiling light, soft shadows, warm skin tones. SOUND: keys jingling, family chatter and laughter (no clear words), door opening, footsteps. LOCK: every face and outfit identical to the ingredients. AVOID: extra people, duplicate faces, readable text, logos, warped hands, music, subtitles.


---
# Reference: ocean_mall_style_notes.md

# Ocean Mall (Clifton, Karachi) - reel style notes (2026-12-10)

Sources: `Downloads/Ocean_Mall_reel-{gaming,cafe,tower}.mp4`, `Ocean Mall Brand Guidelines.pdf` (13 pages).
Contact sheets (every 0.5 s): `work/ocean_mall/ref/<reel>/sheet_*.jpg`. PDF pages: `work/ocean_mall/brand/`.

## The 3 reference reels (all AI-generated, 720x1280, 24-25 fps, no voiceover, music + SFX only)
| Time | Gaming reel (23.4 s) | Cafe reel (24.7 s) |
|---|---|---|
| 0-0.5 | Empty plot at golden hour, palms, road | same |
| 0.5-3 | Tower **assembles from flying blocks**, dust burst at the base | same |
| 3-7 | Low-angle orbit around the finished Ocean Tower | same (longer, to ~8 s) |
| ~7 | Push in to the "OCEAN TOWER" sign, through glass doors | ~8 s |
| 7.5 | **Zoom/warp blur transition** into the atrium | ~9 s |
| 8-12 | Couple walks (from behind) through the pink "OCEAN MALL" arch; mint/pink atrium | 9.5-13 |
| 12-13 | Latte pour + dessert, warm cafe | 13-14.5 |
| 13-14.5 | Couple, VR headset, neon gaming zone | 14.5-16 |
| 14.5-16 | Cinema from behind, popcorn, teal screen | 16-17 (cross-dissolve to aerial) |
| 16-18.4 | Dusk aerial of the lit tower and street | 17.5-20 |
| 18.4-23 | White end card: red/yellow/green ribbons swirl into the logo, red underline swoosh draws, hold ~2 s | 20-24.7 |
The two long reels are the same edit; only the order/length of the cafe vs gaming beat changes. The tower reel (8 s) is just the build-up + orbit.
- Cuts: ~6 in 23 s (slow, cinematic); shots 1.3-4 s; one warp transition, one dissolve, rest hard cuts.
- Same couple throughout (woman: bob, green satin jacket, beige trousers; man: beard, olive overshirt) = character consistency.
- Look: warm golden hour outside, mint + blush pink inside, teal/neon for gaming and cinema. No on-screen text except the end logo.

## Brand rules (PDF)
- Colours: Ocean Red #E3262B (offers/CTA), Yellow #FFC928 (highlights), Green #79BC43 (family/activity), Charcoal #222222 (text). Neutrals: Cream #F6EFE5, Paper #FBF7F0.
- Type: headline **Bodoni MT** (Regular/Italic, sentence case); details/CTA/captions **Segoe UI** Semibold. At 1080 wide: headline 72-96 px, subhead 38-48, CTA 32-44.
  (Feed posts, e.g. Giggle Town, actually use a bold condensed sans headline.)
- Logo: symbol + wordmark + red underline = one lockup; no stretch, recolour, outline or effects; white/cream or black background.
- Graphic element: the three curves (red, yellow, green, upward sweep, cropped at the edge), 20% opacity watermark; short tri-colour accent bars.
- Reel: 1080x1920, brand mark on the opening frame or end card, hold the closing message 1.5-2 s.
  Safe area: 270 px top, 675 px bottom, 72 px left, 160 px right.
- Voice: warm, clear, local (name Clifton/Karachi), practical (date "15 December", time "4 pm"). Roman Urdu copy must be reviewed by a fluent speaker.
- Campaign set: Cover "Hotspot", Shopping, Dining, Gaming "Game on.", Giggle Town "Little heroes, big adventures.", Cinema "Save a seat for movie night.", Closing "See you at Ocean Mall". Web: oceanmall.pk

## Logo (from `ocean mall logo.ai`, added 2026-12-10)
- Vector exports: `assets/logos/ocean_mall/ocean_mall_logo.svg`, `ocean_mall_logo_2400.png` (transparent).
- The wordmark is near-black: on dark footage use a cream/white card or plate behind it (or ask the client for a reverse version). Never recolour it ourselves.

## Vertex Vision proposal (31 pages, Nov 2026) - what matters for reels
- Audit: IG 37.9K followers but ~11 likes/post (0.03%), FB 179K, TikTok 90, YouTube 399. Feed = sale board, no questions in captions, video unused.
- Big idea: "Turn every visit into a post". Pillars: Brand Heat, Traffic & Footfall, Community & Loyalty.
- Package: 15-18 reels/month. Reels already pitched: "POV: only 20 minutes", "The tower comes alive", "Winter CGI teaser".
- Campaigns: Ocean Weekends Live, Dine & Win (receipt giveaways), Platinum Walk Privé (luxury: Gucci, D&G, Burberry...), Back-to-School @ Ocean, The Grand Wedding Edit (Nov-Feb).
- Seasons: Dec-Jan Winter festival · Ramadan/Eid · Summer Fest (Giggle Town, gaming, cinema) · 14 August.
- Strengths to show: prime Clifton location, Platinum Walk, family-first, basement parking, EV charging, free Wi-Fi, prayer areas, mothers' room.

## January 2027 content calendar (Excel) - IDEAS ONLY
User rule (2026-12-10): do NOT reuse its scripts/captions/frames; it is for January. Use only as idea/fact source.
- Facts to verify with the client before putting on screen: Giggle Town / Giggle Farms on LG floor; food court 3rd floor; zones: Cinema, VR Arcade, Laser Zone, Game Galaxy, Bounce, bumper cars; free parking B1-B2 + valet;
  timings Mon-Thu 12 pm-10 pm, Fri 3 pm-11:30 pm, Sat-Sun 12 pm-11:30 pm.
- Formats that work there: POV hooks, "starter pack" lists, expectation vs reality, parents vs kids, one question in every caption.
- Static post "Weekend Plans? Sorted." (Bodoni + orange-ish accent, floating 3D props on cream, gold light ring, icons row) = good look for a 3D product-style reel.


---
# Reference: reelA_treatment.md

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


---
# Reference: reels_plan_ideas.md

# Ocean Mall - 3 reels plan (draft for approval, 2026-12-10)

## What their Facebook reels look like now (facebook.com/oceanmallpk/reels, checked 2026-12-10)
- Mostly phone-shot store walkthroughs (elevator, lipstick shelf, jewellery close-ups, gaming zone), 10-22 s, stock or original audio.
- Views 300-5.7K, but only 1-9 reactions and 0 shares. Logo small at top. No hook in the first second, no question.
- Current campaign: **Ocean Shopping Festival** (gift box / parachute 3D poster, "1 day left").
=> Our 3 reels must look nothing like that: designed, 3D, brand colours, a hook in second 1, a question in the caption.

## Common specs
1080x1920, 30 fps, 15-20 s. Fonts: Bodoni MT (headline) + Segoe UI Semibold. Colours Red #E3262B, Yellow #FFC928, Green #79BC43, Charcoal #222222, Cream #F6EFE5.
Safe area 270 top / 675 bottom / 72 left / 160 right. Logo from `assets/logos/ocean_mall/`, end card held 2 s.
Music: royalty-free only (none in `assets/music` yet). SFX: our synth pack.

## Reel 1 - "Weekend Plans? Sorted." (3D props, 15 s)
Hook: cream screen, "Weekend plans?" in Bodoni, a question mark shakes.
Popcorn, VR headset, joystick, laser blaster, mic and a plate fly in one by one on a gold light ring, each with a whoosh/pop and its label
(Cinema, VR Arcade, Laser Zone, Game Galaxy, Fine Dining). The ring spins, all props orbit, "Sorted." slams in. End: logo + "See you this weekend".
How: props as AI stills (ComfyUI Flux, local) -> background removed -> 2.5D animation in Remotion with a 3D light ring (R3F) and depth blur.

## Reel 2 - "The Ocean Shopping Festival box" (3D, 15-18 s)
Hook: a big red gift box with a yellow ribbon drops onto the Ocean Mall tower plaza and shakes.
Ribbon unties (red/yellow/green = the logo curves), lid blows off, out shoot shopping bags, a shoe, perfume, popcorn, a controller, confetti in brand colours.
Camera flies up into the box and out the other side into the title "Ocean Shopping Festival" + dates/offer (client to confirm). End: logo.
How: fully code 3D in Remotion + React Three Fiber (box, ribbon, physics confetti with rapier, bloom). Products as image cards.

## Reel 3 - "Ocean Mall, floor by floor" (3D isometric cutaway, 18-20 s)
Hook: the tower as a clean 3D model; text "Everything is under one roof. Literally."
The building splits open floor by floor (exploded teardown): each floor slides out with an icon scene and label:
LG Giggle Town (kids), shopping floors, Platinum Walk, 3rd floor food court, cinema + gaming. Then the floors stack back, windows light up, dusk sky. End: logo + "One visit. A whole day out."
How: Remotion R3F (Teardown style already tested), isometric low-poly in brand colours.
Floor facts come from the January calendar -> **client must confirm the floor list before render.**

## Order of work
Storyboard stills for all 3 (stop for your approval) -> build + render 720p review -> your feedback -> final 1080x1920.

---
# v2 ideas: relatable + out of the box (user asked, 2026-12-10)
Built on the research: 0.03% engagement, no conversation, no shares. Each reel is made for one action: comment, tag or share.
Not taken from the January calendar.

## A - "Family group: Sunday kahan chalein?" (comments)
3D phone floating in space, a family WhatsApp-style group (generic chat, no WhatsApp branding). Bubbles pop out of the screen as 3D cards:
Ammi: "Sale lagi hai" · Abbu: "Bas khana acha ho" · Beta: "Gaming!" · Choti: "Jhoole" · Dadi: "Namaz ki jagah aur AC".
Everyone types at once, the phone shakes, bubbles pile up -> one voice note from Dadi: "Ocean Mall chalo." All bubbles fly into the tower. End card.
Caption: "Aap ke family group mein kaun kya kehta hai?"

## B - "Abbu ki bench" (tags/shares)
Clay-style 3D miniature mall. Abbu sits on a bench holding 7 shopping bags, a clock above him spins, bags keep landing on him.
Then a twist: he notices the food court / gaming zone, drops the bags, and in the last shot the family is waiting for HIM.
Text: "Har mall trip pe Abbu..." -> "Ocean Mall pe Abbu." Caption: "Apne Abbu ko tag karein."

## C - "Sirf 5 minute" (relatable humour)
Ammi at the entrance: "Bas 5 minute ka kaam hai." A big 3D clock: every time it ticks, the family teleports into a new spot
(shoes, cafe, Giggle Town, cinema), the clock jumps 1 hour each time, the sky outside goes from day to night, final time "11:30 pm".
Last line: "5 minute. Promise." Caption: "Aap ke ghar mein 5 minute kitne ghante ka hota hai?"

## Backups
- "Mini Karachi": tilt-shift 3D diorama, tiny cars stuck in Clifton traffic, one car slips into the mall basement and the family pops out.
- "Bore-o-meter": a 3D gauge on a bored kid's head, needle drops step by step at each zone until "bore" breaks.

---
# APPROVED (2026-12-10): Reel A, all on-screen text in ENGLISH
User rule: every Ocean Mall reel is in English (chat contact names Ammi/Abbu/Dadi stay, as Karachi families save them).

## Reel A - "Sunday plans?" (family group chat, ~15 s, 1080x1920)
| Time | Visual | On-screen text |
|---|---|---|
| 0-1.5 | 3D phone floats in on cream, group "The Family" opens | Hook (top): "Every family group on a Saturday night:" |
| 1.5-2.5 | Bubble pops out of the screen as a 3D card | Beta: "So... Sunday plans?" |
| 2.5-3.5 | | Ammi: "There's a sale on!" |
| 3.5-4.5 | | Abbu: "As long as the food is good." |
| 4.5-5.5 | | Bhai: "Gaming. Non-negotiable." |
| 5.5-6.5 | | Choti: "Swings!!! 🎠" |
| 6.5-7.5 | | Dadi: "Somewhere with AC and a prayer area." |
| 7.5-9 | Five "typing..." at once, bubbles pile up, phone shakes | (no text) |
| 9-11 | Everything freezes; Dadi's voice note plays | Voice-note subtitle: "Ocean Mall. Everyone's happy." |
| 11-13 | Every bubble flies into the Ocean Mall tower, tower lights up | "Sorted." |
| 13-15 | End card, logo held 2 s | "One visit. A whole day out." |
Caption: "Who's who in your family group? Tag them 👇" · #OceanMall #Karachi #SundayPlans
- Generic chat UI only (no WhatsApp logo or green). Bubble colours: brand red / yellow / green / charcoal on cream.
- Voice note: waveform + subtitle; optional Kokoro voice (free, local).
- Build: Remotion + React Three Fiber in `studio/reel-studio`. Music royalty-free, pops/whoosh from our SFX pack.
