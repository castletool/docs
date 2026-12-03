---
title: Project size and compression
---

# Project size and compression

Castle only accepts cards up to a fixed size. Castletool shows how close you are and gives you tools to shrink a card.

## The size meter

The ring in the [card bar](/guide/card-settings) shows how much of Castle's **50 MB** card limit the current card uses. It is white under 50%, yellow over 50% and red over 75%. Hover over it to see the exact size. Tap it to open **Project size & compression**.

If a card is over the limit when you press Save, Castletool refuses to upload it and tells you to remove some media.

::: tip
Sounds you upload are stored by Castle as separate files and do **not** count toward the 50 MB card limit. Pictures, frames, music data and scripts do.
:::

## Project size & compression

This page lets you shrink the current card, or the **entire deck**, without redrawing anything.

At the top you see the size of the card and a few counts: cards, embedded PNG images, other scene data, and hosted sounds.

### Optimization mode

Pick one of three presets. They trade picture quality against size:

| Mode | Best for |
| --- | --- |
| **Best quality** | Keeps the most picture detail. Slowest. |
| **Balanced** | A good compromise of moderate color reduction. |
| **Fast** | Fewer colors and less processing. Usually the smallest files, with more visible color changes. |

### Options

- **Link identical animation frames.** Lossless. Repeated frames share their data using Castle's linked-frame format. The frame count and speed do not change.
- **Optimize hosted sounds (optional).** Re-encodes sounds as smaller MP3s, uploads them, and updates the blueprints to use them. This needs a connection and a signed-in account, and the sound quality can change.

Press **Optimize current card** (or **Optimize entire deck**, depending on the scope you chose) to start. A progress bar shows what is happening, and **Cancel optimization** stops after the current file.

When it finishes you see a report with how many images were optimized, how many frames were linked, how many cards changed and how many sounds were replaced. Anything that was skipped or failed is listed.

All changes happen on your device. You can undo them, and nothing reaches Castle until you press **Save**.

### Custom Python/WASM compressor

For advanced users there is a **Custom Python/WASM compressor** section. It lets you write and run your own PNG optimization code in the browser. Only results that are verified to be smaller are kept.
