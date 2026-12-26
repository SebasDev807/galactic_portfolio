import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos del portfolio, escritos en Markdown en `src/content/projects/`.
 *
 * `cover` es una ruta relativa al Markdown y cada `file` de `downloads`, un archivo de `public/`.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      url: z.url().optional(),
      cover: image(),
      coverAlt: z.string(),
      repository: z.url().optional(),
      downloads: z
        .array(
          z.object({
            file: z.string().startsWith('/'),
            platform: z.enum(['Windows', 'Linux']),
            size: z.string(),
          }),
        )
        .default([]),
      featured: z.boolean().default(false),
    }),
});

/**
 * Artículos del blog, escritos en Markdown en `src/content/blog/`.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * Testimonios, escritos en Markdown en `src/content/testimonials/`.
 * El cuerpo del archivo contiene la cita.
 */
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    company: z.string().optional(),
  }),
});

export const collections = { projects, blog, testimonials };
