---
name: Level of detail
chapter: Speed
cost: Saves time
sees: 'The game slows down when a lot is in view.'
before: 'A row of statues shown as wireframes, all with the same dense triangles'
after: 'The same row, with fewer and larger triangles on each statue further away'
---

Level of detail swaps a model for a simpler one when it is far away. A tree covering 20 pixels does not need 20,000 triangles.

## Say this

```text
Give each large prop three levels: full, about 40% and about 10% of the triangles. Switch by size on screen, and fade between levels so the change is not visible.
```

## Where to find it

- **Godot:** Automatic on imported meshes, tuned with `lod_bias`. For your own steps use `visibility_range_end`.
- **three.js:** `LOD` with `addLevel`.
- **Blender:** Decimate modifier to make the simpler versions.

## Watch out

Switching too close to the camera. Players notice the pop.
