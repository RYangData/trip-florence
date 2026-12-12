"use client";

import { useMemo } from "react";
import { days } from "@/lib/florence";
import { buildFlorenceMap } from "@/lib/florence-map";
import { RouteMap } from "./map/RouteMap";
import { useLang, pick } from "@/lib/i18n/lang";

// Whole-trip overview map — every day's stops, colour-coded, road-following.
export function TripMap({ className = "h-[460px]" }: { className?: string }) {
  const { lang } = useLang();
  // Skip the arrival (Pisa) day's pins from dragging the zoom — Florence days
  // carry the framing; Pisa airport/stay are flagged fitExclude in the builder.
  const map = useMemo(() => buildFlorenceMap(days, lang), [lang]);

  return (
    <div>
      <RouteMap points={map.points} line={false} segments={map.segments} className={className} />
      {/* Day legend */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-ink/70">
        {map.dayMeta.map((d) => (
          <span key={d.label} className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: d.color }} />
            {d.label} · {d.date}
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5">
          <span className="grid h-3.5 w-3.5 place-items-center text-[9px]">🏠</span>
          {pick(lang, "Airbnb", "民宿")}
        </span>
      </div>
      <p className="mt-2 text-center text-xs text-ink/60">
        {pick(
          lang,
          "Numbered per day (colour = day). Lines follow the real streets — hover one for the walking/taxi/ferry time via OpenStreetMap routing. Pisa (arrival & departure) sits off to the west.",
          "按每天编号（颜色 = 当天）。连线沿真实街道绘制——悬停可看步行/出租/渡轮时间（基于 OpenStreetMap 路网）。比萨（抵达与离开）在西侧。"
        )}
      </p>
    </div>
  );
}
