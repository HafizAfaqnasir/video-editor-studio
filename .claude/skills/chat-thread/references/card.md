## Stories and skits: Chat Thread
A conversation told through a phone chat. Bubbles arrive one at a time with typing dots and haptic-style pops, so the viewer reads the story at speaking pace. Use it for skits, client stories, 'he really texted me this', before/after DMs. Generic chat design, not any real app's branding.

### The look
- Palette: background #0E0F12 with a soft vignette; 'me' bubbles electric blue #2F6BFF with white text; 'them' bubbles graphite #26282E with #F2F2F2 text; reaction pill #FFFFFF with emoji; timestamps #8A8F98.
- Type: Inter (SemiBold for names, Medium 44 px for bubble text). Emoji via Noto Color Emoji.
- Layout: a floating phone-free chat column 86% of frame width, header with a round avatar (initial letter on a colour) and [THEIR NAME]. Bubbles have 36 px radius with a small tail on the last bubble of a group. Newest bubble sits around 60% height; the bottom fifth stays empty.
- Texture: subtle depth: bubbles cast a soft 20 px shadow; the column has a slight 3 degree perspective tilt.

### How it moves
- Before each 'them' message: typing dots bubble (three dots bouncing in sequence) for 0.4-0.6 s, then it morphs into the message.
- Each bubble pops from 0% to 104% to 100% scale from its tail corner in 6 frames, and the whole thread slides up by the bubble height with a spring.
- 'me' messages appear instantly with a tiny 'sent' tick.
- One reaction (e.g. a laughing or shocked emoji) lands on the key message with a bounce.
- Camera slowly pushes in 5%. Last 0.8 s: hold.

### Never
- Real app logos, UI chrome or brand colours (no WhatsApp green header, no iMessage UI copy).
- All messages at once, or fading text.
- Messages longer than two lines: split them.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion animation of a chat conversation with [THEIR NAME]: [MY MESSAGES]. Dark #0E0F12 background, a tilted chat column, 'me' bubbles electric blue #2F6BFF, 'them' bubbles graphite #26282E, Inter type. Typing dots before each of their messages, each bubble pops from its tail corner (0->104->100%) while the thread springs upward, one emoji reaction bounces onto the key message, slow 5% push-in, 0.8 s hold. Generic design, no real app branding.
```
