import Image from "next/image";
import PhotoMediaGrid, { type PhotoMediaItem } from "@/components/PhotoMediaGrid";
import styles from "@/components/PhotoCollection.module.css";

export default function FoodCollection({ items, unavailable = false }: {
  items: PhotoMediaItem[];
  unavailable?: boolean;
}) {
  return (
    <div className={styles.gallery}>
      <header className={styles.intro}>
        <div>
          <span className={styles.kicker}>01 &nbsp; / &nbsp; From the kitchen</span>
          <h1>Food</h1>
          <p>
            For the last few years, every time I cook something and the plate
            looks good, I take a picture. This is a log of those meals:
            post-gym dinners, weekend experiments, and whatever looked good enough
            to grab the camera.
          </p>
        </div>
        <div className={styles.banner}>
          <Image src="/home/steak.webp" alt="" fill unoptimized />
        </div>
      </header>
      {unavailable ? <p role="status">The photos couldn&apos;t load. Please refresh to try again.</p>
        : <PhotoMediaGrid category="food" items={items} />}
    </div>
  );
}
