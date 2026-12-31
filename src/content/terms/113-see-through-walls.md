---
name: See-through walls
chapter: Camera
cost: Low
sees: 'The hero disappears behind walls, roofs and trees.'
before: 'Village seen from above, a tall stone wall with a gate house in the middle hides everything behind it, only the tip of a red hat shows'
after: 'The wall and the gate house have become like faint glass, and the wizard with the red hat fights two goblins in clear view behind them'
---

When something stands between the camera and the hero, the game fades it, cuts a hole in it or draws the hero as a coloured shape through it. Games seen from above need this most, because the camera cannot simply move closer.

## Say this

```text
When a wall, roof or tree is between the camera and the hero, fade it to 25% over 0.2 seconds and bring it back as slowly. Test from the camera to the head and to the feet, so a low fence does not trigger it. Fade the whole object, not single faces, and keep its shadow.
```

## Where to find it

- **Godot:** Cast from the camera with `PhysicsRayQueryParameters3D`, then animate `transparency` on the `GeometryInstance3D` (Forward+ only). In other renderers use dithered alpha in the material.
- **three.js:** `Raycaster` from the camera to the hero, then animate `opacity` with `transparent` on a copy of the material. `alphaHash` avoids sorting problems.
- **Blender:** Does not carry over to a game.

## Watch out

Fading on and off at every step along a fence. Wait a moment before bringing the wall back.
