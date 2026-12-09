"use client";

import { useState } from "react";
import { ConsoleShell } from "@/components/layout/ConsoleShell";

export default function SettingsPage() {
  const [rules, setRules] = useState([
    {
      id: "confirm-cod",
      title: "Require confirmation call before packing",
      desc: "COD orders over Rs 5,000 cannot be packed until an agent confirms.",
      enabled: true,
    },
    {
      id: "auto-courier",
      title: "Auto-route to courier outside rider zones",
      desc: "When an order is packed and its city has no rider coverage.",
      enabled: true,
    },
    {
      id: "block-refusers",
      title: "Block repeat COD refusers",
      desc: "Customers with 3+ refused parcels need prepayment.",
      enabled: true,
    },
    {
      id: "reserve-stock",
      title: "Reserve stock on confirmation",
      desc: "Released automatically on cancellation or return.",
      enabled: true,
    },
  ]);

  return (
    <ConsoleShell title="Settings">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-4 text-sm font-bold">Business profile</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="font-semibold text-zinc-500">
                  Business name
                </label>
                <input
                  defaultValue="Lanka Trends (Pvt) Ltd"
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-zinc-500">
                  Shop name on SMS
                </label>
                <input
                  defaultValue="OrderFlow"
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-zinc-500">
                  Support hotline
                </label>
                <input
                  defaultValue="011 234 5678"
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-zinc-500">Currency</label>
                <input
                  defaultValue="LKR — Sri Lankan Rupee"
                  readOnly
                  className="mt-1 w-full rounded-[9px] border border-zinc-200 bg-zinc-50 px-3 py-2"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-4 text-sm font-bold">Order rules</h3>
            <div className="divide-y divide-black/5">
              {rules.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div>
                    <div className="font-semibold text-[#11141A]">
                      {r.title}
                    </div>
                    <div className="text-zinc-500">{r.desc}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRules((prev) =>
                        prev.map((item) =>
                          item.id === r.id
                            ? { ...item, enabled: !item.enabled }
                            : item
                        )
                      )
                    }
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      r.enabled
                        ? "bg-[#FF5B29] text-white"
                        : "bg-zinc-200 text-zinc-600"
                    }`}
                  >
                    {r.enabled ? "Enabled" : "Disabled"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[14px] border border-black/8 bg-white p-5 text-xs">
            <h3 className="mb-3 text-sm font-bold">Integrations</h3>
            <div className="space-y-2.5">
              {[
                ["Meta Lead Ads", "Connected"],
                ["Google Ads", "Connected"],
                ["TikTok Lead Gen", "Connected"],
                ["WhatsApp Cloud API", "Connected"],
                ["SMS Gateway (Dialog)", "Connected"],
              ].map(([name, status]) => (
                <div
                  key={name}
                  className="flex items-center justify-between rounded-[9px] bg-[#F3F1EC] px-3 py-2"
                >
                  <span className="font-semibold">{name}</span>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}
