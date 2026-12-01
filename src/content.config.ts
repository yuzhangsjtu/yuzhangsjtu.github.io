import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

// Entries live at src/content/<collection>/<locale>/<slug>.md — the id keeps
// the "<locale>/<slug>" shape, which lib/content.ts uses to split locale.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    modified: z.coerce.date().optional(),
    category: z.object({ name: z.string(), slug: z.string() }),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
    // true, or a number to order pinned posts (1 first) on /posts.
    pin: z.union([z.boolean(), z.number()]).default(false),
  }),
})

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date().optional(),
  }),
})

// One entry per project: src/content/projects/<locale>/<slug>.md.
// The body is the project intro; posts tagged with `tag` are listed below it.
// Projects with an external `url` skip the local page entirely.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    status: z.enum(['active', 'paused', 'archived']).default('active'),
    tag: z.string().optional(),
    // External home (e.g. a standalone site). When set, /projects links
    // straight there and no /projects/<slug> page is generated.
    url: z.string().url().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // Lower comes first on /projects; ties fall back to newest date.
    order: z.number().default(0),
  }),
})

export const collections = { posts, pages, projects }
