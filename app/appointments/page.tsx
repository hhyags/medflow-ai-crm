import { AppShell } from "@/components/app-shell";
import { AppointmentsTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { createAppointmentAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";
import { appointmentLifecycle } from "@/lib/workflow";

export default function AppointmentsPage() {
  const { appointments } = getStore();

  return (
    <AppShell>
      <PageHeader
        eyebrow="Reception workflow"
        title="Appointment lifecycle"
        description="Booking, check-in, waiting queue, consultation state, completion, cancellations, and notification-ready status changes."
      />
      <section className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
        <div className="space-y-6">
          <form action={createAppointmentAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-black">Create booking</h2>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="patient" className="text-sm font-bold text-slate-700">Patient</label>
                <input id="patient" name="patient" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Patient name" />
              </div>
              <div>
                <label htmlFor="clinician" className="text-sm font-bold text-slate-700">Clinician</label>
                <input id="clinician" name="clinician" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Doctor name" />
              </div>
              <div>
                <label htmlFor="department" className="text-sm font-bold text-slate-700">Department</label>
                <input id="department" name="department" className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="General Medicine" />
              </div>
              <div>
                <label htmlFor="time" className="text-sm font-bold text-slate-700">Time</label>
                <input id="time" name="time" type="time" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" />
              </div>
              <button className="min-h-12 w-full cursor-pointer rounded-2xl bg-heal-600 px-5 py-3 font-bold text-white hover:bg-heal-700 focus:outline-none focus:ring-4 focus:ring-emerald-200">Book appointment</button>
            </div>
          </form>
          <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black">Lifecycle</h2>
            <ol className="mt-4 space-y-3">
              {appointmentLifecycle.map((step) => (
                <li key={step} className="rounded-2xl bg-cyan-50 px-4 py-3 text-sm font-semibold text-slate-700">{step}</li>
              ))}
            </ol>
          </article>
        </div>
        <AppointmentsTable rows={appointments.slice(0, 15)} />
      </section>
    </AppShell>
  );
}
