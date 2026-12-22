import { defineCollection } from 'astro:content';

export const collections = {
  tours: defineCollection({
    // Content schema defined by frontmatter in tour markdown files
  }),
};