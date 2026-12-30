---
name: Triplanar mapping
chapter: Surface
cost: Medium
sees: 'Textures stretch on cliffs.'
before: 'A steep cliff where the rock texture is stretched into long ugly vertical smears'
after: 'Fix the cliff so the rock texture is even and undistorted everywhere, with grass on the flat top'
---

Triplanar mapping projects a texture from three sides and blends them by direction. No unwrapping is needed and steep slopes do not stretch.

## Say this

```text
Texture the terrain with world-space triplanar mapping. Use grass on top and rock on the steep sides, and keep the blend sharp.
```

## Where to find it

- **Godot:** `uv1_triplanar` and `uv1_world_triplanar`.
- **three.js:** `triplanarTexture` in TSL.
- **Blender:** Image Texture with projection set to Box.

## Watch out

Object space on things that touch. The pattern breaks at each seam.
