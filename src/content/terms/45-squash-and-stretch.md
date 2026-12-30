---
name: Squash and stretch
chapter: Motion
cost: Low
sees: 'Jumps and hits feel stiff.'
before: 'Three round slime creatures showing a jump: on the ground, in the air, landing, all with exactly the same perfect ball shape'
after: 'Stretch the slime in the air tall and thin and flatten the landing slime wide like a pancake'
---

A shape stretches when it moves fast and flattens when it lands. The volume stays the same: taller means thinner. It is one of the oldest rules in animation.

## Say this

```text
Stretch the slime by 20% along its movement in the air and squash it by 30% on landing. Keep the volume constant and return to normal with a small bounce in 0.2 seconds.
```

## Where to find it

- **Godot:** Animate `scale` with a `Tween`.
- **three.js:** Animate `scale` on the mesh.
- **Blender:** Scale keyframes, or a Lattice modifier.

## Watch out

Using it on stone or metal. It makes them look like rubber.
