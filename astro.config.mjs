// @ts-check
import { unified } from '@astrojs/markdown-remark'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

// https://astro.build/config
export default defineConfig({
  site: 'https://yuzhangsjtu.github.io',
  integrations: [
    // Skip the /posts/research/* redirect stubs.
    sitemap({ filter: (page) => !page.includes('/posts/research/') }),
  ],
  // Timeline was merged into /posts; notes were removed.
  redirects: {
    '/timeline': '/posts',
    '/zh/timeline': '/zh/posts',
    '/notes': '/posts',
    '/zh/notes': '/zh/posts',
    // /posts/research/* → /posts/reading/* is handled by
    // src/pages/(zh/)posts/research/[slug].astro (dynamic, so not here).
  },
  // v7 defaults to 'jsx' whitespace rules, which drop the space between
  // adjacent inline elements — keep HTML-rule compression.
  compressHTML: true,
  // Opt-in only: links marked data-astro-prefetch (e.g. the post pager).
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  markdown: {
    // v7's default Sätteri processor doesn't run remark/rehype plugins —
    // keep the unified pipeline for KaTeX math.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  i18n: {
    locales: ['zh', 'en'],
    defaultLocale: 'en',
    routing: {
      // Mirrors next-intl `localePrefix: 'as-needed'` — en has no prefix, /zh/* is prefixed.
      prefixDefaultLocale: false,
    },
  },
  vite: {
    // Tailwind must consume its at-rules (@theme/@source/@custom-variant)
    // before Vite's own CSS pipeline sees them — rolldown-vite's built-in
    // postcss-import can't resolve `@import 'tailwindcss'`.
    plugins: [tailwindcss()],
  },
})
