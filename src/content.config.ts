import { defineCollection, z } from 'astro:content';

// AD-10 approved category slugs (see content/categories.json)
const ALLOWED_CATEGORIES = [
  'tours',
  'experiences',
  'activities',
  'culinary',
  'crafted',
  'retreats',
  'mobility',
  'hospitality',
  'nature',
] as const;

const TourSchema = z.object({
  title: z.string().min(1),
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