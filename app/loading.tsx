export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-med-50 px-4">
      <div className="rounded-3xl border border-cyan-100 bg-white p-8 text-center shadow-soft">
        <div className="mx-auto size-12 animate-pulse rounded-2xl bg-med-600" />
        <p className="mt-4 text-sm font-bold text-med-800">Loading MedFlow workspace...</p>
      </div>
    </main>
  );
}
