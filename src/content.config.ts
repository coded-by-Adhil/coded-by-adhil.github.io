import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    period: z.string(),
    role: z.string(),
    tags: z.array(z.string()),
    result: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean(),
    order: z.number(),
    summary: z.string(),
    diagram: z.array(z.string()).optional(),
  }),
});

export const collections = { projects };
