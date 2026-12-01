import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  title: 'Castletool Web Docs',
  description: 'Documentation for Castletool Web, Castletool in your browser.',
  lang: 'en-US',

  // Source lives in src/, the built site goes to docs/ (served by GitHub Pages).
  srcDir: 'src',
  outDir: 'docs',
  // https://castletool.github.io/docs/
  base: '/docs/',

  appearance: 'force-dark',
  lastUpdated: true,
  cleanUrls: true,

  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/docs/favicon.svg' }]],

  vite: { plugins: [tailwindcss()] },

  themeConfig: {
    nav: [
      { text: 'Getting started', link: '/getting-started/', activeMatch: '/getting-started/' },
      { text: 'Guide', link: '/guide/decks-and-cards', activeMatch: '/guide/' },
      { text: 'Reference', link: '/reference/browser-notes', activeMatch: '/reference/' },
      { text: 'Contributing', link: '/contributing' },
    ],

    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Overview', link: '/getting-started/' },
          { text: 'Signing in', link: '/getting-started/signing-in' },
        ],
      },
      {
        text: 'Guide',
        items: [
          { text: 'Decks and cards', link: '/guide/decks-and-cards' },
          { text: 'Blueprints', link: '/guide/blueprints' },
          { text: 'Images and animations', link: '/guide/images' },
          { text: 'Music and MIDI', link: '/guide/music' },
          { text: 'Audio', link: '/guide/audio' },
          { text: 'Saving to Castle', link: '/guide/saving' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Browser notes', link: '/reference/browser-notes' },
          { text: 'FAQ', link: '/reference/faq' },
        ],
      },
      {
        text: 'Contributing',
        items: [{ text: 'How to add docs', link: '/contributing' }],
      },
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/castletool/docs' }],

    search: { provider: 'local' },

    editLink: {
      pattern: 'https://github.com/castletool/docs/edit/main/src/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Unofficial project. Not affiliated with Castle or Montarey\u2019s Coast, Inc.',
      copyright: 'MIT License',
    },
  },
})
