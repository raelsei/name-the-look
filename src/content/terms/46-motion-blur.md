---
name: Motion blur
chapter: Motion
cost: Medium
sees: 'High speed does not feel fast.'
before: 'A sports car on a city road at high speed, everything frozen perfectly sharp, looks parked'
after: 'Keep the car sharp but streak the road, wheels and background with strong horizontal motion blur'
---

A camera shutter stays open for a moment, so fast things smear in the direction they move. Games rebuild this from the speed of each pixel.

## Say this

```text
Add per-object motion blur at a 180-degree shutter. Keep the player's car sharp, blur the road and the background, and add a switch in the settings.
```

## Where to find it

- **Godot:** No built-in setting. Write a `CompositorEffect`.
- **three.js:** `motionBlur` in TSL with a velocity pass.
- **Blender:** Motion Blur in the render settings.

## Watch out

No off switch. Some players feel sick from it.
