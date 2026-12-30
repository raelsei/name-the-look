---
name: Soft particles
chapter: Motion
cost: Low
sees: 'Smoke cuts through the floor in a hard line.'
before: 'Smoke on a dungeon floor, made of flat sheets that end in hard straight lines'
after: 'The same smoke fading gently where it touches the floor and the pillars'
---

Particles are flat cards. Where a card meets a wall you see a straight cut. Soft particles fade out near other surfaces and hide it.

## Say this

```text
Fade the smoke particles where they come within half a metre of any surface, and also when they get close to the camera.
```

## Where to find it

- **Godot:** `proximity_fade_enabled` and `distance_fade_mode`.
- **three.js:** Compare `viewportLinearDepth` with the particle depth in TSL.
- **Blender:** Not needed with real volumes.

## Watch out

Too long a fade. Thin smoke disappears completely.
