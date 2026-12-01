import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolioCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/portfolio" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    order: z.number().default(99),
    github: z.string().url().optional(),
    tags: z.array(z.string()),
    summary: z.string(),
  }),
});

const homelabDocsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/homelab-docs" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.string().default("Architecture & Config"),
    tags: z.array(z.string()),
    summary: z.string(),
  }),
});

export const collections = {
  homelab_docs: homelabDocsCollection,
};
