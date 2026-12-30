---
name: Aerial perspective
chapter: Air and water
cost: Low
sees: 'Mountains look small and near.'
before: 'Layered mountain ranges into the far distance, every range equally dark, sharp and high contrast'
after: 'Fade each further range more toward pale blue sky colour with less contrast'
---

The further away something is, the more air is in front of it. It loses contrast and takes on the colour of the sky. This is the strongest cue for scale.

## Say this

```text
Blend distant objects toward the sky colour behind them. Start at 200 metres, and lower contrast before changing the colour.
```

## Where to find it

- **Godot:** `fog_aerial_perspective` on `Environment`.
- **three.js:** `FogExp2`, or a fog node that reads the sky colour.
- **Blender:** Volume Scatter in a large box, or mist mixed in the compositor.

## Watch out

Grey fog under a blue or orange sky. Match the horizon.
