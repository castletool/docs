---
title: How to add docs
---

# How to add docs

Every page is a Markdown file in `src/`. The file path is the URL.

## Add a page

1. Create a file under `src/`, for example `src/guide/shortcuts.md`.
2. Start it with a title:

   ```md
   ---
   title: Keyboard shortcuts
   ---

   # Keyboard shortcuts

   Write your docs here.
   ```

3. Add it to the sidebar in `.vitepress/config.ts`:

   ```ts
   { text: 'Keyboard shortcuts', link: '/guide/shortcuts' }
   ```

4. Preview with `npm run dev`, then rebuild with `npm run build` before you commit.

| File | URL |
| --- | --- |
| `src/guide/shortcuts.md` | `/docs/guide/shortcuts` |
| `src/guide/index.md` | `/docs/guide/` |

## Add a section

Add a new group to `sidebar` in `.vitepress/config.ts`, and a link in `nav` if it deserves a top-level entry. Put its pages in a new folder under `src/`.

## Useful Markdown

Callouts:

```md
::: tip
Helpful hint.
:::

::: warning
Something to watch out for.
:::
```

Images: put files in `src/public/` and reference them with the base path, for example `![Deck list](/docs/images/decks.png)`.

A screenshot placeholder, until you have a real one:

```md
<Screenshot caption="The deck list." />
```

## Add a component

Create a Vue component in `.vitepress/theme/components/`, register it in `.vitepress/theme/index.ts`, and use it in any page. Style it with Tailwind utility classes. Preflight is disabled, so give borders an explicit style (for example `border border-dashed`).

## Change the accent color

Edit `--ct-accent-h` (the hue) in `.vitepress/theme/style.css`.

::: warning
The built site in `docs/` is what GitHub Pages serves. Always run `npm run build` and commit `docs/` together with your changes.
:::
