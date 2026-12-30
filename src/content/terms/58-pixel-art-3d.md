---
name: Pixelated 3D
chapter: Style
cost: Low
sees: 'You want a retro look from 3D models.'
before: 'A cosy 3D village with a windmill and a river in smooth high resolution'
after: 'Render the same view as chunky low resolution pixel art with big visible square pixels and a small palette'
---

The scene is drawn at a very low resolution and scaled up without smoothing. Snapping the camera to whole pixels stops the shimmer.

## Say this

```text
Render at 320 by 180 and scale up with nearest filtering. Snap the camera to the pixel grid, limit the palette to 32 colours and keep the interface at full resolution.
```

## Where to find it

- **Godot:** `SubViewport` with nearest filtering, or `scaling_3d_scale` with nearest mode.
- **three.js:** `RenderPixelatedPass`, or `PixelationPassNode`.
- **Blender:** Pixelate node in the compositor.

## Watch out

Mixing pixel sizes. All pixels on screen should be equally large.
