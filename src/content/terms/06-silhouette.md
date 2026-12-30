---
name: Silhouette
chapter: Shape
cost: Low
sees: 'Characters are hard to tell apart.'
before: 'Three goblins as black shapes, all exactly the same'
after: 'Three black shapes you can tell apart at once: tiny and hunched, huge and wide, tall and thin with a staff'
---

The silhouette is the shape you see if you fill an object with black. Players read it before colour or detail, so each enemy type needs its own.

## Say this

```text
Render each character as a flat black shape at gameplay size. Change proportions until every one can be told apart at a glance: one tall, one wide, one with a clear prop.
```

## Where to find it

- **Godot:** Test it with an unshaded black `material_override`.
- **three.js:** Test it with `overrideMaterial` on the scene and a black `MeshBasicMaterial`.
- **Blender:** Viewport shading, Flat light, single black colour.

## Watch out

Adding small details to fix a weak shape. They vanish at gameplay distance.
