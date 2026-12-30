---
name: Tracks and footprints
chapter: Surface
cost: Medium
sees: 'Characters walk through snow without leaving a mark.'
before: 'An off-road car and a hiker crossing deep fresh snow, the snow is perfectly untouched behind them, no tracks'
after: 'The same car and hiker with deep tyre tracks and footprints pressed into the snow behind them, raised edges'
---

A small image that follows the player stores where feet and wheels have pressed. The ground shader reads it to push the surface down and to show a darker, wetter colour.

## Say this

```text
Draw footprints and wheel tracks into a 1024 texture that covers 40 metres around the player. Use it to lower the snow and darken it, and let it fade over two minutes.
```

## Where to find it

- **Godot:** `SubViewport` for the image, read in the ground shader. `Decal` is enough for a few footprints.
- **three.js:** Draw into a `RenderTarget` and read it in the ground material.
- **Blender:** Dynamic Paint.

## Watch out

One decal for every step without a limit. Long walks then get slower and slower.
