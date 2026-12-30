---
name: Exposure
chapter: Camera
cost: Low
sees: 'Caves are black and outdoors is blinding.'
before: 'View from inside a dark barn through an open door, the interior is pure black and nothing can be seen inside'
after: 'Raise the exposure so hay, tools and beams inside are visible while the door area is bright'
---

Exposure is the overall brightness of the camera. Auto exposure adapts like the eye does when you step out of a tunnel.

## Say this

```text
Use auto exposure with tight limits, so it moves at most 1.5 stops either way. Adapt to bright in 0.5 seconds and to dark in 1.5 seconds.
```

## Where to find it

- **Godot:** `auto_exposure_enabled` on `CameraAttributes`.
- **three.js:** `toneMappingExposure`, set by hand or from average brightness.
- **Blender:** Exposure in Color Management.

## Watch out

No limits. Night scenes turn into grey daylight.
