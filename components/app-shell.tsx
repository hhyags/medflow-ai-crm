"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { navigation } from "@/lib/modules";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gradient-to-br from-med-50 via-white to-cyan-50 text-slate-950">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-med-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <aside className="fixed inset-y-4 left-4 z-30 hidden w-72 rounded-[2rem] border border-cyan-100 bg-white/90 p-4 shadow-soft backdrop-blur xl:block">
        <Link href="/" className="flex items-center gap-3 rounded-2xl px-3 py-2 focus:outline-none focus:ring-4 focus:ring-cyan-200">
          <span className="grid size-11 place-items-center rounded-2xl bg-med-600 text-lg font-black text-white">M</span>
          <span>
            <span className="block text-lg font-bold">MedFlow</span>
            <span className="block text-xs font-semibold text-med-700">AI CRM</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="mt-6 space-y-1">
          {navigation.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-cyan-200",
                  active ? "bg-med-600 text-white" : "text-slate-700 hover:bg-cyan-50 hover:text-med-800"
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="xl:pl-80">
        <header className="sticky top-0 z-20 border-b border-cyan-100 bg-white/80 px-4 py-4 backdrop-blur lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="relative hidden min-w-80 md:block">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <label className="sr-only" htmlFor="global-search">Search patients, appointments, or records</label>
              <input
                id="global-search"
                className="w-full rounded-2xl border border-cyan-100 bg-white px-11 py-3 text-sm outline-none transition focus:border-med-500 focus:ring-4 focus:ring-cyan-100"
                placeholder="Search patients, appointments, records"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="grid size-11 cursor-pointer place-items-center rounded-2xl border border-cyan-100 bg-white text-slate-700 transition hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200" aria-label="Open notifications">
                <Bell className="size-5" />
              </button>
              <div className="rounded-2xl border border-cyan-100 bg-white px-4 py-2">
                <p className="text-sm font-bold">Admin Console</p>
                <p className="text-xs text-slate-500">Enterprise clinic</p>
              </div>
            </div>
          </div>
        </header>
        <main id="main" className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
