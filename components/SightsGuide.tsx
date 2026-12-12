"use client";

import { useState, useMemo, useRef } from "react";
import { sights, homeOrigin, passStrategy, passVerdict, type Sight } from "@/lib/florence";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Glyph, type GlyphName } from "./Glyph";
import { useLang, pick } from "@/lib/i18n/lang";

type Cat = Sight["category"];
const CAT_LABEL: Record<Cat, { en: string; zh: string; color: string; glyph: GlyphName }> = {
  must: { en: "Must-see", zh: "必看", color: "#c1440e", glyph: "sight" },
  great: { en: "Great to cover", zh: "值得一看", color: "#1b7a72", glyph: "activity" },
  church: { en: "Churches", zh: "教堂", color: "#6a4c93", glyph: "church" },
  view: { en: "Views", zh: "观景", color: "#9a7d0a", glyph: "view" },
};
const CAT_ORDER: Cat[] = ["must", "great", "church", "view"];

export function SightsGuide() {
  const { lang } = useLang();
  const [indoorOnly, setIndoorOnly] = useState(false);
  const [focus, setFocus] = useState<{ lat: number; lng: number; zoom?: number; nonce?: number } | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const shown = useMemo(
    () => (indoorOnly ? sights.filter((s) => s.indoor) : sights),
    [indoorOnly]
  );

  const points: MapPoint[] = useMemo(() => {
    const pts: MapPoint[] = [
      {
        id: "home",
        lat: homeOrigin.lat,
        lng: homeOrigin.lng,
        label: pick(lang, "Airbnb (San Marco)", "民宿（圣马可）"),
        blurb: pick(lang, "Your Florence base", "你们的佛罗伦萨住处"),
        badge: "🏠",
      },
    ];
    shown.forEach((s) => {
      pts.push({
        id: `sight-${s.id}`,
        lat: s.lat,
        lng: s.lng,
        label: `${s.emoji} ${pick(lang, s.name, s.nameZh)}`,
        blurb: `${pick(lang, s.blurb, s.blurbZh).slice(0, 90)}…`,
        maps: s.maps,
        badge: s.emoji,
        color: CAT_LABEL[s.category].color,
      });
    });
    return pts;
  }, [shown, lang]);

  function focusPick(s: Sight) {
    setActiveId(s.id);
    setFocus({ lat: s.lat, lng: s.lng, zoom: 16, nonce: Date.now() });
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const grouped = CAT_ORDER.map((cat) => ({
    cat,
    items: shown.filter((s) => s.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="space-y-6">
      {/* ── Highlighted pass & ticket strategy ── */}
      <div className="rounded-2xl border border-gold/45 bg-gradient-to-br from-panel/90 to-canvas/90 p-5 shadow-[0_16px_44px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-canvas">
            {pick(lang, "🎟 Best value", "🎟 最优")}
          </span>
          <h3 className="font-serif text-xl font-semibold text-goldsoft">
            {pick(lang, "Optimal pass & ticket strategy", "最优通票与购票策略")}
          </h3>
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-cream/85">{pick(lang, passVerdict.en, passVerdict.zh)}</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {passStrategy.map((p, i) => (
            <div
              key={p.id}
              className={`rounded-xl border p-3 ${
                p.best ? "border-gold/40 bg-gold/5" : "border-teal/20 bg-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-serif text-[15px] font-semibold leading-tight text-tealdeep">
                  {p.best && <span className="mr-1 text-gold">{i + 1}.</span>}
                  {pick(lang, p.name, p.nameZh)}
                </span>
                <span className="shrink-0 rounded-full bg-terracotta/20 px-2 py-0.5 text-[11px] font-bold text-terracottadeep">
                  {p.price}
                </span>
              </div>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold">
                {pick(lang, p.validity, p.validityZh)}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-cream/80">{pick(lang, p.covers, p.coversZh)}</p>
              <p className="mt-1 text-[11px] italic leading-snug text-ink/60">{pick(lang, p.why, p.whyZh)}</p>
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cream hover:bg-terracottadeep"
                >
                  {pick(lang, "Buy online ↗", "在线购买 ↗")}
                </a>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[10px] text-ink/50">
          {pick(
            lang,
            "Prices approx, per adult — reconfirm on the official sites. Under-18s free everywhere.",
            "价格为约数、每位成人——请以官方网站为准。18 岁以下各处免费。"
          )}
        </p>
      </div>

      {/* Indoor filter */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setIndoorOnly(false)}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
            !indoorOnly ? "border-terracotta bg-terracotta text-white" : "border-teal/25 bg-white/60 text-tealdeep hover:bg-white"
          }`}
        >
          {pick(lang, "All sights", "全部景点")}
        </button>
        <button
          onClick={() => setIndoorOnly(true)}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
            indoorOnly ? "border-teal bg-teal text-white" : "border-teal/25 bg-white/60 text-tealdeep hover:bg-white"
          }`}
        >
          {pick(lang, "❄️ Indoor / cool (36°C day)", "❄️ 室内/凉爽（36°C 那天）")}
        </button>
      </div>

      {/* Map */}
      <div ref={mapRef} className="scroll-mt-4">
        <RouteMap points={points} line={false} focus={focus ?? undefined} className="h-[360px]" />
        <p className="mt-1.5 text-center text-[11px] text-ink/55">
          {pick(lang, "Tap a card to locate it. 🏠 is your Airbnb in San Marco.", "点击卡片可定位。🏠 为圣马可的民宿。")}
        </p>
      </div>

      {/* Grouped list — compact horizontal cards */}
      <div className="space-y-6">
        {grouped.map(({ cat, items }) => (
          <div key={cat}>
            <h3 className="mb-2.5 flex items-center gap-2 font-serif text-lg font-semibold text-goldsoft">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: CAT_LABEL[cat].color }} />
              {pick(lang, CAT_LABEL[cat].en, CAT_LABEL[cat].zh)}
              <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-ink/60">{items.length}</span>
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {items.map((s) => (
                <li
                  key={s.id}
                  onClick={() => focusPick(s)}
                  className={`group flex cursor-pointer gap-3 overflow-hidden rounded-2xl border bg-white/70 p-2.5 transition hover:shadow-sm hover:shadow-teal/10 ${
                    activeId === s.id
                      ? "border-teal ring-2 ring-teal/50"
                      : s.ticketUrl
                      ? "border-gold/45 hover:border-gold"
                      : "border-teal/15 hover:border-teal/40"
                  }`}
                  title={pick(lang, "Click to show on the map", "点击在地图上定位")}
                >
                  {s.photo ? (
                    <img
                      src={s.photo}
                      alt={pick(lang, s.name, s.nameZh)}
                      loading="lazy"
                      className="h-[88px] w-[88px] shrink-0 rounded-xl object-cover ring-1 ring-gold/25"
                    />
                  ) : (
                    <div className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-xl border border-gold/25 bg-gradient-to-br from-panel to-canvas text-gold ring-1 ring-inset ring-gold/10">
                      <Glyph name={CAT_LABEL[s.category].glyph} className="h-7 w-7 opacity-80" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 py-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-serif text-[15px] font-semibold leading-tight text-tealdeep">{pick(lang, s.name, s.nameZh)}</span>
                      {s.ticketUrl && (
                        <span className="rounded-full bg-gold/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-goldsoft ring-1 ring-gold/40">
                          {pick(lang, "🎟 Ticket", "🎟 需购票")}
                        </span>
                      )}
                      {s.indoor && (
                        <span className="rounded-full bg-teal/15 px-1.5 py-0.5 text-[9px] font-semibold text-tealdeep">
                          ❄️
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-3 text-[12px] leading-snug text-ink/70">{pick(lang, s.blurb, s.blurbZh)}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-[10px] text-ink/50">{pick(lang, s.area, s.areaZh)}</span>
                      {s.ticketUrl && (
                        <a
                          href={s.ticketUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-full bg-terracotta px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cream hover:bg-terracottadeep"
                        >
                          {pick(lang, "Book tickets ↗", "购票 ↗")}
                        </a>
                      )}
                      <a
                        href={s.maps}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-semibold text-tealdeep/70 hover:underline"
                      >
                        {pick(lang, "Maps ↗", "地图 ↗")}
                      </a>
                      <span className="text-[11px] font-semibold text-tealdeep/70">
                        {pick(lang, "locate ▲", "定位 ▲")}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
