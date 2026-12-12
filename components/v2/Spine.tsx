"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CityMap } from "./CityMap";
import { ChapterBlock } from "./Chapter";
import {
  chapters,
  chapterStats,
  t,
  walkingKm,
  type MapPin,
} from "@/lib/florence-v2";
import { useLang, pick } from "@/lib/i18n/lang";

/* ── The split ──────────────────────────────────────────────────────────────
   Left: a sticky rail holding the vector map and the day's ledger.
   Right: the chapters, scrolling past it.

   Sticky rather than a scroll-jacked pin — it survives SSR, resizes, zoom and
   reduced-motion without a single measured pixel, and it degrades to a normal
   stacked page below 1024px.                                                */

export function Spine() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  // One frame for every chapter, so the drawing does not jump scale between days.
  const frame = useMemo<MapPin[]>(
    () => chapters.flatMap((c) => c.pins),
    [],
  );

  useEffect(() => {
    const root = bodyRef.current;
    if (!root) return;
    if (typeof IntersectionObserver === "undefined") return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("[data-chapter]"),
    );
    if (!sections.length) return;

    const index = new Map<Element, number>();
    sections.forEach((el, i) => index.set(el, i));

    // A thin band across the middle of the viewport: whichever chapter crosses
    // it owns the map.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = index.get(entry.target);
          if (i !== undefined) setActive(i);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const chapter = chapters[active] ?? chapters[0];
  const stats = chapterStats(chapter);
  const km = walkingKm(chapter.pins);

  return (
    <div className="v2-spine">
      <aside className="v2-spine__rail" aria-hidden="false">
        <div className="v2-spine__railinner">
          <div className="v2-spine__railhead">
            <span className="v2-chapter__num">{chapter.numeral}</span>
            <span className="eyebrow">{t(lang, chapter.kicker)}</span>
          </div>

          <CityMap
            pins={chapter.pins}
            frame={frame}
            mode={chapter.mapMode}
            awayNote={chapter.awayNote ? t(lang, chapter.awayNote) : undefined}
            caption={t(lang, chapter.title)}
          />

          <dl className="v2-ledger">
            {stats.map((row) => (
              <div key={t("en", row.label)}>
                <dt className="v2-ledger__k">{t(lang, row.label)}</dt>
                <dd className="v2-ledger__v">{t(lang, row.value)}</dd>
              </div>
            ))}
          </dl>

          <div className="v2-vmap__legend">
            <span>
              <i className="v2-vmap__swatch" />{" "}
              {pick(lang, "the day's line", "当天路线")}
            </span>
            <span>
              <i className="v2-vmap__swatch v2-vmap__swatch--dash" />{" "}
              {pick(lang, "we split off", "分头行动")}
            </span>
            {km > 0 && (
              <span className="mono">
                {pick(lang, `~${km.toFixed(1)} km on foot`, `步行约 ${km.toFixed(1)} 公里`)}
              </span>
            )}
          </div>

          <ol className="v2-spine__dots">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  data-on={i === active ? "true" : "false"}
                  onClick={() => {
                    const el = bodyRef.current?.querySelector<HTMLElement>(
                      `[data-chapter="${c.id}"]`,
                    );
                    el?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <span className="mono">{c.numeral}</span>
                  <em>{t(lang, c.title)}</em>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </aside>

      <div className="v2-spine__body" ref={bodyRef}>
        {chapters.map((c) => (
          <ChapterBlock chapter={c} key={c.id} />
        ))}
      </div>
    </div>
  );
}
