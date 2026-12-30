---
name: Occlusion culling
chapter: Speed
cost: Saves time
sees: 'Rooms behind walls still cost time.'
before: 'A cutaway view from high above of a city block with a small player camera and its glowing view cone, every building and every room behind the walls is fully drawn in colour'
after: 'The same view from above, but only the surfaces that the camera can really see are drawn in colour, everything hidden behind the first walls is empty dark blueprint space'
---

A game normally skips what is outside the camera's view, but it still draws what is inside the view and hidden behind a wall. Occlusion culling finds those hidden objects and skips them too.

## Say this

```text
Add occlusion culling. Use simple boxes for the large walls and buildings as blockers, never small props. Report draw calls before and after from inside a room and from the street.
```

## Where to find it

- **Godot:** `OccluderInstance3D`, and turn on `use_occlusion_culling` in project settings.
- **three.js:** Set `occlusionTest` on an object and ask `isOccluded` on the WebGPU renderer, then hide it yourself. For indoor levels, switching rooms off by hand is simpler.
- **Blender:** Model simple blocker shapes and export them with the level.

## Watch out

Using it in an open field. Nothing hides anything there, and the test itself costs time.
