export default function Home() {
  return (
    <main className="mx-auto my-16 w-full max-w-[640px] px-6">
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">
            cekdevpulse
          </h1>
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs text-sky-400">
            Next.js App Router
          </span>
        </div>

        <p className="mb-4 text-slate-300">
          Sandbox project for testing DevPulse{" "}
          <strong className="font-semibold text-slate-100">Git &amp; CI</strong>{" "}
          features:
        </p>

        <ul className="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Local Dirty Git Repositories (uncommitted files &amp; unpushed
            commits)
          </li>
          <li>
            GitHub Actions workflow runs (
            <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-sm text-sky-400">
              .github/workflows/ci.yml
            </code>
            )
          </li>
          <li>Vercel GitHub Deployments &amp; Commit Statuses update v2</li>
        </ul>
      </div>
    </main>
  );
}
