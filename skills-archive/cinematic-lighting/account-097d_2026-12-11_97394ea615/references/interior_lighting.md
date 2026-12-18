# Interior Lighting Engine

## For every interior, determine (in order)
1. **Ambient base** — what gives the room its overall level? (daylight through windows, overhead fixtures, bounce off ceiling) [BB ambient + accents]
2. **Primary motivated source** — window, lamp, screen, fire, fridge, doorway.
3. **Secondary source** — second window, hallway spill, practical in background.
4. **Practicals** — which are visible, their state, whether they light anyone (see practical_lighting.md).
5. **Fill strategy** — bounce of key, ambient, or none.
6. **Negative fill** — which shadow side must deepen (white walls bounce a lot!).
7. **Background separation** — tone/color/practicals in depth.
8. **Shadow strategy** — where darkness lives (corners, ceiling, far rooms).
9. **Color relationships** — WB anchor; window vs lamp.

## Space presets (starting logic, not presets to paste)
| Space | Default motivation | Typical quality | Color | Watch for |
|---|---|---|---|---|
| Living room (day) | windows | soft directional | daylight; lamps off/warm accents | window-behind range problem |
| Living room (night) | table/floor lamps, TV | pools, soft-hard mix | warm; TV cool | practicals clipping; carry lamps |
| Kitchen | windows by day; overheads/under-cabinet/fridge by night | top light, bounce off counters | mixed (LED/fluorescent green possible) | toppy eye sockets |
| Office | overhead fluorescents/LED panels + windows | soft top, flat | green-cool, daylight windows | flat corporate look; add window side key |
| Bedroom | window by day; bedside lamp, phone, street through blinds at night | soft/low | warm lamp vs cool street | intimacy needs low contrast control |
| Restaurant/bar | candles, pendants, bar backlight, neon | pools, low | warm; accent colors | faces from below (candles) — motivated |
| Industrial | skylights, high sodium/metal-halide, work lights | hard top, shafts with dust | green-orange/cool | beams only if particulate |
| Corridor | overhead sequential fixtures, doorway spill | pools along length, top | fluorescent/LED | rhythm of pools; perfect for depth & suspense |
| Bathroom | mirror light, overhead | front/top, bounce off tile | cool/neutral | reflections of crew/camera in mirror [A] |
| Car interior (day) | windows all around, windshield | soft, moving shadows | daylight | interior darker than exterior |
| Car interior (night) | dash, street passing, headlights | low underlight, moving pools | mixed | motivated movement across face [M] |

## Working methods [BB]
- **Through the windows** (naturalistic; motivated by default).
- **Ambient base + accents** (big sets).
- **Practicals + carried lamps** (night interiors).
- **Back cross keys** (dialogue).

## AI representation
"Night, small apartment kitchen, the only lights are the warm pendant over the table and the cool glow of the open fridge to camera-right; her face lit cool from the fridge side, warm top light on her hair; the living room beyond the doorway in darkness."
