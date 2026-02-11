import Link from "next/link";

import { profile } from "@/data/profile";

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Contact
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">Reach out</h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700">
          Direct links—no forms. Replace the placeholders with your live handles to make this page actionable from your CV and LinkedIn profile.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Email</p>
          <Link
            href={`mailto:${profile.email}`}
            className="mt-2 block text-lg font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            {profile.email}
          </Link>
          <p className="mt-2 text-sm text-slate-700">
            Best for research, collaboration, and recruiting outreach.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">GitHub</p>
          <Link
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block text-lg font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            {profile.github}
          </Link>
          <p className="mt-2 text-sm text-slate-700">
            Code, research prototypes, and deployment notes.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">LinkedIn</p>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block text-lg font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            {profile.linkedin}
          </Link>
          <p className="mt-2 text-sm text-slate-700">
            Quick overview for recruiters and collaborators.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Resume</p>
          <Link
            href={profile.resume}
            className="mt-2 inline-block rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Download PDF
          </Link>
          <p className="mt-2 text-sm text-slate-700">
            Keep this in sync with your CV header link.
          </p>
        </div>
      </div>
    </div>
  );
}
