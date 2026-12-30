---
name: Ray tracing
chapter: Light
cost: High
sees: 'Reflections, shadows and bounced light do not agree.'
before: 'A dark showroom with a chrome car and glass balls, without reflections and with hard shadows'
after: 'The same room with exact reflections, soft shadows and red light bouncing off a wall'
---

The game follows rays of light through the real scene, instead of faking each effect on its own. One method then gives exact reflections, soft shadows and coloured bounce light, even from things outside the picture. It needs a strong graphics card and a filter that removes noise.

## Say this

```text
Tell me first which effect gains most from ray tracing in this scene: reflections, shadows or bounced light. Add only that one, at half resolution with noise removal, with a setting to switch it off and a normal fallback. Show me both with their frame times.
```

## Where to find it

- **Godot:** `sdfgi_enabled` follows rays through a simple copy of the scene. `LightmapGI` bakes traced light before the game starts.
- **three.js:** Not built in. The `three-gpu-pathtracer` library is made for still pictures and slow cameras.
- **Blender:** Cycles traces everything. EEVEE has a Raytracing switch in its render settings.

## Watch out

Turning everything on at once. Baked light and probes often look nearly the same for a small part of the time.
