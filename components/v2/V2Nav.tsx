"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLang, pick } from "@/lib/i18n/lang";

export const V2_NAV = [
  { href: "/v2", en: "Journal", zh: "手记" },
  { href: "/v2/itinerary", en: "Itinerary", zh: "行程" },
  { href: "/v2/map", en: "Map", zh: "地图" },
  { href: "/v2/sights", en: "Sights", zh: "景点" },
  { href: "/v2/food", en: "Table", zh: "餐桌" },
  { href: "/v2/music", en: "Music", zh: "音乐" },
  { href: "/v2/tickets", en: "Tickets", zh: "票券" },
];

export function V2Nav() {
  const pathname = usePathname();
  const { lang, toggle } = useLang();
  const barRef = useRef<HTMLElement | null>(null);

  // Reading progress: one CSS custom property, written from a rAF-throttled
  // passive listener. No React state per frame. The same pass publishes the
  // measured nav height (--v2-navh, used by every sticky offset) and whether
  // we have left the top of the page (the cover wants a transparent nav).
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    let frame = 0;
    const write = () => {
      frame = 0;
      const doc = document.documentElement;
      const span = doc.scrollHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, window.scrollY / span)) : 0;
      el.style.setProperty("--read-p", p.toFixed(4));
      const h = el.offsetHeight;
      if (h > 0) doc.style.setProperty("--v2-navh", `${h}px`);
      el.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(write);
    };
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className="v2-nav" ref={barRef} aria-label="Firenze v2">
      <div className="v2-nav__bar">
        <Link href="/v2" className="v2-nav__mark">
          <b>Firenze</b>
          <span>MMXXVI</span>
        </Link>
        <div className="v2-nav__links">
          {V2_NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="v2-nav__link"
              data-active={pathname === n.href}
              aria-current={pathname === n.href ? "page" : undefined}
            >
              {pick(lang, n.en, n.zh)}
            </Link>
          ))}
        </div>
        <button
          type="button"
          onClick={toggle}
          className="v2-nav__lang"
          aria-label={pick(lang, "Switch to Chinese", "切换到英文")}
        >
          {lang === "zh" ? "EN" : "中文"}
        </button>
      </div>
      <div className="v2-progress" aria-hidden="true" />
    </nav>
  );
}
