import { OrderSource } from "@/lib/orders/types";

const CHANNEL_META: Record<
  OrderSource,
  { label: string; short: string; bg: string; fg: string }
> = {
  META: { label: "Meta Ads", short: "f", bg: "#E6EEFC", fg: "#1D62D6" },
  WHATSAPP: { label: "WhatsApp", short: "W", bg: "#E3F3E8", fg: "#15803D" },
  TIKTOK: { label: "TikTok", short: "t", bg: "#11141A", fg: "#FFFFFF" },
  GOOGLE: { label: "Google", short: "G", bg: "#FBE9E7", fg: "#C0392B" },
  MANUAL: { label: "Manual", short: "M", bg: "#EFEDE7", fg: "#5A6070" },
  INSTAGRAM: { label: "Instagram", short: "IG", bg: "#FCE7F3", fg: "#BE185D" },
  WEBSITE: { label: "Website", short: "W", bg: "#E1F4F3", fg: "#0B6E6D" },
};

export function ChannelBadge({ source }: { source: OrderSource }) {
  const meta = CHANNEL_META[source] ?? CHANNEL_META.MANUAL;
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#11141A]">
      <span
        className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-[5px] text-[10px] font-extrabold"
        style={{ backgroundColor: meta.bg, color: meta.fg }}
      >
        {meta.short}
      </span>
      {meta.label}
    </span>
  );
}
