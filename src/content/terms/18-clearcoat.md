---
name: Clearcoat
chapter: Surface
cost: Low
sees: 'Car paint looks like plain plastic.'
before: 'A red vintage race car in a garage with dull chalky matte paint'
after: 'Give the car a glossy clear lacquer with sharp reflections of the garage lights'
---

Clearcoat is a thin glossy layer over the base material: car paint, varnished wood, wet stone. You see two reflections, one sharp and one soft.

## Say this

```text
Give the car body a clearcoat of 1 with roughness 0.05 over a metallic base with roughness 0.4. Reflect a sky with a clear horizon line.
```

## Where to find it

- **Godot:** `clearcoat_enabled`, `clearcoat` and `clearcoat_roughness`.
- **three.js:** `clearcoat` and `clearcoatRoughness` on `MeshPhysicalMaterial`.
- **Blender:** Coat Weight and Coat Roughness on Principled BSDF.

## Watch out

Using it on everything. It costs a second reflection on each pixel.
