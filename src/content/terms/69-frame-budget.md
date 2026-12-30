---
name: Frame budget
chapter: Speed
cost: Saves time
sees: 'The game is slow and nobody knows why.'
before: 'A busy fantasy market game scene with a tall performance bar chart overlay without any text at the bottom, one huge red bar far above a thin white limit line'
after: 'The same scene, with all the bars in the overlay green and equally low, safely under the white limit line'
---

At 60 frames per second everything must finish in 16.7 milliseconds. A frame budget gives each part of the game a share of that time, so you can see which part goes over. The processor and the graphics card work side by side, and the slower one sets the speed.

## Say this

```text
Measure before you change anything. Record processor time, graphics time, draw calls and triangles from one fixed camera, for 10 seconds. Tell me which one is over budget, fix only that, and measure again.
```

## Where to find it

- **Godot:** The Profiler and Visual Profiler tabs in the debugger, or `get_monitor` on `Performance`.
- **three.js:** `renderer.info` for draw calls and triangles, and `Stats` for frame time.
- **Blender:** Turn on Statistics in the viewport overlays to see triangle counts.

## Watch out

Looking only at the average. One frame of 60 milliseconds every second feels worse than a steady lower speed.
