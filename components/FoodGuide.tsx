"use client";

import { useState, useMemo, useRef } from "react";
import { food, homeOrigin, type Food } from "@/lib/florence";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Glyph, type GlyphName } from "./Glyph";
import { useLang, pick } from "@/lib/i18n/lang";

type Cat = Food["category"];
const CAT_LABEL: Record<Cat, { en: string; zh: string; emoji: string; color: string; glyph: GlyphName }> = {
  sandwich: { en: "Sandwich", zh: "三明治", emoji: "🥪", color: "#c1440e", glyph: "lunch" },
  gelato: { en: "Gelato & affogato", zh: "冰淇淋与 affogato", emoji: "🍨", color: "#6a4c93", glyph: "drinks" },
  trattoria: { en: "Trattorias", zh: "小馆", emoji: "🍝", color: "#1b7a72", glyph: "dinner" },
  wine: { en: "Wine & aperitivo", zh: "葡萄酒与小酌", emoji: "🍷", color: "#9a7d0a", glyph: "drinks" },
  michelin: { en: "Michelin ⭐", zh: "米其林 ⭐", emoji: "⭐", color: "#b8860b", glyph: "dinner" },
};
const CAT_ORDER: Cat[] = ["sandwich", "gelato", "trattoria", "michelin", "wine"];

export function FoodGuide() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<Cat | "all">("all");
  const [focus, setFocus] = useState<{ lat: number; lng: number; zoom?: number; nonce?: number } | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const shown = useMemo(
    () => (filter === "all" ? food : food.filter((f) => f.category === filter)),
    [filter]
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
    shown.forEach((f) => {
      pts.push({
        id: `food-${f.id}`,
        lat: f.lat,
        lng: f.lng,
        label: `${f.mustTry ? "⭐ " : ""}${f.emoji} ${pick(lang, f.name, f.nameZh)}`,
        blurb: `${pick(lang, f.dish, f.dishZh)} · ${pick(lang, f.tag, f.tagZh)}`,
        maps: f.maps,
        badge: f.emoji,
        color: CAT_LABEL[f.category].color,
      });
    });
    return pts;
  }, [shown, lang]);

  function focusPick(f: Food) {
    setActiveId(f.id);
    setFocus({ lat: f.lat, lng: f.lng, zoom: 16, nonce: Date.now() });
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const grouped = CAT_ORDER.map((cat) => ({
    cat,
    items: shown.filter((f) => f.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="space-y-8">
      {/* Filter chips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
            filter === "all" ? "border-terracotta bg-terracotta text-white" : "border-teal/25 bg-white/60 text-tealdeep hover:bg-white"
          }`}
        >
          {pick(lang, "Everything", "全部")}
        </button>
        {CAT_ORDER.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              filter === c ? "border-teal bg-teal text-white" : "border-teal/25 bg-white/60 text-tealdeep hover:bg-white"
            }`}
          >
            {CAT_LABEL[c].emoji} {pick(lang, CAT_LABEL[c].en, CAT_LABEL[c].zh)}
          </button>
        ))}
      </div>

      {/* Map */}
      <div ref={mapRef} className="scroll-mt-4">
        <RouteMap points={points} line={false} focus={focus ?? undefined} className="h-[360px]" />
        <p className="mt-1.5 text-center text-[11px] text-ink/55">
          {pick(lang, "Tap a card below to locate it on the map. 🏠 is your Airbnb.", "点击下方卡片可在地图上定位。🏠 为你们的民宿。")}
        </p>
      </div>

      {/* Grouped list — compact horizontal cards */}
      <div className="space-y-6">
        {grouped.map(({ cat, items }) => (
          <div key={cat}>
            <h3 className="mb-2.5 flex items-center gap-2 font-serif text-lg font-semibold text-goldsoft">
              <span className="text-xl">{CAT_LABEL[cat].emoji}</span>
              {pick(lang, CAT_LABEL[cat].en, CAT_LABEL[cat].zh)}
              <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-ink/60">{items.length}</span>
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {items.map((f) => (
                <li
                  key={f.id}
                  onClick={() => focusPick(f)}
                  className={`group flex cursor-pointer gap-3 overflow-hidden rounded-2xl border bg-white/70 p-2.5 transition hover:shadow-sm hover:shadow-teal/10 ${
                    activeId === f.id
                      ? "border-teal ring-2 ring-teal/50"
                      : f.mustTry
                      ? "border-gold/50"
                      : "border-teal/15 hover:border-teal/40"
                  }`}
                  title={pick(lang, "Click to show on the map", "点击在地图上定位")}
                >
                  {f.photo ? (
                    <img
                      src={f.photo}
                      alt={pick(lang, f.name, f.nameZh)}
                      loading="lazy"
                      className="h-[88px] w-[88px] shrink-0 rounded-xl object-cover ring-1 ring-gold/25"
                    />
                  ) : (
                    <div className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-xl border border-gold/25 bg-gradient-to-br from-panel to-canvas text-gold ring-1 ring-inset ring-gold/10">
                      <Glyph name={CAT_LABEL[f.category].glyph} className="h-7 w-7 opacity-80" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 py-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-serif text-[15px] font-semibold leading-tight text-tealdeep">{pick(lang, f.name, f.nameZh)}</span>
                      {f.mustTry && (
                        <span className="rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                          ⭐ {pick(lang, "Must", "必尝")}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold text-terracottadeep">🍽️ {pick(lang, f.dish, f.dishZh)}</div>
                    <p className="mt-0.5 line-clamp-3 text-[12px] leading-snug text-ink/70">{pick(lang, f.blurb, f.blurbZh)}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-[10px] font-semibold text-plum">{pick(lang, f.tag, f.tagZh)}</span>
                      <a
                        href={f.maps}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-semibold text-terracotta hover:underline"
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
