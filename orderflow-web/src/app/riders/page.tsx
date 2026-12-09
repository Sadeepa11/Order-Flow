import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { listRiders } from "@/lib/data/demo-store";

export default function RidersPage() {
  const riders = listRiders();

  return (
    <ConsoleShell title="Own riders">
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Riders on duty", val: "4 / 5", sub: "1 offline" },
          { label: "Jobs in progress", val: "22", sub: "Across Colombo zones" },
          { label: "Delivered today", val: "10", sub: "+3 vs yesterday" },
          { label: "COD in riders' hands", val: "Rs 105,650", sub: "Settle before 7:00 PM" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-[14px] border border-black/8 bg-white p-4"
          >
            <div className="text-xs text-zinc-500">{s.label}</div>
            <div className="mt-1 text-2xl font-bold">{s.val}</div>
            <div className="mt-1 text-xs text-zinc-500">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-black/8 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
            <tr>
              <th className="px-5 py-3">Rider</th>
              <th className="px-4 py-3">Zone</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Delivered</th>
              <th className="px-4 py-3">COD Held</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3">30-Day Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {riders.map((r) => (
              <tr key={r.id} className="hover:bg-zinc-50">
                <td className="px-5 py-3.5">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-[11px] text-zinc-400">{r.phone}</div>
                </td>
                <td className="px-4 py-3.5 text-zinc-600">{r.zone}</td>
                <td className="px-4 py-3.5 font-bold">{r.activeJobs}</td>
                <td className="px-4 py-3.5">{r.deliveredToday}</td>
                <td className="px-4 py-3.5 font-semibold">
                  Rs {r.codHeld.toLocaleString()}
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      r.status === "ACTIVE"
                        ? "bg-emerald-100 text-emerald-700"
                        : r.status === "BUSY"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-semibold">
                  {r.successRate30d}% success
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ConsoleShell>
  );
}
