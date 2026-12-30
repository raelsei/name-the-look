---
name: Edge wear
chapter: Surface
cost: Low
sees: 'Props look brand new.'
before: 'A blue metal toolbox and barrel with perfect clean paint'
after: 'The same toolbox and barrel with paint worn off the edges, scratches, rust and dirt'
---

Paint rubs off on edges and dirt collects in corners. Adding both tells the player that the object has been used.

## Say this

```text
Add edge wear and dirt. On raised edges remove the paint and show bare metal with lower roughness. In the corners add dark dirt with higher roughness. Break both up with noise.
```

## Where to find it

- **Godot:** Bake a mask, then use it as `detail_mask`.
- **three.js:** Bake a mask in Blender and load the finished textures.
- **Blender:** Pointiness on the Geometry node, or a Bevel node compared with the normal, then bake.

## Watch out

Even wear on every edge. Wear shows where hands and feet touch.
