"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "@/config/navLinks";

export function NavBar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        threshold: 0.35,
        rootMargin: "-10% 0px -50% 0px",
      },
    );

    const targets = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean) as Element[];

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  const resolvedActive = pathname === "/" ? activeSection : "home";

  return (
    <header className="sticky top-0 z-30 border-b border-[#4b9da9]/30 bg-[#0f1c1e]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/#home" className="text-sm font-semibold tracking-tight text-[#f6f3c2]">
          Academic Portfolio
        </Link>
        <nav className="flex items-center gap-2 text-sm font-medium text-[#f6f3c2]">
          {navLinks.map((link) => {
            const isActive = resolvedActive === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1 transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#e37434] via-[#f6f3c2] to-[#4b9da9] text-[#0f1c1e] shadow-sm"
                    : "text-[#c6d3d8] hover:bg-[#1c2b30]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
