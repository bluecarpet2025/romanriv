import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { unstable_doesMiddlewareMatch as matches } from "next/experimental/testing/server";
import { config } from "@/middleware";
import SiteNav from "@/app/SiteNav";
import Home from "@/app/page";
import Projects from "@/app/business/page";
import Food from "@/app/food/FoodCollection";
import Cars from "@/app/cars/CarsCollection";
import Anime from "@/app/anime/AnimeCollection";
import ImageViewer from "@/components/ImageViewer";

vi.hoisted(async () => {
  const { AsyncLocalStorage } = await import("node:async_hooks");
  vi.stubGlobal("AsyncLocalStorage", AsyncLocalStorage);
});

const path = vi.hoisted(() => ({ value: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => path.value }));

const routes = ["/", "/food", "/cars", "/anime", "/business"];
it.each(routes)("keeps %s public and highlights it in the main menu", url => {
  path.value = url;
  const nav = render(<SiteNav isAdmin={false} />);
  expect(nav).not.toContain('href="/admin"');
  expect(nav.match(/aria-current="page"/g)).toHaveLength(1);
  expect(nav.match(/<a [^>]*aria-current="page"[^>]*>/)?.[0]).toContain('href="' + url + '"');
  expect(matches({ config, url })).toBe(false);
});

it.each(["/photos", "/admin", "/admin/photos/manage", "/admin/anime"])("routes %s through the admin check", url => {
  expect(matches({ config, url })).toBe(true);
});

it("connects the four home links and shows Selsia as the seventh expandable project", () => {
  const home = render(<Home />);
  for (const url of routes.slice(1)) expect(home).toContain('href="' + url + '"');
  const entries = render(<Projects />).split("<details").slice(1);
  expect(entries).toHaveLength(7);
  expect(entries[6]).toContain("<h2>Selsia</h2>");
});

it.each([Food, Cars])("renders one batch, a remaining count and a distinct error state", Collection => {
  const items = Array.from({ length: 25 }, (_, id) => ({
    id, title: "Example", imageUrl: "/home/steak.webp", tags: [], likes: 0, views: 0,
  }));
  const gallery = render(<Collection items={items} />);
  expect(gallery.match(/<article/g)).toHaveLength(24);
  expect(gallery).toContain("Show 1 more");
  expect(render(<Collection items={[]} unavailable />)).toContain("refresh");
});

it("shows returning anime as incomplete and opens unoptimized original artwork", () => {
  const coverUrl = "https://example.org/poster.jpg";
  const gallery = render(<Anime rows={[{
    id: "1", title: "Returning", status: "watched", total_seasons: 2, seasons_watched: 1,
    tags: [], notes: "", coverUrl, sortOrder: 0, likes: 0, views: 0, favorite: false,
  }]} />);
  expect(gallery).toContain('id="incomplete-heading"');
  expect(gallery).toContain("1 / 2 seasons");
  const dialog = render(<ImageViewer src={coverUrl} alt="Returning" onClose={() => {}} />);
  expect(dialog).toContain('src="' + coverUrl + '"');
  expect(dialog).not.toContain("srcSet=");
});
