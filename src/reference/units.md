---
title: Units and sizes
---

# Units and sizes

## World units

When Castletool talks about **units**, it means Castle's **world units**: the same measurement Castle uses to position and size things in a scene. A world unit is not a pixel and not a fixed size on screen. How big something looks depends on the card.

You see world units in two places:

- **Density (px / world unit)** in the art editor's **Canvas** settings. This says how many pixels of your drawing fit into one world unit. The same panel shows how many world units wide your drawing is.
- **Pixel size (world units)** in the legacy import dialog's **Fixed Pixel Size** option, which says how wide each pixel is drawn.

::: tip
Higher density means more pixels per world unit, so the drawing is sharper but each pixel is smaller and the card is bigger. Lower density gives chunkier pixels and smaller cards.
:::

Castle also stores sizes internally in smaller blueprint units. Castletool converts them for you, so every size you see in the app is already in world units.

## Pixels

Pixel measurements (canvas size, grid spacing) are in the drawing's own pixels, not screen pixels. Zooming the editor does not change them.

## Card shape

Cards use Castle's **5:7** shape (width : height). Card tiles in Castletool are drawn in that shape.

## Time and tempo

- **Tempo** is in beats per minute (BPM), from 1 to 999.
- **Animation speed** is in frames per second (FPS).
- Sounds are cut into **30-second** segments.
