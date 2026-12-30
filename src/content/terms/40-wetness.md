---
name: Wetness
chapter: Air and water
cost: Low
sees: 'It rains but the street stays dry.'
before: 'A dry cobblestone city street in grey rain weather, the stones pale and dry, street lamps on'
after: 'Make the street wet: darker shiny stones and puddles that mirror the lamps'
---

Wet surfaces get darker and shinier. Water collects low down as puddles, which are flat and reflect like mirrors.

## Say this

```text
Add a wetness value from 0 to 1. As it rises, darken the base colour by up to 40%, lower roughness to 0.1 and flatten the normal map inside puddles. Fill the low areas first.
```

## Where to find it

- **Godot:** A spatial shader with a global uniform for wetness.
- **three.js:** Change `roughness` and `color` with a mask in TSL.
- **Blender:** Mix two materials with a noise mask.

## Watch out

Changing shine only. Without the darker colour it looks like plastic wrap.
