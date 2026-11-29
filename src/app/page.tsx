import { db } from "@/db";
import { sql } from "drizzle-orm";
import Storefront from "./storefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await db.execute(sql`select 1`);

  return <Storefront whatsappNumber={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "08114386070"} />;
}

