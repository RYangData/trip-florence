"use client";

import dynamic from "next/dynamic";
import type { MapPoint, MapLine, RouteSegment } from "./RouteMapInner";

export type { MapPoint, MapLine, RouteSegment };

const RouteMapInner = dynamic(() => import("./RouteMapInner"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-[#e6eeec] text-sm text-tealdeep/60">
      Loading map…
    </div>
  ),
});

export function RouteMap({
  points,
  line = true,
  tone = "",
  className = "",
  numbered = false,
  lines,
  segments,
  focus,
  animate = true,
}: {
  points: MapPoint[];
  line?: boolean;
  tone?: string;
  className?: string;
  numbered?: boolean;
  lines?: MapLine[];
  segments?: RouteSegment[];
  focus?: { lat: number; lng: number; zoom?: number; nonce?: number };
  animate?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-teal/15 shadow-[0_16px_40px_-28px_rgba(15,95,90,0.6)] ${className}`}
    >
      <RouteMapInner points={points} line={line} tone={tone} numbered={numbered} lines={lines} segments={segments} focus={focus} animate={animate} />
    </div>
  );
}
