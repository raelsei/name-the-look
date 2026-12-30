---
name: Impostors
chapter: Speed
cost: Saves time
sees: 'A distant forest costs as much as a near one.'
before: 'A debug view of a forest hillside where every distant tree is an extremely dense glowing green triangle wireframe'
after: 'The same debug view, distant trees are now simple flat rectangles with a tree picture on them and only the nearest trees are dense wireframe'
---

An impostor is a flat picture of a model, taken from many angles. Far away the game shows the picture that fits the view instead of thousands of triangles.

## Say this

```text
Make impostors for the trees from 8 angles by 8, with normals so they still react to light. Swap to them beyond 120 metres with a dithered fade.
```

## Where to find it

- **Godot:** `Sprite3D` with `billboard` for a simple one, combined with `visibility_range_begin`.
- **three.js:** `Sprite` for a simple one, as the last level of an `LOD`.
- **Blender:** Render the model from a ring of cameras into one image sheet.

## Watch out

Using them too near. The flatness shows as soon as you walk around the tree.
