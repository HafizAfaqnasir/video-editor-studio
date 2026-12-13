# Lighting Continuity Engine

## Why
Without an anchor, every AI shot invents new lighting [AVB]. In live action, coverage and time (the moving sun) break continuity [BB; M].

## The lighting bible (lock before shot 2)
| Constant | Example value |
|---|---|
| Key motivation | large window, east wall |
| Key side (world) / on-screen side for master | east / camera-left |
| Key height | slightly above eye level |
| Quality | soft (sheer curtains), no direct sun |
| Key:fill tendency | shadow side ~2 stops under |
| Shadow direction | toward camera-right and slightly back |
| Color map | window ~5,600K neutral (WB anchor); lamp warm ~2,800K; walls neutral bounce |
| Practicals & states | brass lamp on back shelf ON, dimmed |
| Background level | 1–2 stops below faces |
| Atmosphere | none / faint haze density X |
| Time of day & progression | 5 pm → 6 pm, sun lowering and warming |
| Separation method | darker background plus warm practical in depth |

## Per-shot deltas (the only things allowed to change)
- Shot size, angle, lens, subject position relative to the source.
- Cheats: move the soft source closer for close-ups, add an eye light, add negative fill — **same side, same quality, same color** [BB; R Burum: wide-shot soft light unchanged for close-ups looks wrong].
- Motivated changes: lamp switched on/off, door opened, cloud passes, sun sets, headlights pass. Each gets a timestamp in the sequence.

## Screen space vs world space
Continuity is held in **world space**; prompts are written in **screen space**. On a reverse angle, the window that was camera-left is now behind camera-right: the lit side on screen changes because the camera moved, not the light. Recompute the on-screen description for every setup. (180° line and screen direction per [BB Coverage & Continuity].)

## Time-of-day progression
If a scene spans time, script the light change: sun elevation lowers → shadows lengthen, color warms, then blue hour takes over and practicals take the lead. Don't jump without an edit reason.

## Atmosphere continuity
Haze density is a constant; in video it drifts, so specify "same faint haze."

## Sequence output format
```
LIGHTING BIBLE: <constants, one paragraph, reused verbatim in every prompt>
SHOT TABLE:
| # | size/angle/lens | subject pos vs source | on-screen key side | delta | prompt |
```

## Validation per shot
Key side correct for this camera position? Shadow direction consistent with world? Colors unchanged? Practical states unchanged? Time progression monotonic? Background level consistent?
