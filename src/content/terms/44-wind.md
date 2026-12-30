---
name: Wind sway
chapter: Motion
cost: Low
sees: 'Plants stand like plastic.'
before: 'Palm trees and grass on a beach, standing completely still'
after: 'The same palms bent by a storm, with leaves streaming to one side'
---

A shader bends plants by moving their points with noise that travels across the world. Roots stay fixed and tips move the most.

## Say this

```text
Add wind to grass and trees in the vertex shader. Use world position so gusts travel over the field, keep roots fixed, and add a small fast flutter to leaves.
```

## Where to find it

- **Godot:** Move `VERTEX` in a spatial shader with `TIME` and world position.
- **three.js:** `positionLocal` with `time` in TSL.
- **Blender:** Geometry Nodes, or a Wave modifier.

## Watch out

Everything swaying together. Shift the timing by position.
