---
name: Destruction
chapter: Motion
cost: High
sees: 'Explosions leave the wall untouched.'
before: 'A brick wall hit by a cannonball, whole, with only a flat burn mark'
after: 'The same wall with a ragged hole, flying bricks and rubble'
---

The whole object is swapped for pieces that were cut before the game started. The pieces fly with simple physics, and dust hides the moment of the swap.

## Say this

```text
Cut this wall into 20 to 40 pieces, smaller near the hit. On impact, swap the whole wall for the pieces, push them away from the hit point and add dust at the same moment. Let them sleep after three seconds, and turn small ones into still rubble.
```

## Where to find it

- **Godot:** Swap the mesh for prepared `RigidBody3D` pieces, and call `apply_impulse` on each.
- **three.js:** `ConvexObjectBreaker` cuts simple shapes. Use a physics library to move the pieces.
- **Blender:** The Cell Fracture extension cuts a mesh into pieces. Give the inner faces their own material.

## Watch out

Simulating every piece forever. Reuse the pieces, set a limit and let the oldest ones go.
