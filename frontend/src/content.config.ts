import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const actividades = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/actividades" }),
  schema: z.object({
    title: z.string(),
    published: z.boolean().default(true),
    date: z.coerce.date(),
    category: z.string().default("Actividad"),
    dateLabel: z.string().optional(),
    location: z.string().default("Los Vilos, Región de Coquimbo"),
    summary: z.string(),
    highlightQuote: z.string().optional(),
    afterHighlight: z.string().optional(),
    closingQuote: z.string().optional(),
    images: z
      .union([z.array(z.string()), z.string()])
      .optional()
      .transform((val) => {
        if (!val) return [];
        return Array.isArray(val) ? val.filter(Boolean) : [val].filter(Boolean);
      }),
  }),
});

export const collections = { actividades };
