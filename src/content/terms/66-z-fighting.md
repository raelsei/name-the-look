---
name: Z-fighting
chapter: Clean picture
cost: Low
sees: 'Two surfaces flicker through each other.'
before: 'A red carpet on a stone floor where both surfaces flicker through each other in broken jagged stripes and torn triangles'
after: 'Show the carpet lying cleanly on top of the stone floor, no broken stripes'
---

When two surfaces lie in the same place, rounding decides which one wins, and it changes from pixel to pixel. A very small near plane makes it worse.

## Say this

```text
Fix the flickering surfaces. Move the poster 1 cm off the wall or use a decal, and raise the camera's near plane to 0.1.
```

## Where to find it

- **Godot:** `near` on `Camera3D`, and `render_priority` for transparent layers.
- **three.js:** `polygonOffset` on the material, `near` on the camera, or `logarithmicDepthBuffer`.
- **Blender:** Move the faces apart.

## Watch out

A near plane of 0.001. It wastes almost all depth precision.
