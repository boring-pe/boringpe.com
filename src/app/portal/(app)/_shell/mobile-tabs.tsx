"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import type { SectionId } from "@/lib/rbac";
import { NAV_ICONS } from "./nav-icons";

export type MobileTab = { id: SectionId; href: string; label: string };

/** The phone's app bar: the few pages used every day, then the rest of the menu. */
export function MobileTabBar({ tabs, moreOpen, onMore }: { tabs: MobileTab[]; moreOpen: boolean; onMore: () => void }) {
  const path = usePathname();
  if (tabs.length === 0) return null;
  const here = (href: string) => path === href || path.startsWith(`${href}/`);
  return (
    <nav
      aria-label="App"
      className="print:hidden fixed inset-x-0 bottom-0 z-30 border-t border-slate-800 bg-slate-950/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "max(0.35rem, env(safe-area-inset-bottom))" }}
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${tabs.length + 1}, minmax(0, 1fr))` }}>
        {tabs.map((tab) => {
          const Icon = NAV_ICONS[tab.id];
          const on = here(tab.href);
          return (
            <li key={tab.id}>
              <Link href={tab.href} aria-current={on ? "page" : undefined} className={`flex flex-col items-center gap-1 px-1 py-2 text-[11px] font-medium ${on ? "text-white" : "text-slate-500"}`}>
                <Icon aria-hidden className="h-5 w-5" />
                {tab.label}
              </Link>
            </li>
          );
        })}
        <li>
          <button type="button" onClick={onMore} aria-expanded={moreOpen} aria-controls="portal-nav" className={`flex w-full flex-col items-center gap-1 px-1 py-2 text-[11px] font-medium ${moreOpen ? "text-white" : "text-slate-500"}`}>
            <Menu aria-hidden className="h-5 w-5" />
            More
          </button>
        </li>
      </ul>
    </nav>
  );
}
