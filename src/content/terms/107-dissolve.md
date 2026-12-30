---
name: Dissolve
chapter: Surface
cost: Low
sees: 'Things vanish in one frame, or fade like a ghost.'
before: 'A stone knight in a dungeon, the whole body evenly half transparent'
after: 'The same knight, solid, with its upper half eaten away in ragged holes with thin glowing edges'
---

A noise picture decides which part of the object goes first. A number from 0 to 1 eats it away, and a thin glowing line marks the edge. It works for burning paper, teleports and beaten enemies.

## Say this

```text
Add a dissolve to this material. Compare a noise texture with one progress value, throw away the pixels below it, and give the next 3% of the edge a bright glowing colour. Run it in 1.2 seconds, let a few sparks leave from the edge, and dissolve the shadow too.
```

## Where to find it

- **Godot:** A spatial shader with `discard`, or `ALPHA_SCISSOR_THRESHOLD` with a `NoiseTexture2D`.
- **three.js:** A noise `alphaMap` with a rising `alphaTest`. Add the glowing edge in `onBeforeCompile`.
- **Blender:** Noise Texture into a Color Ramp, then Mix Shader with a Transparent BSDF.

## Watch out

Fading the opacity instead. The inside of the model shows through and the shadow stays solid.
