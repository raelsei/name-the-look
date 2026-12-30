---
name: Iridescence
chapter: Surface
cost: Low
sees: 'Beetles, bubbles and shells have one flat colour.'
before: 'A beetle, a soap bubble and a shell in one dull grey-green'
after: 'The same three shimmering from teal to violet to gold'
---

A very thin layer on the surface sends back a different colour for each angle. The colour moves when you or the object moves, so it looks alive and precious.

## Say this

```text
Give the beetle shell a thin colour-changing film. Shift from teal in the middle to violet and gold at the edge by viewing angle, change the film thickness a little with noise, and keep the base colour dark.
```

## Where to find it

- **Godot:** No switch. In a spatial shader, use the dot product of `NORMAL` and `VIEW` to pick a colour from a `GradientTexture1D`.
- **three.js:** `iridescence`, `iridescenceIOR` and `iridescenceThicknessRange` on `MeshPhysicalMaterial`.
- **Blender:** Thin Film on the Principled BSDF, with a thickness of a few hundred nanometres.

## Watch out

Rainbow colours on everything. Two or three neighbouring colours look real, the full rainbow looks like a toy.
