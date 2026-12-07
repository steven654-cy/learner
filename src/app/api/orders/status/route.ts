import { NextResponse } from "next/server";

import { updateOrderStatus } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = (body ?? {}) as { key?: unknown; id?: unknown; status?: unknown };
  const adminToken = process.env.ADMIN_TOKEN ?? "";
  if (!adminToken || payload.key !== adminToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = Number(payload.id);
  const status = String(payload.status ?? "");
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Unknown order." }, { status: 400 });
  }

  const updated = await updateOrderStatus(id, status);
  if (!updated) {
    return NextResponse.json({ error: "Could not update that order." }, { status: 400 });
  }
  return NextResponse.json({ ok: true, id, status });
}
