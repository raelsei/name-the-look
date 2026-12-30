---
name: Screen shake
chapter: Motion
cost: Low
sees: 'Explosions have no weight.'
before: 'A giant stone golem slamming its fist into the ground, level camera, calm steady frame'
after: 'Tilt the frame slightly and add a shaken double-image blur with dust and stones thrown up'
---

A short shake of the camera tells the body that something heavy happened. Shake that follows smooth noise and dies out quickly feels better than random jumps.

## Say this

```text
Add camera shake with a trauma value from 0 to 1. Shake by trauma squared, using smooth noise for position and roll, fade it within 0.4 seconds, and add a slider to turn it off.
```

## Where to find it

- **Godot:** `h_offset`, `v_offset` and rotation on `Camera3D`, with `FastNoiseLite`.
- **three.js:** Offset the camera after its normal update, then remove the offset.
- **Blender:** Noise modifier on the camera's animation curves.

## Watch out

Shake on small events. When everything shakes, nothing is big.
