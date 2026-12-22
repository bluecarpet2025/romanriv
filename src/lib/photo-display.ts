import type { PhotoMediaItem } from "@/components/PhotoMediaGrid";

const cameraName = /^(?:(?:img|dsc|pxl|mvimg|image)[-_ ]?)?\d{4,}(?:[-_ .]\d+)*(?:[-_ ]?(?:hdr|edited)\d*)?(?:\.(?:jpe?g|png|webp|heic))?$/i;

export function dishCaption(item: Pick<PhotoMediaItem, "title" | "tags">) {
  const title = item.title?.trim();
  if (title && !cameraName.test(title)) return title;
  const tags = item.tags.map(tag => tag.trim()).filter(Boolean);
  const label = [...new Set(tags)].slice(0, 3).join(", ");
  return label ? label[0].toUpperCase() + label.slice(1) : "From the kitchen";
}

const vehicleTerms: Record<string, string> = {
  "gr corolla": "GR Corolla", "type r": "Type R",
  "nismo": "NISMO", "se": "SE", "si": "Si", "gr": "GR",
};

export function carCaption(item: Pick<PhotoMediaItem, "title" | "tags">) {
  const title = item.title?.trim();
  if (title && !cameraName.test(title)) return title;

  const tags = [...new Set(item.tags.map(tag => tag.trim()).filter(Boolean))];
  const year = tags.find(tag => /^(19|20)\d{2}$/.test(tag));
  // Older Civic photos put the engine code before the model in the tags.
  const engine = tags.find(tag => /^b16a$/i.test(tag));
  const names = tags.filter(tag => tag !== year && tag !== engine).slice(0, engine ? 2 : 3).map(tag => {
    const key = tag.toLowerCase();
    return Object.hasOwn(vehicleTerms, key) ? vehicleTerms[key] : tag.replace(/\b[a-z]/g, letter => letter.toUpperCase());
  });
  if (engine) names.push(engine.toUpperCase());
  return [year, ...names].filter(Boolean).join(" ") || "Garage";
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export function photoDate(timestamp?: string | null) {
  const date = timestamp?.slice(0, 10);
  if (!date || !/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date))) return "";
  return dateFormat.format(new Date(date));
}

export function swipeStep(dx: number, dy: number) {
  return Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5 ? Math.sign(-dx) : 0;
}
