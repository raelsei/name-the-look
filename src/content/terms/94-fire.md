---
name: Fire
chapter: Air and water
cost: Medium
sees: 'Fire looks like an orange sticker.'
before: 'A campfire at night that is a flat simple orange cartoon sticker shape, no light on the surroundings'
after: 'The same campfire with layered real flames, a white hot core, flying sparks, thin smoke and warm flickering light on the stones and trees'
---

Convincing fire is several things at once: a bright core, flames that break up as they rise, sparks, smoke, bent hot air and a flickering light on everything near it.

## Say this

```text
Build the campfire from flame particles using an animated flipbook, a few sparks, thin smoke and one light whose strength follows noise. Make the core almost white and the tips deep orange.
```

## Where to find it

- **Godot:** `GPUParticles3D` with `particles_anim_h_frames` on the material, plus an `OmniLight3D`.
- **three.js:** `SpriteNodeMaterial` with a flipbook, plus a `PointLight`.
- **Blender:** Quick Smoke set to fire, rendered to a flipbook.

## Watch out

A light that flickers with pure random numbers. It strobes, so use slow smooth noise.
