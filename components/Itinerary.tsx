"use client";

import { Masked } from "@/components/Masked";
import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { days, photoFor, ticketFor, type DayItem, type ItemKind } from "@/lib/florence";
import { buildFlorenceMap } from "@/lib/florence-map";
import { RouteMap } from "./map/RouteMap";
import { Glyph, type GlyphName } from "./Glyph";
import { useLang, pick } from "@/lib/i18n/lang";

const KIND: Record<ItemKind, { glyph: GlyphName; label: string; zh: string }> = {
  transport: { glyph: "transport", label: "Travel", zh: "交通" },
  accom: { glyph: "accom", label: "Stay", zh: "住宿" },
  activity: { glyph: "activity", label: "Activity", zh: "活动" },
  breakfast: { glyph: "breakfast", label: "Breakfast", zh: "早餐" },
  lunch: { glyph: "lunch", label: "Lunch", zh: "午餐" },
  dinner: { glyph: "dinner", label: "Dinner", zh: "晚餐" },
  drinks: { glyph: "drinks", label: "Treat", zh: "小食" },
  free: { glyph: "free", label: "Free / work", zh: "自由/工作" },
};

export function Itinerary() {
  const { lang } = useLang();
  const [dayIdx, setDayIdx] = useState(1); // default to Sat (first main day)

  const day = days[dayIdx];

  // Per-day map (just this day's stops + road-following segments).
  const map = useMemo(() => buildFlorenceMap([day], lang), [day, lang]);

  return (
    <div className="space-y-5">
      {/* Day switcher */}
      <div className="flex flex-wrap justify-center gap-2">
        {days.map((d, i) => {
          const active = i === dayIdx;
          const main = d.id === "sat" || d.id === "sun";
          return (
            <button
              key={d.id}
              onClick={() => setDayIdx(i)}
              className={`rounded-xl border px-3.5 py-1.5 text-left transition ${
                active
                  ? "border-teal bg-teal text-white shadow-sm shadow-teal/30"
                  : "border-teal/25 bg-white/60 text-tealdeep hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-1.5 text-[13px] font-semibold">
                {pick(lang, d.date, d.date)}
                {main && (
                  <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${active ? "bg-white/25 text-white" : "bg-gold/20 text-plum"}`}>
                    {pick(lang, "main", "重点")}
                  </span>
                )}
              </div>
              <div className={`text-[10px] ${active ? "text-white/80" : "text-ink/55"}`}>
                {pick(lang, d.dayLabel, d.dayLabelZh ?? d.dayLabel)}
              </div>
            </button>
          );
        })}
      </div>

      {/* Day header — compact */}
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-2xl font-semibold text-tealdeep">
          {pick(lang, day.title, day.titleZh ?? day.title)}
        </h2>
        {day.summary && (
          <p className="mx-auto mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/70">
            {pick(lang, day.summary, day.summaryZh ?? day.summary)}
          </p>
        )}
      </div>

      {/* Per-day map */}
      <div>
        <RouteMap points={map.points} line={false} segments={map.segments} className="h-[340px]" />
        <p className="mt-1.5 text-center text-[11px] text-ink/55">
          {pick(
            lang,
            "Pins numbered in visiting order · 🏠 your Airbnb · lines follow real streets (hover for walk/taxi time).",
            "图钉按游览顺序编号 · 🏠 你们的民宿 · 连线沿真实街道（悬停看步行/出租用时）。"
          )}
        </p>
      </div>

      {/* Timeline — compact horizontal cards */}
      <AnimatePresence mode="wait">
        <motion.ol
          key={day.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-auto max-w-3xl space-y-2.5"
        >
          {day.items.map((it, i) => (
            <TimelineItem key={i} it={it} lang={lang} />
          ))}
        </motion.ol>
      </AnimatePresence>
    </div>
  );
}

function TimelineItem({ it, lang }: { it: DayItem; lang: "en" | "zh" }) {
  const k = KIND[it.kind];
  const confirmed = it.status === "confirmed";
  const photo = photoFor(it.lat, it.lng);
  const ticket = ticketFor(it.lat, it.lng);
  return (
    <li className="group flex gap-3 overflow-hidden rounded-2xl border border-teal/15 bg-white/70 p-2.5 transition hover:border-teal/40 hover:shadow-sm hover:shadow-teal/10">
      {/* Thumbnail (or icon tile) on the left keeps each row short */}
      {photo ? (
        <img
          src={photo}
          alt={pick(lang, it.title, it.titleZh ?? it.title)}
          loading="lazy"
          className="h-24 w-24 shrink-0 rounded-xl object-cover ring-1 ring-gold/25 sm:h-28 sm:w-28"
        />
      ) : (
        <div className="grid h-24 w-24 shrink-0 place-items-center rounded-xl border border-gold/25 bg-gradient-to-br from-panel to-canvas text-gold ring-1 ring-inset ring-gold/10 sm:h-28 sm:w-28">
          <Glyph name={k.glyph} className="h-8 w-8 opacity-80" />
        </div>
      )}
      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wide text-gold">{it.time}</span>
          {confirmed && (
            <span className="rounded-full bg-teal px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
              {pick(lang, "Confirmed", "已确认")}
            </span>
          )}
          {it.indoor && (
            <span className="rounded-full bg-teal/10 px-1.5 py-0.5 text-[9px] font-semibold text-tealdeep">
              {pick(lang, "❄️ cool", "❄️ 凉爽")}
            </span>
          )}
          {ticket && (
            <span className="rounded-full bg-gold/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-goldsoft ring-1 ring-gold/40">
              {pick(lang, "🎟 Ticket", "🎟 需购票")}
            </span>
          )}
        </div>
        <h4 className="mt-0.5 font-serif text-[17px] font-semibold leading-tight text-tealdeep">
          {pick(lang, it.title, it.titleZh ?? it.title)}
        </h4>
        {it.detail && (
          <p className="mt-1 line-clamp-3 text-[13px] leading-snug text-ink/70">
            <Masked>{pick(lang, it.detail, it.detailZh ?? it.detail)}</Masked>
          </p>
        )}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          {ticket && (
            <a
              href={ticket}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-terracotta px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cream hover:bg-terracottadeep"
            >
              {pick(lang, "Book tickets ↗", "购票 ↗")}
            </a>
          )}
          {it.link && (
            <a
              href={it.link}
              target={it.link.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-[12px] font-semibold text-terracotta hover:underline"
            >
              {it.linkLabel ?? pick(lang, "Details ↗", "详情 ↗")}
            </a>
          )}
          {it.maps && (
            <a
              href={it.maps}
              target="_blank"
              rel="noreferrer"
              className="text-[12px] font-semibold text-tealdeep/70 hover:underline"
            >
              {pick(lang, "Maps ↗", "地图 ↗")}
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
