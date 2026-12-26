import type { APIRoute } from 'astro';
import { getPublishedGuides, slugify } from '../lib/guides';

/** Client-side search index. Contains published guides only. */
export const GET: APIRoute = async () => {
  const guides = await getPublishedGuides();
  const index = guides.map((g) => ({
    slug: g.id,
    title: g.data.title,
    description: g.data.description,
    category: g.data.category,
    categorySlug: slugify(g.data.category),
    tags: g.data.tags,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
