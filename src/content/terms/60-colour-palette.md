---
name: Limited palette
chapter: Style
cost: Low
sees: 'Colours are random and noisy.'
before: 'A small platform game level with a clashing rainbow of random saturated colours on every object'
after: 'Recolour everything in three muted blue-green tones and use bright orange only on the door, key and lever'
---

A small set of planned colours makes a game recognisable from one screenshot. One accent colour can be kept for things the player should touch.

## Say this

```text
Limit the scene to 5 colours: three quiet ones for the world, one dark, and one bright accent. Use the accent only for things the player can use.
```

## Where to find it

- **Godot:** One shared gradient or palette texture for all materials.
- **three.js:** One palette file, or a `gradientMap` for shadows.
- **Blender:** One palette image, with the UVs of each part placed on its colour.

## Watch out

Using the accent as decoration. It stops guiding.
