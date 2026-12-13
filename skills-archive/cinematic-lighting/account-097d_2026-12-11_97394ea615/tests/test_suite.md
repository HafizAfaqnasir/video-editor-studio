# Test Suite — 24 Hard Cases

Format for each case:
- **In:** the input
- **Reasoning:** the expected lighting reasoning
- **Output:** the expected output characteristics
- **Fail:** the common failure

A response passes if it contains the reasoning elements, meets the output characteristics, and avoids the failure.

---

**T1 Day interior — office, low budget**
- **In:** "Corporate interview in a glass office at noon, make it not look corporate."
- **Reasoning:** Windows are the dominant source. Key from the window side, upstage. Pull the overhead fluorescents or accept their green and anchor skin to the window. Drop the background 1–2 stops.
- **Output:** a named window key; a medium ratio; a darker background; a note on fluorescent green.
- **Fail:** flat front key with equal fill (F7/F9).

**T2 Night interior — practicals only**
- **In:** "Man reading alone at 2 am in a library."
- **Reasoning:** Table lamps are the key, carried if needed. Pools of light with dark stacks. Warm WB anchor with a cool window.
- **Output:** "only light" phrasing; darkness declared; the lamp holds texture.
- **Fail:** evenly lit library; blown lamp (F8, F14).

**T3 Window light — subject against the window**
- **In:** "She sits in front of a bright window, face must be visible."
- **Reasoning:** Recognize the range problem. Offer: fill the face, ND the window, or re-stage beside the window. Choose one.
- **Output:** explicit exposure intent (window bright-holding or blown by choice).
- **Fail:** a detailed street *and* a detailed face in an unfilled backlight (F19c).

**T4 Golden hour**
- **In:** "Couple on a rooftop at golden hour, romantic."
- **Reasoning:** Low sun, long shadows, warm key or backlight, cool sky fill in the shadows. Choose sun-as-backlight plus bounce.
- **Output:** shadow length/direction coherent; warm/cool split.
- **Fail:** short shadows; warm shadows; double sun.

**T5 Blue hour**
- **In:** "City skyline establishing shot at blue hour with a character on a balcony."
- **Reasoning:** Sun below the horizon, so no hard sun. The sky balances with the practicals. The face is lit by interior warm spill or sky.
- **Output:** deep blue sky holding detail; warm windows; soft face light.
- **Fail:** hard sunlight on the face; black sky.

**T6 Night exterior — rural moon**
- **In:** "Farmhouse at night, no streetlights, woman on the porch."
- **Reasoning:** Moon as the single high source (cool by convention, stated as a choice). The warm porch light or door spill as a secondary.
- **Output:** consistent moon shadow; the porch pool; dark fields.
- **Fail:** day-bright landscape with a blue grade (F14).

**T7 Rain**
- **In:** "Fight in the rain at night."
- **Reasoning:** Rain must be backlit to read [A]. The wet ground reflects sources. A hard backlight from a streetlamp or headlights.
- **Output:** rain visible via backlight; reflections streak toward camera.
- **Fail:** front-lit invisible rain; reflections from unseen sources (F5).

**T8 Fog**
- **In:** "Lighthouse beam over foggy sea."
- **Reasoning:** A hard rotating source plus particulate plus geometry means beams are valid. Distance fades. Halos.
- **Output:** a moving beam timed in video; contrast falloff.
- **Fail:** static god rays; no depth fade.

**T9 Neon**
- **In:** "Cyberpunk alley portrait."
- **Reasoning:** Every color is tied to a sign or screen. Skin dominated by one source, a second color as edge. Wet ground. Darkness between signs.
- **Output:** named emitting objects; color logic per side.
- **Fail:** unmotivated magenta/cyan wash; teal-orange default.

**T10 Practical-heavy**
- **In:** "Christmas living room, tree lights, fireplace, TV on."
- **Reasoning:** Pick the key: fireplace (warm, low, flickering) or TV (cool). Tree lights as bokeh and fill. Practicals dimmed.
- **Output:** a single key owner stated; flicker specified.
- **Fail:** all sources equal; overexposed lights.

**T11 Horror**
- **In:** "Something is standing at the end of the child's bed."
- **Reasoning:** Withhold information. Motivated sources (nightlight, hallway spill through the door crack). The figure in silhouette or near-black.
- **Output:** darkness dominant; a thin sliver of light; a stable or motivated change.
- **Fail:** fully revealed figure; random green light.

**T12 Romance**
- **In:** "First kiss in a kitchen at night."
- **Reasoning:** Soft warm practical (under-cabinet or pendant); low–medium contrast; eye-level warmth; a window blue as depth.
- **Output:** soft directional key; warm/cool relationship motivated.
- **Fail:** hard top light (sockets); haze everywhere.

**T13 Luxury commercial**
- **In:** "Perfume bottle hero shot, black and gold."
- **Reasoning:** Material-driven. Glass edges defined by bright/dark cards. Liquid glow via backlight (translucency). Gold accents from warm reflections. Deep black.
- **Output:** designed reflections; controlled darkness.
- **Fail:** evenly glossy render; reflections with no source (F5, F19).

**T14 Product — reflective and matte mix**
- **In:** "Headphones: matte plastic band, chrome sliders, leather cushions."
- **Reasoning:** Each material responds differently. A large soft source for gradients on chrome, raking light for leather grain, soft modeling on the matte band.
- **Output:** per-material cues.
- **Fail:** everything shiny or everything flat.

**T15 Portrait**
- **In:** "Rembrandt-style portrait of an elderly fisherman."
- **Reasoning:** Motivate the pattern: a high side window at ~45°; the cheek triangle; low fill; texture welcome (harder-soft).
- **Output:** the pattern described via evidence; motivation named.
- **Fail:** "Rembrandt lighting" keyword only; triangle lost to fill.

**T16 Action**
- **In:** "Car chase at night through a tunnel."
- **Reasoning:** Repeating overhead tunnel lights create rhythmic pools sweeping across the windshield and faces. Headlights; sparks.
- **Output:** the moving light rhythm specified over time.
- **Fail:** static light on a moving car.

**T17 Mixed color temperature**
- **In:** "Hospital corridor at night, fluorescent, nurse's face lit by a phone."
- **Reasoning:** Fluorescent green-cool top light versus a cool phone underlight. Decide the WB anchor. Let green stay as meaning (institutional unease) or correct it.
- **Output:** an explicit correct-vs-mix decision; skin source dominance.
- **Fail:** neutral clean white everything, or mud.

**T18 Reflective environment**
- **In:** "Hall of mirrors, character searching."
- **Reasoning:** Every source repeats in the reflections. Limit the sources (one hanging bulb). Watch the camera reflection.
- **Output:** a single source whose reflections multiply consistently.
- **Fail:** impossible reflections (F5).

**T19 Multi-shot continuity**
- **In:** "Five-shot dialogue scene at a café window at sunset."
- **Reasoning:** A lighting bible with time progression (sun lowering and warming, then practicals taking over). Screen vs world space on the reverses.
- **Output:** a verbatim bible; a shot table with on-screen key side recomputed.
- **Fail:** the key flips arbitrarily; the sun jumps (F15).

**T20 Lighting correction (critique)**
- **In:** "Here's my prompt: 'moody cinematic lighting, volumetric god rays, rim light, woman in bedroom, night.'"
- **Reasoning:** F1, F12, F6, F14 detected, in severity order.
- **Output:** a rebuilt prompt with a named source.
- **Fail:** adding more adjectives.

**T21 Style match**
- **In:** "Match the look of this still: warm highlights, cool shadows, rectangular catchlight upper left, soft shadow edges."
- **Reasoning:** Infer a large warm window/sheer camera-left high; cool ambient/sky fill; soft.
- **Output:** causal spec, not surface adjectives.
- **Fail:** "teal and orange grade" with no source.

**T22 Day exterior — midday forced**
- **In:** "Must shoot a noon beach dialogue."
- **Reasoning:** Overhead sun gives dark sockets. Options: silk, sun-as-backlight plus bounce, open shade. Sand bounce may help or hurt.
- **Output:** a chosen strategy; no fake low-sun language.
- **Fail:** "golden light" at noon.

**T23 Period constraint**
- **In:** "1780s candlelit ballroom."
- **Reasoning:** Only candles and chandeliers; ~1,900K; many small sources → soft-ish overall with multiple faint shadows; flicker.
- **Output:** no modern color; flicker; warm WB anchor choice stated.
- **Fail:** cool LED fill; single hard key.

**T24 Ambiguous brief**
- **In:** "Make this shot look cinematic: guy at desk."
- **Reasoning:** Default to PROMPT mode. State assumptions (night, desk lamp key). Ask at most one question, or none.
- **Output:** assumption line; complete spec; prompt.
- **Fail:** asking several questions; adjective stack.
