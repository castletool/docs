---
title: Images and animations
---

# Images and animations

Everything visual about a blueprint lives in its **drawing**. You can fill a drawing by importing files (this page) or by drawing in the [art editor](/guide/art-editor).

## Importing media

Media comes in through **Media layers** in the art editor. (Older versions called these *Image* layers.)

1. Open a blueprint, stay on the **Media** tab, and press **Open Editor**.
2. Select a Media layer, or add one with the **+** in the layers area and choose **Media**.
3. Choose the **Media** tool (the picture icon).
4. Tap empty canvas to insert a new picture, or tap an existing picture to replace it.
5. In the **Import Media** window, press **Choose image, GIF or video** and pick a file.
6. Check the preview, adjust the options below, and press the button at the bottom (**Add image**, **Add SVG image** or **Create frames**).

You can choose several image files at once. Pictures, GIFs, animated WebP/APNG, videos and archives are all accepted; see [Supported file types](/reference/supported-files) for the full list.

::: tip
Use the Media layer for pictures, GIFs and video. Fonts belong in a Text layer, and audio goes in the [Audio tab](/guide/audio). Picking the wrong kind of file shows a message that tells you where it belongs.
:::

## Pictures

A single picture is added to the layer as one image. Check the preview, then press **Add image**.

## GIFs and other animations

Animated GIFs, animated WebP and animated APNG become **frames**. You get two controls:

| Option | Choices |
| --- | --- |
| **Output size** | 100% original, 75%, 50% or 25%. |
| **Frame sampling** | Every frame, or every 2nd, 3rd, 4th, 6th or 8th frame. |

Smaller sizes and skipping frames keep the card small. Skipped frames are not processed at all, so they cost nothing.

## Video

Pick a video file and a built-in preview player appears, so you can scrub through the clip before importing it.

| Option | Choices |
| --- | --- |
| **Decode with FFmpeg WebAssembly** | On by default. Turn it off only if it has trouble with your file; the video then uses the same **Output size** and **Frame sampling** options as a GIF instead of the options below. |
| **Max height** | 360p, 480p or 720p. |
| **Output FPS** | 8, 12, 15, 24 or 30. |
| **Start (seconds)** and **Length (seconds)** | Which part of the video to import. Leave Length empty for the whole video. |
| **Import matching soundtrack into this blueprint** | Also uploads the video's sound as the blueprint's sound. |

Video is turned into frames, so a long clip can be big. Keep clips short, or lower the height, FPS and size. Castletool tells you if the card goes over Castle's limit.

::: warning
Importing the soundtrack replaces any sound the blueprint already has. The preview player for video is loaded from the internet, so you need a connection to preview video.
:::

## SVGs

An SVG is imported as an **image**, so its gradients, paths, fills and text keep looking the way they do in the original. It is kept as one picture rather than being split into separate editable shapes.

## Fonts

Fonts are not imported through the Media tool. Use a **Text layer** in the art editor, which has its own **Upload font…** button. See [Art editor](/guide/art-editor#text-layers).

## Legacy layer view

Turn on **Legacy layer view** in Profile to get the older, list-based way of importing. Instead of the art editor, the Media tab shows a list of layers and a **New Layer** button.

- Each layer row has a drag handle to reorder it, a name (tap to rename), and buttons to **export** the layer (as a PNG, or an APNG if it has several frames), **overwrite** it with a new file, or **delete** it.
- Importing opens a dialog with more options than the new import window, including:

| Option | What it does |
| --- | --- |
| **Draw as** | For SVGs: Vector or Bitmap. |
| **Fixed Pixel Size** | Every pixel is drawn at one size (in [world units](/reference/units)) and is never resampled. |
| **Smooth** | Smooths the picture instead of keeping hard pixels. |
| **Several files** | Whether many files become frames of one blueprint or one blueprint each. |
| **Keep original sizes** | Do not rescale pictures. |
| **Override color** | Draw the picture in a single color. |
| **Reduce colors** | Limit the picture to 1–256 colors. |
| **Sound** | For video: also import the soundtrack. |

## Saving imported media

Imports change the card on your device. Press **Save** in the card bar to send them to Castle. If the card is getting big, see [Project size and compression](/guide/size-and-compression).
