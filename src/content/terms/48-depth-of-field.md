---
name: Depth of field
chapter: Camera
cost: Medium
sees: 'The eye does not know where to look.'
before: 'A merchant character in a busy market, character and the whole background equally sharp and distracting'
after: 'Keep the merchant sharp and blur the background into soft round light spots'
---

A lens is sharp at one distance and blurs the rest. Used with care it points at the subject and makes scenes feel filmed.

## Say this

```text
Focus on the character and blur the background softly. Use it in dialogue, menus and photo mode only, and keep normal play fully sharp.
```

## Where to find it

- **Godot:** `dof_blur_far_enabled` on `CameraAttributesPractical`.
- **three.js:** `DepthOfFieldNode`, or `BokehPass` for the WebGL renderer.
- **Blender:** Depth of Field on the camera, with a focus object.

## Watch out

Strong blur during play. Players look where they want to.
