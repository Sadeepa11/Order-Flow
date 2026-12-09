import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { ChannelBadge } from "@/components/orders/ChannelBadge";
import { listCustomers } from "@/lib/data/demo-store";

export default function CustomersPage() {
  const customers = listCustomers();

  return (
    <ConsoleShell title="Customers">
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total customers", val: "4,812", sub: "+212 this month" },
          { label: "Repeat buyers", val: "1,146", sub: "23.8% of base" },
          { label: "Avg. order value", val: "Rs 5,690", sub: "+4.2%" },
          { label: "Blacklisted", val: "37", sub: "3+ refused COD parcels" },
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
              <th className="px-5 py-3">Customer</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">First Channel</th>
              <th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3">Lifetime Value</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-5 py-3">Last Order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-zinc-50">
                <td className="px-5 py-3.5">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-[11px] text-zinc-400">{c.phone}</div>
                </td>
                <td className="px-4 py-3.5">{c.city}</td>
                <td className="px-4 py-3.5">
                  <ChannelBadge source={c.firstChannel} />
                </td>
                <td className="px-4 py-3.5 font-semibold">{c.ordersCount}</td>
                <td className="px-4 py-3.5 font-semibold">
                  Rs {c.lifetimeValue.toLocaleString()}
                </td>
                <td className="px-4 py-3.5">
                  {c.returnsCount >= 3 ? (
                    <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
                      {c.returnsCount} returns (Prepay)
                    </span>
                  ) : c.returnsCount > 0 ? (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      {c.returnsCount} returns
                    </span>
                  ) : (
                    <span className="text-zinc-400">None</span>
                  )}
                </td>
                <td className="px-5 py-3.5 text-zinc-500">{c.lastOrderAgo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ConsoleShell>
  );
}
