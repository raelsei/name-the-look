---
name: Ground cover
chapter: Shape
cost: Medium
sees: 'Trees stand on clean, empty ground.'
before: 'An autumn forest path with trees standing on completely bare clean smooth brown ground'
after: 'The same forest path covered with fallen orange leaves, twigs, moss, mushrooms and small stones, thicker around the trunks'
---

A forest floor is never bare. Fallen leaves, twigs, moss and small stones hide the ground texture and join the trees to it. They gather where wind and water would push them.

## Say this

```text
Scatter leaves, twigs and pebbles on the forest floor. Put more around trunks and in hollows, less on the path, and use at least five shapes with random rotation.
```

## Where to find it

- **Godot:** `MultiMeshInstance3D`, or `Decal` for flat leaves.
- **three.js:** `InstancedMesh` with `MeshSurfaceSampler`.
- **Blender:** Geometry Nodes with Distribute Points on Faces.

## Watch out

Spreading it evenly. An even layer looks like a texture again.
