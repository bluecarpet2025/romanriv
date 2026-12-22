import { supabase, getMediaPublicUrl } from "@/lib/supabase";

export async function loadPhotoCollection(category: "car" | "food") {
  const { data, error } = await supabase
    .from("photos")
    .select("id, title, description, image_path, tags, created_at, image_timestamp, likes, views")
    .eq("category", category)
    .order("image_timestamp", { ascending: false });

  const items = (data ?? []).map(row => ({
    id: row.id,
    title: row.title ?? "",
    subtitle: row.description ?? "",
    imageUrl: getMediaPublicUrl(row.image_path),
    tags: (row.tags as string[]) ?? [],
    likes: row.likes ?? 0,
    views: row.views ?? 0,
    timestamp: row.image_timestamp ?? row.created_at,
  }));

  return { items, unavailable: Boolean(error) };
}
