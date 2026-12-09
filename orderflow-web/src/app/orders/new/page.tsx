"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { DeliveryMethod, OrderSource, PaymentMethod } from "@/lib/orders/types";

export default function NewOrderPage() {
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Maharagama");
  const [district, setDistrict] = useState("Colombo");
  const [productId, setProductId] = useState("prod-1");
  const [qty, setQty] = useState(1);
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("OWN_RIDER");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [source, setSource] = useState<OrderSource>("MANUAL");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          address,
          city,
          district,
          productId,
          qty,
          deliveryMethod,
          paymentMethod,
          source,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        router.push(`/orders/${data.order.id}`);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <ConsoleShell title="Create order">
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-4xl grid-cols-1 gap-4 lg:grid-cols-3"
      >
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-4 text-sm font-bold">1 · Customer</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-zinc-600">
                  Full name
                </label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Sahan Wickramasinghe"
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-600">
                  Phone (primary)
                </label>
                <input
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="075 229 3341"
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-600">
                  Delivery address
                </label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="No. 88, Temple Road, Maharagama"
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-600">
                  City
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-600">
                  District
                </label>
                <input
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-4 text-sm font-bold">2 · Products</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-600">
                  Product
                </label>
                <select
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                >
                  <option value="prod-1">
                    Smart Watch X2 — Black (Rs 5,900)
                  </option>
                  <option value="prod-4">Hair Serum 60ml (Rs 1,600)</option>
                  <option value="prod-6">Blender 3-in-1 (Rs 5,600)</option>
                  <option value="prod-8">Air Fryer 4.5L (Rs 9,800)</option>
                  <option value="prod-7">
                    Face Wash combo 3 pcs (Rs 1,750)
                  </option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-600">
                  Qty
                </label>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-[#FF5B29]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-black/8 bg-white p-5">
            <h3 className="mb-3 text-sm font-bold">3 · Delivery method</h3>
            <div className="space-y-2 text-xs">
              {[
                {
                  val: "OWN_RIDER" as const,
                  title: "Own delivery rider",
                  desc: "Assign to one of your in-house riders.",
                },
                {
                  val: "COURIER" as const,
                  title: "3rd-party courier",
                  desc: "Waybill created over courier API + tracking link.",
                },
                {
                  val: "PICKUP" as const,
                  title: "Customer pickup",
                  desc: "Customer collects from the Colombo store.",
                },
              ].map((opt) => (
                <label
                  key={opt.val}
                  className={`flex cursor-pointer items-start gap-3 rounded-[9px] border p-3 ${
                    deliveryMethod === opt.val
                      ? "border-[#FF5B29] bg-[#FF5B29]/5"
                      : "border-zinc-200"
                  }`}
                >
                  <input
                    type="radio"
                    checked={deliveryMethod === opt.val}
                    onChange={() => setDeliveryMethod(opt.val)}
                    className="mt-0.5 accent-[#FF5B29]"
                  />
                  <div>
                    <div className="font-semibold">{opt.title}</div>
                    <div className="text-zinc-500">{opt.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-3 text-sm font-bold">Order source & payment</h3>
            <div className="space-y-3">
              <div>
                <label className="font-semibold text-zinc-600">Channel</label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value as OrderSource)}
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 outline-none"
                >
                  <option value="MANUAL">Manual — phone call</option>
                  <option value="WHATSAPP">WhatsApp</option>
                  <option value="META">Meta Ads</option>
                  <option value="TIKTOK">TikTok</option>
                  <option value="GOOGLE">Google Ads</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-zinc-600">Payment</label>
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as PaymentMethod)
                  }
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2 outline-none"
                >
                  <option value="COD">Cash on delivery</option>
                  <option value="BANK_TRANSFER">Bank transfer / paid</option>
                  <option value="ONLINE_LINK">Online payment link</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-5 w-full rounded-[9px] bg-[#FF5B29] py-2.5 text-xs font-semibold text-white hover:bg-[#e54e20] disabled:opacity-50"
            >
              {saving ? "Creating..." : "Create order"}
            </button>
          </div>
        </div>
      </form>
    </ConsoleShell>
  );
}
