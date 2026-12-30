---
name: Texel density
chapter: Surface
cost: Low
sees: 'One prop is blurry next to a crisp one.'
before: 'A sharp wooden crate in front of a statue and a wall with very blurry textures'
after: 'The statue and the wall are as sharp as the crate'
---

Texel density is how many texture pixels cover one metre. When it is the same everywhere the world feels like one place.

## Say this

```text
Set one texel density for the whole game, for example 512 pixels per metre. Resize the UVs of every prop to match and list the ones that are more than 25% off.
```

## Where to find it

- **Godot:** Check with a checker texture and adjust `uv1_scale`.
- **three.js:** Set `repeat` on the texture, with `wrapS` and `wrapT` on `RepeatWrapping`.
- **Blender:** UV Editor, with a checker image for comparison.

## Watch out

Using the biggest texture for everything. It fills memory and still looks uneven.
