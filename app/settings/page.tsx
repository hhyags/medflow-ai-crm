import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { roles } from "@/lib/mock-data";
import { rolePermissions } from "@/lib/rbac";

export default function SettingsPage() {
  return (
    <AppShell>
      <PageHeader eyebrow="Administration" title="Settings and role permissions" description="RBAC, clinic profile, departments, lookup tables, integrations, notification templates, rate limits, and security policy." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {roles.map((role) => (
          <article key={role} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <Badge tone="cyan">Role</Badge>
            <h2 className="mt-4 text-xl font-black">{role}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Permissions can be mapped per module, action, and hospital branch.</p>
          </article>
        ))}
      </section>
      <section className="mt-8 rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-black">Permission matrix</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Initial access model for the RBAC implementation. Production authorization should enforce these rules again on the server.</p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-cyan-50 text-xs uppercase tracking-wide text-med-900">
              <tr>
                <th className="rounded-l-2xl px-4 py-3">Role</th>
                <th className="px-4 py-3">Modules</th>
                <th className="rounded-r-2xl px-4 py-3">Typical permissions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-50">
              {roles.map((role) => {
                const modules = Object.entries(rolePermissions[role]);
                const permissions = Array.from(new Set(modules.flatMap(([, values]) => values ?? [])));

                return (
                  <tr key={role}>
                    <td className="px-4 py-4 font-black">{role}</td>
                    <td className="px-4 py-4 text-slate-700">{modules.map(([module]) => module).join(", ")}</td>
                    <td className="px-4 py-4 text-slate-700">{permissions.join(", ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
