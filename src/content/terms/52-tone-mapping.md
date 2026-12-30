---
name: Tone mapping
chapter: Camera
cost: Low
sees: 'The sun and lamps burn out to flat white.'
before: 'A cave exit facing a sunset, the sky and sun burnt out to one flat pure white area, no detail'
after: 'Recover the bright area so clouds, sun and orange colours are visible with a soft roll-off'
---

A scene can be thousands of times brighter than a screen. Tone mapping squeezes that range so bright areas keep their colour and detail.

## Say this

```text
Render in HDR and use a filmic tone mapper such as ACES or AgX. Set exposure so mid grey stays mid grey, and apply it once, at the very end.
```

## Where to find it

- **Godot:** `tonemap_mode` and `tonemap_exposure`.
- **three.js:** `ACESFilmicToneMapping` or `AgXToneMapping`, with `toneMappingExposure`.
- **Blender:** View Transform in Color Management. AgX is the default.

## Watch out

Applying it twice. The picture turns grey and flat.
