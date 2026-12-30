---
name: Terrain blending
chapter: Surface
cost: Medium
sees: 'Grass, path and rock meet in hard lines.'
before: 'Green grass, a brown path and grey rock that meet in hard straight lines'
after: 'The same ground with tufts of grass in the path and sand between the stones'
---

A painted mask says how much of each ground material there is. A height map in each material makes the border natural: sand fills the cracks first and the stones stay on top.

## Say this

```text
Blend the ground materials with a painted mask, and use the height of each material at the border, so sand and grass fill the gaps between stones. Put rock on steep slopes by itself. Use no more than four materials in one place.
```

## Where to find it

- **Godot:** A `ShaderMaterial` with a mask texture and one `sampler2D` for each ground.
- **three.js:** `onBeforeCompile` with a mask texture and `mix`, or `mix` in a node material.
- **Blender:** Mix Shader with a painted mask as the factor.

## Watch out

A plain soft fade. Half grass and half stone looks like fog on the ground.
