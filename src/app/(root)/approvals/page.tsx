import Link from "next/link";

export default function ApprovalsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard"
          className="text-sm text-sky-400 hover:text-sky-300"
        >
          ← Back to dashboard
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">Approvals</h1>
        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-slate-400">
            There are no pending approval requests.
          </p>
        </section>
      </div>
    </main>
  );
}
