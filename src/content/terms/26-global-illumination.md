---
name: Global illumination
chapter: Light
cost: High
sees: 'Rooms are dark except where the sun hits.'
before: 'A living room with a red carpet and white walls, sunbeam on the carpet, everything outside the sunbeam almost black'
after: 'Let the sunlight bounce so the room fills with soft light and the white walls near the carpet turn slightly red'
---

Light bounces. Sun on a red carpet turns the nearby wall slightly red. Global illumination calculates those bounces.

## Say this

```text
Add bounced light to this room. Bake it if the room and lights never change. If they do, use the engine's real-time option on high settings only.
```

## Where to find it

- **Godot:** `LightmapGI` for baked light, `VoxelGI` or `sdfgi_enabled` for real-time.
- **three.js:** `SSGINode` for real-time, or `lightMap` for a baked one.
- **Blender:** Cycles does it by default. Bake it into textures for the game.

## Watch out

Fixing dark rooms with strong ambient light. Everything gets equally grey.
