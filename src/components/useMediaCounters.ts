"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { changeMediaCounter, readVisitorLike, writeVisitorLike, type MediaKind } from "@/lib/media-counters";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function useMediaLike(kind: MediaKind, id: string, initialLikes: number, onConfirmed?: (count: number) => void) {
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const rememberedLike = useSyncExternalStore(subscribe, () => readVisitorLike(kind, id), serverSnapshot);
  const [likes, setLikes] = useState(initialLikes);
  const [likedOverride, setLikedOverride] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const pending = useRef(false);
  const liked = likedOverride ?? rememberedLike;
  async function toggle() {
    if (!hydrated || pending.current) return;
    pending.current = true;
    const previousLikes = likes;
    const previousLiked = liked;
    const nextLiked = !previousLiked;
    setLoading(true);
    setLikedOverride(nextLiked);
    setLikes(Math.max(0, previousLikes + (nextLiked ? 1 : -1)));
    writeVisitorLike(kind, id, nextLiked);
    try {
      const count = await changeMediaCounter(kind, "like", id, nextLiked ? 1 : -1);
      setLikes(count);
      onConfirmed?.(count);
    } catch (error) {
      setLikes(previousLikes);
      setLikedOverride(previousLiked);
      // Restore this item only, preserving likes made on other cards meanwhile.
      writeVisitorLike(kind, id, previousLiked);
      console.warn("Could not update item like", error);
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }
  return { likes, liked, loading, hydrated, toggle };
}
