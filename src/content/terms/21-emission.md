---
name: Emission
chapter: Surface
cost: Low
sees: 'Lamps and screens look switched off.'
before: 'A night city street with neon signs, windows and lanterns all switched off and dark, dim moonlight'
after: 'Switch on the signs, windows and lanterns so they glow in colour and light the wet street'
---

An emissive surface shows its own brightness no matter how it is lit. On its own it rarely lights things around it, so pair it with a light.

## Say this

```text
Make the windows, signs and lamp emissive above 1 in brightness. Add a small warm light next to each so it lights the street, and let bloom pick up only those pixels.
```

## Where to find it

- **Godot:** `emission_enabled` and `emission_energy_multiplier`.
- **three.js:** `emissive` and `emissiveIntensity`.
- **Blender:** Emission Color and Emission Strength on Principled BSDF.

## Watch out

Pure white emission. Keep some colour or the sign loses its hue.
