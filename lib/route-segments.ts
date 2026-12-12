// Reusable road-following journey segments for ANY map on the site.
//
// Given an ordered list of stops, produce RouteSegment[] where each segment
// carries:
//   • geom  — real road/foot geometry from OSRM (drawn so the line follows
//             the actual streets), keyed in scripts/segment-times.json.
//   • journey — a hoverable "≈ 12 min walk" / "🚕 ≈ 9 min taxi" label.
//
// If a leg isn't pre-routed in segment-times.json it falls back to a
// straight line + a haversine-distance estimate so nothing ever breaks.
//
// HONESTY: journey times for pre-routed legs are REAL OSRM road/foot times;
// fallback legs are clearly estimates (labelled "≈"). To pre-route new legs,
// run scripts/route-segments.py (see the map skill).

import { pick, type Lang } from "./i18n/lang";
import type { RouteSegment } from "@/components/map/RouteMap";
import segTimes from "../scripts/segment-times.json";

type SegRecord = {
  en: string;
  zh: string;
  km: number;
  drive_min: number;
  walk_min: number;
  geom?: number[][];
};

const SEG = segTimes as unknown as Record<string, SegRecord>;

// Stable key for a leg: from/to coords rounded to 5 dp (~1.1 m).
export function segKey(
  from: [number, number],
  to: [number, number]
): string {
  return `${from[0].toFixed(5)},${from[1].toFixed(5)}|${to[0].toFixed(5)},${to[1].toFixed(5)}`;
}

// Haversine distance in km between two lat/lng points.
export function haversineKm(a: [number, number], b: [number, number]): number {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const la1 = (a[0] * Math.PI) / 180;
  const la2 = (b[0] * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Fallback journey estimate from straight-line distance (× road factor).
export function estimateJourney(
  from: [number, number],
  to: [number, number],
  lang: Lang,
  bigJump = false
): string {
  const road = haversineKm(from, to) * 1.3;
  if (bigJump || road > 8) {
    if (road > 120) return pick(lang, `✈️ flight`, `✈️ 航班`);
    const mins = Math.max(15, Math.round((road / 45) * 60));
    return pick(lang, `🚕 ≈ ${mins} min drive`, `🚕 约 ${mins} 分钟车程`);
  }
  if (road <= 1.4) {
    const mins = Math.max(3, Math.round((road / 4.5) * 60));
    return pick(lang, `🚶 ≈ ${mins} min walk`, `🚶 约 ${mins} 分钟步行`);
  }
  if (road <= 3) {
    const walk = Math.round((road / 4.5) * 60);
    const taxi = Math.max(5, Math.round((road / 30) * 60));
    return pick(
      lang,
      `🚶 ≈ ${walk} min walk · 🚕 ${taxi} min`,
      `🚶 约 ${walk} 分钟步行 · 🚕 ${taxi} 分钟`
    );
  }
  const mins = Math.max(8, Math.round((road / 35) * 60));
  return pick(lang, `🚕 ≈ ${mins} min taxi/tram`, `🚕 约 ${mins} 分钟出租/电车`);
}

export interface SegStop {
  lat: number;
  lng: number;
  label: string;
  /** Optional flag: this leg is a long hop (airport/flight) for the estimate fallback. */
  bigJump?: boolean;
}

// Build hoverable, road-following segments between consecutive stops.
// color applies to every segment (per-day maps pass a per-day colour).
export function buildSegments(
  stops: SegStop[],
  lang: Lang,
  color: string
): RouteSegment[] {
  const out: RouteSegment[] = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    const from: [number, number] = [a.lat, a.lng];
    const to: [number, number] = [b.lat, b.lng];
    // Skip zero-length legs (identical coords).
    if (from[0] === to[0] && from[1] === to[1]) continue;
    const real = SEG[segKey(from, to)];
    const journey = real
      ? pick(lang, real.en, real.zh)
      : estimateJourney(from, to, lang, b.bigJump ?? false);
    out.push({
      from,
      to,
      color,
      journey,
      geom: real?.geom as [number, number][] | undefined,
      fromLabel: a.label,
      toLabel: b.label,
    });
  }
  return out;
}
