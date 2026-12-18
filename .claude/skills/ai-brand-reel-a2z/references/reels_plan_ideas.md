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
