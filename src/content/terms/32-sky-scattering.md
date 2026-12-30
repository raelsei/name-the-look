---
name: Atmospheric scattering
chapter: Air and water
cost: Medium
sees: 'The sky is a flat blue.'
before: 'A coastal landscape under a completely flat single-colour blue sky, neutral light'
after: 'Give it a physically realistic low sun sky, deep blue above fading to glowing orange at the horizon, landscape lit to match'
---

Air scatters blue light more than red. That is why the sky is deep blue above, pale at the horizon and orange at sunset. A sky shader calculates it from the sun's height.

## Say this

```text
Replace the flat sky with a physical one driven by the sun's direction. At 5 degrees above the horizon it should turn orange, and the sun light and fog must change colour with it.
```

## Where to find it

- **Godot:** `PhysicalSkyMaterial` or `ProceduralSkyMaterial`.
- **three.js:** `Sky`, or `SkyMesh` for the WebGPU renderer.
- **Blender:** Sky Texture.

## Watch out

Changing the sky but not the light. An orange sky over white noon light looks wrong.
