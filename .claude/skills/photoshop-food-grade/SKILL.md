---
name: "photoshop-food-grade"
description: "Use when the user wants a food/restaurant campaign shoot colour-graded to one consistent look and retouched (skin, makeup, food) in Photoshop by Claude operating Photoshop on their computer."
---

# Food campaign: consistent grade + retouch in Photoshop

Goal: take a whole shoot (often 30-60 photos from several sets and lighting setups), give it ONE professional food-brand look so it sits together on an Instagram grid, and retouch it to campaign standard: clean natural skin, polished makeup, and food that looks fresh, crispy and appetising. All work is done in Photoshop by Claude operating it on the user's computer with computer use.

## 0. Before starting
- Load the `computer-use` skill first and follow its access flow. Request access to Adobe Photoshop (and Adobe Bridge if installed).
- Ask which folder holds the photos if not given. Never overwrite originals: save working files as PSD in `Edited`, final JPGs in `Instagram Export`.
- Detect the OS from the first screenshot (Windows: Ctrl / Mac: Cmd) and use matching shortcuts.
- Full retouching by computer use is slow (roughly 5-15 minutes per photo). If there are more than about 12 photos, ask the user which photos are their selects for the grid, and give the rest the grade plus a light retouch only.
- Set up a task list: Analyse > Define look > Per-scene balance > Grade in Photoshop > Retouch skin > Retouch food > Consistency check > Export.

## 1. Analyse the whole shoot first
- If the files can be brought into the cloud workspace, build a contact sheet and measure per-image median brightness (L*), highlight clipping and warm/cool cast (a*/b*) with Python. Otherwise screenshot thumbnails in Bridge.
- Group photos into SCENES by background and light (e.g. warm-bulb set, gold-tinsel set, newspaper wall, flash bar shots, dark close-ups). One scene = one exposure/WB correction.
- Note problem colours (neon pink/magenta, purple outfits, green walls, yellow bulb cast, blown flash highlights, very dark frames).
- For each photo, also note the retouch tier:
  - HERO: food close-ups and faces filling a big part of the frame. Full skin + makeup + food retouch.
  - MEDIUM: 2-3 people at half-body. Skin blemishes, under-eyes, food pop.
  - WIDE: group/wide shots with small faces. Only obvious blemishes, food pop and distractions.
- Tell the user the scene groups, the retouch tiers and the planned look in a few lines before editing.

## 2. The master look (starting values: "Nashville Gold" warm cinematic food grade)
These values worked on a warm-lit restaurant shoot. Use them as the starting point, then adjust for the shoot in hand.

Basic: Contrast +12, Highlights -45, Shadows +35, Whites +6, Blacks -4, Texture +15, Clarity +8, Dehaze +3, Vibrance +10, Saturation -6

Point Curve (RGB, input > output): 0>12, 64>58, 128>134, 192>202, 255>248

Color Mixer (HSL), Hue / Saturation / Luminance:
- Red +6 / +4 / 0
- Orange +3 / -8 / +8
- Yellow -6 / -8 / +4
- Green +30 / -40 / -12
- Aqua 0 / -30 / -5
- Blue -10 / -25 / -10
- Purple +30 / -35 / -12
- Magenta +25 / -40 / -10

Color Grading: Shadows hue 28 sat 12, Midtones hue 35 sat 6, Highlights hue 45 sat 14, Blending 60, Balance +10

Detail: Sharpening 45, Radius 1.0, Detail 25, Masking 35; Noise Reduction (luminance) 15

Effects: Post-crop vignette -12, Midpoint 50, Feather 70

## 3. Per-scene balance (on top of the master look)
Bring every scene to similar brightness (median L* about 28-35) and the same warm white. Reference values from the Nashville shoot (JPEG, relative WB):
- Warm wood/brass set: Exposure +0.85, Temp -4
- Gold tinsel set: Exposure +0.75, Temp -10, Tint -6
- Newspaper wall + green tiles: Exposure -0.15, Temp -5
- Flash bar shots: Exposure +0.80, Temp +38, Tint -8, Highlights -75, Magenta HSL Hue +50 / Sat -30 / Lum -30 (darken neon pink, do not just desaturate or it turns lavender)
- Dark food close-ups: Exposure +0.55, Temp -3, Tint -3
Then adjust individual frames by up to about +/-0.7 EV. For RAW files use absolute WB (start ~3600K, Tint +8).

## 4. Grade in Photoshop (do this BEFORE retouching, so skin and food are judged in final colour)
Fastest: import ready .xmp presets. Filter > Camera Raw Filter (Shift+Ctrl/Cmd+A) > Presets panel > "..." > Import Profiles & Presets.

Manual route:
1. Open the photo. Layer > Smart Objects > Convert to Smart Object.
2. Filter > Camera Raw Filter. Enter values by clicking each number field, selecting all, typing, pressing Tab. Never drag sliders. Panels: Basic, Curve (click a point, type Input/Output), Detail, Color Mixer (HSL), Color Grading, Effects.
3. Zoom-screenshot each panel to verify the numbers.
4. Save as a Camera Raw preset "<Look> - <Scene>" so later photos are one click.
5. OK, then Save As PSD into `Edited`.

Batch: record an Action (Convert to Smart Object > Camera Raw Filter with scene preset > Save As PSD), run File > Automate > Batch per scene, Override Save As. Check one result before running the full batch.

## 5. Skin and makeup retouch (on separate layers above the graded smart object)
Campaign standard = clean and polished but still real skin. Keep pores and texture. Never change face or body shape, skin tone/colour or facial features; no Liquify or slimming unless the user explicitly asks.

Layer stack (bottom to top), each named:
1. `Clean` (empty layer). Spot Healing Brush (J), Content-Aware, "Sample All Layers" on, brush just bigger than the spot. Remove pimples, active breakouts, small scars, stray hairs across the face, lint and makeup flecks. Do NOT remove moles or freckles that are part of the person's look, permanent marks, or nose rings and jewellery. Use the Healing Brush (Alt/Option-click source) or Clone Stamp at 30-50% opacity near edges (lips, eyes, hairline) to avoid smudges.
2. `Under-eyes`: new empty layer, Patch tool or Healing Brush "Sample All Layers" taken from clean cheek skin, then lower the layer opacity to 40-60% so the eye keeps natural depth. If the circles are mostly colour (purple/blue), add a Curves or Hue/Saturation adjustment clipped to a masked area under the eyes: slightly lift brightness and warm toward the cheek colour. Never fully erase under-eye shadows; it looks fake.
3. `Even skin` (optional, HERO only): very light smoothing. Either Neural Filters > Skin Smoothing at low blur (about 10-20) on a copy with a mask on skin only, or a low-opacity Healing pass on blotchy areas. Keep the opacity low; texture must remain visible at 100% zoom.
4. `Dodge & Burn`: New Layer, mode Soft Light, filled with 50% gray. Soft white/black brush at 3-8% flow. Gently lighten under-eye hollows and the centre of the forehead/nose bridge/cheekbone highlights; darken under the cheekbones and jawline only slightly. Subtle shaping, not contouring.
5. `Makeup polish` (masked adjustment layers):
   - Lips: Hue/Saturation masked on lips: saturation +5 to +15, lightness 0 to -5; clean the lip line with Healing at low opacity.
   - Eyes: Curves masked on irises, very small brightness lift. Eye whites: Hue/Sat on the whites, saturation -20 to -40 on reds only, lightness +5 max. Never pure white.
   - Teeth (if visible): Hue/Sat yellows saturation -15 to -30, lightness +5 max.
   - Brows/lashes: no change unless there are gaps a light Clone can fill.
   - Highlighter glow: dodge the cheekbone highlight a little on the D&B layer.
6. Hands and nails holding the food matter in food ads: heal hangnails, cuticle marks, chipped polish, dry skin patches and red knuckles using the same `Clean` method.

At the end, compare at 100% and at phone size. If skin looks plastic, lower `Even skin` and `Under-eyes` opacity.

## 6. Food retouch (the most important part of a food campaign)
Rule: make the real food look its best. Do not add ingredients, change portion size, or make it look different from what the restaurant actually serves (advertising honesty).

1. `Food clean` (empty layer, Sample All Layers): Spot Healing / Clone Stamp to remove crumbs on plates and trays, sauce smudges and drips on rims, fingerprints on metal bowls, burnt black specks, wilted lettuce edges, torn wrapper bits, bubbles in sauces, and stray hairs.
2. Food pop with a Camera Raw local mask: open Camera Raw Filter again on the smart object (or on a merged copy, Ctrl/Cmd+Alt/Option+Shift+E), Masking > Select Object (or Brush) over the food only:
   - Texture +20 to +35 (crispy crust and breading)
   - Clarity +10 to +20
   - Exposure +0.10 to +0.30 so the food is the brightest point of interest
   - Saturation +5 to +10, Temp +3 to +6 (warm and golden)
   - Highlights -10 if sauces or cheese are clipping
3. Colour fixes with masked adjustment layers on the food:
   - Selective Color: Reds/Yellows toward warm gold (Yellows: Cyan -5, Black +5; Reds: Cyan -5) so fried food reads golden-brown, not orange-grey.
   - Cheese/sauces must be warm yellow-orange, never green or grey. If they drift green, use Hue/Sat on that sauce with yellows hue -3 to -8 toward orange.
   - Greens (lettuce, herbs) can stay fresh: on the food mask only, add Green saturation +10 so the global green desaturation doesn't make them look dead.
4. Glisten and freshness: on the Dodge & Burn layer (or a new Soft Light layer), dodge the existing specular highlights on sauces, glaze, cheese pulls and burger buns at 5-10% flow; burn the creases between pieces of fried chicken to add depth. Only boost highlights that already exist; don't paint fake shine.
5. Sharpen food only: Stamp Visible to a new layer, Filter > Sharpen > Smart Sharpen (Amount 60-100, Radius 0.8-1.2, Reduce Noise 10), add a layer mask so it applies to the food only.
6. Plates, trays and bowls: remove scratches and harsh reflections of lights or the camera; keep brass and metal warm.

## 7. Clean-up of distractions
With Content-Aware Fill or the Remove tool on a separate layer: remove exit signs, cables, tape, price tags, stray tissues, and light-stand bits at frame edges. Do not remove people or change what the venue looks like.

## 8. Consistency check (required)
- View all edited files in Bridge (or File > Automate > Contact Sheet II) as a 3-column 4:5 grid, like Instagram.
- Fix any frame that is brighter, darker, pinker, greener or cooler than its neighbours using Exposure (+/-0.2-0.7) or Temp (+/-3-5) only.
- Check skin looks consistent across photos of the same person (similar smoothness and warmth) and food looks equally crispy and golden everywhere.

## 9. Export for Instagram
- Crop 4:5 (1080x1350, or 1440x1800); keep food and faces off the crop edge.
- File > Export > Export As, or File > Scripts > Image Processor for many files: JPG, quality 85-90, Convert to sRGB, embed profile, copyright metadata only.
- Save into `Instagram Export`. Keep the layered PSDs in `Edited` so the client can request changes.

## Computer-use cautions
- Photoshop dialogs are modal: finish or cancel one before clicking elsewhere.
- Never confirm a dialog that overwrites an original. Cancel and Save As instead.
- Retouching needs precise brush work. Zoom in (Ctrl/Cmd +) to 100-200% on the area, take a screenshot, set brush size with [ and ], then click on each spot; screenshot again to confirm before moving on.
- Photoshop is slow on 30+ MP files. Wait for the screen to update after every filter or dialog.
- Save the PSD every few photos.

## Finish
Tell the user: which preset went on which scene, which photos got HERO/MEDIUM/WIDE retouch, any special fixes, where the PSDs and exports are, and one natural next step (e.g. reorder the grid so scenes alternate). Include a before/after grid image if possible.