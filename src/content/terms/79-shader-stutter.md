---
name: Shader warm-up
chapter: Speed
cost: Saves time
sees: 'The first explosion freezes the game for a moment.'
before: 'A hero facing a big magic explosion, the picture is frozen and torn into broken stale horizontal slices, half of the explosion is missing'
after: 'The same hero and explosion complete, fluid and crisp, no tearing'
---

The graphics card needs its shaders prepared before first use. If that happens in the middle of play, the frame waits. Warm-up prepares them behind the loading screen.

## Say this

```text
Find every material and particle effect that first appears during play. Prepare them all while the loading screen is up, and show me the longest frame of the first minute before and after.
```

## Where to find it

- **Godot:** Godot 4.4 and later prepares most shaders on load. Keep effects in the scene file so it can find them.
- **three.js:** `compileAsync` on the renderer.
- **Blender:** Does not carry over to a game.

## Watch out

Testing only on your own computer. It remembers the shaders from yesterday, so clear the cache first.
