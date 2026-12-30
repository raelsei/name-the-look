---
name: Key, fill and rim light
chapter: Light
cost: Low
sees: 'A character looks flat, or gets lost in the background.'
before: 'A dark armoured knight in a dark cave, the figure melts into the background, one weak flat front light'
after: 'Light the knight with a warm key light from one side, soft cool fill and a thin bright rim of light around the outline'
---

The key light shapes the subject, the fill light softens the dark side, and the rim light draws a bright edge from behind. Together they separate the subject from the scene.

## Say this

```text
Light the character with a warm key at 45 degrees, a cool fill at a quarter of its strength, and a bright narrow rim from behind on the other side.
```

## Where to find it

- **Godot:** Three lights, or `rim_enabled` on the material for a cheap rim.
- **three.js:** `DirectionalLight` or `SpotLight` for all three. A Fresnel term in the shader is the cheap rim.
- **Blender:** Three area lights.

## Watch out

A fill as strong as the key. The face goes flat again.
