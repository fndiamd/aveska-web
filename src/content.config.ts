import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const panduan = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/panduan' }),
  schema: z.object({ title: z.string(), description: z.string() }),
});

export const collections = { panduan };
