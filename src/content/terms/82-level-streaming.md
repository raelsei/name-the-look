---
name: Level streaming
chapter: Speed
cost: Saves time
sees: 'The world is too big to load at once.'
before: 'An enormous fantasy world map seen from high above in 3D, the entire continent is fully drawn in full detail with a tiny glowing player marker in the middle'
after: 'The same map from above, only a three by three grid of square tiles around the glowing player marker is drawn in full detail, all the rest is an empty dark grid'
---

The world is cut into squares. Only the squares around the player are in memory, and the next ones load in the background before the player gets there.

## Say this

```text
Split the world into 100 metre squares. Keep the player's square and its eight neighbours loaded, load the rest in the background, and spread the setup over several frames.
```

## Where to find it

- **Godot:** `load_threaded_request` on `ResourceLoader`.
- **three.js:** `loadAsync` on the loader, then `compileAsync` before you show it.
- **Blender:** Export each square as its own file.

## Watch out

Loading exactly at the border. A player who walks back and forth there loads the same square again and again.
