---
name: Cloth and secondary motion
chapter: Motion
cost: Medium
sees: 'Capes and hair are stiff like wood.'
before: 'A running hero with cape, long hair and scarf hanging straight down completely stiff like cardboard'
after: 'The same running hero with cape, long hair and scarf flowing and billowing behind'
---

Loose things follow the body a moment later and settle after it stops. A few chained bones with springs give most of this effect, without a full cloth simulation.

## Say this

```text
Add spring bones to the cape, hair and straps. Let them lag behind, react a little to wind, collide with the back and legs, and settle within half a second.
```

## Where to find it

- **Godot:** `SpringBoneSimulator3D`, or `SoftBody3D` for flags.
- **three.js:** A small spring chain in your own code. Physics add-ons do real cloth.
- **Blender:** Cloth modifier, baked to bones or shape keys.

## Watch out

Springs without a limit. After a teleport the cape shoots across the screen, so reset them.
