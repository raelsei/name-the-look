---
name: Heat haze and distortion
chapter: Air and water
cost: Low
sees: 'Hot air and magic have no force.'
before: 'A jet on a hot runway in perfectly still air'
after: 'The same jet with wavy, bent air behind the engines and over the runway'
---

The shader takes the picture that is already drawn and shifts it a little with moving noise. Over a hot road, an engine or a portal the background seems to swim.

## Say this

```text
Add heat haze above the road and behind the jet engine. Shift the screen picture by at most 1% with slowly rising noise, and fade it out at the edges of the effect.
```

## Where to find it

- **Godot:** `hint_screen_texture` in a spatial shader.
- **three.js:** `viewportSharedTexture` with shifted `screenUV` in TSL.
- **Blender:** Refraction BSDF on a plane with a noise bump.

## Watch out

Strong distortion over a large area. It makes people feel sick.
