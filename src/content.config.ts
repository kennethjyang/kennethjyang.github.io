import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const mediaItemSchema = z.object({
  kind: z.enum(["photo", "video"]),
  url: z.url().refine((url) => url.startsWith("https://")),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  filename: z.string().optional(),
  capturedAt: z.iso.datetime().optional(),
  cameraBody: z.string().optional(),
  lens: z.string().optional(),
  focalLengthMm: z.number().positive().optional(),
  iso: z.number().int().positive().optional(),
  aperture: z.number().positive().optional(),
  shutter: z.string().optional(),
});

const collectionSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  purchaseLink: z
    .url()
    .refine((url) => url.startsWith("https://"))
    .optional(),
  media: z.array(mediaItemSchema).min(1),
});

const photoshootSchema = z.object({
  name: z.string().min(1),
  eventDate: z.iso.date(),
  tags: z.array(z.string().min(1)).min(1),
  thumbnail: z.object({
    collection: z.number().int().nonnegative(),
    media: z.number().int().nonnegative(),
    focus: z.object({
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
    }),
  }),
  collections: z.array(collectionSchema).min(1),
});

export const collections = {
  photography: defineCollection({
    loader: glob({ pattern: "**/*.json", base: "./src/content/photography" }),
    schema: photoshootSchema,
  }),
};
