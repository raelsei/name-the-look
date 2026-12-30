---
name: Bloom
chapter: Camera
cost: Medium
sees: 'Bright things do not feel bright.'
before: 'A wizard''s room at night with glowing runes, candles and a crystal, all bright spots have hard clean edges with no glow'
after: 'Add a soft wide glow only around the runes, candle flames and crystal'
---

Very bright light spills over in a lens and in the eye. Bloom adds that glow around the brightest pixels.

## Say this

```text
Add bloom only to pixels brighter than 1.0 in HDR, with low strength and a wide soft radius. The lamp and the fire should glow, white walls should not.
```

## Where to find it

- **Godot:** `glow_enabled` and `glow_hdr_threshold` on `Environment`.
- **three.js:** `BloomNode`, or `UnrealBloomPass` for the WebGL renderer.
- **Blender:** Glare node in the compositor, set to Bloom.

## Watch out

A low threshold. The whole picture turns into milk.
