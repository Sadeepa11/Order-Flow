import Link from "next/link";
import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { ChannelBadge } from "@/components/orders/ChannelBadge";
import { StatusBadge } from "@/components/orders/StatusBadge";
import { listOrders, listRiders } from "@/lib/data/demo-store";

export default function DashboardPage() {
  const orders = listOrders();
  const riders = listRiders();

  const weekData = [
    { day: "Mon", orders: 62, delivered: 38 },
    { day: "Tue", orders: 74, delivered: 41 },
    { day: "Wed", orders: 58, delivered: 30 },
    { day: "Thu", orders: 88, delivered: 52 },
    { day: "Fri", orders: 96, delivered: 61 },
    { day: "Sat", orders: 71, delivered: 44 },
    { day: "Sun", orders: 49, delivered: 26 },
  ];

  const channels = [
    { name: "Meta Ads", count: 412, pct: 78, color: "#1D62D6" },
    { name: "WhatsApp", count: 286, pct: 54, color: "#15803D" },
    { name: "TikTok", count: 198, pct: 38, color: "#11141A" },
    { name: "Google Ads", count: 141, pct: 27, color: "#C0392B" },
    { name: "Manual / Walk-in", count: 96, pct: 18, color: "#C98400" },
    { name: "Website", count: 63, pct: 12, color: "#0B6E6D" },
  ];

  return (
    <ConsoleShell title="Dashboard">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Good morning, Nuwan</h2>
          <p className="text-sm text-zinc-500">
            Here is what is happening across your sales channels and delivery
            network today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-[9px] border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600">
            Period: <strong className="text-[#11141A]">Last 7 days</strong>
          </span>
        </div>
      </div>

      {/* 4 KPI Tiles */}
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Orders today", val: "148", delta: "+12.4% vs last week", good: true },
          { label: "Revenue today", val: "Rs 842,300", delta: "+8.1% vs last week", good: true },
          { label: "In transit", val: "386", delta: "+3.2% vs last week", good: true },
          { label: "Return rate", val: "6.8%", delta: "-1.1% vs last week", good: true },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[14px] border border-black/8 bg-white p-4"
          >
            <div className="text-xs font-medium text-zinc-500">{kpi.label}</div>
            <div className="mt-1.5 text-2xl font-bold tracking-tight text-[#11141A]">
              {kpi.val}
            </div>
            <div className="mt-1 text-xs font-medium text-emerald-700">
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="mb-4 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        <div className="rounded-[14px] border border-black/8 bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Orders vs Deliveries</h3>
              <p className="text-xs text-zinc-500">Daily volume this week</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#FF5B29]" />
                Orders
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#11141A]" />
                Delivered
              </span>
            </div>
          </div>
          <div className="flex h-44 items-end justify-between gap-3 pt-4">
            {weekData.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-36 w-full items-end justify-center gap-1.5">
                  <div
                    className="w-4 rounded-t-md bg-[#FF5B29]"
                    style={{ height: `${d.orders}%` }}
                  />
                  <div
                    className="w-4 rounded-t-md bg-[#11141A]"
                    style={{ height: `${d.delivered}%` }}
                  />
                </div>
                <span className="text-[11px] font-medium text-zinc-500">
                  {d.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[14px] border border-black/8 bg-white p-5">
          <h3 className="mb-4 text-sm font-bold">Orders by channel</h3>
          <div className="space-y-3">
            {channels.map((c) => (
              <div key={c.name}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#11141A]">{c.name}</span>
                  <span className="font-bold">{c.count}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${c.pct}%`, backgroundColor: c.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        <div className="rounded-[14px] border border-black/8 bg-white lg:col-span-2">
          <div className="flex items-center justify-between border-b border-black/6 px-5 py-3.5">
            <h3 className="text-sm font-bold">Recent orders</h3>
            <Link
              href="/orders"
              className="rounded-[9px] border border-black/10 px-2.5 py-1 text-xs font-semibold hover:bg-zinc-50"
            >
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
                <tr>
                  <th className="px-5 py-2.5">Order</th>
                  <th className="px-4 py-2.5">Customer</th>
                  <th className="px-4 py-2.5">Channel</th>
                  <th className="px-4 py-2.5">Value</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">Delivery</th>
                  <th className="px-5 py-2.5 text-right">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {orders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="hover:bg-zinc-50/70">
                    <td className="px-5 py-3 font-mono font-semibold">
                      <Link
                        href={`/orders/${o.id}`}
                        className="text-[#11141A] hover:text-[#FF5B29]"
                      >
                        {o.number}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-semibold">{o.customerName}</td>
                    <td className="px-4 py-3">
                      <ChannelBadge source={o.source} />
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      Rs {o.total.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-4 py-3 text-zinc-500">
                      {o.delivery.courierName ??
                        (o.delivery.method === "OWN_RIDER"
                          ? "Own Rider"
                          : "—")}
                    </td>
                    <td className="px-5 py-3 text-right text-zinc-400">
                      {o.createdAgo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3.5">
          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-3 text-sm font-bold">Needs attention</h3>
            <div className="space-y-3 text-xs">
              <div className="border-b border-black/5 pb-2.5">
                <div className="font-semibold text-red-700">
                  3 orders failed delivery
                </div>
                <div className="text-zinc-500">
                  Koombiyo returned 3 parcels — reattempt or mark RTO.
                </div>
              </div>
              <div className="border-b border-black/5 pb-2.5">
                <div className="font-semibold text-amber-700">
                  12 COD orders unconfirmed
                </div>
                <div className="text-zinc-500">
                  Older than 24h without a confirmation call.
                </div>
              </div>
              <div>
                <div className="font-semibold text-blue-700">
                  SMS balance low
                </div>
                <div className="text-zinc-500">
                  1,240 credits left (~2 days at current volume).
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold">Rider load</h3>
              <Link
                href="/riders"
                className="rounded-[9px] border border-black/10 px-2.5 py-1 text-xs font-semibold hover:bg-zinc-50"
              >
                Manage
              </Link>
            </div>
            <div className="space-y-2.5">
              {riders.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-[11px] text-zinc-400">{r.zone}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{r.activeJobs} jobs</div>
                    <div
                      className={`text-[10.5px] font-semibold ${
                        r.status === "ACTIVE"
                          ? "text-emerald-600"
                          : r.status === "BUSY"
                          ? "text-amber-600"
                          : "text-zinc-400"
                      }`}
                    >
                      {r.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}
