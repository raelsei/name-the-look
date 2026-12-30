---
name: Overdraw
chapter: Speed
cost: Saves time
sees: 'Smoke, leaves or grass close to the camera make the game stutter.'
before: 'A debug heat map view of a forest with smoke, black background, layers piled up so the foliage and smoke areas glow burning white and orange'
after: 'The same debug heat map view with calm dark blue and dim purple foliage and smoke, almost no bright areas'
---

Overdraw means the same pixel is painted again and again in one frame. Transparent layers are the usual cause, because the card cannot skip what is behind them. Twenty layers of smoke cost twenty times one layer.

## Say this

```text
Show me the overdraw view. Then cut it: fewer and larger smoke particles, leaf cards trimmed close to the leaf shape, and cut-out materials instead of blended ones where the edge is hard.
```

## Where to find it

- **Godot:** Overdraw in the viewport's view menu, or `DEBUG_DRAW_OVERDRAW` on the viewport.
- **three.js:** Prefer `alphaTest` or `alphaHash` over `transparent`.
- **Blender:** Trim leaf cards to the shape of the leaf before export.

## Watch out

Large empty corners on particle images. Invisible pixels cost as much as visible ones.
