---
name: Spline
chapter: Shape
cost: Low
sees: 'Roads, pipes and flight paths are straight or jerky.'
before: 'A mountain road made of straight segments with sharp angular corners, seen from above'
after: 'Turn the road into one smooth flowing curve that winds through the same valley'
---

A spline is a smooth curve through a few points. Meshes can follow it, and so can cameras, enemies and rivers.

## Say this

```text
Define the road as a spline through these points. Build the road mesh along it, bank it in the turns, and move the cars along the same curve at a steady speed.
```

## Where to find it

- **Godot:** `Path3D` with `PathFollow3D`.
- **three.js:** `CatmullRomCurve3`, with `getPointAt` for even speed and `TubeGeometry` for a tube.
- **Blender:** A curve object, with a Curve modifier on the mesh.

## Watch out

`getPoint` in three.js for movement. Speed then changes with the distance between points.
