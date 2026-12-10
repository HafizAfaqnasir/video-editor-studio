## Dev and tools: Terminal
Code that looks alive. A sleek terminal window floats in dark space; commands type out at human speed with a blinking cursor, output streams line by line, and the final result lights up. Use it for coding content, AI agent demos, dev tools, 'I automated this' reels.

### The look
- Palette: backdrop #0A0C10 with a soft purple-blue glow #1B1F3B; window #11141B with a 1 px border #2A2F3A; prompt green #4ADE80; command text #E6EDF3; comments #6B7280; strings #F2C14E; errors #F87171; success badge #22C55E.
- Type: JetBrains Mono (Regular for output, Bold for commands) at about 34 px so it reads on a phone. Window title in Inter Medium.
- Layout: window 90% of frame width with three neutral traffic-light dots and a title, slightly tilted (2 degrees on X/Y) with a big soft shadow; lines wrap, never run off screen; bottom fifth empty.
- Texture: faint CRT-free crispness, subtle glass reflection band across the window, very light grain on the backdrop.

### How it moves
- Typing: 2 characters per frame with small random pauses (seeded), cursor block blinks at 2 Hz only while idle.
- After Enter: a short spinner (braille dots) for 0.3-0.6 s, then output lines stream in 1 per 2 frames, with syntax colour.
- Progress bar fills with easing, then a success line ('done in 2.3s') and a green check badge that pops in.
- Camera: slow push 6% towards the result line; on the success, a soft glow pulse behind the window.
- Last 0.8 s: hold, cursor blinking.

### Never
- Matrix rain or green-on-black hacker clichés.
- Text too small to read on a phone (min 30 px).
- Fake-looking commands: use real, plausible syntax for the tool in question.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion animation of a sleek dark terminal window (#11141B, 1 px #2A2F3A border, tilted 2 degrees, soft shadow) floating on #0A0C10 with a purple-blue glow. Type [MY COMMANDS] in JetBrains Mono at ~2 chars/frame with seeded pauses and a blinking block cursor, show a braille spinner, then stream [MY OUTPUT] line by line with syntax colour (prompt #4ADE80, strings #F2C14E), fill a progress bar and pop a green success check. Slow 6% push-in, hold the last 0.8 s.
```
