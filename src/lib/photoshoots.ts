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

export const CAMERA_BODY_NAMES: Record<string, string> = {
  "ILCE-7RM5": "Sony α7R V",
  "ILCE-7CR": "Sony α7CR",
  "X2D II 100C": "Hasselblad X2D II 100C",
  X100V: "Fujifilm X100V",
  "GFX100 II": "Fujifilm GFX100 II",
  GFX100S: "Fujifilm GFX100S",
  "GFX100S II": "Fujifilm GFX100S II",
  "Canon EOS R5m2": "Canon EOS R5 Mark II",
  "NIKON D40": "Nikon D40",
  "Hasselblad H6D-100c": "Hasselblad H6D-100c",
};

const CAPTION_ICONS = {
  photo:
    '<rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="M21 15l-5-5L5 21" />',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" />',
  resolution:
    '<path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" />',
  aperture:
    '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /><path d="M12 2v7M20.5 7l-6.1 3.5M20.5 17l-6.1-3.5M12 22v-7M3.5 17l6.1-3.5M3.5 7l6.1 3.5" />',
  shutter: '<path d="M4 19a8 8 0 0 1 16 0" /><path d="M2 19h20" />',
  iso: '<rect x="2" y="4" width="20" height="16" rx="2" /><circle cx="7.5" cy="9" r="1.5" /><circle cx="16.5" cy="9" r="1.5" /><circle cx="7.5" cy="15" r="1.5" /><circle cx="16.5" cy="15" r="1.5" />',
  camera:
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3.5" />',
  lens: '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
  focal:
    '<path d="M5 4v16M19 4v16M5 12h14" /><path d="M8 9 5 12l3 3M16 9l3 3-3 3" />',
};

const CAPTION_SEPARATOR =
  '<svg class="caption-separator" aria-hidden="true" viewBox="0 0 12 12"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor" stroke="none" /></svg>';

function captionItem(icon: keyof typeof CAPTION_ICONS, text: string): string {
  return `<span class="caption-item"><svg class="caption-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${CAPTION_ICONS[icon]}</svg><span>${escapePlainText(text)}</span></span>`;
}

export function mediaCaption(item: MediaItem): string {
  const slots: (string | null)[] = [
    item.filename ? captionItem("photo", item.filename) : null,
    item.capturedAt
      ? captionItem(
          "calendar",
          new Date(item.capturedAt).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "medium",
          }),
        )
      : null,
    item.originalWidth !== undefined && item.originalHeight !== undefined
      ? captionItem(
          "resolution",
          `${item.originalWidth}×${item.originalHeight}`,
        )
      : null,
    item.aperture !== undefined
      ? captionItem("aperture", `ƒ/${item.aperture}`)
      : null,
    item.shutter ? captionItem("shutter", item.shutter) : null,
    item.iso !== undefined ? captionItem("iso", `ISO ${item.iso}`) : null,
    item.cameraBody
      ? captionItem(
          "camera",
          CAMERA_BODY_NAMES[item.cameraBody] ?? item.cameraBody,
        )
      : null,
    item.lens ? captionItem("lens", item.lens) : null,
    item.focalLengthMm !== undefined
      ? captionItem("focal", `${item.focalLengthMm}mm`)
      : null,
  ];
  const lineItems = slots.filter((slot): slot is string => slot !== null);
  if (lineItems.length === 0) return "";
  const grid = slots
    .map((slot) => `<div class="caption-cell">${slot ?? ""}</div>`)
    .join("");
  return `<div class="media-caption"><div class="caption-grid">${grid}</div><div class="caption-line">${lineItems.join(CAPTION_SEPARATOR)}</div></div>`;
}
