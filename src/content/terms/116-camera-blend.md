---
name: Camera blend
chapter: Camera
cost: Low
sees: 'The camera jumps to a new place and I lose my direction.'
before: 'A tiny hero enters a gigantic ruined throne hall, camera very close behind the hero''s back so only the cloak and a bit of floor are visible'
after: 'The camera has pulled far back and up, the tiny hero stands at the entrance of the whole gigantic ruined throne hall with a stone giant on the throne at the far end'
---

Some places need their own view: a boss room, a narrow stair, a wide valley. An area marks where that view applies, and the camera moves to it smoothly. The controls keep the old direction until the player lets go of the stick.

## Say this

```text
Add camera areas. Each has a position, a target and a field of view. When the hero enters, blend position, turn and field of view together over 0.8 seconds, slow at both ends. Keep the direction of the controls until the stick is released. Leave with the same blend, and use a hard cut only when the view changes by more than 120 degrees.
```

## Where to find it

- **Godot:** An `Area3D` per view, and one `Camera3D` that blends with `Transform3D.interpolate_with` in a `Tween`.
- **three.js:** `lerpVectors` for the position, `slerpQuaternions` for the turn, and `updateProjectionMatrix` after changing `fov`.
- **Blender:** Bind cameras to timeline markers for a film. The blend itself has to be built in the game.

## Watch out

Areas that touch each other. A hero who stands on the border makes the camera swing back and forth, so make the exit larger than the entrance.
