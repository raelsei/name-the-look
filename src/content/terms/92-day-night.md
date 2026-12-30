---
name: Day and night cycle
chapter: Light
cost: Medium
sees: 'It is always noon.'
before: 'A harbour town at flat bright midday with plain white light and a pale sky'
after: 'The same harbour town at blue night with a moon, warm glowing windows and lanterns mirrored in the water'
---

The sun turns, and sky colour, fog, light strength and exposure follow it together. The change of light also tells the player how much time is left.

## Say this

```text
Drive everything from one time value between 0 and 24: sun angle, sun colour, sky, fog, lamps and exposure. Make sunrise and sunset last longer than real ones, and never let night go fully black.
```

## Where to find it

- **Godot:** Turn a `DirectionalLight3D` and use `PhysicalSkyMaterial`, with an `AnimationPlayer` for the rest.
- **three.js:** `SkyMesh` with a moving `sunPosition`, and a `DirectionalLight` that follows it.
- **Blender:** Sky Texture with an animated sun elevation.

## Watch out

Moving the sun a little every frame with sharp shadows. The edges crawl, so move it in small steps or soften them.
