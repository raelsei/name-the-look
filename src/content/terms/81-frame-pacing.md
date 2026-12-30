---
name: Smooth movement
chapter: Speed
cost: Low
sees: 'It says 60 frames per second but still looks jerky.'
before: 'A running fox shown as a sequence of ghost images with clearly uneven gaps, some bunched together and some far apart'
after: 'The same running fox as a sequence of ghost images with perfectly even spacing along a smooth curve'
---

Physics often runs at a fixed step while the screen refreshes at another speed. Some frames then show no movement and the next shows double. Interpolation draws objects between the last two physics steps.

## Say this

```text
Run physics at a fixed 60 steps a second and interpolate positions for drawing. Move the camera in the drawing step, multiply all movement by the time since the last frame, and test at 60, 90 and 144 hertz.
```

## Where to find it

- **Godot:** Turn on `physics_interpolation` in project settings.
- **three.js:** `Timer` for the time step. Keep the last two states and `lerpVectors` between them.
- **Blender:** Does not carry over to a game.

## Watch out

Interpolating a teleport. The object slides across the level, so reset it first.
