import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";

const sections = ["Vitals", "Diagnoses", "Allergies", "Clinical notes", "Lab history", "Files", "Care plan"];

export default function EmrPage() {
  return (
    <AppShell>
      <PageHeader eyebrow="Doctor portal" title="Electronic Medical Records" description="Longitudinal patient record view with clinical notes, history, attachments, and audit-ready access patterns." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sections.map((section, index) => (
          <article key={section} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <Badge tone={index < 2 ? "cyan" : "slate"}>{index < 2 ? "Ready for data" : "Module stub"}</Badge>
            <h2 className="mt-4 text-xl font-black">{section}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Structured clinical information block aligned to the EMR and API documentation plans.</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
