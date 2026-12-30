---
name: name-the-look
description: Improve how a game or 3D scene looks. Use when the user says a scene looks flat, fake, plastic, empty, blurry, noisy or cheap, runs slowly or stutters, asks for a mood such as horror or golden evening, or asks for better graphics in Godot, three.js or Blender.
---

# Name the look

Turn "make it look better" into one named technique at a time.

1. **Look first.** Take a screenshot of the running game from a fixed camera. If you cannot, ask the user for one.
2. **Find the cause.** Each file in `src/content/terms/` has a `sees:` line that describes a problem as a user would say it. Run `grep -r '^sees:' src/content/terms/` in this skill's folder and pick the one that explains most of what is wrong. For a mood, read `src/content/guide/4-moods.md`. If the game is slow, read `src/content/guide/3-when-it-is-slow.md` and measure before you change anything.
3. **Check the order.** `src/content/guide/2-what-comes-first.md`: shape, camera, light and tone mapping come before effects.
4. **Read that one file** and apply it. "Say this" has the starting values and "Watch out" the usual mistake. Check setting names against the version the project uses.
5. **Change one thing.** Leave lights, materials and camera alone unless they are the technique. Make it possible to switch the change off.
6. **Prove it.** Take the same screenshot again, compare the two, and report the frame time before and after. If you see no difference, test at ten times the strength before you call it done.
7. Tell the user what you changed in plain words, and name the next technique you would try.
