"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  ["/", "Home"],
  ["/food", "Food"],
  ["/cars", "Cars"],
  ["/anime", "Anime"],
  ["/business", "Projects"],
];

export default function SiteNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const items = isAdmin ? [...links, ["/admin", "Admin"]] : links;

  return (
    <header className="top-nav">
      <nav aria-label="Main" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}>
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/rr-logo.png" width={52} height={52} alt="" />
          romanriv.com
        </Link>
        <button type="button" ref={button} aria-expanded={open} aria-controls="site-links"
          onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <div id="site-links" data-open={open}>
          {items.map(([href, label]) => (
            <Link href={href} key={href} onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
