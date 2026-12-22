import Image from "next/image";
import PhotoMediaGrid, { type PhotoMediaItem } from "@/components/PhotoMediaGrid";
import styles from "@/components/PhotoCollection.module.css";
import cars from "./cars.module.css";

export default function CarsCollection({ items, unavailable = false }: {
  items: PhotoMediaItem[];
  unavailable?: boolean;
}) {
  return (
    <div className={`${styles.gallery} ${cars.garage}`}>
      <header className={styles.intro}>
        <div>
          <span className={styles.kicker}>02 &nbsp; / &nbsp; On the road</span>
          <h1>Cars</h1>
          <p>
            I like cars that make driving feel like a hobby, not a chore. This
            page starts with my current Blue Flame 2024 GR Corolla Circuit Edition,
            and eventually becomes a timeline of the cars I&apos;ve owned and/or modified.
          </p>
        </div>
        <figure className={cars.feature}>
          <Image src="/cars/blue-flame.webp" alt="My Blue Flame GR Corolla seen from the front and side"
            width={1600} height={640} sizes="(max-width: 800px) 92vw, (max-width: 1540px) 54vw, 820px" preload />
          <figcaption>
            <span>Cachetona <span lang="ja">カチェトナ</span></span>
            <span>2024 GR Corolla Circuit Edition</span>
          </figcaption>
        </figure>
      </header>
      {unavailable ? <p role="status">The photos couldn&apos;t load. Please refresh to try again.</p>
        : <PhotoMediaGrid category="car" items={items} />}
    </div>
  );
}
