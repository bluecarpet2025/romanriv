import { ANIME_STATUSES, displayStatus, type AnimeRow } from "./anime-management";
import { browseMedia, type MediaSort } from "./media-browsing";

export const shelves = [
  { value: "incomplete", label: "Incomplete" },
  { value: "watching", label: "Currently watching" },
  { value: "planned", label: "Planned" },
  { value: "watched", label: "Completed" },
  ...ANIME_STATUSES.filter(s => s.value === "on-hold" || s.value === "dropped"),
];

export type AnimeCounts = Record<string, { likes?: number; views?: number }>;

export function animeShelves(rows: AnimeRow[], controls: {
  search: string; status: string; sort: MediaSort; favoritesOnly: boolean;
}, counts: AnimeCounts = {}) {
  const { visibleItems } = browseMedia(rows, controls, row => ({
    ...row, ...counts[row.id], status: displayStatus(row), description: row.notes,
  }));
  const groups = new Map<string, AnimeRow[]>();
  for (const row of visibleItems) {
    const status = displayStatus(row);
    const key = shelves.some(s => s.value === status) ? status : "other";
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }
  const sections = [...shelves, { value: "other", label: "Other" }]
    .map(section => ({ ...section, rows: groups.get(section.value) ?? [] }))
    .filter(section => section.rows.length > 0);
  return { sections, ordered: sections.flatMap(section => section.rows) };
}

export function seasonText(row: Pick<AnimeRow, "total_seasons" | "seasons_watched">) {
  const total = row.total_seasons;
  return total > 0
    ? `${row.seasons_watched} / ${total} ${total === 1 ? "season" : "seasons"}`
    : `${row.seasons_watched} watched`;
}
