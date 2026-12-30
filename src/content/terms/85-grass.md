---
name: Grass
chapter: Shape
cost: Medium
sees: 'The meadow is a green carpet.'
before: 'A hero on a meadow that is just a flat green painted ground texture with no blades'
after: 'The same hero on the same meadow with thousands of tall individual grass blades, lighter tips and darker roots, some covering the boots'
---

Real blades of grass near the camera give the ground height and movement. Each blade is a few triangles, drawn in thousands with instancing, darker at the root and lighter at the tip.

## Say this

```text
Cover the ground near the camera with instanced grass blades. Vary height, lean and colour, take the root colour from the ground, thin it out with distance and add wind.
```

## Where to find it

- **Godot:** `MultiMeshInstance3D` with a blade mesh and a spatial shader.
- **three.js:** `InstancedMesh` with a blade shape and a TSL material.
- **Blender:** Hair curves, or Geometry Nodes on the ground.

## Watch out

A hard end to the grass. Let blades get shorter and match the ground colour before they stop.
