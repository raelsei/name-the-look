---
name: Parallax mapping
chapter: Surface
cost: Medium
sees: 'Cobblestones look painted on when you walk over them.'
before: 'A cobblestone street seen at a low angle, stones look like a flat printed photo'
after: 'Give the cobblestones deep gaps so the stones rise up and hide the gaps behind them'
---

Parallax mapping shifts the texture as the view angle changes, so deep grooves seem to have real depth. It sits between a normal map and real displacement.

## Say this

```text
Use parallax occlusion mapping on the cobblestones with a height map. Start with a depth of about 0.05, use 16 to 32 steps, and fade it out in the distance.
```

## Where to find it

- **Godot:** `heightmap_enabled` and `heightmap_deep_parallax`.
- **three.js:** `parallaxUV` in TSL for a simple version, or real displacement. The standard material has no setting for it.
- **Blender:** Use real displacement instead.

## Watch out

Strong depth at steep angles. The texture smears.
