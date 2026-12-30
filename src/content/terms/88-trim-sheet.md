---
name: Trim sheets
chapter: Surface
cost: Low
sees: 'Large buildings are blurry, or need too many textures.'
before: 'A sci-fi building facade with one large blurry stretched plain metal texture, no detail'
after: 'The same facade with crisp panel borders, pipes, vents, bolts and edge strips repeated neatly along it'
---

A trim sheet is one texture made of long strips: a border, a row of bricks, a pipe, a metal edge. Whole buildings are covered by laying their faces over those strips, so everything stays sharp and shares one material.

## Say this

```text
Make one trim sheet for the whole building set with strips for edges, panels, pipes and bricks. Lay all wall parts over it and keep the same texel density everywhere.
```

## Where to find it

- **Godot:** One `StandardMaterial3D` shared by all the wall parts.
- **three.js:** One shared `MeshStandardMaterial`, with the strips chosen in the UVs.
- **Blender:** Lay the UVs over the strips in the UV Editor, with snapping on.

## Watch out

Strips without space between them. Neighbours bleed into each other in the distance.
