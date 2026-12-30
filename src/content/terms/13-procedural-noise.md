---
name: Procedural noise
chapter: Surface
cost: Medium
sees: 'Surfaces are one flat colour.'
before: 'A rock, a wooden plank and a cloudless sky, each one single flat uniform colour with no texture'
after: 'Add natural variation: veined mottled rock, wood grain on the plank and soft clouds in the sky'
---

Noise is controlled randomness made by a formula. Layered at several sizes it makes clouds, wood, marble, dirt and terrain, at any resolution and with no image file.

## Say this

```text
Break up the flat colours with layered noise: 4 octaves, large soft patches plus small grain. Use it for colour, roughness and height so they match.
```

## Where to find it

- **Godot:** `NoiseTexture2D` with `FastNoiseLite`.
- **three.js:** `SimplexNoise` or `ImprovedNoise` in code, or `mx_fractal_noise_float` in TSL.
- **Blender:** Noise Texture and Voronoi Texture nodes.

## Watch out

One size of noise. A single scale looks like TV static.
