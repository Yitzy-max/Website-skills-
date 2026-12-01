// Tells Astro where the editable "data" folders live.
// Trainers: one folder per trainer -> src/sections/02-trainer-marketplace/trainers/trainer-N/profile.md
// Packages: one file per package  -> src/sections/03-packages-pricing/packages/*.md
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const trainers = defineCollection({
  loader: glob({
    base: './src/sections/02-trainer-marketplace/trainers',
    pattern: '*/profile.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      slug: z.string(),
      specialty: z.string(),
      shortCredentials: z.string(),
      portrait: image().optional(),
      trainingPhotos: z.array(image()).default([]),
      introVideo: z.string().default(''),
      yearsExperience: z.number().optional(),
      credentials: z.array(z.string()).default([]),
      specialties: z.array(z.string()).default([]),
      results: z
        .array(
          z.object({
            client: z.string(),
            summary: z.string(),
            before: image().optional(),
            after: image().optional(),
          }),
        )
        .default([]),
      reviews: z
        .array(z.object({ name: z.string(), quote: z.string(), stars: z.number().default(5) }))
        .default([]),
      packages: z.array(z.string()).default([]),
      bookingLink: z.string().default(''),
    }),
});

const packages = defineCollection({
  loader: glob({
    base: './src/sections/03-packages-pricing/packages',
    pattern: '*.md',
    generateId: ({ entry }) => entry.replace(/^\d+-/, '').replace(/\.md$/, ''),
  }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    shortDescription: z.string(),
    price: z.string(),
    priceNote: z.string().default(''),
    bestFor: z.string(),
    includes: z.array(z.string()),
    featured: z.boolean().default(false),
    action: z.enum(['book-evaluation', 'buy-now', 'book-vip']),
    buyLink: z.string().default(''),
  }),
});

export const collections = { trainers, packages };
