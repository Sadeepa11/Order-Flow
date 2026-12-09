import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getOrderByTrackingToken } from "@/lib/data/demo-store";
import { STATUS_META } from "@/lib/orders/state-machine";

async function TrackingDetails({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const order = getOrderByTrackingToken(token);
  if (!order) notFound();

  const meta = STATUS_META[order.status];
  const maskedPhone = `${order.customerPhone.slice(0, 3)} *** ${order.customerPhone.slice(-4)}`;

  return (
    <div className="min-h-screen bg-[#F3F1EC] px-4 py-8 text-[#11141A]">
      <div className="mx-auto max-w-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image src="/logo-mark.svg" alt="OrderFlow" width={30} height={30} />
            <div>
              <div className="text-sm font-bold">OrderFlow</div>
              <div className="text-[11px] text-zinc-500">Parcel tracking</div>
            </div>
          </div>
          <span className="rounded-[9px] border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold">
            Contact us
          </span>
        </div>

        {/* Status Hero */}
        <div className="rounded-[14px] bg-[#11141A] p-6 text-white">
          <div className="font-mono text-[11px] text-zinc-400">
            ORDER {order.number}
          </div>
          <h1 className="mt-1 text-2xl font-bold">{meta.label}</h1>
          <p className="mt-1 text-xs text-zinc-300">
            {order.delivery.eta ?? "Arriving soon"} · {order.city}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs sm:grid-cols-4">
            <div>
              <div className="text-zinc-400">Carrier</div>
              <div className="mt-0.5 font-semibold">
                {order.delivery.courierName ?? "OrderFlow Rider"}
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Waybill</div>
              <div className="mt-0.5 font-mono font-semibold">
                {order.delivery.waybillNo ?? order.number}
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Items</div>
              <div className="mt-0.5 font-semibold">
                {order.items.length} products
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Amount to pay (COD)</div>
              <div className="mt-0.5 font-bold text-[#FF5B29]">
                {order.paymentMethod === "COD"
                  ? `Rs ${order.total.toLocaleString()}`
                  : "Paid"}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Timeline */}
        <div className="rounded-[14px] border border-black/8 bg-white p-5">
          <h2 className="mb-4 text-sm font-bold">Progress</h2>
          <div className="space-y-4">
            {order.events.map((ev) => (
              <div key={ev.id} className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5B29]" />
                <div className="text-xs">
                  <div className="font-bold">{STATUS_META[ev.to].label}</div>
                  <div className="text-[11px] text-zinc-400">
                    {ev.createdAt}
                  </div>
                  {ev.note && (
                    <div className="mt-0.5 text-zinc-600">{ev.note}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivering to & Items */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-2 text-sm font-bold">Delivering to</h3>
            <div className="font-semibold">{order.customerName}</div>
            <div className="mt-1 text-zinc-500">{order.city}</div>
            <div className="mt-1 text-zinc-400">{maskedPhone}</div>
          </div>

          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-2 text-sm font-bold">Your items</h3>
            <div className="space-y-1.5">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-zinc-700">{item.name}</span>
                  <span className="font-semibold">×{item.qty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[14px] border border-blue-200 bg-blue-50 px-4 py-3 text-center text-xs text-blue-900">
          Questions about your parcel? Reply to the SMS or call{" "}
          <strong>011 234 5678</strong>.
        </div>
      </div>
    </div>
  );
}

export default function PublicTrackingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F3F1EC] px-4 py-8 text-center text-sm text-zinc-500">
          Loading tracking details...
        </div>
      }
    >
      <TrackingDetails params={params} />
    </Suspense>
  );
}
