## Product demos: UI Cursor
A product that feels clickable. A clean, invented UI fills the frame; a large cursor performs a short task step by step while the camera follows the action with smooth zooms. Use it for product walkthroughs, feature launches and 'here's how' demos. (Different from /screen-zoom, which is a single window and one click: this is a multi-step flow.)

### The look
- Palette: canvas #F4F5F7, cards #FFFFFF with 1 px #E3E6EB borders, text #111827 / #6B7280, brand accent violet #6D5DFC (swap for the user's brand colour if given), success #16A34A. Cursor black with a white 2 px outline and soft shadow.
- Type: Inter (Medium UI text 30-36 px, SemiBold headings) so it reads on a phone.
- Layout: a simplified app screen sized for 9:16 (a sidebar of icons, one main panel), 24 px radii, generous spacing. Built in HTML/CSS inside Remotion. Bottom fifth: a caption pill for the current step.
- Texture: none: crisp, soft shadows only.

### How it moves
- Cursor moves on curved, eased paths (bezier with overshoot of a few px), never in straight robotic lines; it slows before each target.
- Hover: the target lifts 2 px and its background tints. Click: cursor shrinks to 85% for 3 frames, a ring ripple spreads from the click point.
- Each step changes real UI state: a toggle slides, a dropdown opens, a card drags into a column, text types into a field.
- Camera: zooms 1.0x -> 1.6x on the active area for each step and pans between them with a smooth spring; between steps it eases back out a little.
- Step caption pill updates per step ("1 · Pick a template"). End on the success state, hold 0.8 s.

### Never
- Real company UIs or logos (invent the product UI).
- Teleporting cursor or linear motion.
- Tiny unreadable UI: everything must be legible at phone size.

### Paste this into Claude (or Codex)
```
Build a 5-second 9:16 (1080x1920, 30 fps) Remotion UI walkthrough of [MY PRODUCT]: a clean invented app UI (canvas #F4F5F7, white cards, Inter, accent #6D5DFC) built in HTML/CSS. A large black cursor with a white outline follows curved eased paths through [MY STEPS]: hover lifts, click shrink + ripple, real UI state changes (toggle, dropdown, drag, typing). The camera springs between 1.0x and 1.6x zoom on each active area; a step caption pill sits at the bottom. End on the success state and hold 0.8 s.
```
