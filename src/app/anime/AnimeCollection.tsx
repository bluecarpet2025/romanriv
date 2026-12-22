import Image from "next/image";
import type { AnimeRow } from "@/lib/anime-management";
import AnimeMediaBrowser from "@/components/AnimeMediaBrowser";
import styles from "@/components/PhotoCollection.module.css";
import anime from "@/components/Anime.module.css";

export default function AnimeCollection({ rows, unavailable = false }: {
  rows: AnimeRow[];
  unavailable?: boolean;
}) {
  return (
    <div className={styles.gallery}>
      <header className={`${styles.intro} ${anime.intro}`}>
        <div>
          <span className={styles.kicker}>03 &nbsp; / &nbsp; The watchlist</span>
          <h1>Anime</h1>
          <p>
            An ongoing log of the anime I&apos;m watching, have finished, or plan
            to watch. It started as an Excel sheet and now lives here so I can
            keep it updated from anywhere.
          </p>
        </div>
        <div className={`${styles.banner} ${anime.banner}`}>
          <Image src="/home/eyes.webp" alt="" fill unoptimized />
        </div>
      </header>
      {unavailable ? <p role="status">The watchlist couldn&apos;t load. Please refresh to try again.</p>
        : <AnimeMediaBrowser rows={rows} />}
    </div>
  );
}
