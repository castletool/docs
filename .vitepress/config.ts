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
      { text: 'Reference', link: '/reference/supported-files', activeMatch: '/reference/' },
      { text: 'About', link: '/about/status', activeMatch: '/about/' },
      { text: 'Contributing', link: '/contributing' },
    ],

    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Overview', link: '/getting-started/' },
          { text: 'Signing in', link: '/getting-started/signing-in' },
          { text: 'Finding your way around', link: '/getting-started/navigating' },
        ],
      },
      {
        text: 'Guide',
        items: [
          { text: 'Decks and cards', link: '/guide/decks-and-cards' },
          { text: 'Cloning a deck', link: '/guide/cloning-decks' },
          { text: 'Card settings', link: '/guide/card-settings' },
          { text: 'Blueprints', link: '/guide/blueprints' },
          { text: 'Images and animations', link: '/guide/images' },
          { text: 'Art editor', link: '/guide/art-editor' },
          { text: 'Music and MIDI', link: '/guide/music' },
          { text: 'Audio', link: '/guide/audio' },
          { text: 'Project size and compression', link: '/guide/size-and-compression' },
          { text: 'Saving to Castle', link: '/guide/saving' },
          { text: 'Profile and settings', link: '/guide/profile-and-settings' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Supported file types', link: '/reference/supported-files' },
          { text: 'Units and sizes', link: '/reference/units' },
          { text: 'Limits', link: '/reference/limits' },
          { text: 'Browser notes', link: '/reference/browser-notes' },
          { text: 'Troubleshooting', link: '/reference/troubleshooting' },
          { text: 'FAQ', link: '/reference/faq' },
        ],
      },
      {
        text: 'About',
        items: [{ text: 'Status with Castle', link: '/about/status' }],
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
