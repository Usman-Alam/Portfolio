"use client";

import Link from "next/link";
import { useEffect } from "react";

import {
  competitions,
  education,
  highlights,
  honors,
  industry,
  profile,
  projects,
  research,
  teaching,
} from "@/data/profile";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.25 },
    );

    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const topCourses = education.courses.slice(0, 6);

  return (
    <div className="space-y-16">
      <section id="home" className="scroll-mt-28 px-2 py-12 text-[#e5e7eb] fade-up" data-animate>
        <div className="mx-auto max-w-6xl space-y-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Portfolio</p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl text-white">{profile.name}</h1>
            <p className="text-lg font-medium text-[#f6f3c2]">{profile.title}</p>
            <p className="max-w-2xl text-base leading-relaxed text-[#e4ebdf]">{profile.summary}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#projects"
                className="rounded-full bg-gradient-to-r from-[#e37434] via-[#f6f3c2] to-[#4b9da9] px-4 py-2 text-sm font-semibold text-[#0f1c1e] shadow-sm transition-transform hover:translate-y-[-1px]"
              >
                View projects
              </Link>
              <Link
                href={profile.resume}
                className="rounded-full border border-[#f6f3c2]/70 px-4 py-2 text-sm font-semibold text-[#f6f3c2] transition-colors hover:bg-white/15"
              >
                Download resume
              </Link>
              <Link
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#f6f3c2]/60 px-4 py-2 text-sm font-semibold text-[#f6f3c2] transition-colors hover:bg-white/15"
              >
                GitHub
              </Link>
              <Link
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#f6f3c2]/60 px-4 py-2 text-sm font-semibold text-[#f6f3c2] transition-colors hover:bg-white/15"
              >
                LinkedIn
              </Link>
            </div>
          </div>

          <div className="orbit-hover rounded-3xl bg-white/8 p-4 shadow-sm">
            <div className="aspect-square w-full rounded-2xl bg-gradient-to-br from-[#91c6bc]/22 via-[#4b9da9]/18 to-[#e37434]/16 ring-1 ring-white/12" />
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-6xl gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="orbit-hover rounded-2xl bg-white/5 p-4 ring-1 ring-[#4b9da9]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e37434]">{item.label}</p>
              <p className="mt-1 text-[#f8fafc]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="industry" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-6 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Industry</p>
            <h2 className="text-3xl font-semibold text-white">Shipped in production-like settings</h2>
            <p className="max-w-3xl text-base text-[#e4ebdf]">
              Safety-first AI and frontend modernization—ordered by impact and recency.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {industry.map((item) => (
              <article
                key={`${item.company}-${item.role}`}
                className="orbit-hover space-y-3 rounded-2xl border border-[#4b9da9] bg-white/5 p-6 shadow-sm hover:bg-white/10"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#f6f3c2]">{item.company}</p>
                    <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                    <p className="text-sm text-[#e4ebdf]">{item.location}</p>
                  </div>
                  <span className="rounded-full bg-gradient-to-r from-[#e37434] via-[#f6f3c2] to-[#4b9da9] px-3 py-1 text-xs font-semibold text-[#0f1c1e] shadow-sm">
                    {item.dates}
                  </span>
                </div>
                <p className="text-sm text-[#e4ebdf]">{item.summary}</p>
                <ul className="space-y-2 text-sm text-[#e4ebdf]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-6 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Research</p>
            <h2 className="text-3xl font-semibold text-white">Human-centered AI</h2>
            <p className="max-w-3xl text-base text-[#e4ebdf]">
              Concise briefs: problem, contributions, methods, and where the work is headed.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {research.map((item) => (
              <article
                key={item.title}
                className="orbit-hover flex flex-col justify-between rounded-2xl border border-[#4b9da9] bg-white/5 p-6 shadow-sm hover:bg-white/10"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <span className="rounded-full bg-[#e37434] px-3 py-1 text-xs font-semibold text-[#0f1c1e]">
                      {item.area}
                    </span>
                  </div>
                  <p className="text-sm text-[#e4ebdf]">
                    <span className="font-semibold text-white">Problem:</span> {item.problem}
                  </p>
                </div>
                <div className="mt-3 space-y-3 text-sm text-[#e4ebdf]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#f6f3c2]">Contributions</p>
                    <ul className="mt-1 space-y-1">
                      {item.contributions.map((line) => (
                        <li key={line} className="rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/10">
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#f6f3c2]">Methods</p>
                    <ul className="mt-1 space-y-1">
                      {item.methods.map((method) => (
                        <li key={method} className="rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/10">
                          {method}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {item.outcome ? (
                    <p>
                      <span className="font-semibold text-white">Outcome:</span> {item.outcome}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-6 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Projects</p>
            <h2 className="text-3xl font-semibold text-white">Case studies</h2>
            <p className="max-w-3xl text-base text-[#e4ebdf]">
              Each highlights the problem, what was built, stack, and contribution—quick to scan, easy to compare.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="orbit-hover space-y-3 rounded-2xl border border-[#4b9da9] bg-white/5 p-6 shadow-sm hover:bg-white/10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.links?.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("#") ? undefined : "_blank"}
                        rel={link.href.startsWith("#") ? undefined : "noreferrer"}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          link.href === "#"
                            ? "border border-dashed border-[#334155] text-[#e4ebdf]"
                            : "bg-[#e37434] text-[#0f1c1e] hover:bg-[#f08b4d]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 text-sm leading-relaxed text-[#e4ebdf]">
                  <p>
                    <span className="font-semibold text-white">Problem:</span> {project.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Built:</span> {project.built}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Contribution:</span> {project.contribution}
                  </p>
                  {project.outcome ? (
                    <p>
                      <span className="font-semibold text-white">Outcome:</span> {project.outcome}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#f6f3c2] ring-1 ring-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="teaching" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-6 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Teaching</p>
            <h2 className="text-3xl font-semibold text-white">Pedagogy and facilitation</h2>
            <p className="max-w-3xl text-base text-[#e4ebdf]">
              Tutorials, grading, and course support for large cohorts.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {teaching.map((item) => (
              <article
                key={item.role}
                className="orbit-hover space-y-3 rounded-2xl border border-[#4b9da9] bg-white/5 p-6 shadow-sm hover:bg-white/10"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#f6f3c2]">{item.institution}</p>
                    <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                  </div>
                  <span className="rounded-full bg-[#e37434] px-3 py-1 text-xs font-semibold text-[#0f1c1e]">
                    {item.dates}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-[#e4ebdf]">
                  <p className="font-semibold text-white">Courses</p>
                  <div className="flex flex-wrap gap-2">
                    {item.courses.map((course) => (
                      <span
                        key={course}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#f6f3c2] ring-1 ring-white/10"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                  {item.notes ? <p>{item.notes}</p> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="competitions" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-6 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Certifications</p>
            <h2 className="text-3xl font-semibold text-white">Competitions & credentials</h2>
            <p className="max-w-3xl text-base text-[#e4ebdf]">
              Signals of rigor across hackathons, certificates, and pedagogy training.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {competitions.map((item) => (
              <div
                key={item.title}
                className="orbit-hover rounded-2xl border border-[#4b9da9] bg-white/5 p-5 shadow-sm hover:bg-white/10"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#f6f3c2]">{item.title}</p>
                <p className="mt-2 text-sm text-[#e4ebdf]">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-8 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">About</p>
            <h2 className="text-3xl font-semibold text-[#f8fafc]">Context</h2>
            <div className="space-y-2 text-base leading-relaxed text-[#e4ebdf]">
              <p>
                I’m a BS Computer Science student at LUMS (High Distinction track, CGPA 3.81/4.0),
                building ML systems and human-centered products for healthcare and education.
              </p>
              <p>
                I pair disciplined engineering with participatory research—shipping prototypes, running usability tests, and
                tightening feedback loops with real users.
              </p>
              <p>
                Background includes Pakistan Air Force training; resilience from that detour fuels my current work in applied AI.
              </p>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#f6f3c2]">Honors</p>
                <ul className="space-y-1 text-sm text-[#e4ebdf]">
                  {honors.map((item) => (
                    <li key={item} className="border-b border-[#4b9da9] pb-1 last:border-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#f6f3c2]">Contact</p>
                <div className="space-y-2 text-sm text-[#e4ebdf]">
                  <Link
                    href={`mailto:${profile.email}`}
                    className="block font-semibold text-[#e37434] underline-offset-4 hover:underline"
                  >
                    {profile.email}
                  </Link>
                  <Link
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="block font-semibold text-[#e37434] underline-offset-4 hover:underline"
                  >
                    {profile.github}
                  </Link>
                  <Link
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="block font-semibold text-[#e37434] underline-offset-4 hover:underline"
                  >
                    {profile.linkedin}
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.2em] text-[#f6f3c2]">Education</p>
                <p className="text-sm font-semibold text-white">{education.degree}</p>
                <p className="text-sm text-[#e4ebdf]">{education.university}</p>
                <p className="text-sm font-medium text-white">{education.cgpa}</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.15em] text-[#f6f3c2]">Selected courses</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {topCourses.map((course) => (
                    <span key={course} className="block text-sm text-[#e4ebdf]">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="resume" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-4xl space-y-4 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Resume</p>
          <h2 className="text-3xl font-semibold text-white">One-page PDF</h2>
          <p className="text-base text-[#e4ebdf]">Keep this link in sync with the CV you share elsewhere.</p>
          <Link
            href={profile.resume}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#e37434] via-[#f6f3c2] to-[#4b9da9] px-4 py-2 text-sm font-semibold text-[#0f1c1e] shadow-sm transition-transform hover:translate-y-[-1px]"
          >
            Download PDF
          </Link>
        </div>
      </section>

      <section id="contact" className="scroll-mt-28 px-2 py-12 fade-up" data-animate>
        <div className="orbit-hover mx-auto max-w-6xl space-y-6 rounded-3xl bg-white/5 p-8 ring-1 ring-[#4b9da9]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6f3c2]">Contact</p>
            <h2 className="text-3xl font-semibold text-white">Reach out</h2>
            <p className="text-base text-[#e4ebdf]">Best channels depending on what you need.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="orbit-hover rounded-2xl bg-white p-5 text-[#0f172a] shadow-sm">
              <p className="text-xs uppercase tracking-[0.15em] text-[#4b5563]">Email</p>
              <Link
                href={`mailto:${profile.email}`}
                className="mt-2 block text-lg font-semibold underline-offset-4 hover:underline"
              >
                {profile.email}
              </Link>
              <p className="mt-2 text-sm text-[#4b5563]">Best for research, collaboration, and recruiting.</p>
            </div>

            <div className="orbit-hover rounded-2xl bg-white p-5 text-[#0f172a] shadow-sm">
              <p className="text-xs uppercase tracking-[0.15em] text-[#4b5563]">GitHub</p>
              <Link
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-lg font-semibold underline-offset-4 hover:underline"
              >
                {profile.github}
              </Link>
              <p className="mt-2 text-sm text-[#4b5563]">Code, research prototypes, and deployment notes.</p>
            </div>

            <div className="orbit-hover rounded-2xl bg-white p-5 text-[#0f172a] shadow-sm">
              <p className="text-xs uppercase tracking-[0.15em] text-[#4b5563]">LinkedIn</p>
              <Link
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-lg font-semibold underline-offset-4 hover:underline"
              >
                {profile.linkedin}
              </Link>
              <p className="mt-2 text-sm text-[#4b5563]">Quick overview for recruiters and collaborators.</p>
            </div>

            <div className="orbit-hover rounded-2xl bg-white p-5 text-[#0f172a] shadow-sm">
              <p className="text-xs uppercase tracking-[0.15em] text-[#4b5563]">Resume</p>
              <Link
                href={profile.resume}
                className="mt-2 inline-block rounded-full bg-gradient-to-r from-[#e37434] via-[#f6f3c2] to-[#4b9da9] px-4 py-2 text-sm font-semibold text-[#0b1124] shadow-sm transition-transform hover:translate-y-[-1px]"
              >
                Download PDF
              </Link>
              <p className="mt-2 text-sm text-[#4b5563]">Keep this link synced with what you share elsewhere.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}