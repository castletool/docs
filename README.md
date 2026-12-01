# Castletool Docs

[![VitePress](https://img.shields.io/badge/VitePress-5C73E7?style=flat&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue](https://img.shields.io/badge/Vue-4FC08D?style=flat&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![MIT License](https://img.shields.io/github/license/castletool/docs?style=flat&label=License&logo=opensourceinitiative&logoColor=white)](./LICENSE)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**The Castletool Web manual.** Documentation for [Castletool Web](https://github.com/MGoosePlayZ/castletool-web), a web port of the Castletool CLI.

Learn how to sign in with your Castle account, clone decks, add images, animations, video, SVGs, fonts, MIDI, and audio to blueprints, and save your card back to Castle.

> [!NOTE]
> This is an unofficial project. It isn't affiliated with, endorsed by, or sponsored by Castle or Montarey's Coast, Inc.

## Features

- **Searchable:** Built-in local search across every page.
- **Dark theme:** A single dark theme with a vibrant accent color.
- **Easy to extend:** Plain Markdown pages, with Vue components and Tailwind CSS when you need more.
- **Static output:** The built site is committed to `docs/` and served by GitHub Pages.

## Development

```sh
npm install
npm run dev      # start the VitePress development server
npm run build    # build the site into docs/
npm run preview  # preview the built site
```

The site uses VitePress, Vue, Vite, and Tailwind CSS.

- `src` contains the documentation pages (Markdown).
- `src/public` contains static files such as the favicon.
- `.vitepress/config.ts` contains the site config, navigation, and sidebar.
- `.vitepress/theme` contains the theme styles and custom Vue components.
- `docs` contains the built site. Don't edit it by hand.

## Adding documentation

1. Create a Markdown file in `src/`, for example `src/guide/shortcuts.md`. The path is the URL.
2. Add a `title` in the frontmatter and write your content.
3. Add the page to `sidebar` in `.vitepress/config.ts`.
4. Run `npm run build` and commit `docs/` with your changes.

See [How to add docs](src/contributing.md) for the details.

## Deployment

GitHub Pages serves the site from the `docs` folder on `main`. The site is published at `https://castletool.github.io/docs/`, so `base` in `.vitepress/config.ts` is `/docs/`. If you move to a custom domain, set `base` to `/`.
