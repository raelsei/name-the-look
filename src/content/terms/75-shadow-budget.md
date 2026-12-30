---
name: Shadow budget
chapter: Speed
cost: Saves time
sees: 'Turning shadows off doubles the speed.'
before: 'A night street market where every one of many lanterns casts its own harsh overlapping shadows in all directions, chaotic floor full of crossing shadows'
after: 'The same market with one clear main shadow direction from the brightest lamp and soft pools of light, clean readable floor'
---

Each light with shadows draws the scene again from its own position. A budget decides which lights may do this, how far their shadows reach and how detailed they are.

## Say this

```text
Let only the sun and the two nearest lamps cast shadows. End sun shadows at 80 metres, turn shadows off for small props, and measure the frame time after each step.
```

## Where to find it

- **Godot:** `directional_shadow_max_distance`, `shadow_enabled` and `cast_shadow`.
- **three.js:** `castShadow` per light and per object, `mapSize` on the shadow, and `CSMShadowNode` for large outdoor scenes.
- **Blender:** Does not carry over to a game.

## Watch out

A very long shadow distance. The same shadow image is stretched over more ground, so it gets slower and uglier together.
