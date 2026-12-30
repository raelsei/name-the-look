---
name: Shadow bias
chapter: Clean picture
cost: Low
sees: 'Lit surfaces have dark stripes, or shadows float away from feet.'
before: 'A white sphere and a wall in sunlight covered in ugly thin dark parallel stripe artefacts'
after: 'Remove all the stripes so sphere and wall are cleanly lit, with one clean shadow'
---

The shadow map is coarse, so a surface can shadow itself in stripes. Bias pushes the shadow back a little. Too much and it comes loose from the object.

## Say this

```text
Remove the shadow stripes. First fit the shadow area tightly and raise the map size, then use normal bias, and only then a tiny depth bias. Check that shadows still touch the feet.
```

## Where to find it

- **Godot:** `shadow_bias` and `shadow_normal_bias`.
- **three.js:** `bias` and `normalBias` on `light.shadow`.
- **Blender:** Not needed in Cycles.

## Watch out

Fixing it with a large bias alone. Then the shadows detach.
