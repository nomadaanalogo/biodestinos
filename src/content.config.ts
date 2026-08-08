import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const destinations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/destinations" }),
  schema: z.object({
    region: z.enum(["pacifico", "amazonas", "caribe"]),
    title: z.string(),
    location: z.string(),
    teaser: z.string(),
    order: z.number().default(0),
    heroPlaceholderLabel: z.string(),
    ctaType: z.enum(["detail", "whatsapp-waitlist"]),
    whatsappMessage: z.string().optional(),
    featuredOnHome: z.boolean().default(false),

    // Solo presentes cuando ctaType === "detail"
    subtitle: z.string().optional(),
    duration: z.string().optional(),
    availability: z.string().optional(),
    intro: z.string().optional(),
    sections: z
      .array(
        z.object({
          title: z.string(),
          body: z.string(),
          placeholderLabel: z.string(),
        }),
      )
      .optional(),
    itinerary: z
      .array(
        z.object({
          day: z.string(),
          title: z.string(),
          body: z.string(),
        }),
      )
      .optional(),
    suitableFor: z.array(z.string()).optional(),
    notSuitableFor: z.array(z.string()).optional(),
    included: z.array(z.string()).optional(),
    notIncluded: z.array(z.string()).optional(),
    pricing: z
      .array(
        z.object({
          name: z.string().optional(),
          duration: z.string().optional(),
          price: z.string(),
          priceNote: z.string().optional(),
          highlights: z.array(z.string()),
        }),
      )
      .optional(),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        }),
      )
      .optional(),
  }),
});

export const collections = { destinations };
