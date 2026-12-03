---
title: Card settings
---

# Card settings

When you open a card, a **card bar** appears at the top. From left to right it holds:

| Control | What it does |
| --- | --- |
| **Back / Close** | Leaves the card. If there are unsaved changes, Castletool asks whether to save or discard them. |
| **Size meter** | A small ring showing how much of Castle's size limit the card uses. Tap it to open [Project size and compression](/guide/size-and-compression). |
| **Undo / Redo** | Steps backward and forward through the changes you made to this card. |
| **Settings (gear)** | Opens the **Card** window described below. |
| **Save** | Sends the card to Castle. It is greyed out when there is nothing to save. |

## The Card window

The gear button opens a small window with three settings. Changes are applied as soon as you close the window.

### Background color

The bucket row sets the card's background color. Tap the color to open the color picker.

### Tempo

The drum row sets the card's tempo in beats per minute (BPM). Music in this card plays at this tempo. The value can be between 1 and 999 and may have up to two decimals. Importing a MIDI file sets the tempo to the MIDI file's own tempo, so check it afterwards if you changed it by hand.

### Cover image

The picture row sets the card's cover image, the picture Castletool shows for the card in the deck's card grid. Choose a `.png`, `.jpg` or `.jpeg` file. It is uploaded to Castle straight away, but the card only uses it after you press **Save**.

::: tip
Cover images are limited to 10 MB.
:::

## The size meter

The ring is white while the card is under half of Castle's limit, turns yellow past 50%, and red past 75%. The number inside is the percentage used. See [Limits](/reference/limits) for the numbers.

## Undo and redo

Undo and redo cover everything you did to the card since you opened it: imports, art editor changes, music and sound changes, and settings. The history is cleared when you save or discard the card.
