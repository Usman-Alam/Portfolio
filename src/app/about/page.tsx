import Link from "next/link";

import { education, honors, profile } from "@/data/profile";

const aboutLines = [
  "I'm a BS Computer Science student at LUMS on the High Distinction track (CGPA 3.81/4.0).",
  "My work sits at the intersection of ML systems and human-centered computing, focused on healthcare and education impact.",
  "I enjoy pairing rigorous engineering with participatory research—testing real users early and often.",
  "Recent projects span safety-focused LLM interfaces, bias-aware learning tools for kids, and high-fidelity health prototypes for elderly users.",
  "I'm pursuing graduate study and research roles where applied AI and usable design meet.",
  "Background in Pakistan Air Force training taught me resilience and disciplined execution after a medical disqualification detour (ITP).",
];

const topCourses = education.courses.slice(0, 6);

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          About
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">{profile.name}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700">
          {profile.title}
        </p>
        <div className="space-y-2 text-base leading-relaxed text-slate-700">
          {aboutLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-semibold text-slate-900">Education</h2>
          <p className="mt-2 text-sm font-semibold text-slate-800">{education.degree}</p>
          <p className="text-sm text-slate-700">{education.university}</p>
          <p className="mt-2 text-sm font-medium text-slate-800">{education.cgpa}</p>
          <div className="mt-4">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-500">
              Selected courses
            </p>
            <ul className="mt-2 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              {topCourses.map((course) => (
                <li key={course} className="rounded-lg bg-slate-50 px-3 py-2">
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Honors</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {honors.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
            <div className="mt-2 space-y-2 text-sm text-slate-700">
              <p>
                Email: {" "}
                <Link
                  className="font-semibold text-slate-900 underline-offset-4 hover:underline"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email}
                </Link>
              </p>
              <p>
                GitHub: {" "}
                <Link
                  className="font-semibold text-slate-900 underline-offset-4 hover:underline"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.github}
                </Link>
              </p>
              <p>
                LinkedIn: {" "}
                <Link
                  className="font-semibold text-slate-900 underline-offset-4 hover:underline"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.linkedin}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
