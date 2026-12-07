import { DEFAULT_WHATSAPP_NUMBER } from "@/lib/catalog";
import { getStoreProducts } from "@/lib/store";
import Storefront from "./storefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getStoreProducts();

  return (
    <Storefront
      products={products}
      whatsappNumber={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER}
    />
  );
}

