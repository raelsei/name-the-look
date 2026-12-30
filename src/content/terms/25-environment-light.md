---
name: Environment lighting
chapter: Light
cost: Low
sees: 'Metal is black and shadows are dead grey.'
before: 'A chrome robot and a ceramic teapot in an empty black void with one lamp, metal looks almost black'
after: 'Surround them with a bright sunset landscape that lights them from all sides and shows in the chrome'
---

A panoramic image of a place lights the scene from every side and shows up in reflections. It is the fastest way to make materials look right. Also called image-based lighting.

## Say this

```text
Light the scene with an HDR environment map that matches the time of day. Use it for both light and reflections, and lower the separate ambient light.
```

## Where to find it

- **Godot:** `Environment` with a `Sky` using `PanoramaSkyMaterial`.
- **three.js:** `scene.environment`, with `PMREMGenerator` and `HDRLoader`.
- **Blender:** Environment Texture in the World.

## Watch out

An environment that disagrees with the sun. Reflections then show light from the wrong side.
