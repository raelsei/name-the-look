---
title: Textures without photos
line: Some surfaces can be grown by a program instead of being scanned.
---

A scanned texture is a photograph. It has one size and one version, and it turns blurry when you come close. A generated texture is a recipe. It can be made at any size, repeats without a seam, and gives a new version for each seed number.

## MapSynth

[MapSynth](https://github.com/xirtus/Mapsynth) is a free Rust program that imitates how a surface forms: bark splits as the trunk grows, leaves fall and rot, rock cracks. From that it makes a colour map, a [normal map](../terms/11-normal-map.md), a [roughness map](../terms/09-roughness-map.md) and a height map.

It comes with four surfaces: forest floor, willow bark, rock face, and mud with leaves. Its authors say these replace 11 MB of scans with 92 KB of code. They also say that up close, bark, grass and rock joints still look artificial. We have not tested it ourselves.

```bash
cargo run --release -- gen --out out/ --size 2048 --seed 7
```

The files have the same names as the matching scans on Poly Haven, so you can swap one for the other.

Its licence is MPL-2.0. You can use it in a commercial game. If you change its own files and give the program to others, you must share those changed files.

## Which one to use

| You need | Use |
| --- | --- |
| Forest ground, bark or rock at a normal viewing distance | MapSynth |
| A surface the player sees very close | A photo scan |
| Something it does not have, such as wood, metal or cloth | [Noise](../terms/13-procedural-noise.md) in Blender, baked to images |
| Many versions of the same surface | A generator, one seed for each |
| A cartoon style | Flat colour. You may not need textures. |

Large ground surfaces still show a grid, whichever you choose. See [Hiding texture tiling](../terms/64-texture-tiling.md).
