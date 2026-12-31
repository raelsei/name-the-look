---
name: Lock-on camera
chapter: Camera
cost: Medium
sees: 'In a fight I cannot see the enemy and the hero together.'
before: 'Third person fantasy game, a knight seen from behind fills the picture and completely covers the huge horned beast it is fighting, only the horns visible'
after: 'The camera has moved back and to the side, the knight stands in the lower left and the whole huge horned beast is visible on the right, clear space between them'
---

The camera keeps both fighters in the picture. It looks at a point between them, moves back when they separate and turns when one circles the other. The player steers the fight, not the camera.

## Say this

```text
Add a lock-on. Aim the camera at a point between the hero and the target, a little closer to the target. Move back as they separate, up to 8 metres, and raise the camera when the target is very close, so the hero does not cover it. Smooth it over 0.2 seconds. A flick of the stick changes the target, and the lock ends at 15 metres or after 1 second without sight.
```

## Where to find it

- **Godot:** Move the pivot of a `SpringArm3D` to the point between them, change `spring_length` with the distance and turn it with `looking_at`.
- **three.js:** `lookAt` on a smoothed point, and `damp` from `MathUtils` for the distance.
- **Blender:** Does not carry over to a game.

## Watch out

Locking to an enemy behind the player. Prefer the one closest to the middle of the picture.
