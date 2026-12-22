import { expect, it } from "vitest";
import { animeShelves, seasonText } from "@/lib/anime-display";
import type { AnimeRow } from "@/lib/anime-management";

function show(title: string, status: string, sortOrder = 0): AnimeRow {
  return { id: title, title, status, sortOrder, total_seasons: 2, seasons_watched: status === "watched" ? 2 : 1,
    coverUrl: "", notes: "", tags: [], favorite: false, likes: 0, views: 0 };
}
const controls = { search: "", status: "all", favoritesOnly: false, sort: "sort-order" as const };
const rows = [
  show("Later", "watched", 5), show("Pause", "on-hold"), show("Test", "other"),
  show("Next", "planned"), show("Stop", "dropped"), show("Now", "watching"),
  { ...show("First", "watched", 1), tags: ["cars"], notes: "Mountain passes", favorite: true },
];

it("navigates in shelf order and preserves explicit order within shelves", () => {
  const { ordered, sections } = animeShelves(rows, controls);
  expect(ordered.map(row => row.title)).toEqual(["Now", "Next", "First", "Later", "Pause", "Stop", "Test"]);
  expect(sections.map(s => s.label)).toEqual(["Currently watching", "Planned", "Completed", "On hold", "Dropped", "Other"]);
});

it("combines tags, notes, favorite and status filters without losing the original rows", () => {
  const filtered = animeShelves(rows, { ...controls, search: "CARS mountain", favoritesOnly: true, status: "watched" });
  expect(filtered.sections).toHaveLength(1);
  expect(filtered.ordered).toEqual([rows[6]]);
  expect(animeShelves(rows, { ...controls, search: "missing" }).sections).toEqual([]);
  expect(rows).toHaveLength(7);
});

it("keeps watch status independent of season progress", () => {
  const paused = { ...show("Pause", "on-hold"), seasons_watched: 2 };
  expect(animeShelves([paused], controls).sections[0].label).toBe("On hold");
  expect(seasonText(paused)).toBe("2 / 2 seasons");
  expect(seasonText({ total_seasons: 1, seasons_watched: 0 })).toBe("0 / 1 season");
});

it("reopens completed shows on release until caught up or dropped", () => {
  const released = { ...show("Returning", "watched"), total_seasons: 3 };
  expect(animeShelves([released], { ...controls, status: "watched" }).ordered).toEqual([]);
  expect(animeShelves([released], { ...controls, status: "incomplete" }).ordered).toEqual([released]);
  expect(seasonText(released)).toBe("2 / 3 seasons");
  expect(animeShelves([{ ...released, seasons_watched: 3 }], controls).sections[0].label).toBe("Completed");
  expect(animeShelves([{ ...released, status: "dropped" }], controls).sections[0].label).toBe("Dropped");
});

it("respects updated counters when sorting again", () => {
  const { ordered } = animeShelves(rows, { ...controls, status: "watched", sort: "most-liked" }, { Later: { likes: 2 } });
  expect(ordered[0].title).toBe("Later");
});
