"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-med-50 px-4">
      <section className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Something needs attention</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950">The workspace could not load.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">Please try again. If this continues, check the deployment logs and API health endpoint.</p>
        <button onClick={reset} className="mt-6 min-h-12 cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">
          Try again
        </button>
      </section>
    </main>
  );
}
