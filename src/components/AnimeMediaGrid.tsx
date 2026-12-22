"use client";

import Image from "next/image";
import { useState } from "react";
import type { AnimeRow } from "@/lib/anime-management";
import { seasonText, type AnimeCounts } from "@/lib/anime-display";
import { useMediaLike } from "./useMediaCounters";
import styles from "./Anime.module.css";

type Props = {
  rows: AnimeRow[];
  counts: AnimeCounts;
  onOpen: (row: AnimeRow) => void;
  onLike: (id: string, likes: number) => void;
};

function AnimeCard({ row, onOpen, onLike }: Pick<Props, "onOpen" | "onLike"> & { row: AnimeRow }) {
  const [failed, setFailed] = useState(false);
  const { liked, likes, toggle, loading, hydrated } = useMediaLike("anime", row.id, row.likes,
    count => onLike(row.id, count));

  return (
    <article>
      <button type="button" className={styles.poster} onClick={() => onOpen(row)}
        aria-label={`View details: ${row.title}`} aria-haspopup="dialog">
        {row.coverUrl && !failed ? (
          <Image src={row.coverUrl} alt={row.title} fill onError={() => setFailed(true)}
            sizes="(max-width: 540px) 45vw, (max-width: 760px) 30vw, (max-width: 1000px) 22vw, (max-width: 1230px) 18vw, 220px" />
        ) : <span>{failed ? "Cover unavailable" : "No cover yet"}</span>}
      </button>
      <h3>
        {row.favorite && <span role="img" aria-label="Favorite" className={styles.star}>★ </span>}
        {row.title}
      </h3>
      <div className={styles.stats}>
        <span>{seasonText(row)}</span>
        <button type="button" disabled={!hydrated || loading} aria-pressed={liked} onClick={toggle}
          aria-label={`${liked ? "Unlike" : "Like"} ${row.title}, ${likes} likes`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21 3.5 12.4C-2 6.6 6.5-1 12 5.6 17.5-1 26 6.6 20.5 12.4Z" />
          </svg>
          {likes}
        </button>
      </div>
    </article>
  );
}

export default function AnimeMediaGrid({ rows, counts, onLike, onOpen }: Props) {
  return (
    <div className={styles.grid}>
      {rows.map(row => <AnimeCard key={row.id} row={{ ...row, ...counts[row.id] }} onOpen={onOpen} onLike={onLike} />)}
    </div>
  );
}
