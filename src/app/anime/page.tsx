import { ANIME_COLUMNS, normaliseAnime, type DbAnimeRow } from "@/lib/anime-management";
import { supabase } from "@/lib/supabase";
import AnimeCollection from "./AnimeCollection";

export const dynamic = "force-dynamic";

export const metadata = { title: "Anime | romanriv.com" };

export default async function AnimePage() {
  const { data, error } = await supabase.from("anime").select(ANIME_COLUMNS);
  if (error) console.error("[anime] load error", error);

  const rows = ((data ?? []) as DbAnimeRow[]).map(row => ({
    ...normaliseAnime(row),
    sortOrder: row.sort_order ?? 9999,
  }));
  return <AnimeCollection rows={rows} unavailable={Boolean(error)} />;
}
