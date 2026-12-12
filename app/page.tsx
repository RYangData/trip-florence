"use client";

import Link from "next/link";
import { FloPageShell } from "@/components/FloNav";
import { TripMap } from "@/components/TripMap";
import { Glyph, type GlyphName } from "@/components/Glyph";
import { flights, bookingRef, pisaStay, florenceStay } from "@/lib/florence";
import { useLang, pick } from "@/lib/i18n/lang";

const CARDS: { href: string; glyph: GlyphName; en: string; zh: string; enDates: string; body: string; bodyZh: string }[] = [
  { href: "/itinerary", glyph: "activity", en: "Itinerary", zh: "行程", enDates: "Fri → Mon", body: "Day-by-day plan — Sat & Sun are the main days.", bodyZh: "逐日计划——周六与周日为重点。" },
  { href: "/map", glyph: "view", en: "Trip map", zh: "行程地图", enDates: "One map", body: "Every stop, colour-coded by day, roads + times.", bodyZh: "所有停留点，按天配色，含街道与时间。" },
  { href: "/sights", glyph: "sight", en: "Top sights", zh: "必看景点", enDates: "12 spots", body: "David, Uffizi, Duomo — filter indoor for the hot day.", bodyZh: "大卫、乌菲兹、大教堂——炎热日可筛室内。" },
  { href: "/food", glyph: "dinner", en: "Food & Michelin", zh: "美食与米其林", enDates: "15 spots", body: "The sandwich, the affogato, trattorias & stars.", bodyZh: "招牌三明治、affogato、小馆与米其林。" },
  { href: "/recipes", glyph: "lunch", en: "Recipes", zh: "食谱", enDates: "From the kitchen", body: "Go-to recipes — starting with a veg post-gym stir-fry.", bodyZh: "常用食谱——先从一道健身后蔬菜炒菜开始。" },
  { href: "/tickets", glyph: "transport", en: "Flights & stays", zh: "航班与住宿", enDates: "All bookings", body: "Ryanair flights + the Pisa & Florence Airbnbs.", bodyZh: "瑞安航班 + 比萨与佛罗伦萨民宿。" },
];

export default function Overview() {
  const { lang } = useLang();
  return (
    <FloPageShell
      eyebrow={pick(lang, "Florence · 4 travellers", "佛罗伦萨 · 4 位旅人")}
      title={pick(lang, "Firenze 2026", "佛罗伦萨 2026")}
      intro={pick(
        lang,
        "Fri 4 → Mon 7 Sept · Richard & Tessie, with Uncle Peter & Auntie Hope. Fly into Pisa (sleep there Fri), Florence Sat–Mon in San Marco. Sat & Sun are the main sightseeing days; Monday Rich & Tessie work while Peter & Hope explore (indoor picks — it's 36°C).",
        "9 月 4 日（周五）→ 9 月 7 日（周一）· Richard 与 Tessie，同行的还有 Peter 叔叔与 Hope 阿姨。飞抵比萨（周五宿比萨），周六至周一住佛罗伦萨圣马可。周六与周日为主要观光日；周一 Rich 与 Tessie 工作，Peter 与 Hope 出游（室内为主——当天 36°C）。"
      )}
    >
      {/* Hero image — vibe-reviewed 9.5/10 Duomo-from-the-hills at blue hour */}
      <div className="mx-auto mb-10 max-w-4xl overflow-hidden rounded-2xl ring-1 ring-gold/30 shadow-[0_20px_50px_-30px_rgba(43,32,19,0.7)]">
        <img
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Florence_Duomo_from_Michelangelo_hill.jpg/1280px-Florence_Duomo_from_Michelangelo_hill.jpg"
          alt={pick(lang, "Florence skyline and the Duomo at dusk", "黄昏中的佛罗伦萨天际线与大教堂")}
          className="h-56 w-full object-cover sm:h-72"
        />
      </div>

      {/* Section cards */}
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
        {CARDS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex flex-col rounded-2xl border border-teal/20 bg-white/70 p-5 transition hover:border-teal hover:shadow-md hover:shadow-teal/20"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/30 bg-gradient-to-br from-panel to-canvas text-gold">
              <Glyph name={c.glyph} className="h-6 w-6" />
            </span>
            <h3 className="mt-3 font-serif text-xl font-semibold text-tealdeep">{pick(lang, c.en, c.zh)}</h3>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">{pick(lang, c.enDates, c.enDates)}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{pick(lang, c.body, c.bodyZh)}</p>
            <span className="mt-3 text-sm font-semibold text-terracotta group-hover:underline">
              {pick(lang, "Open →", "打开 →")}
            </span>
          </Link>
        ))}
      </div>

      {/* Trip map */}
      <div className="mx-auto mt-10 max-w-4xl">
        <h3 className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {pick(lang, "The whole trip on one map", "整趟旅程一张地图")}
        </h3>
        <TripMap />
      </div>

      {/* Confirmed bookings summary */}
      <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-teal px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            {pick(lang, "Confirmed", "已确认")}
          </span>
          <h3 className="font-serif text-base font-semibold text-tealdeep">
            {pick(lang, "Booked so far — Fri 4 → Mon 7 Sept 2026", "已预订 — 9 月 4 日（周五）→ 9 月 7 日（周一）")}
          </h3>
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {flights.map((f) => (
            <li key={f.code} className="rounded-xl border border-teal/15 bg-white/70 p-3">
              <span className="text-[11px] font-bold uppercase tracking-wide text-gold">✈️ {pick(lang, "Flight", "航班")} · {f.code}</span>
              <p className="mt-0.5 text-sm font-semibold text-tealdeep">{pick(lang, f.route, f.routeZh)}</p>
              <p className="text-xs text-ink/70">{f.date} · {f.dep} → {f.arr}</p>
            </li>
          ))}
          <li className="rounded-xl border border-teal/15 bg-white/70 p-3">
            <span className="text-[11px] font-bold uppercase tracking-wide text-gold">🏠 {pick(lang, "Stay", "住宿")} · {pick(lang, "Pisa", "比萨")}</span>
            <p className="mt-0.5 text-sm font-semibold text-tealdeep">{pick(lang, "Airbnb — Pisa (Fri night)", "民宿 — 比萨（周五晚）")}</p>
            <p className="text-xs text-ink/70">{pisaStay.area}</p>
          </li>
          <li className="rounded-xl border border-teal/15 bg-white/70 p-3">
            <span className="text-[11px] font-bold uppercase tracking-wide text-gold">🏠 {pick(lang, "Stay", "住宿")} · {pick(lang, "Florence", "佛罗伦萨")}</span>
            <p className="mt-0.5 text-sm font-semibold text-tealdeep">{pick(lang, "Airbnb — Florence (Sat–Mon)", "民宿 — 佛罗伦萨（周六至周一）")}</p>
            <p className="text-xs text-ink/70">{florenceStay.area}</p>
          </li>
        </ul>
        <p className="mt-3 text-[11px] text-ink/55">{bookingRef}</p>
      </div>
    </FloPageShell>
  );
}
