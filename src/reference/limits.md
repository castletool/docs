---
title: Limits
---

# Limits

Most of these limits come from Castle, not Castletool.

| Limit | Value | Notes |
| --- | --- | --- |
| **Card size** | 50 MB | The card's scene data. Saving a bigger card is refused. See [Project size and compression](/guide/size-and-compression). |
| **Cover image** | 10 MB | Per file, `.png`, `.jpg` or `.jpeg`. |
| **Sound length** | 30 s per segment | Longer audio is automatically split into segments. |
| **Sounds in card size** | Not counted | Sounds are stored separately by Castle. |
| **Tempo** | 1 – 999 BPM | |
| **MIDI volume offset** | -127 – +127 | |
| **Instrument attack / release** | 0 – 10 | |
| **Instrument octave** | -1 – 9 | |
| **Color reduction** | 1 – 256 colors | Legacy import dialog. |
| **Grid snap spacing** | 1 – 256 px | Art editor. |
| **Archive size** | 2 GiB unpacked | |
| **Video import height** | 360p, 480p or 720p | Output of the video importer. |
| **Video import FPS** | 8, 12, 15, 24 or 30 | |

## Working around limits

Castletool is built to help with some of Castle's own limits, such as sound length (by splitting audio) and how many colors a blueprint's art uses. See [Status with Castle](/about/status).

::: warning
Castle's own rules can still change, and Castle's [terms](https://castle.xyz/terms) always apply to what you publish.
:::
