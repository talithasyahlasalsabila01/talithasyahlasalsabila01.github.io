import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const works = defineCollection({
    loader: glob({ pattern: "*.md", base: "src/content" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        slug: z.string(),
        order: z.number(),
        category: z.enum(["kementerian", "bem", "eksternal"]),
        badge: z.string(),
        period: z.string(),
        description: z.string(),
        cover: image().optional(),
        photos: z.array(z.object({ src: image() })),
    }),
});

export const collections = { works };