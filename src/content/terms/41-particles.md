---
name: Particles
chapter: Motion
cost: Medium
sees: 'Engines, fires and footsteps leave no trace.'
before: 'A rally car sliding on a desert dirt road, completely clean air, no dust'
after: 'Add big billowing dust clouds and flying gravel behind the wheels'
---

Many small images or meshes that are born, move and fade by rule. Dust, sparks, smoke, rain and birds are all particles.

## Say this

```text
Add dust behind the wheels. Spawn it at the contact point, inherit a little of the car's speed, grow and fade over 1.5 seconds, and tint it like the ground.
```

## Where to find it

- **Godot:** `GPUParticles3D`, or `CPUParticles3D` for small effects.
- **three.js:** `Points`, or an `InstancedMesh` moved by a compute shader.
- **Blender:** Geometry Nodes simulation, or the older particle system.

## Watch out

Particles that all look alike. Vary size, turn, speed and lifetime.
