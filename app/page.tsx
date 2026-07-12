import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { productModules } from "@/lib/modules";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-med-50 via-white to-cyan-50 px-4 py-8 text-slate-950">
      <section className="mx-auto max-w-6xl">
        <nav className="flex items-center justify-between rounded-[2rem] border border-cyan-100 bg-white/85 p-3 shadow-soft backdrop-blur">
          <Link href="/" className="flex items-center gap-3 rounded-2xl px-2 py-1 focus:outline-none focus:ring-4 focus:ring-cyan-200">
            <span className="grid size-11 place-items-center rounded-2xl bg-med-600 font-black text-white">M</span>
            <span className="font-black">MedFlow AI CRM</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl bg-med-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200"
          >
            Open console <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>

        <div className="grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full bg-cyan-100 px-4 py-2 text-sm font-bold text-med-800 ring-1 ring-cyan-200">
              Enterprise healthcare CRM foundation
            </p>
            <h1 className="mt-6 text-5xl font-black tracking-tight md:text-7xl">
              Hospital operations, clinical care, and AI insight in one calm workspace.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Built from the MedFlow planning documents: role dashboards, patients, appointments, EMR, prescriptions, lab, pharmacy, billing, analytics, notifications, audit logs, and secure architecture scaffolding.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-2xl bg-heal-600 px-6 py-3 font-bold text-white transition hover:bg-heal-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
              >
                Launch dashboard
              </Link>
              <Link
                href="/patients"
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-2xl border border-cyan-200 bg-white px-6 py-3 font-bold text-med-800 transition hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200"
              >
                View patient registry
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-3">
              {["RBAC ready", "Audit-first", "AI-assisted"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="size-5 text-heal-600" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-cyan-100 bg-white p-5 shadow-soft">
            <div className="rounded-[1.5rem] bg-med-900 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-cyan-100">Today</p>
                  <p className="text-3xl font-black">48 appointments</p>
                </div>
                <ShieldCheck className="size-10 text-cyan-200" aria-hidden="true" />
              </div>
              <div className="mt-6 space-y-3">
                {["Reception queue synchronized", "5 abnormal lab alerts", "21 AI follow-up suggestions"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl bg-white/10 p-4">
                    <span>{item}</span>
                    <Sparkles className="size-5 text-cyan-200" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 pb-12 md:grid-cols-2">
          {productModules.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                key={module.title}
                href={module.href}
                className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft transition hover:border-med-300 hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200"
              >
                <Icon className="size-8 text-med-700" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-black">{module.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{module.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
