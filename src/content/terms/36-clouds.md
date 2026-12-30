---
name: Volumetric clouds
chapter: Air and water
cost: High
sees: 'Clouds are a picture stuck to the sky.'
before: 'An airship in a sky with a few flat simple painted white cloud shapes, like stickers'
after: 'Replace them with huge three-dimensional towering clouds with bright sunlit edges and shaded bases'
---

Volumetric clouds are built from layered noise and lit from inside, so they have bright edges and dark bases and change with the sun.

## Say this

```text
Add clouds from layered noise. Start with a cheap flat layer that moves. Only step up to volumetric clouds if the player flies near them, and render those at half resolution.
```

## Where to find it

- **Godot:** A sky shader using the `sky` shader type, or `FogVolume` for a few clouds.
- **three.js:** A ray-marched shader. `Sky` has a simple cloud layer.
- **Blender:** Principled Volume with a Noise Texture for density.

## Watch out

Starting with the expensive version. In most games clouds are background.

On a slow device use two flat cloud layers that slide over the sky at different speeds. It costs almost nothing.
