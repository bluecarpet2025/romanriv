"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { browseMedia, PHOTO_SORT_OPTIONS, type MediaSort } from "@/lib/media-browsing";
import { changeMediaCounter } from "@/lib/media-counters";
import { carCaption, dishCaption, photoDate } from "@/lib/photo-display";
import { useMediaLike } from "@/components/useMediaCounters";
import MediaToolbar from "@/components/MediaToolbar";
import ImageViewer from "@/components/ImageViewer";
import styles from "./PhotoCollection.module.css";

export type PhotoMediaItem = {
  id: string | number;
  title: string;
  subtitle?: string;
  imageUrl: string;
  tags: string[];
  likes: number;
  views: number;
  timestamp?: string | null;
};

const batch = 24;

function PhotoCard({ item, caption, onOpen, onLike }: {
  item: PhotoMediaItem;
  caption: string;
  onOpen: () => void;
  onLike: (count: number) => void;
}) {
  const [failed, setFailed] = useState(false);
  const { likes, liked, loading, toggle, hydrated } = useMediaLike("photo", String(item.id), item.likes, onLike);
  return (
    <article>
      <button className={styles.photo} type="button" aria-haspopup="dialog"
        aria-label={`View image: ${caption}`} onClick={onOpen} disabled={!item.imageUrl}>
        {failed || !item.imageUrl ? "Image unavailable" : (
          <Image src={item.imageUrl} alt={caption} fill onError={() => setFailed(true)}
            sizes="(max-width: 580px) 92vw, (max-width: 940px) 45vw, (max-width: 1540px) 30vw, 464px" />
        )}
      </button>
      <div className={styles.info}>
        <div>
          <h3>{caption}</h3>
          <span>{[photoDate(item.timestamp), item.views + (item.views === 1 ? " view" : " views")].filter(Boolean).join(" · ")}</span>
        </div>
        <button type="button" aria-pressed={liked} disabled={loading || !hydrated}
          aria-label={`${liked ? "Unlike" : "Like"} ${caption}, ${likes} likes`} onClick={toggle}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21 3.5 12.4C-2 6.6 6.5-1 12 5.6 17.5-1 26 6.6 20.5 12.4Z" />
          </svg>
          {likes}
        </button>
      </div>
    </article>
  );
}

export default function PhotoMediaGrid({ items, category }: { items: PhotoMediaItem[]; category: "food" | "car" }) {
  const isCar = category === "car";
  const caption = isCar ? carCaption : dishCaption;
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<MediaSort>("newest");
  const [limit, setLimit] = useState(batch);
  const [selected, setSelected] = useState<number | null>(null);
  const [counts, setCounts] = useState<Record<string, { likes?: number; views?: number }>>({});
  const [ordering, setOrdering] = useState<typeof counts>({});

  // Snapshot counts at sort time so a view cannot move a photo during navigation.
  const results = useMemo(() => browseMedia(items, { search, sort }, item => ({
    ...item, ...ordering[item.id], title: caption(item), imagePath: item.title, description: item.subtitle,
  })).visibleItems, [items, search, sort, ordering, caption]);
  const current = selected === null ? null : results[selected];

  function open(index: number) {
    const item = results[index];
    if (!item || index === selected) return;
    setSelected(index);
    const id = String(item.id);
    void changeMediaCounter("photo", "view", id).then(views => {
      setCounts(prev => ({ ...prev, [id]: { ...prev[id], views: Math.max(prev[id]?.views ?? item.views, views) } }));
    }).catch(error => console.warn("Could not record image view", error));
  }

  function step(delta: number) {
    if (selected !== null && delta) open((selected + delta + results.length) % results.length);
  }

  return (
    <section aria-label={isCar ? "Garage" : "Recent dishes"} className={styles.collection}>
      <MediaToolbar className={styles.tools} search={search}
        onSearchChange={value => { setSearch(value); setLimit(batch); }}
        searchPlaceholder={isCar ? "Make, model, year, or tags" : "Title, description, or tags"} sort={sort}
        onSortChange={value => { setOrdering(counts); setSort(value); setLimit(batch); }}
        sortOptions={PHOTO_SORT_OPTIONS} visibleCount={results.length} totalCount={items.length}
        noun="photos" onReset={() => { setSearch(""); setSort("newest"); setLimit(batch); }} />
      {!results.length && <p role="status">{items.length ? "No photos match. Try another search or reset the filters." : isCar ? "No car photos yet. Check back for the next drive." : "No food photos yet. Check back for the next meal."}</p>}
      <div className={styles.grid}>
        {results.slice(0, limit).map((item, index) => (
          <PhotoCard caption={caption(item)} key={item.id} item={{ ...item, ...counts[item.id] }} onOpen={() => open(index)}
            onLike={likes => setCounts(prev => ({ ...prev, [item.id]: { ...prev[item.id], likes } }))} />
        ))}
      </div>
      {results.length > limit && <button className={styles.more} type="button"
        onClick={() => setLimit(limit + batch)}>Show {Math.min(batch, results.length - limit)} more ↓</button>}
      {current && selected !== null && (
        <ImageViewer src={current.imageUrl} alt={caption(current)} onStep={step}
          onClose={() => setSelected(null)} className={styles.viewer}>
          <div className={styles.details}>
            <div aria-live="polite">
              <h2>{caption(current)}</h2>
              <span>{[photoDate(current.timestamp), current.title !== caption(current) && current.title].filter(Boolean).join(" · ")}</span>
              {current.subtitle && <p>{current.subtitle}</p>}
              <p>{current.tags.length ? current.tags.join(" · ") : "No tags yet"}</p>
            </div>
            <div className={styles.controls}>
              <button type="button" aria-label="Previous photo" disabled={results.length < 2} onClick={() => step(-1)}>←</button>
              {selected + 1} / {results.length}
              <button type="button" aria-label="Next photo" disabled={results.length < 2} onClick={() => step(1)}>→</button>
            </div>
          </div>
        </ImageViewer>
      )}
    </section>
  );
}
