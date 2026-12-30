---
name: Ragdoll
chapter: Motion
cost: Medium
sees: 'Beaten enemies fall like planks.'
before: 'A wooden dummy soldier lying stiff like a plank above a stone staircase'
after: 'The same dummy lying limp over the steps, bent at every joint'
---

A ragdoll hands the skeleton to the physics engine. Each large bone gets a simple shape and a joint with limits, so the body folds over whatever it falls on.

## Say this

```text
When an enemy is beaten, switch from animation to a ragdoll. Give it about 12 bodies with joint limits at knees, elbows and neck, keep the speed it had, and push it at the point of the hit. Put it to sleep when it stops, or after five seconds.
```

## Where to find it

- **Godot:** `PhysicalBoneSimulator3D` with `PhysicalBone3D` children, then `physical_bones_start_simulation`.
- **three.js:** Not built in. Use a physics library such as Rapier and copy the bodies to the bones each frame.
- **Blender:** Rigid bodies joined with rigid body constraints, then bake.

## Watch out

Joints without limits, and shapes that overlap at the start. The body shakes, folds backwards or flies away.
