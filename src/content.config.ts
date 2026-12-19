import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    company: z.string().optional(),
    period: z.string().optional(),
    summary: z.string(),
    highlights: z.array(z.string()),
    result: z.string().optional(),
    stack: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { projects };
