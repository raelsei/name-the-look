---
name: Banding
chapter: Clean picture
cost: Low
sees: 'The night sky has visible rings.'
before: 'A dark night sky gradient above a silhouette city with very obvious wide stepped colour bands like rings'
after: 'Make the sky gradient perfectly smooth with no visible bands'
---

A screen shows 256 steps per colour. A slow dark gradient needs more, so you see bands. A little noise hides them.

## Say this

```text
Remove the bands in the sky. Keep the calculation in HDR and add tiny noise of about one colour step just before the final output.
```

## Where to find it

- **Godot:** `use_debanding` on the viewport.
- **three.js:** `dithering` on the material, or noise in the last pass.
- **Blender:** Dither in Output settings.

## Watch out

Saving gradients in compressed 8-bit images. The bands are then baked in.
