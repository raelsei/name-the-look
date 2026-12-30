---
title: When it is slow
line: Measure first. The slow part is rarely the one you suspect.
---

Good graphics that stutter look worse than simple graphics that run well. Work through these steps in order and stop as soon as the game is fast enough.

## 1. Pick a target

| Screen | Frames per second | Time for one frame |
|---|---|---|
| Phone, handheld | 30 | 33.3 ms |
| Most games | 60 | 16.7 ms |
| Virtual reality | 90 | 11.1 ms |
| Fast shooters | 120 | 8.3 ms |

Test on the weakest device you want to support, with the finished build and not inside the editor.

## 2. Find out who is late

Draw the game at half its size and look at the frame time.

- **Much faster?** The graphics card is late. Go to step 3.
- **No change?** The processor is late. Go to step 4.
- **Mostly fine, with sudden jumps?** Go to step 5.

## 3. The graphics card is late

Too many pixels, or too much work for each one.

- [Render scale](../terms/74-render-scale.md): the quickest win
- [Shadow budget](../terms/75-shadow-budget.md) and [fewer, smaller lights](../terms/76-light-limit.md)
- [Overdraw](../terms/72-overdraw.md) in smoke, leaves and grass
- [Level of detail](../terms/07-level-of-detail.md) and [impostors](../terms/78-impostors.md) for far things
- [Baked lighting](../terms/27-baked-light.md) for everything that never moves
- Techniques marked with a high cost, one at a time

## 4. The processor is late

Too many objects, or too much thinking.

- [Draw calls](../terms/73-draw-calls.md) and [instancing](../terms/68-instancing.md)
- [Occlusion culling](../terms/70-occlusion-culling.md) and [view distance](../terms/71-view-distance.md)
- [Update less often](../terms/83-update-less.md) for whatever is far away

## 5. It is fast, but it jumps

- At the first use of an effect: [shader warm-up](../terms/79-shader-stutter.md)
- When many things appear: [object pooling](../terms/80-pooling.md)
- When you enter a new area: [level streaming](../terms/82-level-streaming.md)
- When you turn around: [texture memory](../terms/77-texture-memory.md)
- All the time, although the number is high: [smooth movement](../terms/81-frame-pacing.md)

## Give players three settings

Low, medium and high should change the expensive things only: render scale, shadow distance, volumetric fog, reflections and grass distance. Leave tone mapping, colours and the main light alone, so the game looks like the same game on every computer.

## Say this

```text
The game is slow. Do not change anything yet. Measure the frame time at full and at half resolution, the draw calls, the triangles and the texture memory from this camera. Tell me if the processor or the graphics card is late, name the one technique that should help most, apply only that, and show me the same numbers again.
```
