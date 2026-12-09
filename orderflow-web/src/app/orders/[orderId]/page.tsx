"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { ChannelBadge } from "@/components/orders/ChannelBadge";
import { StatusBadge } from "@/components/orders/StatusBadge";
import { ALLOWED_TRANSITIONS, STATUS_META } from "@/lib/orders/state-machine";
import { Order, OrderStatus } from "@/lib/orders/types";

function OrderDetailContent() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => {
        const found = (d.orders as Order[]).find(
          (o) => o.id === orderId || o.number === orderId
        );
        setOrder(found ?? null);
      });
  }, [orderId]);

  async function handleStatusChange(nextStatus: OrderStatus) {
    if (!order) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/orders/${order.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
      }
    } finally {
      setUpdating(false);
    }
  }

  if (!order) {
    return (
      <ConsoleShell title="Order detail">
        <div className="rounded-[14px] bg-white p-8 text-sm text-zinc-500">
          Loading order...
        </div>
      </ConsoleShell>
    );
  }

  const nextStatuses = ALLOWED_TRANSITIONS[order.status] ?? [];
  const trackingUrl = `/t/${order.delivery.trackingToken}`;

  return (
    <ConsoleShell title={`Order detail / ${order.number}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/orders"
            className="rounded-[9px] border border-black/10 bg-white px-2.5 py-1.5 text-xs font-semibold hover:bg-zinc-50"
          >
            ← Back
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-bold">Order {order.number}</h2>
              <StatusBadge status={order.status} />
            </div>
            <p className="text-xs text-zinc-500">
              Created {order.createdAgo} · {order.source}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {nextStatuses.map((s) => (
            <button
              key={s}
              disabled={updating}
              onClick={() => handleStatusChange(s)}
              className="rounded-[9px] bg-[#11141A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#FF5B29] disabled:opacity-50"
            >
              Move to {STATUS_META[s].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Left & middle */}
        <div className="space-y-4 lg:col-span-2">
          {/* Items */}
          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-3 text-sm font-bold">
              Items ({order.items.length})
            </h3>
            <div className="divide-y divide-black/5 text-xs">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-2.5"
                >
                  <div>
                    <div className="font-semibold text-[#11141A]">
                      {item.name}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-400">
                      {item.sku} · Qty {item.qty}
                    </div>
                  </div>
                  <div className="font-semibold">
                    Rs {(item.unitPrice * item.qty).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5 border-t border-black/8 pt-3 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span>Rs {order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Delivery fee</span>
                <span>Rs {order.deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold text-[#11141A]">
                <span>COD amount to collect</span>
                <span>Rs {order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Tracking */}
          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-3 text-sm font-bold">Delivery</h3>
            <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <div>
                <div className="text-zinc-400">Method</div>
                <div className="mt-0.5 font-semibold">
                  {order.delivery.method === "COURIER"
                    ? "3rd-party courier"
                    : "Own rider"}
                </div>
              </div>
              <div>
                <div className="text-zinc-400">Carrier / Rider</div>
                <div className="mt-0.5 font-semibold">
                  {order.delivery.courierName ??
                    order.delivery.riderName ??
                    "Unassigned"}
                </div>
              </div>
              <div>
                <div className="text-zinc-400">Waybill</div>
                <div className="mt-0.5 font-mono font-semibold">
                  {order.delivery.waybillNo ?? "—"}
                </div>
              </div>
              <div>
                <div className="text-zinc-400">Zone</div>
                <div className="mt-0.5 font-semibold">{order.zone}</div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[9px] bg-[#F3F1EC] px-3.5 py-2.5 text-xs">
              <div>
                <div className="text-[11px] text-zinc-500">
                  Customer tracking link (auto-generated)
                </div>
                <div className="font-mono font-semibold text-[#11141A]">
                  https://ofl.lk{trackingUrl}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `${window.location.origin}${trackingUrl}`
                    );
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="rounded-[9px] border border-black/10 bg-white px-2.5 py-1 font-semibold hover:bg-zinc-50"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
                <Link
                  href={trackingUrl}
                  target="_blank"
                  className="rounded-[9px] bg-[#FF5B29] px-2.5 py-1 font-semibold text-white"
                >
                  Preview
                </Link>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-4 text-sm font-bold">
              Activity & automated messages
            </h3>
            <div className="space-y-4">
              {order.events.map((ev) => (
                <div key={ev.id} className="border-l-2 border-[#FF5B29]/40 pl-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#11141A]">
                      {STATUS_META[ev.to].label}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {ev.createdAt}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500">
                    {ev.actorName}
                    {ev.note ? ` · ${ev.note}` : ""}
                  </div>
                  {ev.smsSent && (
                    <div className="mt-2 rounded-[9px] bg-[#F3F1EC] px-3 py-2 text-[11.5px] text-zinc-700">
                      SMS sent: &ldquo;{ev.smsSent}&rdquo;
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-3 text-sm font-bold">Customer</h3>
            <div className="font-bold text-[#11141A]">{order.customerName}</div>
            <div className="mt-1 text-zinc-600">{order.customerPhone}</div>
            <div className="mt-3 text-[11px] font-semibold uppercase text-zinc-400">
              Delivery Address
            </div>
            <div className="mt-1 leading-5 text-zinc-700">{order.address}</div>
          </div>

          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-3 text-sm font-bold">Attribution</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Channel</span>
                <ChannelBadge source={order.source} />
              </div>
              {order.campaign && (
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Campaign</span>
                  <span className="font-semibold">{order.campaign}</span>
                </div>
              )}
              {order.costPerLead && (
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Cost per lead</span>
                  <span className="font-semibold">Rs {order.costPerLead}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}

export default function OrderDetailPage() {
  return (
    <Suspense
      fallback={
        <ConsoleShell title="Order detail">
          <div className="rounded-[14px] bg-white p-8 text-sm text-zinc-500">
            Loading order...
          </div>
        </ConsoleShell>
      }
    >
      <OrderDetailContent />
    </Suspense>
  );
}
