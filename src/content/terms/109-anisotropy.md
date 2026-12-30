---
name: Anisotropic highlights
chapter: Surface
cost: Low
sees: 'Brushed steel looks like grey plastic.'
before: 'Steel pots and lids with one small round highlight each, like plastic'
after: 'The same brushed steel with long streaks that turn around the lids'
---

Brushing leaves thin lines in one direction, and they stretch the highlight across them. That is the fan of light on a pan lid, and the bright ring on long hair.

## Say this

```text
Make the steel lids and pots brushed metal. Turn on anisotropy at about 0.7, let its direction follow a circle around the centre of each lid, and keep the roughness near 0.35.
```

## Where to find it

- **Godot:** `anisotropy_enabled`, `anisotropy` and `anisotropy_flowmap` on `StandardMaterial3D`.
- **three.js:** `anisotropy`, `anisotropyRotation` and `anisotropyMap` on `MeshPhysicalMaterial`.
- **Blender:** Anisotropic on the Principled BSDF, with a Tangent node set to Radial for round things.

## Watch out

A mesh without tangents or clean UVs. The highlight breaks along the seams.
