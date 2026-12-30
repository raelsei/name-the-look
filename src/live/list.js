// What the live scene can switch on, in the order it switches on. `extra` stays off until asked for: it changes the style.
export const live = [
  ['scatter'], ['variation'], ['bevel'], ['grass'],
  ['colour-temperature'], ['soft-shadows'], ['environment-light'], ['ambient-occlusion'], ['emission'],
  ['normal-map'], ['roughness-map'],
  ['sky-scattering'], ['clouds'], ['reflections'], ['water-waves'], ['water-depth'], ['aerial-perspective'], ['height-fog'], ['volumetric-fog'],
  ['wind'], ['particles'], ['ambient-life'],
  ['tone-mapping'], ['bloom'], ['depth-of-field'], ['colour-grading'], ['film-effects'],
  ['anti-aliasing'], ['instancing'],
  ['rain', 1], ['wetness', 1], ['snow-cover', 1], ['toon-shading', 1], ['outlines', 1], ['pixel-art-3d', 1], ['dithering', 1], ['render-scale', 1],
].map(([slug, extra]) => ({ slug, extra: !!extra }));

const good = live.filter(l => !l.extra).map(l => l.slug), but = (add, drop = []) => [...good.filter(s => !drop.includes(s)), ...add];
export const looks = {
  'Golden evening': { hour: 18.2, on: good },
  'Clear noon': { hour: 13, on: but([], ['volumetric-fog', 'height-fog']) },
  'Lantern night': { hour: 22.5, on: good },
  'Heavy rain': { hour: 19.3, on: but(['rain', 'wetness'], ['ambient-life', 'depth-of-field']) },
  'First snow': { hour: 16.6, on: but(['snow-cover']) },
  'Cartoon': { hour: 15.5, on: but(['toon-shading', 'outlines'], ['film-effects', 'depth-of-field', 'normal-map', 'height-fog', 'volumetric-fog']) },
  'Pixel art': { hour: 18.6, on: but(['pixel-art-3d', 'outlines'], ['film-effects', 'depth-of-field', 'anti-aliasing']) },
  'Two colours': { hour: 17.6, on: but(['pixel-art-3d', 'dithering'], ['film-effects', 'depth-of-field', 'anti-aliasing', 'height-fog', 'bloom']) },
};
