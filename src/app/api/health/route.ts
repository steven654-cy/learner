import { sql } from "drizzle-orm";

import { db } from "@/db";

export const dynamic = "force-dynamic";

/**
 * Deployment sanity check.
 * Visit https://your-domain.com/api/health after deploying:
 * a healthy install reports ok:true, productCount > 0 and the configured
 * WhatsApp target.
 */
export async function GET() {
  try {
    const result = await db.execute(sql`
      select
        (select count(*) from products)::int as products,
        (select count(*) from orders)::int as orders
    `);
    const rows = (result as unknown as { rows?: unknown[] }).rows ?? [];
    const counts = (rows[0] ?? {}) as { products?: number; orders?: number };
    return Response.json({
      ok: true,
      database: "connected",
      productCount: Number(counts.products ?? 0),
      orderCount: Number(counts.orders ?? 0),
      whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+2348114386070 (default)",
      adminConfigured: Boolean(process.env.ADMIN_TOKEN),
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        database: "unreachable",
        hint: "Check DATABASE_URL — the tables may also need creating (see README).",
        detail: error instanceof Error ? error.message : "unknown error",
      },
      { status: 500 },
    );
  }
}
