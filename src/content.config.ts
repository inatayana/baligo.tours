import { defineCollection, z } from 'astro:content';
// Import attribute required for JSON imports under tsc moduleResolution NodeNext.
import categories from './content/categories.json' with { type: 'json' };

// AD-10 approved category slugs — single source of truth: src/content/categories.json
// ('Workshops & Classes' keeps internal slug 'crafted'; 'nature' is a proposed theme, not a category).
const ALLOWED_CATEGORIES = categories.categories.map((c) => c.slug) as [string, ...string[]];

const TourSchema = z.object({
  title: z.string().min(1),
  // Optional frontmatter slug — when present it MUST match the filename-derived slug,
  // otherwise the built URL (filename) and the authored slug silently drift apart.
  // Enforced in src/pages/tours/[slug].astro getStaticPaths.
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase kebab-case')
    .optional(),
  location: z.string(),
  duration: z.string(),
  price: z.string(),
  category: z.enum(ALLOWED_CATEGORIES),
  featured: z.boolean().default(false),
  highlights: z.array(z.string()).default([]),
  includes: z.array(z.string()).default([]),
  excludes: z.array(z.string()).default([]),
  itinerary: z.array(z.object({ time: z.string(), activity: z.string() })).default([]),
  group_size: z.string().default(''),
  difficulty: z.string().default(''),
  images: z.array(z.string()).default([]),
});

export const collections = {
  tours: defineCollection({
    schema: TourSchema,
  }),
};
