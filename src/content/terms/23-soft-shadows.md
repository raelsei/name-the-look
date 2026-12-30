---
name: Soft shadows
chapter: Light
cost: Medium
sees: 'Shadows are jagged, or missing.'
before: 'A playground with a swing, a tree and a bench in bright sun with no shadows at all on the ground'
after: 'Add sun shadows that are sharp near each object and softer further away'
---

Real shadows are sharp where an object touches the ground and softer further away. A shadow map stores what the light can see, and its size and filter decide how clean the edge is.

## Say this

```text
Turn on shadows for the sun. Fit the shadow area tightly around the camera, use a 2048 map with soft filtering and split it into cascades for a large world.
```

## Where to find it

- **Godot:** `shadow_enabled`, `light_angular_distance` and `directional_shadow_max_distance`.
- **three.js:** `castShadow`, `receiveShadow`, `VSMShadowMap` or `PCFShadowMap`, and `CSM` for cascades.
- **Blender:** Raise Angle on the sun.

## Watch out

A huge shadow area. The same map is spread thin and the edges turn into stairs.
