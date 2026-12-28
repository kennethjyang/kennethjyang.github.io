import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const mediaItemSchema = z.object({
  kind: z.enum(["photo", "video"]),
  url: z.url().refine((url) => url.startsWith("https://")),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  originalWidth: z.number().int().positive().optional(),
  originalHeight: z.number().int().positive().optional(),
  filename: z.string().optional(),
  capturedAt: z.iso.datetime({ offset: true }).optional(),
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
  media: z.array(mediaItemSchema).min(1),
});

const photoshootSchema = z.object({
  name: z.string().min(1),
  eventDate: z.iso.date(),
  tags: z.array(z.enum(["Portrait", "Music", "Event", "Fashion"])),
  purchaseLink: z
    .url()
    .refine((url) => url.startsWith("https://"))
    .optional(),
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

const photography = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/photography" }),
  schema: photoshootSchema,
});

const linkSchema = z.object({
  href: z.string(),
  text: z.string(),
});

const segmentSchema = z.union([z.string(), linkSchema]);

export type Link = z.infer<typeof linkSchema>;
export type TextSegment = z.infer<typeof segmentSchema>;

const cvWorkEntrySchema = z.object({
  title: z.string(),
  start: z.string(),
  end: z.string(),
  group: z.array(segmentSchema).optional(),
  location: z.string(),
  adviser: z.string().optional(),
  description: z.array(segmentSchema),
});

const cvEducationEntrySchema = z.object({
  institution: z.string(),
  location: z.string().optional(),
  program: z.string(),
  details: z.array(z.string()),
});

const cvPublicationSchema = z.object({
  title: z.string(),
  venue: z.string(),
  citation: z.array(segmentSchema),
  extra: z.array(segmentSchema).optional(),
});

const datedEntrySchema = z.object({
  title: z.array(segmentSchema),
  sub: z.array(segmentSchema).optional(),
  date: z.string(),
});

const contactsSchema = z.object({
  kind: z.literal("contacts"),
  entries: z.array(linkSchema),
});

const cvSummarySchema = z.object({
  kind: z.literal("summary"),
  text: z.string(),
});

const cv = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/cv" }),
  schema: z.discriminatedUnion("kind", [
    cvSummarySchema,
    contactsSchema,
    z.object({ kind: z.literal("work"), entries: z.array(cvWorkEntrySchema) }),
    z.object({
      kind: z.literal("education"),
      entries: z.array(cvEducationEntrySchema),
    }),
    z.object({
      kind: z.literal("publications"),
      entries: z.array(cvPublicationSchema),
    }),
    z.object({
      kind: z.literal("conferences"),
      entries: z.array(datedEntrySchema),
    }),
    z.object({
      kind: z.literal("fellowships"),
      entries: z.array(datedEntrySchema),
    }),
    z.object({ kind: z.literal("awards"), entries: z.array(datedEntrySchema) }),
  ]),
});

const resumeEducationEntrySchema = z.object({
  institution: linkSchema,
  date: z.string(),
  lines: z.array(z.string()),
});

const resumePublicationSchema = z.object({
  title: z.string(),
  citation: z.array(segmentSchema),
});

const resumeWorkEntrySchema = z.object({
  title: z.string(),
  adviser: z.string(),
  start: z.string(),
  end: z.string(),
  bullets: z.array(
    z.object({
      segments: z.array(segmentSchema),
      tags: z.array(z.string()),
    }),
  ),
});

const fellowshipAwardRowSchema = z.object({
  date: z.string(),
  text: z.array(segmentSchema),
});

const achievementSchema = z.object({
  segments: z.array(segmentSchema),
  tags: z.array(z.string()),
});

const resume = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/resume" }),
  schema: z.discriminatedUnion("kind", [
    contactsSchema,
    z.object({
      kind: z.literal("education"),
      entries: z.array(resumeEducationEntrySchema),
    }),
    z.object({
      kind: z.literal("publications"),
      entries: z.array(resumePublicationSchema),
    }),
    z.object({
      kind: z.literal("recent-work"),
      entries: z.array(resumeWorkEntrySchema),
    }),
    z.object({
      kind: z.literal("fellowships-awards"),
      entries: z.array(fellowshipAwardRowSchema),
    }),
    z.object({
      kind: z.literal("achievements"),
      entries: z.array(achievementSchema),
    }),
  ]),
});

export type WorkEntry = z.infer<typeof cvWorkEntrySchema>;
export type EducationEntry = z.infer<typeof cvEducationEntrySchema>;
export type CvPublication = z.infer<typeof cvPublicationSchema>;
export type ResumePublication = z.infer<typeof resumePublicationSchema>;
export type Publication = CvPublication | ResumePublication;
export type DatedEntry = z.infer<typeof datedEntrySchema>;
export type ResumeEducationEntry = z.infer<typeof resumeEducationEntrySchema>;
export type ResumeWorkEntry = z.infer<typeof resumeWorkEntrySchema>;
export type FellowshipAwardRow = z.infer<typeof fellowshipAwardRowSchema>;
export type Achievement = z.infer<typeof achievementSchema>;

export const collections = { photography, cv, resume };
