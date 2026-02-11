import Link from "next/link";

import { profile } from "@/data/profile";

export default function ResumePage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Resume
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">Curriculum Vitae</h1>
        <p className="max-w-2xl text-sm text-slate-700">
          Download-ready PDF. Replace the placeholder resume.pdf in /public with your latest academic CV.
        </p>
        <div className="flex gap-3">
          <Link
            href={profile.resume}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Download PDF
          </Link>
          <Link
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400"
          >
            Open in new tab
          </Link>
        </div>
      </header>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <object
          data={profile.resume}
          type="application/pdf"
          className="h-[900px] w-full"
        >
          <p className="p-6 text-sm text-slate-700">
            PDF preview not available in this browser. Use the download button above.
          </p>
        </object>
      </div>
    </div>
  );
}
