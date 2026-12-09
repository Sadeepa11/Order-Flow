import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { listProducts } from "@/lib/data/demo-store";

export default function ProductsPage() {
  const products = listProducts();

  return (
    <ConsoleShell title="Products & stock">
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Active SKUs", val: String(products.length), sub: "Catalog items" },
          { label: "Low stock", val: "1", sub: "Below reorder level" },
          { label: "Out of stock", val: "1", sub: "Hidden from order form" },
          { label: "Stock value", val: "Rs 4.2M", sub: "On-hand valuation" },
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
              <th className="px-5 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">On Hand</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3">30d Velocity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {products.map((p) => {
              const status =
                p.onHand === 0
                  ? { label: "Out of stock", cls: "bg-red-100 text-red-700" }
                  : p.onHand <= p.reorderLevel
                  ? { label: "Low stock", cls: "bg-amber-100 text-amber-800" }
                  : { label: "In stock", cls: "bg-emerald-100 text-emerald-700" };
              return (
                <tr key={p.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-3.5">
                    <div className="font-semibold">{p.name}</div>
                    <div className="font-mono text-[11px] text-zinc-400">
                      {p.sku}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-zinc-600">{p.category}</td>
                  <td className="px-4 py-3.5 font-semibold">
                    Rs {p.price.toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5 font-bold">{p.onHand}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status.cls}`}
                    >
                      {status.label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-zinc-600">
                    {p.sold30d} sold / 30 days
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ConsoleShell>
  );
}
