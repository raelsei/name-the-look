---
name: Bevel
chapter: Shape
cost: Low
sees: 'Edges look razor sharp and computer-made.'
before: 'One corner of a dark metal crate with edges as sharp as a knife'
after: 'The same corner with rounded edges that each catch a bright line of light'
---

A bevel rounds off a hard edge by a small amount. Almost nothing real has a perfectly sharp edge, and the rounded strip catches a thin line of light that tells the eye how solid the object is.

## Say this

```text
Bevel every hard edge on the props. Use a width of about 1 to 2% of the object's size and 2 segments, then use weighted normals so the flat faces stay flat.
```

## Where to find it

- **Godot:** Do it in the model. Godot has no bevel tool.
- **three.js:** `RoundedBoxGeometry` for boxes, or `bevelEnabled` on `ExtrudeGeometry`.
- **Blender:** Bevel modifier, then Weighted Normal modifier.

## Watch out

One bevel width for everything. A coin and a castle wall need different sizes.
