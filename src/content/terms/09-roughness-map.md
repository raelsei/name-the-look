---
name: Roughness map
chapter: Surface
cost: Low
sees: 'A surface is evenly shiny, like it was just made.'
before: 'An old tavern wooden floor and bar counter with one perfectly uniform dull sheen everywhere, window light'
after: 'Vary the shine: polished glossy worn paths, wet ring marks, dull dusty corners and smudges, colours unchanged'
---

A roughness map says how blurry reflections are at each spot. Fingerprints, puddles and worn patches are mostly roughness, not colour.

## Say this

```text
Add a roughness map to the floor. Keep the base around 0.7, drop to 0.2 where people walk and where water collects, and break it up with noise.
```

## Where to find it

- **Godot:** `roughness_texture` on `StandardMaterial3D`.
- **three.js:** `roughnessMap`. The green channel is used and multiplied by `roughness`.
- **Blender:** An image or noise into Roughness on Principled BSDF, set to Non-Color.

## Watch out

Loading the map as a colour image. The values come out wrong.
