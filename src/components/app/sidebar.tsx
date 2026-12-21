"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {LayoutDashboard,NotebookPen,CalendarDays,BarChart3,Target,Trophy,Settings,LogOut,Plus,} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { logout } from "@/app/(auth)/actions";

const nav = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/trades",
    label: "Journal",
    icon: NotebookPen,
  },
  {
    href: "/calendar",
    label: "Calendar",
    icon: CalendarDays,
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: BarChart3,
  },
  {
    href: "/goals",
    label: "Goals",
    icon: Target,
  },
  {
    href: "/achievements",
    label: "Achievements",
    icon: Trophy,
  },
  {
    href: "/settings",
    label: "Settings",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-[248px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0d1219]/80 p-5 backdrop-blur-xl lg:flex">
      <Logo className="mb-10 px-1" />

      <Link
        href="/trades/new"
        className="gold-glow mb-6 inline-flex h-11 items-center justify-center gap-2 rounded-[16px] border border-gold/25 bg-gold/10 text-[14px] font-medium text-gold-soft"
      >
        <Plus className="size-4" aria-hidden /> Log a trade
      </Link>

      <nav aria-label="Main" className="flex flex-col gap-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-[14px] px-3 text-[14px] transition-colors",
                active ? "bg-white/[0.06] text-text" : "text-muted hover:bg-white/[0.03] hover:text-text",
              )}
            >
              <Icon className={cn("size-[17px]", active && "text-gold")} aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <form action={logout} className="mt-auto">
        <button
          type="submit"
          className="flex h-10 w-full items-center gap-3 rounded-[14px] px-3 text-[14px] text-muted transition-colors hover:bg-white/[0.03] hover:text-text"
        >
          <LogOut className="size-[17px]" aria-hidden /> Log out
        </button>
      </form>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 gap-1 rounded-[22px] border border-white/[0.08] bg-[#111827]/90 p-1.5 backdrop-blur-xl lg:hidden"
    >
      {[...nav, { href: "/trades/new", label: "Add", icon: Plus }].map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-1 rounded-[16px] py-2 text-[11px]",
              active ? "bg-gold/10 text-gold-soft" : "text-muted",
            )}
          >
            <Icon className="size-[18px]" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
