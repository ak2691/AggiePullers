/**
 * Content schemas. Every Markdown / JSON content file is validated against these at build time,
 * so a missing field or typo fails the build instead of shipping a broken page.
 * How to add content: see README.md "Adding content".
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

const image = z.object({ src: z.string(), alt: z.string() });

/** News & updates: src/content/news/*.md */
const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    cover: image.optional(),
    draft: z.boolean().default(false),
  }),
});

/** Engineering subsystem / project pages: src/content/projects/*.md */
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subsystem: z.enum([
      'powertrain',
      'chassis',
      'suspension',
      'steering',
      'braking',
      'electrical',
      'manufacturing',
      'testing',
      'other',
    ]),
    season: z.number().int(),
    summary: z.string(),
    status: z.enum(['research', 'design', 'build', 'testing', 'complete']).optional(),
    cover: image.optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

/** Competition archive, one file per year: src/content/seasons/2026.md */
const seasons = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/seasons' }),
  schema: z.object({
    year: z.number().int(),
    tractorName: z.string().optional(),
    summary: z.string(),
    /** Only VERIFIED results. Leave empty rather than guessing. */
    results: z.array(z.object({ event: z.string(), placing: z.string() })).default([]),
    cover: image.optional(),
    draft: z.boolean().default(false),
  }),
});

/** Sponsors: src/data/sponsors.json. Only confirmed sponsors with logo permission. */
const sponsors = defineCollection({
  loader: file('./src/data/sponsors.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    logo: z.string(), // path under /public, e.g. /images/sponsors/acme.svg
    url: z.url().optional(),
    tier: z.string().optional(), // only once tiers are confirmed
  }),
});

/** Officers / advisors: src/data/team.json */
const team = defineCollection({
  loader: file('./src/data/team.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    group: z.enum(['officer', 'advisor', 'lead', 'member']),
    photo: z.string().optional(),
    major: z.string().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { news, projects, seasons, sponsors, team };
