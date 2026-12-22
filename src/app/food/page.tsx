import { loadPhotoCollection } from "@/lib/photo-collection";
import FoodCollection from "./FoodCollection";

export const dynamic = "force-dynamic";

export const metadata = { title: "Food | romanriv.com" };

export default async function FoodPage() {
  const collection = await loadPhotoCollection("food");
  return <FoodCollection {...collection} />;
}
