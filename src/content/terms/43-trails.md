---
name: Trails
chapter: Motion
cost: Low
sees: 'Fast swings and shots are hard to follow.'
before: 'A warrior frozen in the middle of a wide sword swing, no trace of the movement'
after: 'Add a glowing curved ribbon trail that follows the path of the sword tip'
---

A trail is a ribbon left behind a moving point. It shows the path of a sword, a bullet or a drifting car after the moment has passed.

## Say this

```text
Add a trail to the sword tip. Keep it for 0.15 seconds, make it wide at the blade and thin at the end, and only show it during the attack.
```

## Where to find it

- **Godot:** `trail_enabled` on `GPUParticles3D` with a `RibbonTrailMesh`.
- **three.js:** A strip mesh updated each frame from the last positions.
- **Blender:** Geometry Nodes, or a curve that follows the object.

## Watch out

Trails on every movement. They stop meaning "attack".
