---
name: Height fog
chapter: Air and water
cost: Low
sees: 'Valleys and swamps have no atmosphere.'
before: 'A valley with a castle on a hill and a village below, crystal clear air, early morning'
after: 'Fill the valley with a low thick layer of fog so only rooftops and the castle rise above it'
---

Height fog is thick near the ground and thins out above. Hilltops and towers rise out of it.

## Say this

```text
Add height fog that fills the valley: dense at water level, gone 10 metres higher. Tint it to match the sky.
```

## Where to find it

- **Godot:** `fog_height` and `fog_height_density`.
- **three.js:** A fog node using world height in TSL.
- **Blender:** Volume Scatter with density driven by height.

## Watch out

Hiding gameplay. Enemies still need to be visible at fighting distance.
