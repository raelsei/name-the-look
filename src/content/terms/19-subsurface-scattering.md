---
name: Subsurface scattering
chapter: Surface
cost: Medium
sees: 'Skin and leaves look like painted wood.'
before: 'Large green leaves and a candle with strong sun directly behind them, leaves and wax completely opaque and dark'
after: 'Let sunlight shine through the leaves and wax so they glow from inside with visible veins'
---

Light enters soft materials, spreads and comes out nearby. That is why ears, leaves, wax and flags glow when the sun is behind them.

## Say this

```text
Add subsurface scattering to skin and leaves. Let backlight pass through thin parts with a warm red tint for skin and yellow-green for leaves.
```

## Where to find it

- **Godot:** `subsurf_scatter_enabled`, or the cheaper `backlight_enabled` for leaves.
- **three.js:** `MeshSSSNodeMaterial`, or `transmission` with `thickness` for wax.
- **Blender:** Subsurface Weight and Subsurface Scale on Principled BSDF.

## Watch out

Too large a scale. Faces turn into candles.
