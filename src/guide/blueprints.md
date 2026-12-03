---
title: Blueprints
---

# Blueprints

A **blueprint** is a reusable building block on a card: a character, a sound, a piece of music, a block of text. Castletool edits blueprints by their three parts: how they look (**Media**), their music (**Music**) and their sound (**Audio**).

## The blueprint list

Open a card to see its blueprints. Each row shows a small picture of the blueprint's art and its name.

- **Add blueprint** creates a new, blank blueprint and opens it. A blank blueprint comes with a default layout and drawing so Castle can place an actor made from it.
- The **⋯** button at the end of a row opens a menu:
  - **Rename** changes the blueprint's name.
  - **Duplicate** makes a copy and opens it.
  - **Delete** removes the blueprint after you confirm. It cannot be undone once the card is saved.

Tap a row to open the blueprint.

## The blueprint screen

At the top you see the blueprint's picture and name. Below it are three tabs:

| Tab | What it is for |
| --- | --- |
| **Media** (pencil icon) | The blueprint's drawing: images, animation, video and art. See [Images and animations](/guide/images) and [Art editor](/guide/art-editor). |
| **Music** (music icon) | A song made from a MIDI file. See [Music and MIDI](/guide/music). |
| **Audio** (speaker icon) | A sound file the blueprint plays. See [Audio](/guide/audio). |

### The Media tab

The Media tab shows a preview of the drawing. If it has more than one frame you can play or pause it and drag a slider through the frames. Under the preview, **Open Editor** opens the [art editor](/guide/art-editor).

There is also a **Legacy layer view** switch. When it is on, the Media tab shows a simple list of layers instead of the art editor. See [Legacy layer view](/guide/images#legacy-layer-view).

### Text blueprints

Some blueprints are text actors. Instead of a drawing, their Media tab shows a text box and text settings:

- the **text** itself (saved automatically a moment after you stop typing),
- a row of **fonts** to choose from,
- an **alignment** button that opens a 3 × 3 grid of horizontal and vertical alignments,
- the text **color**.

## Several blueprints from one import

Some imports can create more than one blueprint. For example, if you add several audio files at once, the first goes into the blueprint you are in and each of the others becomes a new blueprint. See [Audio](/guide/audio).
