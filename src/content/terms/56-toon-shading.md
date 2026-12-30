---
name: Toon shading
chapter: Style
cost: Low
sees: 'You want a cartoon, but the light looks real.'
before: 'A young adventurer with a fox companion, smooth realistic 3D shading with soft gradients'
after: 'Render the same characters in cel shading with two flat tones per colour and crisp shadow edges'
---

Light falls in two or three clear steps instead of a smooth gradient, as in a drawn cartoon. Also called cel shading.

## Say this

```text
Use toon shading with two steps, light and shadow. Tint the shadow toward purple instead of black, add one small hard highlight, and keep textures nearly flat.
```

## Where to find it

- **Godot:** `diffuse_mode` and `specular_mode` set to Toon.
- **three.js:** `MeshToonMaterial` with a `gradientMap` using `NearestFilter`.
- **Blender:** Shader to RGB into a Color Ramp set to Constant.

## Watch out

Detailed realistic textures on top. The two styles fight.
