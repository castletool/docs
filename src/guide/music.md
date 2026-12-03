---
title: Music and MIDI
---

# Music and MIDI

The **Music** tab turns a MIDI file into Castle music for the blueprint. You can preview it, tweak its instruments, download it as an MP3, or convert it into a normal sound.

## Importing a MIDI file

1. Open a blueprint and choose the **Music** tab.
2. Press **Upload** and pick a `.mid`, `.midi` or `.smf` file.
3. In the **Import MIDI** window, choose your settings and press **Import**.

| Setting | What it does |
| --- | --- |
| **Volume offset** | Makes every note louder or quieter. Ranges from -127 to +127; 0 leaves the MIDI volumes alone. Results are kept within Castle's valid range. |
| **Long notes** | A note held for several steps is repeated every few steps while it is held, so it keeps sounding. |
| **Steps between long notes** | How often a held note repeats. Only used when Long notes is on. |
| **Decay long notes** | Each repeat gets quieter. Only used when Long notes is on. |

Importing music **replaces** any music already on the blueprint, and sets the card's [tempo](/guide/card-settings#tempo) to the MIDI file's tempo.

Each instrument in the MIDI file becomes a track. Drums become Castle drum tracks.

## The piano roller

After importing, the tab shows a summary (tracks, notes and BPM) and a **piano roller**, a read-only view of all the notes.

- **Play** / **Stop** previews the music.
- **Follow needle** keeps the view scrolled to the playhead.

::: warning
The preview is not exact. Instruments, claps, other drums and mixing can sound different in the Castle app. Trust Castle for the final sound.
:::

## Instruments

Under the roller is a list of the music's tone instruments. Tap one to open its settings:

| Setting | Range |
| --- | --- |
| **Tone type** | Sine, Square, Sawtooth or Noise |
| **Attack** | 0 to 10 |
| **Release** | 0 to 10 |
| **Octave** | -1 to 9 |
| **Note** | C to B |

Drum tracks and other non-tone instruments are not listed.

## Download MP3

**Download MP3** renders the music with Castletool's own synthesizer and saves it as an `.mp3` to your device. It is handy when you prefer how Castletool's version sounds, or want to use the song elsewhere.

## Music to Sound

**Music to Sound** renders the music to an MP3 and uploads it to Castle as the blueprint's **sound** (see [Audio](/guide/audio)).

::: warning
The music data is deleted in favor of the sound. After converting, it can no longer be edited or played as music. If the blueprint already has a sound, it is overwritten. Castletool asks you to confirm first.
:::

This needs a connection and a signed-in account, because the sound is uploaded to Castle.
