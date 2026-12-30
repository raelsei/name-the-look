---
name: Variation
chapter: Shape
cost: Low
sees: 'Every tree and house is the same one.'
before: 'A village street where every house is an exact identical copy, same colour, same height, same angle, with identical trees'
after: 'The same village street with houses of different heights, colours, roofs and small tilts, and trees that all differ'
---

The eye finds copies very quickly. Small random changes in size, turn, lean and colour, plus three or four base models, are enough to hide them.

## Say this

```text
Make four versions of each repeated model. Give each copy a random turn, a scale between 0.8 and 1.2, a small lean and a slight shift in colour, always from the same seed.
```

## Where to find it

- **Godot:** `set_instance_transform` and `set_instance_color` on `MultiMesh`.
- **three.js:** `setMatrixAt` and `setColorAt` on `InstancedMesh`.
- **Blender:** Random Value node in Geometry Nodes, or Object Info, Random in the material.

## Watch out

Random colours without limits. Stay inside the palette.
