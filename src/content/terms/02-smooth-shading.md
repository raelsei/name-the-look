---
name: Smooth shading
chapter: Shape
cost: Low
sees: 'Round things show flat facets.'
before: 'A large clay vase and a helmet with obvious flat polygon facets, faceted low polygon shading'
after: 'Smooth the shading so the same vase and helmet look perfectly round, no facets'
---

Smooth shading blends the light across neighbouring faces, so a low-detail curve looks round. The shape does not change, only how light is calculated on it.

## Say this

```text
Smooth the shading on curved surfaces and keep real corners sharp. Split the normals wherever two faces meet at more than 30 degrees.
```

## Where to find it

- **Godot:** Comes with the imported mesh. For generated meshes use `generate_normals` on `SurfaceTool`.
- **three.js:** `computeVertexNormals` on the geometry, and `flatShading` off on the material.
- **Blender:** Shade Auto Smooth on the object.

## Watch out

Smoothing a box. Its flat sides turn into strange gradients.
