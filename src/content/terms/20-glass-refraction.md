---
name: Refraction
chapter: Surface
cost: High
sees: 'Glass is just see-through grey.'
before: 'A potion bottle and a crystal ball on a shelf in front of books, glass looks like flat transparent grey film with no bending'
after: 'Make the glass bend and flip the books behind it, with bright edges and tinted liquid'
---

Refraction bends what you see through glass, water and ice. The index of refraction sets how much: about 1.33 for water and 1.5 for glass.

## Say this

```text
Make the potion bottle refract: transmission 1, index of refraction 1.5, roughness 0.05, with thickness. Tint the liquid by depth.
```

## Where to find it

- **Godot:** `refraction_enabled` and `refraction_scale`.
- **three.js:** `transmission`, `ior` and `thickness` on `MeshPhysicalMaterial`.
- **Blender:** Transmission Weight and IOR on Principled BSDF.

## Watch out

Many glass objects behind each other. Real-time engines usually do not show glass through glass.
