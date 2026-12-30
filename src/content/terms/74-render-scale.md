---
name: Render scale and upscaling
chapter: Speed
cost: Saves time
sees: 'It is slow only at high resolution.'
before: 'A detailed sci-fi city street game screenshot drawn at very low resolution, blurry and blocky everywhere'
after: 'The same picture rebuilt sharp and clean with fine detail'
---

The game draws a smaller picture and an upscaler rebuilds the full size from it and from earlier frames. Drawing at two thirds of the width and height is less than half of the pixels.

## Say this

```text
Draw the 3D world at 67% size with temporal upscaling and keep the interface at full size. Add a setting for it, and compare a still picture and a moving one.
```

## Where to find it

- **Godot:** `scaling_3d_scale` and `scaling_3d_mode` on the viewport.
- **three.js:** `setPixelRatio` on the renderer, and `FSR1Node` in the WebGPU renderer.
- **Blender:** Resolution percentage, for test renders.

## Watch out

Scaling the text and buttons too. They turn blurry first and everyone notices.
