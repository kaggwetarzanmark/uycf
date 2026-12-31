import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    text: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    draft: z.boolean().default(true),
    sample: z.boolean().default(false)
  })
});

export const collections = { blog };
