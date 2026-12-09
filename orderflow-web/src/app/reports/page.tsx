import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { listCouriers } from "@/lib/data/demo-store";

export default function ReportsPage() {
  const couriers = listCouriers().filter((c) => c.state === "CONNECTED");

  return (
    <ConsoleShell title="Reports">
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Delivered revenue", val: "Rs 5.09M", sub: "+14.2%" },
          { label: "Orders placed", val: "3,621", sub: "+9.8%" },
          { label: "Delivery success", val: "93.2%", sub: "+1.4%" },
          { label: "Ad spend", val: "Rs 486,200", sub: "ROAS 8.4x" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-[14px] border border-black/8 bg-white p-4"
          >
            <div className="text-xs text-zinc-500">{s.label}</div>
            <div className="mt-1 text-2xl font-bold">{s.val}</div>
            <div className="mt-1 text-xs font-medium text-emerald-700">
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="overflow-x-auto rounded-[14px] border border-black/8 bg-white">
          <div className="border-b border-black/6 px-5 py-3.5 text-sm font-bold">
            Channel performance
          </div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
              <tr>
                <th className="px-5 py-3">Channel</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Revenue</th>
                <th className="px-4 py-3">CPL</th>
                <th className="px-5 py-3">Return Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {[
                ["Meta Ads", "1,240", "Rs 1,842,000", "Rs 184", "7.1%"],
                ["WhatsApp", "862", "Rs 1,102,400", "Rs 0", "4.2%"],
                ["TikTok", "611", "Rs 744,900", "Rs 212", "11.4%"],
                ["Google Ads", "430", "Rs 688,200", "Rs 241", "5.6%"],
                ["Manual / Walk-in", "288", "Rs 402,100", "Rs 0", "1.9%"],
              ].map(([ch, ord, rev, cpl, ret]) => (
                <tr key={ch}>
                  <td className="px-5 py-3 font-semibold">{ch}</td>
                  <td className="px-4 py-3">{ord}</td>
                  <td className="px-4 py-3 font-semibold">{rev}</td>
                  <td className="px-4 py-3">{cpl}</td>
                  <td className="px-5 py-3">{ret}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-[14px] border border-black/8 bg-white">
          <div className="border-b border-black/6 px-5 py-3.5 text-sm font-bold">
            Delivery partner performance
          </div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
              <tr>
                <th className="px-5 py-3">Partner</th>
                <th className="px-4 py-3">Success</th>
                <th className="px-4 py-3">Avg. Time</th>
                <th className="px-5 py-3">COD Collected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {couriers.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-3 font-semibold">{c.name}</td>
                  <td className="px-4 py-3">{c.successRate30d}%</td>
                  <td className="px-4 py-3">{c.avgDays} days</td>
                  <td className="px-5 py-3 font-semibold">
                    Rs {c.codCollected.toLocaleString()}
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
