---
name: Vignette, grain and fringing
chapter: Camera
cost: Low
sees: 'The picture is too clean for a horror or retro mood.'
before: 'An abandoned hospital corridor with a clean crisp perfect digital picture'
after: 'Add dark corners, visible film grain and slight red and blue colour fringing near the edges'
---

Three lens and film faults: darker corners, fine noise, and coloured edges near the border. In small amounts they add mood and hide banding.

## Say this

```text
Add a light vignette, fine moving grain and colour fringing only near the corners. Keep each so weak that you notice it only when it is switched off.
```

## Where to find it

- **Godot:** A full-screen shader on a `ColorRect`, or a `CompositorEffect`.
- **three.js:** `FilmNode` and `ChromaticAberrationNode`.
- **Blender:** Lens Distortion node, with noise mixed in the compositor.

## Watch out

Strong fringing over text. It hurts to read.
