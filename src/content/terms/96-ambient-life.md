---
name: Ambient life
chapter: Motion
cost: Low
sees: 'The world is pretty but dead.'
before: 'A pretty park pond with trees and flowers, completely empty of any animal'
after: 'The same park pond with ducks, birds taking off, butterflies, a jumping frog, a squirrel and drifting leaves'
---

Birds, butterflies, fish, drifting seeds and a cat on a wall do nothing for the goal of the game. They show that the place goes on without the player.

## Say this

```text
Add a flock of birds that takes off when the player comes near, butterflies over the flowers and leaves that drift down. Keep each one under 20 on screen and give them no collision.
```

## Where to find it

- **Godot:** `Path3D` with `PathFollow3D` for birds, `GPUParticles3D` for small things.
- **three.js:** `CatmullRomCurve3` for paths, `InstancedMesh` for flocks.
- **Blender:** Animate one short loop for each animal.

## Watch out

Loops that all start together. Give every animal its own start time.
