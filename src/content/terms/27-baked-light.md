---
name: Baked lighting
chapter: Light
cost: Saves time
sees: 'Many lights make the game slow.'
before: 'A stone temple interior with simple harsh flat lighting and no soft shadows'
after: 'Add rich soft baked light: gentle gradients on the walls, soft shadows under arches and warm light pooling from windows'
---

Baking calculates light once and stores it in a texture. The game then shows detailed soft light for almost nothing, as long as nothing in it moves.

## Say this

```text
Bake the lighting for all static parts of the level into lightmaps. Keep one real-time light for moving things, and add light probes so characters match the room.
```

## Where to find it

- **Godot:** `LightmapGI` with `LightmapProbe`.
- **three.js:** `lightMap` on the material, baked in Blender.
- **Blender:** Cycles, Bake, type Diffuse with Direct and Indirect.

## Watch out

Overlapping UVs in the lightmap. Shadows then appear in the wrong places.
