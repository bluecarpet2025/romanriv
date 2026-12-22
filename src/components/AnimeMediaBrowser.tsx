"use client";

import { useMemo, useState } from "react";
import { displayStatus, type AnimeRow } from "@/lib/anime-management";
import { animeShelves, seasonText, shelves, type AnimeCounts } from "@/lib/anime-display";
import { ANIME_SORT_OPTIONS, type MediaSort } from "@/lib/media-browsing";
import { changeMediaCounter } from "@/lib/media-counters";
import AnimeMediaGrid from "./AnimeMediaGrid";
import MediaToolbar from "./MediaToolbar";
import ImageViewer from "./ImageViewer";
import shared from "./PhotoCollection.module.css";
import styles from "./Anime.module.css";

export default function AnimeMediaBrowser({ rows }: { rows: AnimeRow[] }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<MediaSort>("sort-order");
  const [status, setStatus] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [counts, setCounts] = useState<AnimeCounts>({});
  const [ordering, setOrdering] = useState<AnimeCounts>({});

  // Keep the viewer in the same order as the filtered shelves, even after a view.
  const { sections, ordered } = useMemo(() => animeShelves(rows,
    { search, sort, status, favoritesOnly }, ordering), [rows, search, sort, status, favoritesOnly, ordering]);
  const index = ordered.findIndex(row => row.id === selected);
  const current = ordered[index];

  function open(row: AnimeRow) {
    const { id, coverUrl, views } = row;
    if (id === selected) return;
    setSelected(id);
    if (!coverUrl) return;
    void changeMediaCounter("anime", "view", id).then(value => {
      setCounts(prev => ({ ...prev, [id]: { ...prev[id], views: Math.max(prev[id]?.views ?? views, value) } }));
    }).catch(error => console.warn("Could not record anime view", error));
  }

  function step(delta: number) {
    if (current && ordered.length > 1) open(ordered[(index + delta + ordered.length) % ordered.length]);
  }

  return (
    <div className={shared.collection}>
      <MediaToolbar className={`${shared.tools} ${styles.filters}`} search={search} onSearchChange={setSearch}
        searchPlaceholder="Title, tags, or notes" sort={sort} sortOptions={ANIME_SORT_OPTIONS}
        onSortChange={value => { setSort(value); setOrdering(counts); }}
        filter={{ label: "Status", value: status, options: [{ value: "all", label: "All" }, ...shelves], onChange: setStatus }}
        favorites={{ value: favoritesOnly, onChange: setFavoritesOnly }}
        visibleCount={ordered.length} totalCount={rows.length} noun="titles"
        onReset={() => { setSearch(""); setSort("sort-order"); setStatus("all"); setFavoritesOnly(false); }} />
      {sections.map(section => (
        <section key={section.value} className={styles.section} aria-labelledby={`${section.value}-heading`}>
          <h2 id={`${section.value}-heading`}>{section.label} <span>{section.rows.length}</span></h2>
          <AnimeMediaGrid rows={section.rows} counts={counts} onOpen={open}
            onLike={(id, likes) => setCounts(prev => ({ ...prev, [id]: { ...prev[id], likes } }))} />
        </section>
      ))}
      {!ordered.length && <p role="status">{rows.length ? "No matches. Try a different search or reset the filters." : "The watchlist is empty."}</p>}
      {current && (
        <ImageViewer src={current.coverUrl} alt={current.title} onStep={step}
          onClose={() => setSelected(null)} className={shared.viewer}>
          <div className={shared.details}>
            <div key={current.id} aria-live="polite">
              <h2>{current.favorite && <span className={styles.star} aria-label="Favorite" role="img">★ </span>}{current.title}</h2>
              <span>{shelves.find(s => s.value === displayStatus(current))?.label ?? current.status}
                {" · "}{seasonText(current)}{" · "}{counts[current.id]?.views ?? current.views} views</span>
              {current.notes && <p className={styles.notes}>{current.notes}</p>}
              <p>{current.tags.join(" · ") || "No tags yet"}</p>
            </div>
            <div className={shared.controls}>
              <button type="button" aria-label="Previous anime" disabled={ordered.length < 2} onClick={() => step(-1)}>←</button>
              {index + 1} / {ordered.length}
              <button type="button" aria-label="Next anime" disabled={ordered.length < 2} onClick={() => step(1)}>→</button>
            </div>
          </div>
        </ImageViewer>
      )}
    </div>
  );
}
