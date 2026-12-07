import { asc, desc, eq, inArray } from "drizzle-orm";

import { db } from "@/db";
import { orderItems, orders, products, type OrderItemRow, type OrderRow } from "@/db/schema";
import {
  catalogProducts,
  DELIVERY_FEE,
  DELIVERY_THRESHOLD,
  type Product,
} from "@/lib/catalog";

type ProductSeed = {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  image: string;
  imageAlt: string;
  background: string;
  label: string | null;
  active: boolean;
  sortOrder: number;
};

/** Creates the catalog on first run so a fresh deployment is never empty. */
export async function ensureSeeded(): Promise<void> {
  const existing = await db.select({ id: products.id }).from(products).limit(1);
  if (existing.length > 0) return;
  const rows: ProductSeed[] = catalogProducts.map((product, index) => ({
    id: product.id,
    name: product.name,
    subtitle: product.subtitle,
    category: product.category,
    price: product.price,
    image: product.image,
    imageAlt: product.imageAlt,
    background: product.background,
    label: product.label ?? null,
    active: true,
    sortOrder: index,
  }));
  await db.insert(products).values(rows).onConflictDoNothing();
}

function toProduct(row: {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  image: string;
  imageAlt: string;
  background: string;
  label: string | null;
}): Product {
  return {
    id: row.id,
    name: row.name,
    subtitle: row.subtitle,
    category: row.category as Product["category"],
    price: row.price,
    image: row.image,
    imageAlt: row.imageAlt,
    background: row.background,
    label: row.label,
  };
}

/** Live catalog from Postgres, falling back to the bundled catalog if the DB is unreachable. */
export async function getStoreProducts(): Promise<Product[]> {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(products)
      .where(eq(products.active, true))
      .orderBy(asc(products.sortOrder));
    if (rows.length === 0) return catalogProducts;
    return rows.map(toProduct);
  } catch (error) {
    console.error("Could not load products from the database:", error);
    return catalogProducts;
  }
}

export type NewOrderLine = {
  productId: string;
  size: string;
  quantity: number;
};

export type CreatedOrder = {
  id: number;
  reference: string;
  subtotal: number;
  delivery: number;
  total: number;
  lines: { productId: string; name: string; size: string; quantity: number; unitPrice: number }[];
};

/** Prices are always recalculated on the server — never trusted from the browser. */
export async function createOrder(input: {
  customer: { name: string; phone: string; address: string; note?: string | null };
  items: NewOrderLine[];
}): Promise<CreatedOrder> {
  const requested = (input.items ?? []).filter((item) => item && item.productId);
  if (requested.length === 0) throw new Error("Your bag is empty.");

  await ensureSeeded();
  const rows = await db
    .select()
    .from(products)
    .where(inArray(products.id, requested.map((item) => item.productId)));

  const byId = new Map(rows.map((row) => [row.id, row]));
  const lines: CreatedOrder["lines"] = [];

  for (const item of requested) {
    const product = byId.get(item.productId);
    if (!product || !product.active) continue;
    const quantity = Math.min(Math.max(Math.trunc(item.quantity) || 0, 1), 20);
    if (quantity < 1) continue;
    lines.push({
      productId: product.id,
      name: product.name,
      size: String(item.size).slice(0, 8),
      quantity,
      unitPrice: product.price,
    });
  }

  if (lines.length === 0) throw new Error("None of the items in your bag are available.");

  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const delivery = subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const reference = `DK-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 900 + 100)}`;

  const [order] = await db
    .insert(orders)
    .values({
      reference,
      customerName: input.customer.name,
      phone: input.customer.phone,
      address: input.customer.address,
      note: input.customer.note || null,
      subtotal,
      delivery,
      total,
      status: "new",
    })
    .returning();

  await db.insert(orderItems).values(lines.map((line) => ({ ...line, orderId: order.id })));

  return { id: order.id, reference, subtotal, delivery, total, lines };
}

export type OrderWithItems = OrderRow & { items: OrderItemRow[] };

export async function listOrders(limit = 200): Promise<OrderWithItems[]> {
  const rows = await db
    .select({ order: orders, item: orderItems })
    .from(orders)
    .leftJoin(orderItems, eq(orderItems.orderId, orders.id))
    .orderBy(desc(orders.createdAt), desc(orders.id))
    .limit(limit * 5);

  const grouped = new Map<number, OrderWithItems>();
  for (const row of rows) {
    const existing = grouped.get(row.order.id);
    if (!existing) {
      grouped.set(row.order.id, { ...row.order, items: row.item ? [row.item] : [] });
    } else if (row.item) {
      existing.items.push(row.item);
    }
  }
  return [...grouped.values()].slice(0, limit);
}

export const ORDER_STATUSES = ["new", "confirmed", "dispatched", "delivered", "cancelled"] as const;

export async function updateOrderStatus(id: number, status: string): Promise<boolean> {
  if (!ORDER_STATUSES.includes(status as (typeof ORDER_STATUSES)[number])) return false;
  const updated = await db
    .update(orders)
    .set({ status })
    .where(eq(orders.id, id))
    .returning({ id: orders.id });
  return updated.length > 0;
}
