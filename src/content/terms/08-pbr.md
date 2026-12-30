---
name: PBR material
chapter: Surface
cost: Low
sees: 'Everything looks like the same plastic.'
before: 'A knight''s table with sword, leather gloves, wooden cup and stone, every object looks like the same dull matte plastic'
after: 'Give each object its true material: shiny steel sword, soft worn leather, grained wood, rough stone'
---

PBR means physically based rendering. Each material is described by a few measured properties, mainly base colour, roughness and metalness, and then reacts correctly to any light.

## Say this

```text
Turn all materials into PBR. Set metalness to 0 or 1 only, set roughness per material (polished steel 0.2, painted wood 0.6, stone 0.9) and light the scene with an environment map.
```

## Where to find it

- **Godot:** `StandardMaterial3D`.
- **three.js:** `MeshStandardMaterial`, or `MeshPhysicalMaterial` for coating, glass and cloth.
- **Blender:** Principled BSDF.

## Watch out

PBR without anything to reflect. Metal in an empty scene is black.
