import CodePreview from "./CodePreview";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const sections = [
  { title: "Food", href: "/food", image: "steak" },
  { title: "Cars", href: "/cars", image: "corolla" },
  { title: "Anime", href: "/anime", image: "eyes" },
  { title: "Projects", href: "/business", image: null },
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section className={styles.intro}>
        <div>
          <h1>Hi, I&apos;m Roman.</h1>
          <p>
            This site is my personal playground. It collects the things I care
            about and spend time on: the food I cook, the cars I drive, the anime
            I watch, and the businesses I&apos;m building in the background.
          </p>
          <p>
            Think of it as a living notebook: part photo gallery, part anime log,
            part dev log for projects like <Link href="/business">Kiori Solutions</Link>.
          </p>
        </div>
        <div className={styles.landscape}>
          <Image src="/home/coast.webp" width={1902} height={827} preload
            sizes="(max-width: 800px) 92vw, (max-width: 1540px) 56vw, 860px"
            alt="A walk downhill toward a Japanese seaside town at sunset" />
          <span lang="ja">日々の記録</span>
        </div>
      </section>
      <nav aria-label="Collections" className={styles.index}>
        {sections.map(({ title, href, image }, i) => (
          <Link key={href} href={href} className={styles.row}>
            <span aria-hidden="true" className={styles.number}>0{i + 1}</span>
            {title}
            <span aria-hidden="true" className={styles.strip}>
              {image ? (
                <Image src={`/home/${image}.webp`} alt="" fill unoptimized />
              ) : <CodePreview />}
            </span>
            <svg aria-hidden="true" viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M1 12h29m-9-9 9 9-9 9" />
            </svg>
          </Link>
        ))}
      </nav>
    </div>
  );
}
