---
title: Art editor
---

# Art editor

The art editor is where you draw and arrange a blueprint's artwork. Open it from a blueprint's **Media** tab with **Open Editor**. It covers the whole screen, saves your work to the card on your device as you go, and closes with its close button.

::: tip
The art editor saves into the card on your device automatically, but nothing reaches Castle until you press **Save** in the card bar after leaving the editor.
:::

## Layers and frames

Artwork is a stack of **layers**, each with one or more animation **frames**. The timeline shows layers as rows and frames as columns.

- Use the **+** at the top of the layers to add a layer, and the **+** after the last frame to add a frame.
- The **eye** hides or shows a layer.
- Tap a cell to select that layer's frame. The canvas shows the selected frame.

### Layer types

| Type | What it is |
| --- | --- |
| **Shapes** | Lines and filled areas, like Castle's own drawing tools. |
| **Paint** | Pixels you paint, spray, fill and erase. |
| **Text** | Text you can place, move and restyle. |
| **Media** | Imported pictures, GIFs, video and SVGs that you can place and scale. |

::: warning Text and Media layers are editor-only
Text and Media layers only exist inside Castletool. When you save the card they are **permanently converted into paint** (flattened into pixels). Castletool warns you about this, with a "Do not show again" option. Edit text and media before saving, and keep a copy of the original files.
:::

### Layer menu

Select a layer to open its menu:

- **Move up** / **Move down** change the layer order.
- **Convert to paint** turns a Shapes, Text or Media layer into a Paint layer.
- **Merge down** joins the layer with the one beneath it. If both layers use fills ("buckets") in the same frame, Castletool warns that merging removes the bucketing.
- **Export GIF** / **Export MP4** export just this layer.
- **Delete layer** removes it.

### Frame and cell menus

- **Move left** / **Move right** reorder the frame, **Export PNG** saves it as a picture, and **Delete frame** removes it.
- A single cell (one layer in one frame) can be **Copied** and **Pasted** into another cell of the same layer type, and **Export PNG** saves just that cell.
- **Link to previous** makes a frame share the drawing of the frame before it, which keeps animations small. **Unlink from previous** separates them again.

## Tools

The tools you see depend on the selected layer type.

| Layer | Tools |
| --- | --- |
| **Shapes** | **Pencil** (squiggle, line, square, circle, triangle), **Bucket**, **Grab**, **Eraser** |
| **Paint** | **Brush**, **Spray**, **Bucket**, **Grab**, **Eraser** |
| **Text** | **Create**, **Edit**, **Delete** |
| **Media** | **Edit** and the **Media** picker |

- **Bucket** has two modes: **Fill** fills the area you tap, and **Swap** replaces every use of the tapped color with your current color.
- **Grab** on a Shapes layer has three modes: **Modify** (reshape points), **Arc** (bend a line into an arc) and **Move**.
- Brush, spray and eraser have an adjustable size.

### Grid snapping

The grid button next to Redo opens **Grid snapping**. Turn on **Enable snapping** and set the **Spacing (pixels)**, from 1 to 256, to make shapes land on a grid.

## Colors

The color panel has two tabs:

- **Palette** has 15 built-in palettes, including AAP-64, DB-32, FANTASY-24, INTERSTATE-28 and CHASM. Use the arrows to switch palette.
- **Color** is a full color picker with an **alpha (transparency) slider**.

## Text layers

On a Text layer, choose **Create** and tap the canvas to add text. Tap a text item with **Edit** to move or resize it with the handles, or to change it with the docks on the side of the editor:

- horizontal and vertical **alignment**,
- **letter and line spacing**,
- the **font**,
- order buttons (to the front or back),
- **duplicate**.

Built-in fonts: Bore, Courier Prime, Overlay, Glacier, Helico Centrica, Piazzolla, Synco, Tektur, Yatra One and Basteleur Bold. **Upload font…** adds your own `.ttf`, `.otf`, `.woff` or `.eot` file. **Delete** removes a text item.

## Media layers

On a Media layer, **Edit** selects and moves a picture, and the **Media** picker opens the [Import Media](/guide/images#importing-media) window. For pictures with several frames (GIFs, video) the docks have **Every Nth frame** and **FPS** controls. Pictures also have **smooth** (soft or hard pixels), **reduce colors**, **order** and **duplicate** controls, and **color** for SVGs.

Importing a video can also upload its soundtrack as the blueprint's sound.

## Canvas

The **Canvas** button opens canvas settings:

| Setting | What it does |
| --- | --- |
| **Size (px)** | The width and height of the drawing in pixels. |
| **Density (px / world unit)** | How many pixels fit in one [world unit](/reference/units). The editor also shows how many world units wide the drawing is. |
| **Background** | The color shown behind your art while editing: black, dark checkerboard, light checkerboard or white. |
| **Export GIF** / **Export MP4** | Exports the whole animation. |

The background setting is only for editing. It does not change the card.

## Exporting

| To export... | Use |
| --- | --- |
| The whole animation as a GIF or MP4 | **Canvas → Export GIF / Export MP4** |
| One layer as a GIF or MP4 | The layer menu |
| One frame as a PNG | The frame menu |
| One layer in one frame as a PNG | The cell menu |

GIFs can only hold 256 colors per frame. If your art has more, Castletool shows a **Lossy GIF** notice and lets you export anyway or cancel. MP4 export is lossless.

## Undo, redo and leaving

**Undo** and **Redo** at the top step through the card's changes. The close button saves your latest edits into the card on your device and returns to the blueprint.

If a file picker interrupts the editor on Android, Castletool offers to **Choose file again**. See [Troubleshooting](/reference/troubleshooting).
