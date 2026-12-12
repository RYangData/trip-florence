"use client";

import { FloPageShell } from "@/components/FloNav";
import { TripMap } from "@/components/TripMap";
import { useLang, pick } from "@/lib/i18n/lang";

export default function MapPage() {
  const { lang } = useLang();
  return (
    <FloPageShell
      eyebrow={pick(lang, "The whole trip", "整趟旅程")}
      title={pick(lang, "Trip map", "行程地图")}
      intro={pick(
        lang,
        "Every stop across the trip on one map, coloured by day and connected by real road/foot routes — hover a line for the travel time.",
        "整趟旅程的所有停留点汇于一张地图，按天配色，并以真实街道/步行路线相连——将鼠标悬停在连线上可看用时。"
      )}
    >
      <div className="mx-auto max-w-4xl">
        <TripMap className="h-[600px]" />
      </div>
    </FloPageShell>
  );
}
