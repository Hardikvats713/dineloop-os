"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MonitorSmartphone,
  ChefHat,
  QrCode,
  UtensilsCrossed,
  Users,
  MessageSquareHeart,
  TicketCheck,
  BarChart3,
  Settings,
} from "lucide-react";

const NAV_GROUPS = [
  {
    title: "Operations",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard, activeBg: "from-indigo-600 to-violet-600 shadow-indigo-500/25", iconTint: "text-indigo-500" },
      { href: "/dashboard/pos", label: "POS Billing", icon: MonitorSmartphone, activeBg: "from-orange-500 to-amber-500 shadow-orange-500/25", iconTint: "text-orange-500" },
      { href: "/dashboard/orders", label: "Kitchen (KDS)", icon: ChefHat, activeBg: "from-rose-500 to-pink-500 shadow-rose-500/25", iconTint: "text-rose-500" },
      { href: "/dashboard/tables", label: "Tables & QRs", icon: QrCode, activeBg: "from-emerald-500 to-teal-500 shadow-emerald-500/25", iconTint: "text-emerald-500" },
    ],
  },
  {
    title: "Menu & CRM",
    items: [
      { href: "/dashboard/menu", label: "Menu Catalog", icon: UtensilsCrossed, activeBg: "from-amber-500 to-orange-500 shadow-amber-500/25", iconTint: "text-amber-500" },
      { href: "/dashboard/customers", label: "Guests CRM", icon: Users, activeBg: "from-sky-500 to-blue-600 shadow-sky-500/25", iconTint: "text-sky-500" },
      { href: "/dashboard/campaigns", label: "Campaigns", icon: MessageSquareHeart, activeBg: "from-emerald-500 to-teal-600 shadow-emerald-500/25", iconTint: "text-emerald-600" },
      { href: "/dashboard/redeem", label: "Redeem Coupon", icon: TicketCheck, activeBg: "from-violet-600 to-fuchsia-600 shadow-violet-500/25", iconTint: "text-violet-500" },
    ],
  },
  {
    title: "Business",
    items: [
      { href: "/dashboard/reports", label: "Sales Reports", icon: BarChart3, activeBg: "from-indigo-600 to-sky-500 shadow-indigo-500/25", iconTint: "text-indigo-500" },
      { href: "/dashboard/settings", label: "Settings", icon: Settings, activeBg: "from-slate-700 to-slate-900 shadow-slate-500/25", iconTint: "text-slate-500" },
    ],
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.title}>
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            {group.title}
          </p>
          <div className="mt-2 space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? `bg-gradient-to-r text-white shadow-md ${item.activeBg}`
                      : "text-slate-600 hover:bg-white/90 hover:text-slate-900 hover:shadow-2xs"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                      isActive
                        ? "bg-white/20 text-white"
                        : `bg-slate-100/90 ${item.iconTint} group-hover:scale-105`
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
