import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-med-50 px-4">
      <section className="max-w-md rounded-3xl border border-cyan-100 bg-white p-8 text-center shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-med-700">404</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950">That MedFlow page was not found.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">The route may not exist yet or the record ID may be unavailable.</p>
        <Link href="/dashboard" className="mt-6 inline-flex min-h-12 cursor-pointer items-center rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">
          Return to dashboard
        </Link>
      </section>
    </main>
  );
}
