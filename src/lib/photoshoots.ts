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

export type MediaItem =
  Photoshoot["data"]["collections"][number]["media"][number];

export function sortMediaByCaptureDate<T extends Pick<MediaItem, "capturedAt">>(
  media: readonly T[],
): T[] {
  return [...media].sort((a, b) => {
    if (a.capturedAt && b.capturedAt) {
      return a.capturedAt.localeCompare(b.capturedAt);
    }
    if (a.capturedAt) return -1;
    if (b.capturedAt) return 1;
    return 0;
  });
}

export function escapePlainText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function mediaCaption(item: MediaItem): string {
  const parts: string[] = [];
  if (item.filename) parts.push(item.filename);
  if (item.capturedAt) {
    parts.push(
      new Date(item.capturedAt).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "medium",
      }),
    );
  }
  if (item.cameraBody) parts.push(item.cameraBody);
  if (item.lens) parts.push(item.lens);
  if (item.focalLengthMm !== undefined) parts.push(`${item.focalLengthMm}mm`);
  if (item.aperture !== undefined) parts.push(`ƒ/${item.aperture}`);
  if (item.shutter) parts.push(item.shutter);
  if (item.iso !== undefined) parts.push(`ISO ${item.iso}`);
  if (item.originalWidth !== undefined && item.originalHeight !== undefined) {
    parts.push(`${item.originalWidth}×${item.originalHeight}`);
  }
  return parts.map(escapePlainText).join(" · ");
}
