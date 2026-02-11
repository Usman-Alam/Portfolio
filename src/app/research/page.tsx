import { research } from "@/data/profile";

export default function ResearchPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Research
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">Human-centered AI & ML</h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700">
          Concise briefs: problem, contributions, methods, and where the work is headed. Built for 30–60 second scans.
        </p>
      </header>

      <div className="space-y-6">
        {research.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                {item.area}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Problem: </span>
              {item.problem}
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.15em] text-slate-500">
                  Contributions
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {item.contributions.map((line) => (
                    <li key={line} className="rounded-lg bg-slate-50 px-3 py-2">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Methods</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {item.methods.map((method) => (
                    <li key={method} className="rounded-lg bg-slate-50 px-3 py-2">
                      {method}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {item.outcome ? (
              <p className="mt-3 text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Outcome:</span> {item.outcome}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
