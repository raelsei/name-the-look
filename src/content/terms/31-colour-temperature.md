---
name: Colour temperature
chapter: Light
cost: Low
sees: 'The scene has light but no mood.'
before: 'A snowy cabin at dusk where window light, snow and sky are all the same neutral grey-white light'
after: 'Make the windows and lantern warm orange and the snow and shadows cool blue'
---

Light runs from warm orange (candles, about 1,900 K) to cool blue (shade, about 8,000 K). Warm light against cool shadow gives depth and mood.

## Say this

```text
Use warm light and cool shadows. Set the lamps to about 2,700 K and the sky fill to about 8,000 K, and keep one of them clearly dominant.
```

## Where to find it

- **Godot:** `light_temperature`, when physical light units are on. Otherwise `light_color`.
- **three.js:** Set `color` on the light.
- **Blender:** Temperature on the light, or a Blackbody node.

## Watch out

Equal amounts of both. The eye does not know where to look.
