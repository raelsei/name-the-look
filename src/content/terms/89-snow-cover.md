---
name: Snow and moss cover
chapter: Surface
cost: Low
sees: 'It snows, but nothing turns white.'
before: 'A wooden cart, stone wall and statue in a grey winter landscape during snowfall, all surfaces completely bare without any snow on them'
after: 'The same cart, wall and statue with thick white snow lying on every surface that faces up, sides still bare'
---

The shader checks which way a surface faces. Parts that face up get snow, moss or dust, and steep sides stay bare. One setting covers a whole level.

## Say this

```text
Add snow in the shared material wherever the world normal points up. Break the edge with noise, make it thicker with one global amount from 0 to 1, and keep it off surfaces under a roof.
```

## Where to find it

- **Godot:** A `global uniform` in the shader, set with `global_shader_parameter_set`.
- **three.js:** `normalWorld` with `smoothstep` in TSL.
- **Blender:** Geometry node, Normal, Separate XYZ, then a Color Ramp on Z.

## Watch out

Snow indoors. Mask it by area or by a height image taken from above.
