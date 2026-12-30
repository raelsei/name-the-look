---
name: View distance
chapter: Speed
cost: Saves time
sees: 'Tiny things far away still cost time.'
before: 'A huge open landscape at eye level where every tiny pebble, flower and barrel is drawn sharply all the way to the horizon, extremely cluttered and noisy distance'
after: 'The same landscape with small props only near the camera, clean distant hills with only large trees and buildings, soft haze at the horizon'
---

Every kind of object gets a distance after which it is not drawn. Pebbles can go after 20 metres and houses after 500. Fog or a short fade hides the moment they disappear.

## Say this

```text
Set a view distance for each object by size: small props 25 metres, bushes 80, trees 300, buildings no limit. Fade over the last tenth, and match the fog to the longest distance.
```

## Where to find it

- **Godot:** `visibility_range_end` and `visibility_range_end_margin` on the object, `far` on the camera.
- **three.js:** `far` on the camera, and `LOD` with an empty last level for props.
- **Blender:** Clip End on the camera, only for previews.

## Watch out

One distance for everything. Large shapes on the horizon are what makes a world feel big.
