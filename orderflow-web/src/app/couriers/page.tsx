import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { listCouriers } from "@/lib/data/demo-store";

export default function CouriersPage() {
  const couriers = listCouriers();

  return (
    <ConsoleShell title="Courier partners">
      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {couriers.map((c) => (
          <div
            key={c.id}
            className="rounded-[14px] border border-black/8 bg-white p-5 text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-[#11141A]">{c.name}</h3>
                <span
                  className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                    c.state === "CONNECTED"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-zinc-100 text-zinc-500"
                  }`}
                >
                  {c.state === "CONNECTED" ? "Connected" : "Not connected"}
                </span>
              </div>
              <span className="rounded-[9px] border border-black/10 px-3 py-1 font-semibold">
                {c.state === "CONNECTED" ? "Settings" : "Connect"}
              </span>
            </div>

            <p className="mt-3 text-zinc-500">{c.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/6 pt-3">
              <div>
                <span className="text-zinc-400">Coverage:</span>{" "}
                <strong>{c.coverage}</strong>
              </div>
              <div>
                <span className="text-zinc-400">Base rate:</span>{" "}
                <strong>{c.baseRate}</strong>
              </div>
              <div>
                <span className="text-zinc-400">Remittance:</span>{" "}
                <strong>{c.remittance}</strong>
              </div>
              <div>
                <span className="text-zinc-400">Active parcels:</span>{" "}
                <strong>{c.activeParcels}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-black/8 bg-white">
        <div className="border-b border-black/6 px-5 py-3.5 text-sm font-bold">
          Status mapping
        </div>
        <table className="w-full text-left text-xs">
          <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
            <tr>
              <th className="px-5 py-3">Partner Code</th>
              <th className="px-4 py-3">Partner Label</th>
              <th className="px-4 py-3">OrderFlow Status</th>
              <th className="px-5 py-3">Customer SMS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {[
              ["1", "Parcel registered", "DISPATCHED", "Sent — with tracking link"],
              ["3", "In transit to branch", "DISPATCHED", "Suppressed"],
              ["5", "Out for delivery", "OUT_FOR_DELIVERY", "Sent — 'keep Rs X ready'"],
              ["7", "Delivered & cash collected", "DELIVERED", "Sent — thank-you + review link"],
              ["9", "Customer not available", "DELIVERY_FAILED", "Sent — reschedule prompt"],
              ["12", "Return to sender", "RETURNED", "Suppressed"],
            ].map(([code, label, status, sms]) => (
              <tr key={code}>
                <td className="px-5 py-3 font-mono font-bold">{code}</td>
                <td className="px-4 py-3">{label}</td>
                <td className="px-4 py-3 font-semibold">{status}</td>
                <td className="px-5 py-3 text-zinc-500">{sms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ConsoleShell>
  );
}
