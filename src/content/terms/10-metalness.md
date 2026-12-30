---
name: Metalness
chapter: Surface
cost: Low
sees: 'Gold looks like yellow paint.'
before: 'A pile of coins and a crown painted flat yellow like matte plastic toys'
after: 'Make the same coins and crown real polished gold that reflects the room'
---

Metals have no colour of their own beneath the reflection. They tint what they reflect. Metalness tells the engine to treat a surface that way.

## Say this

```text
Set metalness to 1 on bare metal and 0 on everything else, including rust and paint. Put the metal's colour in the base colour and add an environment map to reflect.
```

## Where to find it

- **Godot:** `metallic` and `metallic_texture`.
- **three.js:** `metalness` and `metalnessMap`. The blue channel is used.
- **Blender:** Metallic on Principled BSDF.

## Watch out

Values like 0.5 on a clean surface. Hardly any real material sits in between.
