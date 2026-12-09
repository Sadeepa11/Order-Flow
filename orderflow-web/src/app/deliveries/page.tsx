import Link from "next/link";
import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { listOrders } from "@/lib/data/demo-store";

export default function DeliveriesPage() {
  const orders = listOrders();

  const columns = [
    {
      title: "Unassigned",
      items: orders.filter((o) =>
        ["NEW", "CONFIRMED"].includes(o.status)
      ),
    },
    {
      title: "Own rider",
      items: orders.filter(
        (o) =>
          o.delivery.method === "OWN_RIDER" &&
          ["PACKED", "DISPATCHED", "OUT_FOR_DELIVERY"].includes(o.status)
      ),
    },
    {
      title: "Courier",
      items: orders.filter(
        (o) =>
          o.delivery.method === "COURIER" &&
          ["PACKED", "DISPATCHED", "OUT_FOR_DELIVERY"].includes(o.status)
      ),
    },
    {
      title: "Delivered",
      items: orders.filter((o) => o.status === "DELIVERED"),
    },
    {
      title: "Returned / failed",
      items: orders.filter((o) =>
        ["RETURNED", "DELIVERY_FAILED"].includes(o.status)
      ),
    },
  ];

  return (
    <ConsoleShell title="Dispatch board">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-zinc-500">
          Assign open deliveries to in-house riders or third-party couriers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 xl:grid-cols-5">
        {columns.map((col) => (
          <div
            key={col.title}
            className="flex flex-col rounded-[14px] border border-black/8 bg-white/70 p-3"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-bold text-[#11141A]">
                {col.title}
              </span>
              <span className="rounded-full bg-black/8 px-2 py-0.5 text-[11px] font-bold">
                {col.items.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {col.items.map((o) => (
                <Link
                  key={o.id}
                  href={`/orders/${o.id}`}
                  className="block rounded-[11px] border border-black/8 bg-white p-3 text-xs shadow-2xs hover:border-[#FF5B29]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold">{o.number}</span>
                    <span className="font-semibold text-[#11141A]">
                      Rs {o.total.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-1 font-semibold text-zinc-800">
                    {o.customerName}
                  </div>
                  <div className="text-[11px] text-zinc-400">{o.city}</div>
                  <div className="mt-2 inline-block rounded-full bg-[#F3F1EC] px-2 py-0.5 text-[10.5px] font-semibold text-zinc-700">
                    {o.delivery.courierName ??
                      o.delivery.riderName ??
                      "Unassigned"}
                  </div>
                </Link>
              ))}
              {col.items.length === 0 && (
                <div className="py-6 text-center text-[11px] text-zinc-400">
                  No orders
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </ConsoleShell>
  );
}
