---
name: Fresnel effect
chapter: Light
cost: Low
sees: 'Water and force fields look the same from every angle.'
before: 'A round magic shield bubble around a mage, evenly flat transparent blue like plastic film'
after: 'Make the bubble clear in the middle with a bright glowing edge all around'
---

Surfaces reflect more when you look along them than when you look straight at them. The same formula also makes glowing edges for shields and ghosts.

## Say this

```text
Add a Fresnel term to the shield: transparent in the middle, bright blue at the edge, with a power of about 3.
```

## Where to find it

- **Godot:** `dot(NORMAL, VIEW)` in a spatial shader.
- **three.js:** `normalView` and `positionViewDirection` in TSL. PBR materials already include it for reflections.
- **Blender:** Fresnel or Layer Weight node.

## Watch out

A strong glowing edge on normal objects. Everything looks like a hologram.
