---
name: Water depth and foam
chapter: Air and water
cost: Medium
sees: 'Water meets the shore in a hard line.'
before: 'A tropical beach with rocks, the water one uniform opaque blue with a hard straight edge at the sand'
after: 'Make shallow water clear, then turquoise, then deep blue, with white foam along the shore and around the rocks'
---

Water takes in light with depth: clear in the shallows, turquoise, then dark blue. Foam appears where depth is close to zero. Both come from comparing water depth with the scene behind it.

## Say this

```text
Colour the water by depth: clear below half a metre, turquoise to 3 metres, then deep blue. Add moving foam where it meets the shore and rocks.
```

## Where to find it

- **Godot:** Read `hint_depth_texture` in the water shader.
- **three.js:** `viewportDepthTexture` in TSL.
- **Blender:** Volume Absorption inside the water.

## Watch out

A foam band of even width. Break it up with noise.
