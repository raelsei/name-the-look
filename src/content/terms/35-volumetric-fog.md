---
name: Volumetric fog and light shafts
chapter: Air and water
cost: High
sees: 'Light has no body.'
before: 'A dark cathedral with tall windows and clear air, no visible beams'
after: 'The same cathedral with haze in the air and shafts of sunlight from every window'
---

Volumetric fog lets light brighten the air it passes through. You get beams through trees, windows and dust. Beams are also called god rays.

## Say this

```text
Add volumetric fog with light shafts from the sun. Keep density low, aim the scattering forward, and let shadows cut the beams.
```

## Where to find it

- **Godot:** `volumetric_fog_enabled` and `volumetric_fog_anisotropy`, with `FogVolume` for local patches.
- **three.js:** `GodraysNode` for the WebGPU renderer.
- **Blender:** Principled Volume in a box around the scene.

## Watch out

Fog that is dense everywhere. The beams disappear in it.
