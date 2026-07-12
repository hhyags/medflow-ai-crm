import { Badge } from "@/components/badge";
import type { Appointment, Patient } from "@/lib/types";
import Link from "next/link";

export function PatientsTable({ rows }: { rows: Patient[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-cyan-100 bg-white shadow-soft">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-cyan-50 text-xs uppercase tracking-wide text-med-900">
          <tr>
            <th className="px-5 py-4">Patient</th>
            <th className="px-5 py-4">Condition</th>
            <th className="px-5 py-4">Doctor</th>
            <th className="px-5 py-4">Last visit</th>
            <th className="px-5 py-4">Risk</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cyan-50">
          {rows.map((patient) => (
            <tr key={patient.id} className="hover:bg-cyan-50/60">
              <td className="px-5 py-4">
                <Link href={`/patients/${patient.id}`} className="font-bold text-slate-950 underline-offset-4 hover:text-med-700 hover:underline focus:outline-none focus:ring-4 focus:ring-cyan-200">
                  {patient.name}
                </Link>
                <p className="text-xs text-slate-500">{patient.id} · {patient.age} · {patient.gender}</p>
              </td>
              <td className="px-5 py-4 text-slate-700">{patient.condition}</td>
              <td className="px-5 py-4 text-slate-700">{patient.assignedDoctor}</td>
              <td className="px-5 py-4 text-slate-700">{patient.lastVisit}</td>
              <td className="px-5 py-4"><Badge tone={patient.risk}>{patient.risk}</Badge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AppointmentsTable({ rows }: { rows: Appointment[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-cyan-100 bg-white shadow-soft">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-cyan-50 text-xs uppercase tracking-wide text-med-900">
          <tr>
            <th className="px-5 py-4">Time</th>
            <th className="px-5 py-4">Patient</th>
            <th className="px-5 py-4">Clinician</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cyan-50">
          {rows.map((appointment) => (
            <tr key={appointment.id} className="hover:bg-cyan-50/60">
              <td className="px-5 py-4 font-bold text-slate-950">{appointment.time}</td>
              <td className="px-5 py-4 text-slate-700">{appointment.patient}</td>
              <td className="px-5 py-4 text-slate-700">{appointment.clinician}</td>
              <td className="px-5 py-4 text-slate-700">{appointment.department}</td>
              <td className="px-5 py-4"><Badge tone="cyan">{appointment.status}</Badge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
