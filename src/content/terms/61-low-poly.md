---
name: Low poly
chapter: Style
cost: Low
sees: 'You are a small team and realism takes too long.'
before: 'A realistic detailed mountain lake with pine trees, a deer and a tent'
after: 'Rebuild the same view as a stylised low poly scene with flat coloured triangular faces and soft light'
---

Shapes with few, visible faces and flat colours. It works when the shapes, light and colours are chosen carefully, because there is no texture to hide behind.

## Say this

```text
Rebuild this scene in low poly: flat shading, no textures, one colour per face group, soft shadows, a gradient sky and light fog for depth.
```

## Where to find it

- **Godot:** Flat normals on import, with vertex colours through `vertex_color_use_as_albedo`.
- **three.js:** `flatShading` with `vertexColors`.
- **Blender:** Shade Flat, with a Decimate modifier for quick tests.

## Watch out

Low poly with default light. The style lives from its lighting.
