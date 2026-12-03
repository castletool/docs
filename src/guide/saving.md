---
title: Saving to Castle
---

# Saving to Castle

Castletool works in two stages:

1. **On your device.** Every change you make is kept in your browser as soon as you make it.
2. **On Castle.** Your changes only reach Castle when you press **Save** in the card bar.

## Saving a card

Saving is **per card**. Press **Save** (top right of the card bar) to upload the card you have open. The button is greyed out when the card has no unsaved changes, and shows a spinner while saving.

Castletool uploads the card's scene and updates the deck. The deck's title and visibility stay as they are, and a new cover image you picked is applied at this point. Saving needs a connection and a signed-in account.

If the card is bigger than Castle's limit, saving stops with an error. See [Project size and compression](/guide/size-and-compression).

::: warning
Text layers and Media layers from the art editor are permanently turned into paint when you save. See [Art editor](/guide/art-editor#layer-types).
:::

## Unsaved changes

A card with unsaved changes asks **Save Changes?** when you leave it, with **Save** and **Discard**. Decks with unsaved cards are never overwritten by opening them again.

**Discard** puts the card back to how it was when you last saved it or downloaded it. It cannot be undone.

## Undo and redo

Use the undo and redo buttons in the card bar to step through your changes. History is cleared after saving or discarding.

## When saving fails

| Message or symptom | What to do |
| --- | --- |
| *No Wi-Fi.* | Reconnect and press Save again. Your work is still on your device. |
| Over Castle's 50 MB upload limit | Remove media or use [compression](/guide/size-and-compression). |
| The card "already belongs to deck…" | The card is in a different deck than Castletool expects. Re-clone the deck. |
| The deck has no deck ID | Clone the deck from Castle first. |

See [Troubleshooting](/reference/troubleshooting) for more.
