---
name: Light cookie
chapter: Light
cost: Low
sees: 'Light on the ground is one even patch.'
before: 'A stone garden path and bench in plain even sunlight, no pattern in the light'
after: 'Cover the path and bench with dappled light as if the sun shines through leaves'
---

A cookie, or gobo, is a pattern in front of a light: leaves, window bars, a torch lens. It adds detail with no extra geometry.

## Say this

```text
Put a leaf pattern in front of the sun so the path gets dappled light. Move it slowly to suggest wind.
```

## Where to find it

- **Godot:** `light_projector` on `SpotLight3D` or `OmniLight3D`.
- **three.js:** `map` on `SpotLight`.
- **Blender:** An image texture in the light's nodes, or a plane with holes.

## Watch out

A pattern that is too sharp. Real leaf shadows are blurred.
