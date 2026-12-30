---
title: What comes first
line: Effects on top of bad light only make the bad light blurry.
---

Work from large to small. Each step changes how the next one looks, so going back is expensive.

1. **Shape.** Build the scene from plain boxes and fix the [silhouettes](../terms/06-silhouette.md) and the [composition](../terms/50-composition.md). If it does not read in grey, colour will not save it.
2. **Camera.** Set the [field of view](../terms/49-field-of-view.md) now. It changes the size of everything.
3. **Main light.** One sun or lamp with [soft shadows](../terms/23-soft-shadows.md), and an [environment](../terms/25-environment-light.md) to fill the rest.
4. **Tone mapping.** Turn on [tone mapping](../terms/52-tone-mapping.md) before you tune any light. It changes what every number means.
5. **Materials.** [PBR values](../terms/08-pbr.md) first, then [roughness](../terms/09-roughness-map.md), then [normal maps](../terms/11-normal-map.md).
6. **Grounding.** [Ambient occlusion](../terms/24-ambient-occlusion.md), [decals](../terms/16-decals.md) and [edge wear](../terms/17-edge-wear.md).
7. **Air.** [Aerial perspective](../terms/33-aerial-perspective.md), then [fog](../terms/34-height-fog.md).
8. **Life.** [Wind](../terms/44-wind.md), [particles](../terms/41-particles.md) and water.
9. **Finish.** [Bloom](../terms/51-bloom.md), [grading](../terms/53-colour-grading.md) and [grain](../terms/55-film-effects.md), all weaker than you first want.
10. **Clean up.** [Anti-aliasing](../terms/62-anti-aliasing.md), [bias](../terms/65-shadow-acne.md) and [banding](../terms/67-banding.md).

## If you only have one day

Do these five. They cost little and change the whole picture:

- An [environment map](../terms/25-environment-light.md) for light and reflections
- [Tone mapping](../terms/52-tone-mapping.md)
- [Ambient occlusion](../terms/24-ambient-occlusion.md)
- [Aerial perspective](../terms/33-aerial-perspective.md) in the colour of the sky
- A [limited palette](../terms/60-colour-palette.md)
