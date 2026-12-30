---
name: Scatter
chapter: Shape
cost: Medium
sees: 'The world is empty, or objects sit in rows.'
before: 'A bare green ground plane with three lonely trees and a wooden cabin, empty'
after: 'Scatter dense grass, ferns, stones, flowers and many varied trees over the ground in natural clusters'
---

Scattering places many copies of small things by rule: grass, stones, trees. Random turn, size and tilt hide the fact that they are copies.

## Say this

```text
Scatter grass, small stones and ferns over the ground. Vary rotation, scale by 0.7 to 1.3 and tilt. Keep paths clear, group things in clusters and draw them with instancing.
```

## Where to find it

- **Godot:** `MultiMeshInstance3D`.
- **three.js:** `InstancedMesh`, with positions from `MeshSurfaceSampler`.
- **Blender:** Geometry Nodes: Distribute Points on Faces, then Instance on Points.

## Watch out

Even spacing. Nature grows in clumps with gaps between them.
