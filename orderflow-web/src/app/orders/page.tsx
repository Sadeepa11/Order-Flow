"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { ChannelBadge } from "@/components/orders/ChannelBadge";
import { StatusBadge } from "@/components/orders/StatusBadge";
import { Order, OrderStatus } from "@/lib/orders/types";

const STATUS_TABS: { label: string; value: OrderStatus | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "New", value: "NEW" },
  { label: "Confirmed", value: "CONFIRMED" },
  { label: "Packed", value: "PACKED" },
  { label: "Dispatched", value: "DISPATCHED" },
  { label: "Out for Delivery", value: "OUT_FOR_DELIVERY" },
  { label: "Delivered", value: "DELIVERED" },
  { label: "Returned", value: "RETURNED" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []));
  }, []);

  const filtered = orders.filter((o) => {
    if (statusFilter !== "ALL" && o.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        o.number.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.includes(q) ||
        (o.delivery.waybillNo ?? "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <ConsoleShell title="Orders">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Orders</h2>
          <p className="text-xs text-zinc-500">
            {orders.length} total orders · server-side status tracking
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order, customer, phone, waybill..."
            className="w-64 rounded-[9px] border border-black/10 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#FF5B29]"
          />
          <Link
            href="/orders/new"
            className="rounded-[9px] bg-[#FF5B29] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#e54e20]"
          >
            + New Order
          </Link>
        </div>
      </div>

      <div className="rounded-[14px] border border-black/8 bg-white">
        <div className="flex flex-wrap items-center gap-1.5 border-b border-black/6 px-5 py-3">
          {STATUS_TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setStatusFilter(t.value)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                statusFilter === t.value
                  ? "bg-[#11141A] text-white"
                  : "bg-[#F3F1EC] text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
              <tr>
                <th className="px-5 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Carrier</th>
                <th className="px-5 py-3">Tracking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-3.5 font-mono font-bold">
                    <Link
                      href={`/orders/${o.id}`}
                      className="text-[#11141A] hover:text-[#FF5B29]"
                    >
                      {o.number}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-semibold">{o.customerName}</div>
                    <div className="text-[11px] text-zinc-400">
                      {o.customerPhone}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <ChannelBadge source={o.source} />
                  </td>
                  <td className="px-4 py-3.5 text-zinc-600">
                    {o.items[0]?.name}
                    {o.items.length > 1 ? ` +${o.items.length - 1}` : ""}
                  </td>
                  <td className="px-4 py-3.5 font-semibold">
                    Rs {o.total.toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        o.paymentStatus === "PAID"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {o.paymentMethod === "COD" ? "COD" : "Paid"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-4 py-3.5 text-zinc-600">
                    {o.delivery.courierName ??
                      (o.delivery.method === "OWN_RIDER"
                        ? "Own Rider"
                        : "Unassigned")}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[11.5px] text-zinc-500">
                    {o.delivery.waybillNo ?? o.delivery.trackingToken}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ConsoleShell>
  );
}
