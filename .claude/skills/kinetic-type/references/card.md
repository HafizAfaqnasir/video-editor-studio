## Hooks and quotes: Kinetic Type
Words as the whole picture. The line is cut into beats of one to three words, and each beat slams onto the screen so hard the frame reacts. Use it for a hook in the first second of a reel, or to land a quote.

### The look
- Palette: ink black #0B0B0C, paper white #F5F3EE, one accent signal yellow #FFD60A. On the key-word beat the frame inverts (white ground, black type) and the key word is the yellow on black block.
- Type: Anton for slam words (all caps, tracked -2%), Inter Tight Black for small connector words ("THE", "OF") set at a third of the size. Line height 0.86 so stacked words lock together.
- Layout: words fill 80 to 90% of the frame width; stacked lines are justified to the same width by scaling each line. Bottom fifth stays clear for platform UI.
- Texture: very light film grain; a 1-frame white flash on the key word only.

### How it moves
- Cut the line into 4 to 7 beats about 0.5 s apart (follow the speech rhythm if a voice exists).
- Each beat enters in 3 to 4 frames: scale from 140% to 100% with a hard overshoot to 96% and back, plus 6 px of camera shake that dies in 6 frames.
- Earlier words do not vanish: they are pushed up and squashed (scaleY 0.8) as the new word lands, so the line builds into a stack.
- Key word: frame inverts, word stretches horizontally from 60% to 100% width with a snap, background flips colour on that exact frame.
- Last 0.8 s: the full stack holds dead still.

### Never
- Fades or blur-ins. Words land, they never dissolve.
- More than one accent colour.
- Script or decorative fonts.
- Words smaller than 8% of frame height (unreadable on a phone).

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) kinetic typography animation in Remotion for the line "[MY LINE]". Split it into 4-7 beats; each beat slams in over 3-4 frames (scale 140%->96%->100%, small camera shake) in Anton caps on ink black #0B0B0C with paper white #F5F3EE type. Earlier words get pushed up and squashed into a justified stack. On "[KEY WORD]" the frame hard-inverts and the word stretches to full width on a signal yellow #FFD60A block with a 1-frame flash. No fades. Hold the final stack still for the last 0.8 s. Light film grain.
```
