---
name: Dead zone
chapter: Camera
cost: Low
sees: 'The whole picture trembles with every small step or jump.'
before: 'Side view platform game, a small fox hero in the middle of a jump at the far right edge of the picture, nothing visible ahead, large empty area with sky and dirt outside the level on the left'
after: 'The camera has shifted so the fox hero is left of the centre, with the platforms, coins and an enemy ahead clearly visible on the right, no empty area'
---

A dead zone is a box in the middle of the picture where the hero can move and the camera stays still. It only follows when the hero reaches the edge of the box. In a side view, the camera often waits for a landing before it moves up.

## Say this

```text
Give the camera a dead zone of 20% of the width and 25% of the height. Follow only when the hero leaves it, and show more space on the side the hero is facing. On a jump, move up only when the hero lands on a higher platform. Stop at the edges of the level, so nothing outside it is visible.
```

## Where to find it

- **Godot:** On `Camera2D`, turn on `drag_horizontal_enabled` and `drag_vertical_enabled`, set the drag margins, the `limit_left` to `limit_bottom` edges and `position_smoothing_enabled`.
- **three.js:** Compare the hero's position with the camera's and move only by the part that is outside the box.
- **Blender:** Does not carry over to a game.

## Watch out

A box so large that the hero runs near the edge and cannot see what is coming.
