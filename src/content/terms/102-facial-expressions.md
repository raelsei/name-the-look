---
name: Facial expressions
chapter: Motion
cost: Medium
sees: 'Characters talk and fight with a frozen face.'
before: 'Two villagers arguing at a table with completely blank faces'
after: 'The same two, one furious and shouting, the other shocked with wide eyes'
---

A face is moved by blend shapes: saved versions of the same head, such as smile, brow up or mouth open. The game mixes them by amount. A few shapes that move together already read as a feeling.

## Say this

```text
Add blend shapes for brows up, brows down, eyes wide, eyes closed, smile, frown and mouth open. Build five feelings from them: calm, happy, angry, afraid, surprised. Blend between feelings in 0.2 seconds and let the eyes and brows move before the mouth.
```

## Where to find it

- **Godot:** `set_blend_shape_value` on `MeshInstance3D`, or a blend shape track in `AnimationPlayer`.
- **three.js:** `morphTargetInfluences`, with the names in `morphTargetDictionary`.
- **Blender:** Shape Keys on the head mesh. Export them with the glTF file.

## Watch out

Moving only the mouth. A smile without the eyes looks false.
