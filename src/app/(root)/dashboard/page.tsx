import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sky-400">OneApp</p>
            <h1 className="mt-1 text-3xl font-semibold">Dashboard</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/timesheet"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-slate-500"
            >
              Timesheets
            </Link>
            <Link
              href="/approvals"
              className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
            >
              Approvals
            </Link>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          {[
            ["Hours this week", "32.5", "of 40 hours"],
            ["Pending approvals", "6", "timesheets"],
            ["Invoiced", "$12,840", "this month"],
          ].map(([label, value, detail]) => (
            <article
              key={label}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-3 text-3xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold">Welcome back</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Review your weekly hours, submit timesheets, and manage approval
            requests from the navigation above.
          </p>
        </section>
      </div>
    </main>
  );
}
