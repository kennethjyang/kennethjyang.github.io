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
