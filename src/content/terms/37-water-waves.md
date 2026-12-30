---
name: Water waves
chapter: Air and water
cost: Medium
sees: 'The sea is a blue floor.'
before: 'A small sailing boat on a sea that is a perfectly flat plain blue floor'
after: 'Turn the sea into rolling waves with sharp crests and ripples, and tilt the boat on a wave'
---

Several waves of different length and direction are added together. Gerstner waves also pull points sideways, which gives sharp crests and wide troughs.

## Say this

```text
Build the sea from 4 Gerstner waves with different lengths and directions, plus two scrolling normal maps for ripples. Make the boat float on the same wave formula.
```

## Where to find it

- **Godot:** Move `VERTEX` in a spatial shader.
- **three.js:** `Water` or `WaterMesh` for a ready surface, or your own waves in the vertex shader.
- **Blender:** Ocean modifier.

## Watch out

One sine wave. It looks like corrugated metal.
