"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, Suspense } from "react";

interface NavItem {
  href: string;
  label: string;
  pill?: string;
  pillGhost?: boolean;
}

const NAV_SECTIONS: { section: string; items: NavItem[] }[] = [
  {
    section: "MAIN",
    items: [
      { href: "/dashboard", label: "Dashboard" },
      { href: "/leads", label: "Lead Inbox", pill: "24" },
      { href: "/orders", label: "Orders", pill: "112", pillGhost: true },
      { href: "/customers", label: "Customers" },
      { href: "/products", label: "Products" },
    ],
  },
  {
    section: "DELIVERY",
    items: [
      { href: "/deliveries", label: "Dispatch Board", pill: "38", pillGhost: true },
      { href: "/riders", label: "Own Riders" },
      { href: "/couriers", label: "Courier Partners" },
    ],
  },
  {
    section: "ENGAGE",
    items: [
      { href: "/messaging", label: "Messaging" },
      { href: "/reports", label: "Reports" },
      { href: "/settings", label: "Settings" },
    ],
  },
];

function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {NAV_SECTIONS.map((group) => (
        <div key={group.section}>
          <div className="mb-1.5 px-2.5 text-[10px] font-bold tracking-widest text-zinc-500">
            {group.section}
          </div>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-[9px] px-3 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#FF5B29] text-white font-semibold"
                      : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.pill && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                        active
                          ? "bg-white/20 text-white"
                          : item.pillGhost
                          ? "bg-white/10 text-zinc-300"
                          : "bg-[#FF5B29] text-white"
                      }`}
                    >
                      {item.pill}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function ConsoleShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F3F1EC] text-[#11141A]">
      {/* Dark Sidebar (#11141A) */}
      <aside className="hidden w-[236px] shrink-0 flex-col bg-[#11141A] text-white md:flex">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 border-b border-white/10 px-5 py-4"
        >
          <Image
            src="/logo-mark.svg"
            alt="OrderFlow"
            width={34}
            height={34}
            priority
          />
          <div>
            <div className="text-[15px] font-bold tracking-tight text-white">
              OrderFlow
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Ops Console
            </div>
          </div>
        </Link>

        <Suspense fallback={<div className="flex-1" />}>
          <SidebarNav />
        </Suspense>

        <div className="border-t border-white/10 p-3.5">
          <div className="flex items-center justify-between rounded-[9px] bg-white/5 px-3 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5B29]/20 text-xs font-bold text-[#FF5B29]">
                NP
              </span>
              <div>
                <div className="text-xs font-semibold text-white">
                  Nuwan Perera
                </div>
                <div className="text-[10.5px] text-zinc-400">
                  Operations Manager
                </div>
              </div>
            </div>
            <Link
              href="/login"
              className="text-[10.5px] text-zinc-400 hover:text-white"
            >
              Sign out
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-black/10 bg-white px-6">
          <div className="flex items-center gap-3">
            <h1 className="text-[15px] font-semibold text-[#11141A]">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/t/k3f9Qa7Lp2"
              target="_blank"
              className="hidden rounded-[9px] border border-black/10 bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[#11141A] hover:bg-black/5 sm:inline-flex"
            >
              Preview Tracking Page ↗
            </Link>
            <Link
              href="/orders/new"
              className="rounded-[9px] bg-[#FF5B29] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#e54e20]"
            >
              + New Order
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
