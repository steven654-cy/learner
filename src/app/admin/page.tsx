"use client";

import { useCallback, useEffect, useState } from "react";

import { money, whatsappLink } from "@/lib/catalog";

type OrderItem = {
  id: number;
  productId: string;
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
};

type Order = {
  id: number;
  reference: string;
  customerName: string;
  phone: string;
  address: string;
  note: string | null;
  subtotal: number;
  delivery: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};

const STATUSES = ["new", "confirmed", "dispatched", "delivered", "cancelled"];
const KEY_STORAGE = "dk-admin-key";

const statusStyles: Record<string, string> = {
  new: "bg-amber-300/15 text-amber-200 ring-amber-300/30",
  confirmed: "bg-sky-300/15 text-sky-200 ring-sky-300/30",
  dispatched: "bg-violet-300/15 text-violet-200 ring-violet-300/30",
  delivered: "bg-emerald-300/15 text-emerald-200 ring-emerald-300/30",
  cancelled: "bg-rose-300/15 text-rose-200 ring-rose-300/30",
};

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY_STORAGE);
      if (saved) setKey(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const load = useCallback(
    async (adminKey: string) => {
      if (!adminKey) {
        setError("Enter your admin key to view orders.");
        return;
      }
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/orders?key=${encodeURIComponent(adminKey)}`, {
          cache: "no-store",
        });
        const data = await response.json();
        if (!response.ok) {
          setOrders(null);
          setError(data.error === "Unauthorized" ? "That admin key is not valid." : "Could not load orders.");
          return;
        }
        setOrders(data.orders ?? []);
        try {
          window.localStorage.setItem(KEY_STORAGE, adminKey);
        } catch {
          /* storage unavailable */
        }
      } catch {
        setError("Could not reach the server.");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  async function changeStatus(order: Order, status: string) {
    setBusyId(order.id);
    const response = await fetch("/api/orders/status", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key, id: order.id, status }),
    });
    setBusyId(null);
    if (!response.ok) {
      setError("Could not update that order.");
      return;
    }
    setOrders((current) =>
      (current ?? []).map((item) => (item.id === order.id ? { ...item, status } : item)),
    );
  }

  return (
    <main className="min-h-screen bg-[#101b2c] px-5 py-10 text-[#f6f3eb]">
      <div className="mx-auto w-full max-w-5xl">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d9bd70]/25 pb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9bd70]">
              Dynamic Kicks · Back office
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Orders</h1>
          </div>
          <a href="/" className="text-xs text-[#c9c6ba] underline underline-offset-4 hover:text-[#d9bd70]">
            View storefront
          </a>
        </header>

        <form
          className="mt-7 flex flex-wrap items-center gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            load(key);
          }}
        >
          <input
            value={key}
            onChange={(event) => setKey(event.target.value)}
            type="password"
            placeholder="Admin key (ADMIN_TOKEN)"
            aria-label="Admin key"
            className="min-w-[240px] flex-1 rounded-sm border border-[#d9bd70]/30 bg-[#16233a] px-4 py-3 text-sm outline-none placeholder:text-[#8f95a3] focus:border-[#d9bd70]"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-sm bg-[#d9bd70] px-5 py-3 text-sm font-bold text-[#101b2c] transition hover:bg-[#ebd78e] disabled:opacity-60"
          >
            {loading ? "Loading…" : "Load orders"}
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-sm border border-rose-300/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {error}
          </p>
        )}

        {orders && (
          <div className="mt-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9aa1ad]">
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </p>
            {orders.length === 0 && (
              <div className="rounded-sm border border-dashed border-[#d9bd70]/30 px-6 py-14 text-center text-sm text-[#b6bcc7]">
                No orders yet. Orders placed through WhatsApp checkout appear here.
              </div>
            )}
            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-sm border border-[#d9bd70]/20 bg-[#16233a] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold tracking-wide text-[#d9bd70]">{order.reference}</p>
                    <p className="mt-1 text-xs text-[#9aa1ad]">
                      {new Date(order.createdAt).toLocaleString("en-NG", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold">{money(order.total)}</p>
                    <span
                      className={`mt-1 inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ring-1 ${
                        statusStyles[order.status] ?? statusStyles.new
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[#9aa1ad]">Customer</dt>
                    <dd className="mt-1">{order.customerName}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[#9aa1ad]">Phone</dt>
                    <dd className="mt-1">
                      <a className="underline underline-offset-2" href={`tel:${order.phone}`}>
                        {order.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[#9aa1ad]">Delivery</dt>
                    <dd className="mt-1">{order.address}</dd>
                  </div>
                </dl>

                <ul className="mt-4 space-y-2 border-t border-[#d9bd70]/15 pt-4 text-sm">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-4">
                      <span>
                        {item.name} · EU {item.size} × {item.quantity}
                      </span>
                      <span className="text-[#d9bd70]">{money(item.unitPrice * item.quantity)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-4 text-[#b6bcc7]">
                    <span>Delivery</span>
                    <span>{order.delivery === 0 ? "Complimentary" : money(order.delivery)}</span>
                  </li>
                </ul>

                {order.note && (
                  <p className="mt-3 text-sm text-[#c3c7d0]">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#9aa1ad]">Note · </span>
                    {order.note}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {STATUSES.map((status) => (
                    <button
                      key={status}
                      type="button"
                      disabled={busyId === order.id || order.status === status}
                      onClick={() => changeStatus(order, status)}
                      className="rounded-sm border border-[#d9bd70]/25 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition hover:border-[#d9bd70] hover:text-[#d9bd70] disabled:opacity-50"
                    >
                      {status}
                    </button>
                  ))}
                  <a
                    href={whatsappLink(
                      order.phone,
                      `Hi ${order.customerName}, this is Dynamic Kicks about order ${order.reference}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto rounded-sm bg-emerald-500/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#08231a] transition hover:bg-emerald-400"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
