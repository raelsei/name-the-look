---
name: Hydraulic erosion
chapter: Shape
cost: Low
sees: 'Mountains look like crumpled paper.'
before: 'A mountain range game terrain made of plain smooth rounded noise bumps like crumpled paper, no valleys'
after: 'The same mountain range carved by water, sharp ridges, branching gullies and flat valley floors with deposited soil'
---

Rain cuts valleys into real mountains and drops the soil at the bottom. Hydraulic erosion copies this on a height image: thousands of virtual drops carve channels and fill the flat parts.

## Say this

```text
Run hydraulic erosion on the height map before building the terrain: about 100,000 drops for a 512 map. Then colour steep parts as rock and the filled valleys as soil and grass.
```

## Where to find it

- **Godot:** Run it once in a script or a compute shader, then save the height image.
- **three.js:** Run it once on the height array before you create the geometry.
- **Blender:** The A.N.T. Landscape extension has an erosion tool.

## Watch out

Running it in every game start. Save the result.
