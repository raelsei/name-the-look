# Name the look

**An AI can fix your game's graphics once you know the word for it.** "Make it look better" gives you a guess. "Add volumetric fog" gives you this:

| “Make it look better.” | “Add volumetric fog.” |
|---|---|
| ![A dark cathedral with clear air](src/pictures/volumetric-fog-before.webp) | ![The same cathedral with shafts of sunlight](src/pictures/volumetric-fog-after.webp) |

68 techniques for better game graphics. Each one has a before and after picture, a request you can copy, the setting names in Godot, three.js and Blender, and the usual mistake.

**[Open the guide](https://koray.dev/name-the-look/)**: drag the line across each picture, or type what looks wrong and find the technique.

## Techniques

**Shape:** [Bevel](src/content/terms/01-bevel.md), [Smooth shading](src/content/terms/02-smooth-shading.md), [Displacement](src/content/terms/03-displacement.md), [Scatter](src/content/terms/04-scatter.md), [Spline](src/content/terms/05-spline.md), [Silhouette](src/content/terms/06-silhouette.md), [Level of detail](src/content/terms/07-level-of-detail.md)

**Surface:** [PBR material](src/content/terms/08-pbr.md), [Roughness map](src/content/terms/09-roughness-map.md), [Metalness](src/content/terms/10-metalness.md), [Normal map](src/content/terms/11-normal-map.md), [Parallax mapping](src/content/terms/12-parallax.md), [Procedural noise](src/content/terms/13-procedural-noise.md), [Triplanar mapping](src/content/terms/14-triplanar.md), [Texel density](src/content/terms/15-texel-density.md), [Decals](src/content/terms/16-decals.md), [Edge wear](src/content/terms/17-edge-wear.md), [Clearcoat](src/content/terms/18-clearcoat.md), [Subsurface scattering](src/content/terms/19-subsurface-scattering.md), [Refraction](src/content/terms/20-glass-refraction.md), [Emission](src/content/terms/21-emission.md)

**Light:** [Key, fill and rim light](src/content/terms/22-three-point-light.md), [Soft shadows](src/content/terms/23-soft-shadows.md), [Ambient occlusion](src/content/terms/24-ambient-occlusion.md), [Environment lighting](src/content/terms/25-environment-light.md), [Global illumination](src/content/terms/26-global-illumination.md), [Baked lighting](src/content/terms/27-baked-light.md), [Reflections](src/content/terms/28-reflections.md), [Fresnel effect](src/content/terms/29-fresnel.md), [Light cookie](src/content/terms/30-light-cookie.md), [Colour temperature](src/content/terms/31-colour-temperature.md)

**Air and water:** [Atmospheric scattering](src/content/terms/32-sky-scattering.md), [Aerial perspective](src/content/terms/33-aerial-perspective.md), [Height fog](src/content/terms/34-height-fog.md), [Volumetric fog and light shafts](src/content/terms/35-volumetric-fog.md), [Volumetric clouds](src/content/terms/36-clouds.md), [Water waves](src/content/terms/37-water-waves.md), [Water depth and foam](src/content/terms/38-water-depth.md), [Caustics](src/content/terms/39-caustics.md), [Wetness](src/content/terms/40-wetness.md)

**Motion:** [Particles](src/content/terms/41-particles.md), [Soft particles](src/content/terms/42-soft-particles.md), [Trails](src/content/terms/43-trails.md), [Wind sway](src/content/terms/44-wind.md), [Squash and stretch](src/content/terms/45-squash-and-stretch.md), [Motion blur](src/content/terms/46-motion-blur.md), [Screen shake](src/content/terms/47-screen-shake.md)

**Camera:** [Depth of field](src/content/terms/48-depth-of-field.md), [Field of view](src/content/terms/49-field-of-view.md), [Composition](src/content/terms/50-composition.md), [Bloom](src/content/terms/51-bloom.md), [Tone mapping](src/content/terms/52-tone-mapping.md), [Colour grading](src/content/terms/53-colour-grading.md), [Exposure](src/content/terms/54-exposure.md), [Vignette, grain and fringing](src/content/terms/55-film-effects.md)

**Style:** [Toon shading](src/content/terms/56-toon-shading.md), [Outlines](src/content/terms/57-outlines.md), [Pixelated 3D](src/content/terms/58-pixel-art-3d.md), [Dithering](src/content/terms/59-dithering.md), [Limited palette](src/content/terms/60-colour-palette.md), [Low poly](src/content/terms/61-low-poly.md)

**Clean picture:** [Anti-aliasing](src/content/terms/62-anti-aliasing.md), [Mipmaps and filtering](src/content/terms/63-mipmaps.md), [Hiding texture tiling](src/content/terms/64-texture-tiling.md), [Shadow bias](src/content/terms/65-shadow-acne.md), [Z-fighting](src/content/terms/66-z-fighting.md), [Banding](src/content/terms/67-banding.md), [Instancing](src/content/terms/68-instancing.md)

## Guides

- [How to ask](src/content/guide/1-how-to-ask.md)
- [What comes first](src/content/guide/2-what-comes-first.md)
- [Moods](src/content/guide/3-moods.md)
- [Art styles](https://koray.dev/name-the-look/styles/): one scene in twelve styles
- [Textures without photos](src/content/guide/4-textures-without-photos.md)
- [About this guide](src/content/guide/5-about.md): what is real here and what is only a picture

| Stylised 3D | Voxel | Clay |
|---|---|---|
| ![](src/pictures/style-stylised.webp) | ![](src/pictures/style-voxel.webp) | ![](src/pictures/style-clay.webp) |

## Use it as a Claude Code skill

```bash
git clone https://github.com/raelsei/name-the-look ~/.claude/skills/name-the-look
```

Then say what looks wrong in your game. Claude finds the technique, reads its page, changes one thing and compares screenshots.

## Change it

Every technique is one Markdown file in [src/content/terms](src/content/terms), and its two pictures are in [src/pictures](src/pictures). The site is built from them with Astro and published on every push to `main`.

```bash
npm install
npm run dev
node --test
```

Text and code: [MIT](LICENSE). Fonts: [SIL Open Font License](public/OFL.txt). Pictures: made with Gemini, not taken from any engine.
