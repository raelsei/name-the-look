---
name: Hiding texture tiling
chapter: Clean picture
cost: Low
sees: 'You can see the same patch of grass repeat.'
before: 'A large grass field from above where the same grass tile with the same yellow flower patch repeats in an obvious square grid'
after: 'Make the field vary naturally with patches of different grass, dirt and flowers and no visible grid'
---

A repeated texture shows a grid from a distance. Mixing in large soft variation, a second texture or random rotation hides it.

## Say this

```text
Hide the tiling on the ground. Blend two textures with large noise, vary the brightness by 15% over 20 metres, and cover the rest with plants and decals.
```

## Where to find it

- **Godot:** `detail_enabled` with a noise mask, or a shader that samples twice.
- **three.js:** Mix two samples with noise in TSL.
- **Blender:** Mix Color with a large Noise Texture.

## Watch out

A texture with one eye-catching stone. It gives the grid away.
