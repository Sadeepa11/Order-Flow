"use client";

import { useState } from "react";
import { ConsoleShell } from "@/components/layout/ConsoleShell";

const DEFAULT_RULES = [
  {
    id: "r1",
    label: "Order confirmed",
    channel: "SMS",
    template:
      "Hi {name}, your order {order_id} is confirmed. Total {amount} ({payment}).",
    sent: 412,
    active: true,
  },
  {
    id: "r2",
    label: "Packed",
    channel: "SMS",
    template:
      "Good news {name}! Order {order_id} is packed and leaving our warehouse today.",
    sent: 388,
    active: true,
  },
  {
    id: "r3",
    label: "Dispatched",
    channel: "SMS + WhatsApp",
    template:
      "Your parcel is on the way with {carrier}. Track it live: {tracking_url}",
    sent: 371,
    active: true,
  },
  {
    id: "r4",
    label: "Out for delivery",
    channel: "SMS",
    template:
      "{name}, your parcel arrives {eta}. Please keep {amount} ready. Rider: {rider_phone}",
    sent: 344,
    active: true,
  },
  {
    id: "r5",
    label: "Delivered",
    channel: "SMS",
    template:
      "Delivered! Thanks for shopping with {shop}. Rate your experience: {review_url}",
    sent: 329,
    active: true,
  },
];

export default function MessagingPage() {
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [selectedId, setSelectedId] = useState("r3");

  const activeRule = rules.find((r) => r.id === selectedId) ?? rules[0];
  const previewText = activeRule.template
    .replace("{name}", "Kasun")
    .replace("{order_id}", "#OF-10482")
    .replace("{amount}", "Rs 7,450")
    .replace("{payment}", "COD")
    .replace("{carrier}", "Koombiyo Express")
    .replace("{tracking_url}", "ofl.lk/t/k3f9Qa7Lp2")
    .replace("{rider_phone}", "077 991 2210")
    .replace("{eta}", "today before 6:00 PM")
    .replace("{shop}", "OrderFlow")
    .replace("{review_url}", "ofl.lk/r/k3f9Qa7Lp2");

  return (
    <ConsoleShell title="Messaging & automation">
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Messages sent today", val: "1,890", sub: "SMS 1,642 · WhatsApp 248" },
          { label: "Delivery rate", val: "98.4%", sub: "+0.6% vs last week" },
          { label: "Failed / invalid numbers", val: "31", sub: "Flagged on the order" },
          { label: "SMS credits left", val: "1,240", sub: "~2 days of volume" },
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="overflow-x-auto rounded-[14px] border border-black/8 bg-white lg:col-span-2">
          <div className="border-b border-black/6 px-5 py-3.5 text-sm font-bold">
            Automation rules
          </div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
              <tr>
                <th className="px-5 py-3">Rule</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Sent (30d)</th>
                <th className="px-5 py-3 text-right">Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {rules.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  className={`cursor-pointer hover:bg-zinc-50 ${
                    selectedId === r.id ? "bg-[#FF5B29]/5" : ""
                  }`}
                >
                  <td className="px-5 py-3.5 font-semibold">{r.label}</td>
                  <td className="px-4 py-3.5 text-zinc-600">{r.channel}</td>
                  <td className="px-4 py-3.5">{r.sent}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setRules((prev) =>
                          prev.map((item) =>
                            item.id === r.id
                              ? { ...item, active: !item.active }
                              : item
                          )
                        );
                      }}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        r.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      {r.active ? "On" : "Off"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
          <h3 className="text-sm font-bold">
            Template editor · {activeRule.label}
          </h3>
          <textarea
            rows={4}
            value={activeRule.template}
            onChange={(e) =>
              setRules((prev) =>
                prev.map((item) =>
                  item.id === activeRule.id
                    ? { ...item, template: e.target.value }
                    : item
                )
              )
            }
            className="mt-3 w-full rounded-[9px] border border-zinc-200 p-3 text-xs outline-none focus:border-[#FF5B29]"
          />
          <div className="mt-1.5 text-[11px] text-zinc-400">
            {previewText.length} characters ·{" "}
            {Math.max(1, Math.ceil(previewText.length / 160))} SMS segment(s)
          </div>

          <div className="mt-4 rounded-[12px] bg-[#11141A] p-4 text-white">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Phone Preview
            </div>
            <div className="mt-2 rounded-[9px] bg-white/10 p-3 text-xs leading-5">
              {previewText}
            </div>
            <div className="mt-2 text-[10px] text-zinc-400">
              Sender ID: ORDERFLOW
            </div>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}
