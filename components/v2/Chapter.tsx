"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import { chapterItems, t, type Chapter } from "@/lib/florence-v2";
import { useLang, pick } from "@/lib/i18n/lang";

export function ChapterBlock({ chapter }: { chapter: Chapter }) {
  const { lang } = useLang();
  const { family, intimate } = chapter;
  const items = chapterItems(chapter.id);

  // Image slots, taken from the day's own stops. Offset from the text column so
  // the page never settles into a neat grid.
  const photos = chapter.pins.filter((p) => p.photo).slice(0, 2);

  return (
    <section className="v2-chapter" data-chapter={chapter.id}>
      <Reveal as="header">
        <div className="v2-chapter__mark">
          <span className="v2-chapter__num">{chapter.numeral}</span>
          <span className="eyebrow">{t(lang, chapter.kicker)}</span>
        </div>
        <h2 className="v2-chapter__title">{t(lang, chapter.title)}</h2>
        <p className="v2-chapter__standfirst drop">{t(lang, chapter.standfirst)}</p>
        {chapter.weather && (
          <p className="v2-chapter__weather">{t(lang, chapter.weather)}</p>
        )}
      </Reveal>

      {/* ── Group / family logistics ─────────────────────────────────────── */}
      <Reveal className="v2-block">
        <div className="v2-block__head">
          <span className="eyebrow">
            {pick(lang, "For everyone · logistics", "全体 · 行程安排")}
          </span>
          <span className="rule--flat" />
        </div>

        <div className="v2-family">
          <div className="v2-family__meet">
            <em>{t(lang, family.meet.label)}</em>
            <b>{t(lang, family.meet.value)}</b>
            {family.meet.note && (
              <p className="v2-family__meetnote">{t(lang, family.meet.note)}</p>
            )}
          </div>

          <ul className="v2-route">
            {family.route.map((leg) => (
              <li key={t("en", leg.label)}>
                <span className="v2-route__leg">{t(lang, leg.label)}</span>
                <span className="v2-route__val">{t(lang, leg.value)}</span>
                {leg.note && (
                  <span className="v2-route__note">{t(lang, leg.note)}</span>
                )}
              </li>
            ))}
          </ul>
          <p className="v2-routenote">{t(lang, family.routeNote)}</p>

          <ul className="v2-res">
            {family.reservations.map((r) => (
              <li key={t("en", r.place)}>
                <div className="v2-res__top">
                  <span className="v2-res__place">{t(lang, r.place)}</span>
                  <span className="v2-res__win">{t(lang, r.window)}</span>
                  <span
                    className={`v2-state ${
                      r.state === "held" ? "v2-state--held" : "v2-state--todo"
                    }`}
                  >
                    {r.state === "held"
                      ? pick(lang, "Booked", "已订")
                      : pick(lang, "To book", "待订")}
                  </span>
                </div>
                <p className="v2-res__detail">{t(lang, r.detail)}</p>
              </li>
            ))}
          </ul>

          {family.dress && (
            <div className="v2-dress">
              <b>{pick(lang, "Dress code", "着装要求")}</b>
              <p>{t(lang, family.dress.rule)}</p>
              <span>{t(lang, family.dress.places)}</span>
            </div>
          )}

          {family.caution && (
            <p className="v2-caution">{t(lang, family.caution)}</p>
          )}
        </div>
      </Reveal>

      {/* ── Offset image slot ────────────────────────────────────────────── */}
      {photos.length > 0 && (
        <Reveal
          className="v2-block"
          // Pulled out of the text measure on the left, short of it on the
          // right: the intentional offset the layout is built on.
        >
          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: photos.length > 1 ? "1.35fr 1fr" : "1fr",
              alignItems: "end",
            }}
          >
            {photos.map((ph, i) => (
              <figure
                className="v2-figure"
                key={ph.key}
                style={i === 1 ? { marginBottom: "1.75rem" } : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ph.photo}
                  alt={t(lang, ph.label)}
                  loading="lazy"
                  style={{ height: i === 0 ? 250 : 180 }}
                />
                <figcaption>
                  {ph.time ? `${ph.time} · ` : ""}
                  {t(lang, ph.label)}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      )}

      {/* ── Romantic highlights ──────────────────────────────────────────── */}
      <Reveal className="v2-intimate">
        <div className="v2-block__head">
          <span className="eyebrow" style={{ color: "var(--terra)" }}>
            {t(lang, intimate.heading)}
          </span>
          <span className="rule--flat" />
        </div>
        <p className="v2-intimate__blurb">{t(lang, intimate.blurb)}</p>
        <ul className="v2-moments">
          {intimate.moments.map((m) => (
            <li className="v2-moment" key={m.time + t("en", m.title)}>
              <span className="v2-moment__time">{m.time}</span>
              <h4 className="v2-moment__title">{t(lang, m.title)}</h4>
              <p className="v2-moment__body">{t(lang, m.body)}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* ── Every stop, so nothing lives only on the itinerary page ──────── */}
      <Reveal className="v2-block">
        <details>
          <summary
            className="mono"
            style={{ cursor: "pointer", padding: "0.7rem 0", listStyle: "none" }}
          >
            {pick(
              lang,
              `The full day, hour by hour — ${items.length} stops`,
              `完整一天，逐小时 — ${items.length} 站`,
            )}
          </summary>
          <ul className="v2-tl" style={{ marginTop: "0.75rem" }}>
            {items.map((it, i) => (
              <li className="v2-tl__item" key={`${chapter.id}-${i}`}>
                <span className="v2-tl__time">{it.time}</span>
                <span
                  className="v2-tl__dot"
                  data-confirmed={it.status === "confirmed"}
                />
                <div className="v2-tl__body">
                  <h4 className="h4">{t(lang, {
                    en: it.title,
                    zh: it.titleZh ?? it.title,
                  })}</h4>
                  {it.detail && (
                    <p
                      className="body"
                      style={{ fontSize: "0.9rem", marginTop: "0.25rem" }}
                    >
                      {t(lang, { en: it.detail, zh: it.detailZh ?? it.detail })}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Link href="/v2/itinerary" className="link">
            {pick(lang, "Open the full itinerary", "打开完整行程")}
          </Link>
        </details>
      </Reveal>
    </section>
  );
}
