import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { queueNotificationAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function NotificationsPage() {
  const { notifications } = getStore();

  return (
    <AppShell>
      <PageHeader eyebrow="Notification service" title="Message center" description="SMS, email, WhatsApp-style provider hooks, appointment reminders, lab alerts, payment confirmations, and care follow-ups." />
      <section className="grid gap-6 xl:grid-cols-[0.65fr_1.35fr]">
        <form action={queueNotificationAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Queue message</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="recipient" className="text-sm font-bold text-slate-700">Recipient</label>
              <input id="recipient" name="recipient" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="+91..." />
            </div>
            <div>
              <label htmlFor="template" className="text-sm font-bold text-slate-700">Message template</label>
              <input id="template" name="template" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Follow-up reminder" />
            </div>
            <button className="min-h-12 w-full cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Queue notification</button>
          </div>
        </form>
        <div className="space-y-3">
          {notifications.slice(0, 40).map((item) => (
            <article key={item.id} className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft">
              <p className="font-bold">{item.template}</p>
              <p className="mt-1 text-sm text-slate-600">{item.channel} · {item.recipient} · {item.status} · {item.createdAt}</p>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
