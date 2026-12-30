---
name: Caustics
chapter: Air and water
cost: Low
sees: 'Underwater scenes look like blue air.'
before: 'An underwater scene with a sunken stone statue on a sandy floor, plain even blue light'
after: 'Cover the sand and statue with bright rippling web-like caustic light patterns from the surface'
---

Waves focus sunlight into bright moving lines on the sea floor. In games it is usually an animated texture projected from above.

## Say this

```text
Project an animated caustics texture from the sun onto everything under water. Mix two copies moving in different directions and fade it with depth.
```

## Where to find it

- **Godot:** `light_projector`, or a `Decal` with an animated texture.
- **three.js:** `map` on a `SpotLight`, or added in the material by world position.
- **Blender:** Shadow Caustics in Cycles, or a texture on the light.

## Watch out

Showing it in shadow. Caustics are sunlight.
