---
title: Troubleshooting
---

# Troubleshooting

## Cloning

| Problem | Fix |
| --- | --- |
| *That isn't a deck link.* | Paste a `castle.xyz/d/…` link or a deck ID. |
| A share link (`s.castle.xyz/…`) does not work | Share links are not supported. Use the `castle.xyz/d/…` address instead. See [Cloning a deck](/guide/cloning-decks). |
| *Sign in first.* | Sign in from Profile. |
| *No Wi-Fi.* | Reconnect. Decks already on your device still open. |
| *This deck uses cauldron* | Decks built with Castle's web-based cauldron scenes cannot be edited here. |
| A card is missing after cloning | Castle did not hand out that card's data. Try again later. |

## Importing

| Problem | Fix |
| --- | --- |
| *Unsupported file* | Use a picture, SVG, GIF or video. See [Supported file types](/reference/supported-files). |
| *That's a font file* | Use a Text layer's **Upload font…**. |
| *That's an audio file* | Use the Audio tab. |
| Video preview does not load | The preview player needs an internet connection. |
| Conversion stalls or the page slows down | Lower the output size, FPS or height, or skip frames. |
| Archive not accepted | Use `.zip` or `.tar.gz`, not `.tar.bz2` or `.tar.xz`. |
| Animated WebP/APNG fails | Use Chrome, Edge or Safari 17+, or convert to GIF. |

## The file picker on Android

If Android reloads the browser tab while the file picker is open, Castletool cannot get the file back. The editor shows **File selection interrupted** with a **Choose file again** button. Your deck is still safe in browser storage.

## Saving

| Problem | Fix |
| --- | --- |
| Over the 50 MB limit | Remove media or use [compression](/guide/size-and-compression). |
| Save fails with a connection error | Check your connection and try again. Your edits stay on your device. |
| Cover image did not change | Pick the cover again, then press **Save**. |

## Navigation

On phones, use the on-screen Back button rather than the browser's Back button. It is more reliable.

## Still stuck?

Turn on **Developer mode** in Profile, repeat the problem, then use **Save all logs** and share the file with the **Requests** page.
