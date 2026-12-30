---
name: Colour grading
chapter: Camera
cost: Low
sees: 'The picture is correct but has no feeling.'
before: 'A lone rider in a desert canyon, neutral flat ungraded colours, low contrast'
after: 'Apply a cinematic grade with teal shadows, warm golden highlights and richer contrast'
---

Grading shifts the colours of the finished picture. Cool shadows and warm highlights, for example, give a film look. A lookup table stores the whole change in one small image.

## Say this

```text
Grade the final image: slightly blue shadows, warm highlights, contrast up a little, greens less saturated. Keep skin natural and save it as a lookup table.
```

## Where to find it

- **Godot:** `adjustment_enabled` and `adjustment_color_correction`.
- **three.js:** `Lut3DNode`, or `LUTPass` for the WebGL renderer.
- **Blender:** Color Balance node in the compositor.

## Watch out

Grading to hide bad lighting. Fix the light first.
