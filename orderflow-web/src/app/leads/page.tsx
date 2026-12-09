"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ConsoleShell } from "@/components/layout/ConsoleShell";
import { ChannelBadge } from "@/components/orders/ChannelBadge";
import { OrderSource } from "@/lib/orders/types";

interface LeadRow {
  id: string;
  name: string;
  phone: string;
  source: OrderSource;
  message: string;
  status: string;
  receivedAgo: string;
}

const INITIAL_LEADS: LeadRow[] = [
  {
    id: "lead-1",
    name: "Chamara Dias",
    phone: "077 123 4567",
    source: "META",
    message: "Smart Watch X2 — 'Price eka kiyanna'",
    status: "New",
    receivedAgo: "4m ago",
  },
  {
    id: "lead-2",
    name: "Ayesha Nawoda",
    phone: "071 884 2210",
    source: "WHATSAPP",
    message: "Wants 2x Hair Serum, Kandy delivery",
    status: "New",
    receivedAgo: "11m ago",
  },
  {
    id: "lead-3",
    name: "Lahiru Madushanka",
    phone: "076 552 1109",
    source: "TIKTOK",
    message: "Comment lead: LED Strip 5m",
    status: "Contacted",
    receivedAgo: "26m ago",
  },
  {
    id: "lead-4",
    name: "Thilini Rajapaksa",
    phone: "070 441 7788",
    source: "GOOGLE",
    message: "Form fill — Blender 3-in-1",
    status: "New",
    receivedAgo: "38m ago",
  },
  {
    id: "lead-5",
    name: "Kavindu Perera",
    phone: "075 229 3341",
    source: "INSTAGRAM",
    message: "DM: size chart request",
    status: "New",
    receivedAgo: "52m ago",
  },
];

export default function LeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [channelFilter, setChannelFilter] = useState<string>("ALL");
  const [convertingId, setConvertingId] = useState<string | null>(null);

  const filtered =
    channelFilter === "ALL"
      ? leads
      : leads.filter((l) => l.source === channelFilter);

  async function handleConvert(leadId: string) {
    setConvertingId(leadId);
    try {
      const res = await fetch(`/api/leads/${leadId}/convert`, {
        method: "POST",
      });
      if (res.ok) {
        const data = await res.json();
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status: "Converted" } : l))
        );
        router.push(`/orders/${data.order.id}`);
      }
    } finally {
      setConvertingId(null);
    }
  }

  return (
    <ConsoleShell title="Lead Inbox">
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Unattended leads", val: "24", sub: "Oldest: 1h 12m ago" },
          { label: "Converted today", val: "61", sub: "+18% conversion 42%" },
          { label: "Avg. response time", val: "7m 40s", sub: "Target under 10m" },
          { label: "Cost per lead", val: "Rs 184", sub: "-6% blended, all ads" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-[14px] border border-black/8 bg-white p-4"
          >
            <div className="text-xs font-medium text-zinc-500">{s.label}</div>
            <div className="mt-1 text-2xl font-bold">{s.val}</div>
            <div className="mt-1 text-xs text-zinc-500">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[14px] border border-black/8 bg-white">
        <div className="flex flex-wrap items-center gap-2 border-b border-black/6 px-5 py-3">
          {["ALL", "META", "WHATSAPP", "TIKTOK", "GOOGLE", "INSTAGRAM"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setChannelFilter(tab)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  channelFilter === tab
                    ? "bg-[#11141A] text-white"
                    : "bg-[#F3F1EC] text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {tab === "ALL" ? "All" : tab}
              </button>
            )
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-black/6 text-[11px] uppercase text-zinc-400">
              <tr>
                <th className="px-5 py-3">Channel</th>
                <th className="px-4 py-3">Lead</th>
                <th className="px-4 py-3">Message / Campaign</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Received</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filtered.map((lead) => (
                <tr key={lead.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-3.5">
                    <ChannelBadge source={lead.source} />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-[#11141A]">
                      {lead.name}
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {lead.phone}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-zinc-600">{lead.message}</td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-zinc-400">
                    {lead.receivedAgo}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => handleConvert(lead.id)}
                      disabled={convertingId === lead.id}
                      className="rounded-[9px] bg-[#FF5B29] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#e54e20] disabled:opacity-50"
                    >
                      {convertingId === lead.id ? "Converting..." : "Convert"}
                    </button>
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
