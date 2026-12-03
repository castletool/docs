---
title: Supported file types
---

# Supported file types

What you can import depends on where you import it. Picking a file that belongs somewhere else shows a message that points you to the right place.

## Where each type goes

| Kind | Extensions | Import it in |
| --- | --- | --- |
| **Images** | `.png`, `.apng`, `.jpg`, `.jpeg`, `.bmp`, `.tif`, `.tiff`, `.ico`, `.heic`, `.heif`, `.gif`, `.webp` | Media layer ([Images and animations](/guide/images)) |
| **Vector** | `.svg` | Media layer |
| **Video** | `.mp4`, `.mov`, `.webm`, `.avi`, `.mkv`, `.flv`, `.m4v`, `.3gp`, `.ogv` | Media layer |
| **Audio** | `.mp3`, `.wav`, `.ogg`, `.oga`, `.m4a`, `.flac`, `.aac` | [Audio tab](/guide/audio) |
| **MIDI** | `.mid`, `.midi`, `.smf` | [Music tab](/guide/music) |
| **Fonts** | `.ttf`, `.otf`, `.woff`, `.eot` | Text layer in the [art editor](/guide/art-editor#text-layers) |
| **Cover images** | `.png`, `.jpg`, `.jpeg` | [Card settings](/guide/card-settings#cover-image) |
| **Archives** | `.zip`, `.tar`, `.tar.gz` / `.tgz` | Media or Audio, holding several files |

### Notes

- **Animated images.** Animated GIFs work in every browser. Animated WebP and APNG need a browser that can decode them (Chrome, Edge and Safari 17 and newer).
- **HEIC/HEIF** depends on your browser. Safari supports it; others may not.
- **Archives.** A `.zip`, `.tar` or `.tar.gz` file can hold many pictures or sounds, which are imported together. `.tar.bz2` and `.tar.xz` archives (and `.bz2`, `.xz`, `.tbz2`, `.txz`) are not supported. Use `.zip` or `.tar.gz` instead. Archives can be up to 2 GiB when unpacked.
- **Video.** Video is converted to frames in your browser, using the built-in FFmpeg decoder by default.
- **Audio.** Audio is converted to MP3 in your browser. If your browser cannot encode MP3, only `.mp3` files work.

## What Castletool can export

| Export | Format |
| --- | --- |
| A whole animation, or one layer | GIF or MP4 |
| One frame, or one layer in one frame | PNG |
| One layer (legacy layer view) | PNG, or APNG if it has several frames |
| Music | MP3 |
