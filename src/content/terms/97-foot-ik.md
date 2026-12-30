---
name: Foot placement
chapter: Motion
cost: Medium
sees: 'Feet hang in the air on stairs.'
before: 'A knight on stone steps with one boot in the air and the other sunk into the stone'
after: 'The same knight with both boots flat on two different steps and one knee bent'
---

Inverse kinematics works backwards: you say where the foot must be, and it finds the bend of the knee. A ray finds the ground under each foot, and the hips drop until both feet reach it.

## Say this

```text
Place each foot on the ground with inverse kinematics. Cast a ray down from each foot, turn the foot to match the slope, lower the hips to the lower foot, and blend it out while running.
```

## Where to find it

- **Godot:** `TwoBoneIK3D` on the skeleton, with `RayCast3D` for the ground.
- **three.js:** `CCDIKSolver`.
- **Blender:** Inverse Kinematics constraint, to test the rig.

## Watch out

Full strength while moving. Legs snap at every step, so use it mostly when standing.
