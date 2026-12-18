import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    desc: z.string(),
    tags: z.array(z.string()).default([]),
    tier: z.enum(['featured', 'standard', 'archive']).default('standard'),
    course: z.string().optional(),
  }),
});

const life = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/life' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      desc: z.string(),
      tags: z.array(z.string()).default([]),
      location: z.string().optional(),
      cover: image().optional(),
    }),
});

export const collections = { notes, life };
