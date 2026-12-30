---
name: Rain
chapter: Air and water
cost: Medium
sees: 'Rain is just white lines on the screen.'
before: 'A city street at evening with a few plain white vertical lines drawn over a completely dry street'
after: 'The same street in real heavy rain with splashes, ripple rings in puddles, wet reflections, dripping roofs and mist around the lamps'
---

Rain works as a set: falling streaks near the camera, splashes on the ground, rings in puddles, dark wet surfaces, drips from roofs and grey air. The streaks are the smallest part of it.

## Say this

```text
Build rain from five parts: streaks that follow the camera, splashes where they land, rings in puddles, wet materials and thicker fog. Drive all five from one rain amount, and block it under roofs.
```

## Where to find it

- **Godot:** `GPUParticles3D` with `GPUParticlesCollisionHeightField3D`, so roofs stop it.
- **three.js:** `InstancedMesh` moved with TSL compute, and draw the rings in the ground material.
- **Blender:** Particle system with collision on the ground.

## Watch out

Streaks that are too bright or too many. Real rain is seen best against dark things and around lamps.
