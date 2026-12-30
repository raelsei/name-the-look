---
name: Camera follow
chapter: Camera
cost: Low
sees: 'The camera feels nailed to the player.'
before: 'Third person game view where the camera is stuck behind a wall, the wall fills most of the picture and the hero is hidden'
after: 'The same game moment with the camera pulled in front of the wall, hero clearly visible on the left third with open space ahead'
---

A good follow camera lags slightly, looks ahead in the direction of movement and slides in when a wall is in the way. The player stops noticing it.

## Say this

```text
Smooth the camera position over about 0.15 seconds, look ahead by 2 metres at full speed, and pull it in when a wall is between it and the player. Make it independent of the frame rate.
```

## Where to find it

- **Godot:** `SpringArm3D` for walls, and `lerp` with an exponential weight for smoothing.
- **three.js:** `damp` on `MathUtils`, and a `Raycaster` for walls.
- **Blender:** Does not carry over to a game.

## Watch out

Smoothing the turn of the mouse. Any delay there feels like bad controls.
