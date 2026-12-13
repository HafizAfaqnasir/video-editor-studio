# Natural Lighting Engine (Sun, Sky, Daylight Windows)

## Core chain
**Sun position → direction → shadow length → color → intensity → environmental fill.** Never describe one link that contradicts another. [S; BB; L]

| Condition | Sun elevation | Direction/quality | Shadow length | Color | Contrast | Fill sources | Notes |
|---|---|---|---|---|---|---|---|
| Dawn (pre-sunrise) | below horizon | sky only, soft, directional glow from east horizon | none/faint | cool blue → pink at horizon | very low | sky dome | brief; quiet, fragile moods |
| Sunrise / sunset | 0–6° | hard but atmosphere-softened, horizontal | very long (≈10×+ height) | warm orange/red (~3,200K chart) | medium; skies bright | sky (cool), ground bounce | changes minute to minute |
| Golden hour | ~6–15° | low, raking, warm, slightly softened by air | long (≈4–9× height) | warm amber (~3,400K chart) | medium | cool skylight in shadows → warm/cool contrast | ideal backlit/side-lit; shadows blue-ish [S] |
| Mid-morning / afternoon | ~20–45° | hard, clear direction | ≈1–3× height | near neutral-warm | high | ground bounce, sky | good modeling; flattering side angles |
| Midday | 60–90° (latitude/season) | hard, top-down | short, under objects | neutral ~5,500K | very high | ground bounce (color!) | eye-socket shadows; "toppy"; avoid for faces or silk/shade [BB] |
| Overcast | any (hidden) | very soft, top-weighted | none/vague | cool ~6,500–7,500K | low | whole sky | flattering, flat; add negative fill for shape |
| Open shade | sun blocked, sky open | soft, from open-sky side | none | cool | low-medium | sky + bounce from sunlit ground/buildings | watch hot backgrounds [BB] |
| "Garage door" light | open shade with dark interior behind | soft from the open side | none | cool-neutral | medium, dramatic | ground bounce underlights | beautiful portraits [BB] |
| Blue hour / magic hour (after sunset) | −4 to −6° | sky only, soft | none | deep blue sky, practicals warm | balanced sky vs practicals | practicals, windows | 20–30 min usable; lights scrimmed down as sky drops [BB] |
| Dappled | any, through leaves | hard pattern on soft base | pattern | green-tinted bounce possible | high local | sky | texture |

(Elevation-to-shadow lengths are [S] geometry approximations.)

## Sun roles
- **Sun as key (side/¾):** strongest modeling; control with fill/silk.
- **Sun as backlight:** rim on hair/shoulders, face lit by bounce (add reflector) — often the most flattering and practical exterior solution [BB].
- **Sun blocked (shade/silk):** soft, even; mind background exposure.
- **Sun in frame:** flare, silhouette potential; exposure for sky vs subject decision.

## Windows by day [L Ch.1; BB]
Window light = direct sun (if any, hard, with frame shadows) + sky (large soft) + bounce from exterior ground/buildings + floor/wall bounce inside. With no direct sun it is soft, smooth, directional, and falls off quickly into the room (inverse square from a near large source). A single hard lamp through a window reads fake.
- North-facing/no-sun window → soft directional key, cool-neutral.
- Sun-facing window → hard patches with frame shadows on floor/walls, bright bounce filling the room warm-neutral.
- Sheer curtains → large soft source, warm if sun behind.
- Window as background → range problem (see contrast.md).

## Physical contradictions to reject
Golden hour with short shadows · midday with long shadows · overcast with hard shadows · sun-lit subject and sun-lit background with opposite shadow directions · blue hour with a hard sun key · golden-hour warmth in the shadows (shadows go cooler, lit by sky).

## Environmental fill by terrain
Sand/snow/concrete → strong bounce, low contrast, possible underlight (negative fill if unflattering) [L] · grass/forest → green bounce, darker · water → specular glints, moving reflections · urban canyon → bounce from buildings, sun only in slots.

## AI representation
"Late afternoon, low sun behind her and to camera-right, long shadows stretching toward camera, warm rim on her hair and shoulders, face lit softly by warm bounce from the sand, cool blue sky in the shadows."
