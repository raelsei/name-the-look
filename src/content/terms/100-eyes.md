---
name: Living eyes
chapter: Surface
cost: Low
sees: 'Faces look dead, like dolls.'
before: 'Extreme close-up of a game character''s face with flat matte dead doll eyes, no reflection, pure white eyeballs'
after: 'The same close-up with moist living eyes, bright catchlight, deep iris, soft shadow under the upper lid'
---

People look at eyes first. A living eye has a small bright reflection, a wet edge along the lid, a dark soft shadow under the upper lid and an iris that sits behind clear glass.

## Say this

```text
Rebuild the eyes from two parts: a clear glossy cornea and an iris set slightly behind it. Add one bright catchlight, a wet line along the lower lid and a soft shadow at the top, then add blinks and small quick eye movements.
```

## Where to find it

- **Godot:** `clearcoat_enabled` on the eye material, or a second transparent mesh for the cornea. `LookAtModifier3D` turns the eyes.
- **three.js:** `MeshPhysicalMaterial` with `clearcoat` or `transmission` for the cornea.
- **Blender:** Two meshes: Glass BSDF outside, Principled BSDF inside.

## Watch out

Pure white eyeballs. Real ones are slightly grey or pink and darker at the corners.
