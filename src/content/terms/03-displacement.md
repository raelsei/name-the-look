---
name: Displacement
chapter: Shape
cost: Medium
sees: 'Ground and cliffs are flat, even at the outline.'
before: 'A stone gate on a completely flat plain of sand'
after: 'The same gate among real dunes that bury its foot, hide the horizon and cast shadows'
---

Displacement moves the real points of a surface using a height image. Unlike a normal map it changes the outline, so hills block the view and cast shadows.

## Say this

```text
Displace the ground with layered noise: large dunes first, then medium ripples. Give the mesh enough points to hold the shape and recalculate the normals.
```

## Where to find it

- **Godot:** Move `VERTEX` in a spatial shader's vertex function, or build a `HeightMapShape3D` as well if the player walks on it.
- **three.js:** `displacementMap` and `displacementScale` on `MeshStandardMaterial`.
- **Blender:** Displace modifier, or a Displacement node in the material.

## Watch out

Moving only the picture. If collision still uses the flat ground, the player floats or sinks.
