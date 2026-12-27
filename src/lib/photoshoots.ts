import { getCollection, type CollectionEntry } from "astro:content";

export type Photoshoot = CollectionEntry<"photography">;

export function photoshootSlug(entry: Photoshoot): string {
  const slug = entry.data.name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${slug}-${entry.data.eventDate}`;
}

const eventDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function formatEventDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return eventDateFormatter.format(new Date(Date.UTC(year, month - 1, day)));
}

export function thumbnailMedia(entry: Photoshoot) {
  return entry.data.collections[entry.data.thumbnail.collection]?.media[
    entry.data.thumbnail.media
  ];
}

export async function getPhotoshoots(): Promise<Photoshoot[]> {
  const entries = await getCollection("photography");
  return entries.sort((a, b) =>
    b.data.eventDate.localeCompare(a.data.eventDate),
  );
}
