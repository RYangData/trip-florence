"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n/lang";

const NAV = [
  { href: "/", label: "Overview", zh: "总览" },
  { href: "/itinerary", label: "Itinerary", zh: "行程" },
  { href: "/map", label: "Trip map", zh: "行程地图" },
  { href: "/sights", label: "Sights", zh: "必看景点" },
  { href: "/food", label: "Food", zh: "美食" },
  { href: "/music", label: "Music", zh: "音乐" },
  { href: "/recipes", label: "Recipes", zh: "食谱" },
  { href: "/tickets", label: "Flights & stays", zh: "航班与住宿" },
];

// A small gilded fleuron / laurel divider, echoing Renaissance ornament.
function Fleuron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 16" className={className} aria-hidden="true">
      <g fill="none" stroke="var(--gold)" strokeWidth="1.1">
        <line x1="0" y1="8" x2="44" y2="8" strokeOpacity="0.5" />
        <line x1="76" y1="8" x2="120" y2="8" strokeOpacity="0.5" />
        <path d="M60 2 C54 6 54 10 60 14 C66 10 66 6 60 2 Z" fill="var(--gold-soft)" fillOpacity="0.5" />
        <circle cx="49" cy="8" r="1.6" fill="var(--gold)" stroke="none" />
        <circle cx="71" cy="8" r="1.6" fill="var(--gold)" stroke="none" />
      </g>
    </svg>
  );
}

export function FloNav() {
  const pathname = usePathname();
  const { lang, toggle } = useLang();
  return (
    <nav className="sticky top-0 z-30 border-b border-gold/25 bg-panel/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-wide text-goldsoft group-hover:text-terracotta transition">
            Firenze
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.42em] text-gold">
            MMXXVI
          </span>
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-terracotta bg-terracotta text-canvas shadow-sm shadow-terracotta/30"
                    : "border-gold/25 bg-white/5 text-cream/80 hover:border-gold hover:text-goldsoft"
                }`}
              >
                {lang === "zh" ? n.zh : n.label}
              </Link>
            );
          })}
          <button
            onClick={toggle}
            aria-label="Toggle language"
            className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-goldsoft hover:bg-gold/20 sm:text-sm"
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export function FloPageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1">
      <FloNav />
      <header className="mx-auto max-w-6xl px-4 pt-12 text-center sm:pt-16">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.42em] text-gold">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl font-semibold leading-tight text-tealdeep sm:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-ink/75">
            {intro}
          </p>
        )}
        <Fleuron className="mx-auto mt-7 h-4 w-32" />
      </header>
      <div className="mx-auto max-w-6xl px-4 py-10">{children}</div>
      <footer className="border-t border-gold/25 py-12 text-center">
        <Fleuron className="mx-auto mb-5 h-4 w-32" />
        <p className="font-serif text-2xl italic text-tealdeep">Firenze, insieme.</p>
        <p className="mt-2 text-sm text-ink/55">Fri 4 → Mon 7 September 2026</p>
      </footer>
    </main>
  );
}
