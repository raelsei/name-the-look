---
name: Instancing
chapter: Clean picture
cost: Saves time
sees: 'A thousand trees bring the game to a halt.'
before: 'A hillside with only a dozen identical trees and a lot of empty ground'
after: 'Cover the whole hillside with thousands of trees of varied size and tone'
---

Each separate object costs a call to the graphics card. Instancing draws thousands of copies in one call, each with its own place, size and colour.

## Say this

```text
Count the draw calls. Draw all repeated objects with instancing, merge static ones that share a material, and report the number of calls and the frame time before and after.
```

## Where to find it

- **Godot:** `MultiMeshInstance3D`.
- **three.js:** `InstancedMesh` or `BatchedMesh`. Check `renderer.info`.
- **Blender:** Linked duplicates, or instances from Geometry Nodes.

## Watch out

One giant instanced group for the whole world. Parts out of view can then not be skipped.
