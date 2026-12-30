import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { chapters } from './chapters.js';

export const collections = {
  terms: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/terms' }),
    schema: z.object({
      name: z.string(), chapter: z.enum(Object.keys(chapters)), cost: z.enum(['Low', 'Medium', 'High', 'Saves time']),
      sees: z.string(), before: z.string(), after: z.string(),
    }),
  }),
  styles: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/styles' }), schema: z.object({ name: z.string(), what: z.string() }) }),
  guide: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/guide' }), schema: z.object({ title: z.string(), line: z.string() }) }),
};
