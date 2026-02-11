import Link from "next/link";

import { projects } from "@/data/profile";

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Projects
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">Case studies</h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700">
          Built to be scanned quickly: problem, what was built, stack, and my specific contribution.
        </p>
      </header>

      <div className="space-y-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-slate-900">{project.title}</h2>
              <div className="flex flex-wrap gap-2">
                {project.links?.map((link) => {
                  const isPlaceholder = link.href === "#";
                  return isPlaceholder ? (
                    <span
                      key={link.label}
                      className="rounded-full border border-dashed border-slate-300 px-3 py-1 text-xs font-medium text-slate-500"
                    >
                      {link.label}
                    </span>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">Problem:</span> {project.problem}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Built:</span> {project.built}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Contribution:</span> {project.contribution}
              </p>
              {project.outcome ? (
                <p>
                  <span className="font-semibold text-slate-900">Outcome:</span> {project.outcome}
                </p>
              ) : null}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
