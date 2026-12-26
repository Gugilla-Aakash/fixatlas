import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const source = z.object({
  label: z.string(),
  url: z.string().url(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(165, 'Meta description should stay concise for search results'),
    // Direct answer rendered at the top of the article, before any illustration.
    summary: z.string().max(450).optional(),
    category: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    platform: z.string().optional(),
    guideImage: z.string().optional(),
    guideImageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // Used only while an article is an unpublished draft: what must be
    // verified against an authoritative source before it can be published.
    reviewChecklist: z.array(z.string()).default([]),
  }),
});

export const collections = { guides };
