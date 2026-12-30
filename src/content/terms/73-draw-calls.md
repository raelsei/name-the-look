---
name: Draw calls
chapter: Speed
cost: Saves time
sees: 'A room full of small props is slower than one huge model.'
before: 'A fantasy alchemist room where every single bottle, book and stool is tinted in a different random flat bright colour as a debug view, hundreds of colours'
after: 'The same room debug view with only four flat colours in total, large groups of objects share the same colour'
---

Each object with its own material is a separate order from the processor to the graphics card. Thousands of small orders keep the processor busy while the card waits. Sharing materials and joining static objects lowers the count.

## Say this

```text
List the draw calls by material. Put props that appear together on one shared texture, merge static ones room by room, and keep the count under 1,000 on a phone.
```

## Where to find it

- **Godot:** Share one material between meshes, and read `RENDER_TOTAL_DRAW_CALLS_IN_FRAME`.
- **three.js:** `mergeGeometries` for static objects, `BatchedMesh` for different shapes with one material.
- **Blender:** Join the objects, then bake their textures into one image.

## Watch out

Merging the whole level into one object. Then nothing out of view can be skipped.
