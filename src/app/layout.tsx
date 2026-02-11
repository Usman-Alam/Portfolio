import type { Metadata } from "next";
import { Open_Sans, Roboto } from "next/font/google";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

const heading = Roboto({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const body = Open_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Academic Portfolio | CS + ML Systems",
  description:
    "Minimal academic and engineering portfolio highlighting projects, research, and resume for a CS undergraduate focused on ML systems and human-centered AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${heading.variable} ${body.variable} antialiased text-[var(--foreground)] bg-[var(--background)]`}
      >
        <div className="min-h-screen bg-gradient-to-br from-[#0f1c1e] via-[#13272b] to-[#1b3540]">
          <NavBar />
          <main className="mx-auto max-w-6xl px-6 pb-16 pt-10">{children}</main>
          <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[#0b111b]/80 py-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
              <span>Built for fast scanning by admissions and recruiters.</span>
              <span className="text-[rgba(255,255,255,0.65)]">Static export ready for Vercel or GitHub Pages.</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
