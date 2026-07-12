"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { demoUsers, type DemoSession, type DemoUser } from "@/lib/demo-auth";

export function DemoLoginForm() {
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState("SA001");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const selectedUser = useMemo(() => demoUsers.find((user) => user.employeeId === employeeId), [employeeId]);

  async function login(options?: { user?: DemoUser; quickAccess?: boolean }) {
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employeeId: options?.user?.employeeId ?? employeeId,
          password,
          quickAccess: options?.quickAccess === true,
        }),
      });
      const payload = await response.json();

      if (!response.ok || !payload.user) {
        setError("Invalid demo credentials. Use quick demo access or enter the demo password.");
        return;
      }

      const session: DemoSession = payload.user;
      window.sessionStorage.setItem("medflow-demo-session", JSON.stringify(session));
      router.push(session.dashboardPath);
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function quickLogin(user: DemoUser) {
    setEmployeeId(user.employeeId);
    setPassword("");
    void login({ user, quickAccess: true });
  }

  return (
    <section className="grid min-h-screen place-items-center bg-gradient-to-br from-med-50 via-white to-cyan-50 px-4 py-8">
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] border border-cyan-100 bg-white p-8 shadow-soft">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-med-700">College demo login</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950">MedFlow AI CRM</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Use demo credentials only. This prototype is fully self-contained and does not connect to a real hospital database.
          </p>
          <form
            className="mt-8 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              login();
            }}
          >
            <div>
              <label htmlFor="employeeId" className="text-sm font-bold text-slate-700">Employee ID / Patient ID</label>
              <input
                id="employeeId"
                value={employeeId}
                onChange={(event) => setEmployeeId(event.target.value.toUpperCase())}
                className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200"
                placeholder="SA001"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-bold text-slate-700">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200"
                placeholder="Enter demo password"
              />
            </div>
            {error ? <p className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
            <button disabled={submitting} className="min-h-12 w-full cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white transition hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? "Signing in..." : "Login"}
            </button>
          </form>
          {selectedUser ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-cyan-50 p-4">
              <Image src={selectedUser.profilePhoto} alt="" width={44} height={44} className="rounded-2xl" />
              <div>
                <p className="font-black text-slate-950">{selectedUser.name}</p>
                <p className="text-sm text-slate-600">{selectedUser.role} · {selectedUser.department}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="rounded-[2rem] border border-cyan-100 bg-white p-8 shadow-soft">
          <h2 className="text-2xl font-black text-slate-950">Quick Demo Access</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">One click opens the correct role dashboard using a sanitized demo session.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {demoUsers.map((user) => (
              <button
                key={user.employeeId}
                onClick={() => quickLogin(user)}
                className="flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border border-cyan-100 bg-cyan-50 p-3 text-left transition hover:border-med-300 hover:bg-cyan-100 focus:outline-none focus:ring-4 focus:ring-cyan-200"
              >
                <Image src={user.profilePhoto} alt="" width={40} height={40} className="rounded-xl" />
                <span>
                  <span className="block font-black text-slate-950">Login as {user.role}</span>
                  <span className="block text-xs font-semibold text-slate-600">{user.employeeId} · {user.department}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
