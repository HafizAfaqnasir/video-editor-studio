# Exterior Lighting Engine (Environments & Weather)

Load natural_light.md for sun/sky physics and night_lighting.md for night. This file covers **environmental interaction**.

| Environment | Light behavior | Separation / depth | Color | AI cues |
|---|---|---|---|---|
| Street (day) | sun in slots between buildings; bounce from facades | shade vs sun bands; atmospheric haze in depth | neutral/warm; facade colors bounce | "sunlit strip across the street, the near sidewalk in cool shade" |
| Urban (night) | pools from streetlamps, windows, signs; reflected glow on sky | pools and gaps; wet reflections | sodium/LED/neon mix | see night_lighting.md |
| Rural | sun + sky; little bounce except fields | layered hills with aerial perspective | green bounce from fields | "distant hills paler and bluer" |
| Forest | canopy blocks sun; dappled shafts; green bounce | depth via haze/shafts if moist/dusty | green-cast shadows | "shafts only where sun breaks through, humid haze" |
| Desert | extreme hard sun; massive sand bounce; heat shimmer | low local contrast in shadows due to bounce | warm sand bounce, blue sky | "sand reflecting warm light up into the shadows" |
| Beach | hard sun + sand + water specular | glare; overexposure risk | cool water, warm sand | "sparkle on the water behind, face lit by sand bounce" |
| Snow | enormous bounce; shadows blue (sky) | low contrast; texture only with side light | blue shadows, white highlights | "snow bouncing light up under the chin, shadows tinted blue" |
| Industrial | hard sources, sodium/metal halide, steam | steam catches backlight | orange-green, cool | "steam from vents backlit by the yard lights" |

## Weather
- **Rain:** reads only **backlit** or side-backlit [A]; front-lit rain disappears. Wet surfaces turn diffuse ground into mirrors → reflections of every source (streaks toward camera). Overcast day rain = soft, low contrast; night rain = reflections + backlit streaks.
- **Fog:** reduces contrast with distance (aerial perspective), creates halos around point sources, reveals beams from hard sources; foreground crisp, background fades [AVB; BB]. Light must still have direction to preserve depth [A].
- **Snow falling:** backlight to see flakes; flat overcast renders snow shapeless.
- **Overcast:** soft top light; add negative fill for shape.
- **Storm / lightning:** hard, blue-white, momentary; motivate flashes in video with timing.
- **Heat haze:** shimmer, low contrast in the distance.

## AI representation
Tie weather to light geometry: "heavy rain streaks lit from behind by the streetlamp across the road; the wet asphalt reflects long orange streaks toward the camera."
