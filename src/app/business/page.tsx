import shared from "@/components/PhotoCollection.module.css";
import CodePreview from "../CodePreview";
import styles from "./page.module.css";

export const metadata = { title: "Projects | romanriv.com" };

const projects = [
  {
    title: "Blackjack Game Dev",
    summary: "A single-player blackjack game I'm building in Godot.",
    notes: "I have a playable tournament now. I'm working on how the other players bet and how the controls feel. I've already spent more time thinking about where to put the buttons than I expected.",
    icon: "M8 5h12v17H8zM5 18 2 3l12-2 .4 2M14 9l3 4-3 4-3-4z",
  },
  {
    title: "Etsy",
    summary: "I make menu templates and spreadsheets for small food businesses.",
    notes: "Lately I've been working on tools for home bakers. One helps figure out what to charge for an order. Another keeps track of deposits, balances and how much the baker actually made.",
    icon: "M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 14v7h14v-7M10 21v-5h4v5",
  },
  {
    title: "Amazon KDP",
    summary: "I design and publish guided journals and practical logbooks.",
    notes: "Two of my recent projects were a journal based on a Bible verse and a vehicle maintenance log. They have very little in common, but I spent a lot of time on the same question for both. What would I actually write on this page?",
    icon: "M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  },
  {
    title: "Kiori Solutions",
    summary: "I'm simplifying Kiori into a desktop app that works offline.",
    notes: "I originally built Kiori as a web app for small food businesses. Now I'm going back through it and deciding what to keep. Figuring out what a recipe costs and what to charge for it is a good place to start.",
    icon: "M3 19h18M4 16a8 8 0 0 1 16 0H4ZM12 8V5m-2 0h4",
  },
  {
    title: "Business & Stock Research",
    summary: "I use AI to help me research businesses for sale and stocks I follow.",
    notes: "With a business, I want to know how much of it depends on the owner being there every day. With stocks, I want to know what's changed since I last looked. AI helps me sort through the reading and find what I need to check.",
    icon: "M16 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM14 15l7 7M6 11l2-2 2 2 3-4",
  },
  {
    title: "Personal Command Center",
    summary: "PCC is the dashboard I built to keep track of all of this.",
    notes: "I got tired of opening a bunch of different apps just to see what changed. I'm bringing my projects, research and finances together in one place so I can see what needs my attention.",
    icon: "M3 3h7v10H3zM14 3h7v6h-7zM3 17h7v4H3zM14 13h7v8h-7z",
  },
  {
    title: "Selsia",
    summary: "I'm writing a series of connected stories set in a fantasy world of my own.",
    notes: "I put Selsia aside for a while. Now I'm back to figuring out things like what happens to the rest of the garden if someone uses magic to grow a single piece of fruit. Yes, it matters.",
    icon: "M15 3a9 9 0 1 0 6 14A10 10 0 0 1 15 3ZM19 3v6m-3-3h6M5 3v4M3 5h4",
  },
];

export default function ProjectsPage() {
  return (
    <div className={shared.gallery}>
      <header className={shared.intro}>
        <div>
          <span className={shared.kicker}>04 &nbsp; / &nbsp; Work in progress</span>
          <h1>Projects</h1>
          <p>
            This is what I&apos;m working on when I&apos;m supposed to be
            catching up on all that anime and learning Japanese.
          </p>
        </div>
        <div aria-hidden="true" className={styles.banner}><CodePreview /></div>
      </header>
      <div className={shared.collection}>
        {projects.map(({ title, summary, notes, icon }) => (
          <details className={styles.entry} key={title}>
            <summary>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon} /></svg>
              <h2>{title}</h2>
              <span>{summary}</span>
              <span aria-hidden="true" className={styles.toggle} />
            </summary>
            <p className={styles.notes}>{notes}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
