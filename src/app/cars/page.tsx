import { loadPhotoCollection } from "@/lib/photo-collection";
import CarsCollection from "./CarsCollection";

export const dynamic = "force-dynamic";

export const metadata = { title: "Cars | romanriv.com" };

export default async function CarsPage() {
  const collection = await loadPhotoCollection("car");
  return <CarsCollection {...collection} />;
}
