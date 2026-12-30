---
name: Update less often
chapter: Speed
cost: Saves time
sees: 'A crowd slows the game even when it is far away.'
before: 'A large medieval crowd on a square in a debug view, every single person near and far glows bright hot red'
after: 'The same crowd debug view, only the few people near the camera glow red, the middle ones are yellow and all distant ones are calm dark blue'
---

Not everything has to think 60 times a second. Distant characters can animate at 10 frames, enemies can look for a path twice a second, and things out of sight can sleep.

## Say this

```text
Give each character an update rate by distance: every frame up to 15 metres, every third frame up to 40, and 5 times a second beyond. Spread the work so they do not all update in the same frame.
```

## Where to find it

- **Godot:** `VisibleOnScreenEnabler3D` to put things to sleep, and `Timer` for slow checks.
- **three.js:** Call `update` on far `AnimationMixer` objects less often, with the summed time.
- **Blender:** Does not carry over to a game.

## Watch out

Slowing down anything the player can touch. Enemies nearby must always react at once.
