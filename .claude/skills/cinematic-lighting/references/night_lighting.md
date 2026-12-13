# Night Lighting Engine

## Principle
Night is **pools of motivated light in controlled darkness**, exposed correctly where light falls. It is not global underexposure [A] and not a blue-graded day. Every night setup names its sources.

## Source library
| Source | Quality | Color | Height/geometry | Behavior & use |
|---|---|---|---|---|
| Moonlight | hard-ish (clear) or soft (hazy) | physically slightly warm; **convention: cool blue** [S] | high, single direction | only key when other sources are absent (rural, blackout) [A]; shadows consistent |
| Sodium-vapor streetlight | hard, top | deep orange + green [BB] | high, periodic pools | classic urban/industrial night; skin sallow |
| LED streetlight | hard, top | cool/neutral white | high, sharper cutoff | modern cities; cleaner, colder |
| Neon / signs | soft-ish, area glow | saturated color | eye level to high | colored spill on faces/pavement; flicker optional |
| Storefront / windows | soft, large | warm (tungsten) or cool (LED) | eye level | fills sidewalk; silhouettes passers-by |
| Vehicle headlights | hard, low, moving | cool-white (LED/xenon) or warm (halogen) | low | sweeps; strong for reveals |
| Brake/tail lights | small, soft | red | low | red wash; danger, departure |
| Police/emergency | hard/strobed | red/blue alternating | high | tension; motivates color on skin |
| Interior practicals seen from outside | windows | warm | eye level | depth, "life inside" |
| Reflected city glow | very soft | orange/magenta-ish sky | top | lifts sky from black; urban |
| Wet surfaces | reflect all sources | source colors | ground | doubling of sources; streaks toward camera |
| Fire/torches | soft-hard, flicker | ~1,900K orange | low | intimacy/menace; flicker |
| Phone/screen | soft, small | cool | low, close | face underlit; isolation |

## Construction
1. Choose the dominant source (the key motivation) and its position relative to camera.
2. Place secondary sources in depth (background pools, windows, signs) for separation.
3. Decide the darkness: what is black, what is barely visible.
4. Backlight atmosphere/rain/steam with a source behind the subject if available.
5. Color map: pick the WB anchor (tungsten-anchored → moon/LED read blue; daylight-anchored → sodium reads deep orange).
6. Validate: every lit face has a source that could reach it.

## Night interiors [M; BB]
Often hard and moody; practicals and carried lamps; windows show exterior night (cool) or street spill.

## Day-for-night (historical/special) [M; BB]
Shoot sun as backlight, underexpose, cool the grade, avoid sky. For AI work, prompt true night with sources instead.

## Failures
F14 impossible night; blue-day look; bright sky at midnight; faces lit with no pool nearby.

## AI representation
"Night street after rain, a single sodium streetlamp overhead to camera-left casting an orange pool on the wet asphalt, long reflections streaking toward the lens; beyond the pool the street drops into darkness broken by a green pharmacy sign far behind him; his face half in the orange light, the other half lost in shadow."
