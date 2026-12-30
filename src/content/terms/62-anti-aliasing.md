---
name: Anti-aliasing
chapter: Clean picture
cost: Medium
sees: 'Edges look like stairs and thin lines flicker.'
before: 'A suspension bridge with thin cables and a fence against the sky, strongly jagged stair-step pixel edges and broken lines'
after: 'Make every edge and cable perfectly smooth and continuous'
---

A pixel is either on an edge or not, which makes stairs. Anti-aliasing blends the edge. MSAA is sharp but only fixes edges, TAA fixes almost everything but can blur, FXAA and SMAA are cheap.

## Say this

```text
Fix the jagged edges and flicker. Use TAA for a realistic 3D game or MSAA 4x for a clean stylised one, and add light sharpening after TAA.
```

## Where to find it

- **Godot:** `msaa_3d`, `use_taa` and `screen_space_aa` on the viewport.
- **three.js:** `antialias` on the renderer, `TRAANode`, or `SMAANode`.
- **Blender:** Render samples.

## Watch out

TAA without motion data for moving objects. They leave ghosts.
