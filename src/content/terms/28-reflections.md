---
name: Reflections
chapter: Light
cost: High
sees: 'Wet floors and mirrors look matte.'
before: 'A grand hall with a dull matte dark floor and tall lit windows, no reflection in the floor'
after: 'Make the floor polished wet marble that mirrors the windows and columns'
---

Games fake reflections in three main ways. Probes store a picture of the room, screen-space reflections reuse what is on screen, and planar reflections draw the scene again from below.

## Say this

```text
Make the wet floor reflect the scene. Use a planar reflection for this one flat floor, blur it by roughness, and use a reflection probe for everything else.
```

## Where to find it

- **Godot:** `ReflectionProbe` and `ssr_enabled`.
- **three.js:** `Reflector` for flat mirrors, `SSRNode` for screen space, `CubeCamera` as a probe.
- **Blender:** On by default in Cycles. In EEVEE turn on Raytracing.

## Watch out

Expecting screen-space reflections to show what is off screen. It cannot.
