// Builds map data (points + road-following segments) for the Florence days.
// Adapted from the turkey-app plan-map, but for a single linear itinerary.
// Per-day numbering restarts at 1; airports are kept on the map but excluded
// from the default zoom so the framing stays tight on Florence.

import type { Day, DayItem, ItemKind } from "./florence";
import { DAY_COLORS, photoFor } from "./florence";
import { pick, type Lang } from "@/lib/i18n/lang";
import type { MapPoint, RouteSegment } from "@/components/map/RouteMap";
import { buildSegments } from "@/lib/route-segments";

const KIND_ICON: Record<ItemKind, string> = {
  transport: "✈️",
  accom: "🏠",
  activity: "📍",
  breakfast: "🍳",
  lunch: "🥪",
  dinner: "🍽️",
  drinks: "🍨",
  free: "💻",
};

function dwellFor(it: DayItem): { en: string; zh: string } | null {
  const t = `${it.title} ${it.detail ?? ""}`.toLowerCase();
  if (it.kind === "transport") return null;
  if (it.kind === "accom") return { en: "check-in / drop bags", zh: "入住 / 放行李" };
  if (it.kind === "breakfast") return { en: "≈ 45 min", zh: "约 45 分钟" };
  if (it.kind === "lunch") return { en: "≈ 1 hr", zh: "约 1 小时" };
  if (it.kind === "dinner") return { en: "≈ 2 hrs", zh: "约 2 小时" };
  if (it.kind === "drinks") return { en: "≈ 30–45 min", zh: "约 30–45 分钟" };
  if (it.kind === "free") return { en: "flexible", zh: "自由安排" };
  if (/uffizi|pitti|accademia|bargello|museum|museo/.test(t)) return { en: "≈ 2–2.5 hrs", zh: "约 2–2.5 小时" };
  if (/duomo|dome|basilica|santa croce|novella|chapels|palazzo/.test(t)) return { en: "≈ 1–1.5 hrs", zh: "约 1–1.5 小时" };
  if (/ponte|signoria|piazzale|boboli|garden/.test(t)) return { en: "≈ 45–60 min", zh: "约 45–60 分钟" };
  return { en: "≈ 1 hr", zh: "约 1 小时" };
}

export interface FlorenceMapData {
  points: MapPoint[];
  segments: RouteSegment[];
  dayMeta: { label: string; color: string; date: string }[];
}

// Build for one day (per-day map) or all days (whole-trip overview).
export function buildFlorenceMap(
  days: Day[],
  lang: Lang
): FlorenceMapData {
  const points: MapPoint[] = [];
  const segments: RouteSegment[] = [];
  const dayMeta: { label: string; color: string; date: string }[] = [];

  days.forEach((day, dIdx) => {
    const color = DAY_COLORS[dIdx % DAY_COLORS.length];
    dayMeta.push({ label: pick(lang, day.dayLabel, day.dayLabelZh ?? day.dayLabel), color, date: day.date });

    let daySeq = 0;

    // Accommodation anchor (🏠), not numbered.
    if (day.accom) {
      points.push({
        id: `${day.id}-accom`,
        lat: day.accom.lat,
        lng: day.accom.lng,
        label: day.accom.name,
        blurb: day.accom.area,
        maps: day.accom.maps,
        badge: "🏠",
        color,
        dayLabel: pick(lang, day.dayLabel, day.dayLabelZh ?? day.dayLabel),
      });
    }

    const mapped = day.items.filter((i) => i.lat != null && i.lng != null);
    const stopCoords: { it: DayItem; pt: [number, number] }[] = [];

    mapped.forEach((it) => {
      daySeq += 1;
      const dwell = dwellFor(it);
      const isAirport = /airport|pisa|stansted|\bpsa\b|\bstn\b|valencia|angel|home|london/i.test(
        `${it.title} ${it.titleZh ?? ""}`
      );
      points.push({
        id: `${day.id}-${daySeq}`,
        lat: it.lat!,
        lng: it.lng!,
        label: pick(lang, it.title, it.titleZh ?? it.title),
        blurb: it.detail ? pick(lang, it.detail, it.detailZh ?? it.detail) : undefined,
        maps: it.maps,
        badge: String(daySeq),
        color,
        photo: photoFor(it.lat, it.lng),
        time: it.time,
        dwell: dwell ? pick(lang, dwell.en, dwell.zh) : undefined,
        dayLabel: pick(lang, day.dayLabel, day.dayLabelZh ?? day.dayLabel),
        fitExclude: isAirport,
      });
      stopCoords.push({ it, pt: [it.lat!, it.lng!] });
    });

    const daySegs = buildSegments(
      stopCoords
        .filter(({ it }) => !it.offRoute)
        .map(({ it, pt }) => ({
        lat: pt[0],
        lng: pt[1],
        label: pick(lang, it.title, it.titleZh ?? it.title),
        bigJump: /pisa|airport|stansted/i.test(`${it.title}`),
      })),
      lang,
      color
    );
    daySegs.forEach((s) => segments.push(s));
  });

  return { points, segments, dayMeta };
}

export { KIND_ICON };
