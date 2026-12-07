import { NextResponse } from "next/server";

import {
  DEFAULT_WHATSAPP_NUMBER,
  buildOrderMessage,
  money,
  whatsappLink,
} from "@/lib/catalog";
import { createOrder, listOrders } from "@/lib/store";

export const dynamic = "force-dynamic";

const clean = (value: unknown, max = 300) =>
  String(value ?? "")
    .trim()
    .slice(0, max);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = (body ?? {}) as {
    customer?: { name?: unknown; phone?: unknown; address?: unknown; note?: unknown };
    items?: { productId?: unknown; size?: unknown; quantity?: unknown }[];
  };

  const customer = {
    name: clean(payload.customer?.name, 120),
    phone: clean(payload.customer?.phone, 40),
    address: clean(payload.customer?.address, 400),
    note: clean(payload.customer?.note, 500) || null,
  };

  if (!customer.name || !customer.phone || !customer.address) {
    return NextResponse.json(
      { error: "Please add your name, phone number and delivery address." },
      { status: 400 },
    );
  }

  const items = (payload.items ?? []).map((item) => ({
    productId: clean(item.productId, 80),
    size: clean(item.size, 8),
    quantity: Number(item.quantity) || 0,
  }));

  try {
    const order = await createOrder({ customer, items });
    const message = buildOrderMessage({
      reference: order.reference,
      lines: order.lines,
      subtotal: order.subtotal,
      delivery: order.delivery,
      total: order.total,
      customer,
    });
    return NextResponse.json({
      ok: true,
      reference: order.reference,
      total: money(order.total),
      whatsappUrl: whatsappLink(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER, message),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save your order.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const key = new URL(request.url).searchParams.get("key") ?? "";
  const adminToken = process.env.ADMIN_TOKEN ?? "";
  if (!adminToken || key !== adminToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = await listOrders();
  return NextResponse.json({ orders });
}
