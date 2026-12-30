---
name: Mipmaps and filtering
chapter: Clean picture
cost: Saves time
sees: 'Distant floors shimmer or turn to mush.'
before: 'An endless black and white tiled floor to the horizon where the distance breaks into noisy moire patterns'
after: 'Make the distant tiles blend smoothly and cleanly toward the horizon with no moire'
---

Mipmaps are smaller copies of a texture for use far away. They stop shimmer. Anisotropic filtering keeps them sharp at low angles.

## Say this

```text
Turn on mipmaps for all world textures and set anisotropic filtering to 8. Leave mipmaps off for the interface and for pixel art.
```

## Where to find it

- **Godot:** Generate mipmaps on import, and `anisotropic_filtering_level` in project settings.
- **three.js:** `generateMipmaps`, `LinearMipmapLinearFilter` and `anisotropy` on the texture.
- **Blender:** Handled by render samples.

## Watch out

Turning mipmaps off to look sharper. It flickers as soon as you move.
