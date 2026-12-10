## Comparisons: Split Screen
Two states, one frame. The frame splits into before and after; a bright divider sweeps across to reveal the change, labels slam in and a result badge lands on the seam. Use it for transformations, old vs new, competitor vs us, edits before/after.

### The look
- Palette: dark frame #0C0C0E; BEFORE side slightly desaturated with a cool tint and label chip #3A3D44; AFTER side full colour with label chip #FF4D2E; divider white #FFFFFF with a soft glow; result badge #FFFFFF with #0C0C0E text.
- Type: Inter Tight ExtraBold caps for BEFORE / AFTER chips, Anton for the result number.
- Layout: vertical split stacked top/bottom for 9:16 (top = before, bottom = after) unless the content is portrait pairs, then side by side. The seam sits at 50%; result badge centred on the seam; keep the bottom fifth free of text (move the badge up if needed).
- Texture: if the sides are images or footage, keep them real and sharp; if they are text/data, render them as clean cards.

### How it moves
- 0-1 s: BEFORE fills the whole frame alone, label chip slams in.
- 1-2 s: the divider sweeps from the edge to the middle with a fast ease-out and 2 frames of motion blur, revealing AFTER behind it (a real wipe, not a crossfade). A tiny flash on the seam when it stops.
- 2-3 s: AFTER chip slams in; both sides get a slow 3% push in opposite directions.
- 3-4 s: result badge pops on the seam (scale 0 -> 110 -> 100%), the number counts if it is numeric.
- Optional: divider slides back and forth once (60/40 -> 40/60) to compare. Hold the last 0.8 s.

### Never
- Crossfades between before and after.
- Faking the before/after content: use the user's real images/clips or clearly labelled mock data.
- Two different accent colours on the AFTER side.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion before/after split-screen: [BEFORE] fills the frame first (cool, desaturated, grey #3A3D44 BEFORE chip), then a glowing white divider wipes to the middle with motion blur to reveal [AFTER] (full colour, #FF4D2E AFTER chip in Inter Tight ExtraBold). Both halves push 3% in opposite directions, a white result badge with "[MY RESULT]" in Anton pops onto the seam, optional one back-and-forth divider slide, and a 0.8 s hold. No crossfades.
```
