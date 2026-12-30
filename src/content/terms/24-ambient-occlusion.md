---
name: Ambient occlusion
chapter: Light
cost: Medium
sees: 'Objects seem to float or look pasted on.'
before: 'A stone corner with wooden crates, barrels and clay pots, flat even light with NO contact shadows, objects seem to float'
after: 'Add soft dark shading where crates touch the floor and each other, in the corner and in the gaps between stones'
---

Less light reaches corners and gaps. Ambient occlusion darkens them, which makes objects sit on the ground.

## Say this

```text
Add ambient occlusion. Bake it for things that never move and use a screen-space version for the rest. Keep the radius near 0.5 metres and the strength subtle.
```

## Where to find it

- **Godot:** `ssao_enabled` on `Environment`, or `ao_texture` for a baked map.
- **three.js:** `GTAONode` for the WebGPU renderer, or `aoMap` for a baked map.
- **Blender:** Bake type Ambient Occlusion.

## Watch out

Black outlines around everything. That is too much strength or too large a radius.
