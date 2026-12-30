---
name: Dithering
chapter: Style
cost: Low
sees: 'Gradients show steps, or you want a one-colour retro look.'
before: 'A lighthouse on a cliff at night in smooth full greyscale gradients'
after: 'Render it in only two colours, dark navy and cream, using a visible retro dot dithering pattern for all shades'
---

Dithering mixes a few colours in a fine pattern so the eye sees more. It can be invisible, to fix gradients, or the whole style of the game.

## Say this

```text
Limit the picture to two colours with an ordered 4 by 4 pattern. Lock the pattern to the world where you can, so it does not crawl when the camera moves.
```

## Where to find it

- **Godot:** A full-screen shader. To fix gradients only, use `use_debanding`.
- **three.js:** `dithering` on the material for gradients. For the style, a full-screen pass.
- **Blender:** Dither in Output settings for gradients.

## Watch out

Scaling the finished picture. The pattern turns into stripes.
