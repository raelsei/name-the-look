---
name: Fewer, smaller lights
chapter: Speed
cost: Saves time
sees: 'Every lamp I add makes it slower.'
before: 'A dungeon from above with dozens of torches whose huge light circles all overlap, everything washed out in flat orange light'
after: 'The same dungeon from above with small separate warm pools of light around each torch and dark calm gaps between them'
---

A light costs time for every pixel inside its range, even where it adds almost nothing. Short ranges and fewer overlaps keep that small. Glowing materials can replace lamps that light nothing important.

## Say this

```text
Shorten each lamp's range until just before you can see a difference. Keep at most four overlapping lights on any surface, switch off lamps beyond 40 metres with a fade, and use emission for decoration.
```

## Where to find it

- **Godot:** `omni_range` and `distance_fade_enabled` on the light.
- **three.js:** `distance` on the light, and `ClusteredLighting` for many lights in the WebGPU renderer.
- **Blender:** Custom Distance on the light.

## Watch out

Unlimited range. It is the default in some engines and reaches the whole level.
