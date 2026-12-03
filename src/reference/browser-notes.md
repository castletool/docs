---
title: Browser notes
---

# Browser notes

Castletool Web runs entirely in your browser. A few features depend on what your browser can do.

| Feature | What you need |
| --- | --- |
| Animated WebP and APNG | A browser with `ImageDecoder`: Chrome, Edge or Safari 17 and newer. Animated GIFs work everywhere. |
| HEIC / HEIF pictures | A browser that can open them, most notably Safari. |
| Video sound | A browser that can decode the video's audio format. |
| Audio to MP3 | A browser with Web Audio. Without it, only `.mp3` files can be uploaded. |
| Video preview | An internet connection. The preview player is loaded from the web. |
| Sign in with Castle | Pop-ups allowed, or use the **Open Castle sign-in** button Castletool shows. |
| Archives | `.zip`, `.tar` and `.tar.gz`. Not `.tar.bz2` or `.tar.xz`. |

## Video frame rate

Castletool measures a video's frame rate by playing it briefly. Very short clips can give a rough number; you can set **Output FPS** yourself.

## Audio and video are re-encoded

Sound is re-encoded to MP3 in your browser, in 30-second segments. Video is decoded to frames in your browser. This is all local, but it uses memory and processor time, so very large files can be slow on phones.

## Android

If Android restarts the browser tab while a file picker is open, the picker's result is lost. Open the editor again and choose the file again. See [Troubleshooting](/reference/troubleshooting).

## Where your data lives

Decks you clone, and any unsaved changes, are stored in your browser's storage on this device. Clearing your browser's site data for Castletool removes them (anything saved to Castle is safe).
