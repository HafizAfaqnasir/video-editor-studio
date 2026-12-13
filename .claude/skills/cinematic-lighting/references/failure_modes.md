# Failure Mode System

Use in CRITIQUE and REBUILD modes, and as the validation pass (engine L13) before any prompt is delivered. Each entry: **Detection → Cause → Correction**. Detections are phrased for three inputs: an image/frame (I), a prompt (P), or a lighting plan (PL).

## Quick validation checklist (run every time)
1. Can I point to the key's origin? (motivation)
2. Do all hard shadows agree in direction and length? (single sun / single key)
3. Do catchlights and specular highlights point back to real sources?
4. Is there a reason for every edge/rim light and every beam?
5. Is something allowed to be dark?
6. Is the brightest area where the story wants the eye?
7. Does each color have a physical origin, and does skin carry one dominant source?
8. Can the camera hold both the brightest and darkest things that must show detail?
9. For video: is light stable or changing for a stated reason?
10. For sequences: does this shot obey the lighting bible?

---

## Catalogue

### F1 Random "cinematic lighting"
- **Detect:** P uses "cinematic lighting / dramatic lighting / moody lighting" with no source or direction. I shows even illumination, no identifiable source, soft shadows in all directions ("render look").
- **Cause:** the model fills the frame by default when no source is given. [AVB Light Logic]
- **Fix:** name one key source + side + height; say where the shadow side falls and what goes dark.

### F2 Unmotivated key
- **Detect:** face brightly keyed from a side with no window/lamp/sun there; key direction contradicts visible practicals.
- **Cause:** key placed for flattery without world logic.
- **Fix:** relocate key to the world's dominant source side or add/move a motivating source (window, lamp) to that side; if the source can't reach, "carry" it. [BB]

### F3 Contradictory shadow directions
- **Detect:** I: nose shadow falls left, body shadow falls right; two hard shadows per object; background objects shadowed opposite to subject.
- **Cause:** multiple hard sources or prompt with conflicting directions ("side-lit and front-lit, backlit").
- **Fix:** one hard source; all other light soft/bounce. Remove direction words that conflict.

### F4 Multiple suns
- **Detect:** exterior with two sun-like hard shadows, or sun in frame on one side and hard key from the other.
- **Cause:** added hard "fill" or rim acting like a second sun.
- **Fix:** sun is the only hard daylight; fill must be soft (bounce/sky); rim only from the sun's actual side. [S]

### F5 Impossible reflections
- **Detect:** chrome/glass/eye highlights with no matching source; reflections of bright windows in a room with none; wet street reflecting lights that aren't there; reflection direction inconsistent with angle-in = angle-out.
- **Cause:** model decoration; prompt asks for "shiny reflections" generically.
- **Fix:** specify what is reflected ("the red neon sign streaks across the wet asphalt toward camera"); remove generic "reflective." [L reflection law]

### F6 Excessive / unmotivated rim light
- **Detect:** glowing outline on every subject in a room with no back source; halo equal on both sides.
- **Cause:** "rim light" as default separation; B&W-era three-point habit. [M]
- **Fix:** separate by background tone/color/atmosphere; if rim is kept, name the source behind (window, streetlight, practical) and make rim match its color and side.

### F7 Generic three-point lighting
- **Detect:** P/PL lists "key, fill, backlight" with no motivation; I looks like a corporate interview in a dramatic scene.
- **Cause:** formula over intent.
- **Fix:** keep the *roles* (key, shadow control, separation) but derive each from the environment. [source_matrix D1]

### F8 Overexposed practicals without reason
- **Detect:** lampshade/bulb is a featureless white blob drawing the eye from the face.
- **Cause:** practical used as the key, or no dimming.
- **Fix:** dim the practical to "glowing, visible filament/shade texture"; carry its light on the actor from a hidden source. [BB]

### F9 Flat lighting
- **Detect:** no shadow side on faces, no texture on walls, low tonal range; key on lens axis.
- **Cause:** front key or excessive fill; soft light everywhere.
- **Fix:** move key to side/¾ upstage; reduce fill or add negative fill; allow background to drop. [BB; L]

### F10 Excessive fill
- **Detect:** shadow side within ~½ stop of key in a scene meant to be dramatic; noir with bright shadows.
- **Cause:** fear of darkness / model default.
- **Fix:** state key:fill intent ("shadow side falls to deep shadow, about two to three stops under"); add negative fill on the shadow side for real plans.

### F11 Uncontrolled spill
- **Detect:** walls/ceiling as bright as subject; light pooling on foreground furniture; flat bright background.
- **Cause:** no flags/snoots; soft source unboxed.
- **Fix:** flag/snoot/grid the key off walls; state "light confined to her face and hands; walls fall off." [BB grip]

### F12 Fake volumetric beams
- **Detect:** light shafts in clear air; beams in soft/overcast light; beams from a direction with no opening; beams visible when camera looks away from source.
- **Cause:** "volumetric lighting" added for style.
- **Fix:** require hard source + particulate + geometry; else remove. If wanted: "hard late sun through a high window, dust hanging in the air, shafts visible as the camera looks toward the window." [BB; S]

### F13 Incorrect color temperature
- **Detect:** candle/firelight rendered white or blue; noon sun rendered orange; moonlight rendered warm yellow with no reason; tungsten lamp appears daylight-white in a daylight-balanced scene.
- **Cause:** color not assigned from source.
- **Fix:** assign K by motivation (see color_temperature.md); choose WB anchor so relative colors read correctly.

### F14 Physically impossible night lighting
- **Detect:** night exterior evenly lit to the horizon; faces keyed brightly with no nearby source; sky bright blue at "midnight."
- **Cause:** night treated as daytime with a blue grade, or underexposure.
- **Fix:** name the night sources, give each a pool, let the gaps go dark; sky near-black or city-glow. [A: underexposure ≠ night]

### F15 Inconsistent lighting between shots
- **Detect:** key flips sides between wide and close-up; window warm in one shot, cool in the next; practicals on/off randomly; time of day jumps.
- **Cause:** each shot prompted independently.
- **Fix:** lighting bible; repeat constants verbatim; permit only motivated deltas. [AVB]

### F16 Background brighter than intended
- **Detect:** the eye goes to a bright wall/sky/window instead of the subject.
- **Cause:** bright background unaddressed (window, sunlit wall behind subject in shade). [BB open-shade warning]
- **Fix:** darken background (ND window, turn the shot, choose darker bg, flag spill) or brighten subject; or embrace it as silhouette.

### F17 Subject blending into background
- **Detect:** dark hair on dark bg, same color family, same brightness.
- **Cause:** no separation plan.
- **Fix:** separation hierarchy: tone → color → atmosphere → focus → motivated edge.

### F18 Unrealistic skin response
- **Detect:** plastic/waxy skin; no specular sheen; uniform color; no subsurface warmth at shadow edges; blown forehead hotspot; gray/green skin under unmotivated mixed light.
- **Cause:** over-soft, over-filled, or over-smoothed generation; hard small key on oily skin; mixed colors.
- **Fix:** soft-but-directional key, a small natural specular sheen on forehead/cheekbone, visible pores, warm shadow transition; key skin from one source. [BB diffusion reduced hotspots]

### F19 Additional common failures
- **F19a Catchlight mismatch:** catchlight shape/position doesn't match key (round ring light in a window scene). Fix: describe catchlight as the source ("a small window-shaped catchlight in her eyes, upper left").
- **F19b Colored bounce ignored:** green under chin on grass; blue on skin near pool without reason. Fix: plan or neutralize. [L]
- **F19c Blown sky/window with unexplained detail in dark interior:** impossible range. Fix: pick what clips.
- **F19d Unstable light in video:** flicker, pulsing, drifting shadows. Fix: "lighting constant through the shot" or name the motivated change.
- **F19e Grade contradicts light:** warm golden grade over fluorescent office light. [AVB] Fix: grade supports, never replaces, lighting logic.
- **F19f Adjective stacking:** "cinematic, epic, dramatic, moody, volumetric, rim-lit" → averaging and clichés. Fix: physical description + one mood word.
- **F19g Silhouette with fill:** "silhouette" plus "detailed face." Fix: choose.
- **F19h Overhead "toppy" key without reason:** raccoon-eye sockets in a drama. Fix: lower key or add eye light; or motivate (overhead fluorescent, interrogation lamp). [BB "too toppy"]

## Severity order for CRITIQUE output
1. Physics contradictions (F3, F4, F5, F12, F14)
2. Motivation failures (F1, F2, F6, F8)
3. Narrative misfit (F16, F9/F10 when they fight intent)
4. Color errors (F13, F19b, F19e)
5. Craft polish (F11, F17, F18, F19a)
6. Continuity (F15) — top priority in SEQUENCE mode
