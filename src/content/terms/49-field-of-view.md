---
name: Field of view
chapter: Camera
cost: Low
sees: 'Rooms feel cramped, or speed feels slow.'
before: 'First-person view down a spaceship corridor, narrow telephoto view, flat and cramped'
after: 'Show the same corridor with a wide-angle view with strong depth and stretched edges'
---

Field of view is how wide the camera sees. Wide exaggerates depth and speed. Narrow flattens the scene and makes things look grand.

## Say this

```text
Set the field of view to 75 degrees for play and 35 for dialogue. When sprinting, widen it by 8 degrees over 0.3 seconds. Add a slider from 60 to 110.
```

## Where to find it

- **Godot:** `fov` on `Camera3D`. It is vertical by default.
- **three.js:** `fov` on `PerspectiveCamera`, then `updateProjectionMatrix`. It is vertical.
- **Blender:** Focal Length on the camera.

## Watch out

Mixing up vertical and horizontal values. 90 is normal one way and extreme the other.
