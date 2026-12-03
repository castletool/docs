---
title: Finding your way around
---

# Finding your way around

Castletool Web is built around one path: **Deck → Card → Blueprint**. Everything you can change lives somewhere along it.

| Level | What it is | Where you edit |
| --- | --- | --- |
| **Deck** | A Castle deck: a set of cards, with a title and visibility. | The Decks list |
| **Card** | One screen of a deck. | The card bar (background, tempo, cover, save) |
| **Blueprint** | A reusable thing that can appear on a card: a drawing, a sound, some music or some text. | The Media, Music and Audio tabs |

## Phones and narrow windows

On a phone (or any window narrower than 1024 pixels) Castletool shows one screen at a time, in the same order as the path above:

1. **Decks.** Your decks as a grid. The clone button is at the top left and your Profile avatar is at the top right.
2. **Deck.** The cards of the deck you opened.
3. **Card.** The blueprints on that card, with the card bar at the top.
4. **Blueprint.** The Media, Music and Audio tabs for one blueprint.

Use the arrow at the top left to go back one level. When you are inside a card, that button asks whether to keep or throw away unsaved changes.

::: tip
The browser's own Back button works too, but it is less reliable than the on-screen Back button. If something looks wrong after using it, use the on-screen button instead.
:::

## Wide windows

On a window 1024 pixels wide or more, Castletool shows three panes side by side:

- **Left:** the deck list.
- **Middle:** the cards of the selected deck.
- **Right:** the card bar on top, the blueprint list on the left of the pane, and the selected blueprint's tabs and editor next to it.

The workflow is the same as on a phone. Profile opens as a window on top of the app instead of a separate screen.

## Leaving a card with unsaved changes

If you try to leave a card, or open a different deck, while it has unsaved changes, Castletool asks **Save Changes?**

- **Save** uploads the card to Castle and then carries on.
- **Discard** throws away everything you changed since the last save (or since you cloned the card) and then carries on.

## Progress and cancelling

Slow jobs (cloning, importing video, converting music, saving) show a progress overlay with a status line. Most of them have a cancel option. If you cancel, the change is not applied.
