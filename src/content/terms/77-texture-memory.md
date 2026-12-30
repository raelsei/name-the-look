---
name: Texture memory
chapter: Speed
cost: Saves time
sees: 'The game loads slowly, or stutters when you turn around.'
before: 'A cosy game room where every small object such as a cup, a coin and a key is wrapped in an enormous unfolded giant texture sheet floating around it, cluttered visual metaphor'
after: 'The same room with one small neat texture sheet floating beside the table and all objects looking just as good'
---

A PNG file is small on disk but unpacks to full size on the graphics card. One 4096 by 4096 texture takes about 64 MB, or 85 with mipmaps. Compressed formats stay compressed there and take a quarter or less.

## Say this

```text
List the 20 largest textures. Shrink each one to the size it has on screen, use a graphics card format for all world textures, and report the total memory before and after.
```

## Where to find it

- **Godot:** Set Compress Mode to VRAM Compressed on import, and read `RENDER_TEXTURE_MEM_USED`.
- **three.js:** `KTX2Loader` with KTX2 files, and `dispose` for textures you no longer need.
- **Blender:** Resize the images before export.

## Watch out

Compressing normal maps as colour. They need their own setting or the light breaks into blocks.
