import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

/** All guides fit publishing in production: drafts are excluded everywhere. */
export async function getPublishedGuides(): Promise<Guide[]> {
  const all = await getCollection('guides', ({ data }) => data.draft !== true);
  return all.sort((a, b) => b.data.updatedDate.valueOf() - a.data.updatedDate.valueOf());
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function estimateReadingMinutes(body?: string): number {
  if (!body) return 3;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}

export interface CategoryInfo {
  name: string;
  slug: string;
  guides: Guide[];
}

/** Only categories that actually have published content are ever returned. */
export async function getCategoriesWithContent(): Promise<CategoryInfo[]> {
  const guides = await getPublishedGuides();
  const bySlug = new Map<string, CategoryInfo>();
  for (const guide of guides) {
    const slug = slugify(guide.data.category);
    const existing = bySlug.get(slug);
    if (existing) existing.guides.push(guide);
    else bySlug.set(slug, { name: guide.data.category, slug, guides: [guide] });
  }
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getCategory(slug: string): Promise<CategoryInfo | undefined> {
  const categories = await getCategoriesWithContent();
  return categories.find((c) => c.slug === slug);
}

/** Related guides: same category first, then shared tags. */
export function getRelatedGuides(guide: Guide, published: Guide[], count = 4): Guide[] {
  const others = published.filter((g) => g.id !== guide.id);
  const score = (g: Guide) => {
    let s = 0;
    if (g.data.category === guide.data.category) s += 3;
    s += g.data.tags.filter((t) => guide.data.tags.includes(t)).length;
    return s;
  };
  return others
    .map((g) => ({ g, s: score(g) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, count)
    .map((x) => x.g);
}

export const ROUTE_CLASS: Record<string, string> = {
  instagram: 'route-ig',
  whatsapp: 'route-wa',
  'internet-and-wi-fi': 'route-net',
  'file-formats': 'route-file',
  'free-software': 'route-sw',
  'windows-and-pc': 'route-win',
  'phones-and-battery': 'route-mob',
  'browsers-and-web': 'route-web',
};

export function routeClassFor(slugOrName: string): string {
  return ROUTE_CLASS[slugify(slugOrName)] ?? 'route-default';
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
