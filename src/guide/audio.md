---
title: Audio
---

# Audio

The **Audio** tab gives a blueprint a **sound** that Castle plays. It lists the sound files the blueprint already has, in order, and lets you upload more.

## Uploading a sound

1. Open a blueprint and choose the **Audio** tab.
2. Press **Upload** and pick an audio file (or an archive of audio files).
3. In the **Import sound** window, choose a **speed up** setting and press **Import**.

You must be signed in and online: sound is uploaded to Castle.

Castletool converts your file to MP3 in the browser, so `.mp3`, `.wav`, `.ogg`, `.oga`, `.m4a`, `.flac` and `.aac` files all work. If your browser cannot encode MP3, only `.mp3` files can be used.

## Long sounds

Castletool splits audio into **30-second segments**, so a sound can be as long as you like even though Castle limits how long a single sound can be. The Audio tab lists each segment.

## Speed up

Long sounds need many segments. **Speed up** reduces that by packing more sound into each one:

| Setting | Effect |
| --- | --- |
| **1x** | No change. |
| **2x, 4x, 8x, 16x** | The sound is sped up, then played back at 1/2, 1/4, 1/8 or 1/16 speed. Each segment holds that many times more of the original. |

Speeding up drops samples, which makes the sound lo-fi ("bit-crushed"). The higher the setting, the rougher it sounds.

## Several files at once

You can pick several audio files (or an archive that holds several). The first file goes into the blueprint you are in. Each of the others becomes a **new blueprint** on the card, named after its file.

## Sound from video

Importing a video with its soundtrack uploads that sound to the blueprint. See [Images and animations](/guide/images#video).

## Music to Sound

You can also turn MIDI music into a sound. See [Music and MIDI](/guide/music#music-to-sound).
