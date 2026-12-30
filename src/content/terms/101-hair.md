---
name: Hair and fur
chapter: Surface
cost: High
sees: 'Hair looks like a plastic helmet.'
before: 'A fantasy hero woman and her wolf, hair like a smooth plastic helmet and a wolf without fur'
after: 'The same two with fine soft strands of hair and deep fluffy fur'
---

Real hair is thousands of thin strands. Games fake it with hair cards: flat strips of mesh with a picture of many strands on each. The picture has holes, so the outline turns soft and light comes through the edges.

## Say this

```text
Replace the solid hair with layered hair cards. Put short dense cards near the skin and longer thin ones on top. Use an alpha texture, a little brightness difference between strands and a stretched highlight. Give me fewer cards for distant characters.
```

## Where to find it

- **Godot:** On `StandardMaterial3D`, set `transparency` to alpha hash or alpha scissor and turn on `anisotropy_enabled`.
- **three.js:** `alphaHash` or `alphaTest` on `MeshPhysicalMaterial`, with `anisotropy` for the highlight. Short fur can be a few `InstancedMesh` shells.
- **Blender:** Hair curves with Principled Hair BSDF. For a game, turn them into strips of mesh first.

## Watch out

Normal alpha blending on every card. The strands sort in the wrong order and flicker, and the layers cost a lot.
