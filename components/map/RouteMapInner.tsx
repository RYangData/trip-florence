"use client";

import { Fragment, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  label: string;
  blurb?: string;
  maps?: string;
  badge?: string; // number or emoji shown in the pin
  photo?: string;
  auntieHopePick?: boolean;
  tone?: string; // per-point pin colour class (e.g. "is-day", "is-fav")
  color?: string; // per-point pin colour (hex) — overrides tone/class when set
  time?: string; // scheduled time-of-day (e.g. "9:30am")
  dwell?: string; // suggested time to spend here (e.g. "~1.5 hrs")
  dayLabel?: string; // which day this belongs to (e.g. "Day 1")
  fitExclude?: boolean; // keep the pin on the map but ignore it when auto-fitting bounds
}

// Optional coloured route segments (one per day-group), drawn under the pins.
export interface MapLine {
  color: string;
  coords: [number, number][];
}

// A hoverable journey segment between two stops (shows time + transport).
export interface RouteSegment {
  from: [number, number];
  to: [number, number];
  color: string;
  journey: string; // e.g. "≈ 12 min walk"
  geom?: [number, number][]; // real road/foot geometry; falls back to a straight line
  fromLabel?: string;
  toLabel?: string;
}

function numberIcon(badge: string, tone: string, color?: string) {
  const style = color
    ? ` style="background:${color}"`
    : "";
  return L.divIcon({
    className: "",
    html: `<div class="tr-pin ${tone}"${style}><span>${badge}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

function Fit({ points, animate }: { points: MapPoint[]; animate: boolean }) {
  const map = useMap();
  useEffect(() => {
    // Points flagged fitExclude (e.g. a far-off airport) stay ON the map but are
    // ignored when computing the default zoom so they don't ruin the framing.
    const fitPts = points.filter((p) => !p.fitExclude);
    const pts = fitPts.length ? fitPts : points;
    if (pts.length === 1) {
      map.setView([pts[0].lat, pts[0].lng], 14, { animate });
      return;
    }
    if (pts.length === 0) return;
    const bounds = L.latLngBounds(pts.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [40, 40], animate });
  }, [points, map, animate]);
  return null;
}

// Pans/zooms the map to a focused point when it changes (used by clickable lists).
// nonce lets the SAME coord re-trigger a fly-to on repeat clicks.
function FlyTo({ focus, animate }: { focus?: { lat: number; lng: number; zoom?: number; nonce?: number }; animate: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (!focus) return;
    if (animate) map.flyTo([focus.lat, focus.lng], focus.zoom ?? 16, { duration: 0.8 });
    else map.setView([focus.lat, focus.lng], focus.zoom ?? 16, { animate: false });
  }, [focus, map, animate]);
  return null;
}

export default function RouteMapInner({
  points,
  line = true,
  tone = "",
  numbered = false,
  lines,
  segments,
  focus,
  animate = true,
}: {
  points: MapPoint[];
  line?: boolean;
  tone?: string;
  numbered?: boolean;
  lines?: MapLine[];
  segments?: RouteSegment[];
  focus?: { lat: number; lng: number; zoom?: number; nonce?: number };
  animate?: boolean;
}) {
  const center: [number, number] = points.length
    ? [points[0].lat, points[0].lng]
    : [41.014, 28.978];

  // When numbered, assign sequential numbers in array order, but keep the
  // hotel/origin marker (badge "⌂") as its anchor symbol.
  let seq = 0;
  const numberedPoints = points.map((p) => {
    if (numbered && p.badge !== "⌂") {
      seq += 1;
      return { ...p, badge: String(seq) };
    }
    return p;
  });

  // De-overlap: pins that are very close together get fanned out in a small
  // ring so stacked markers separate instead of hiding each other. Grouping key
  // rounds to ~80m; ring radius grows with the group size so big clusters spread.
  const groups = new Map<string, typeof numberedPoints>();
  numberedPoints.forEach((p) => {
    const key = `${p.lat.toFixed(3)},${p.lng.toFixed(3)}`;
    const g = groups.get(key);
    if (g) g.push(p);
    else groups.set(key, [p]);
  });
  const withBadges = numberedPoints.map((p) => {
    const key = `${p.lat.toFixed(3)},${p.lng.toFixed(3)}`;
    const g = groups.get(key)!;
    if (g.length < 2) return p;
    const idx = g.indexOf(p);
    // Radius scales with group size (~20m base, up to ~40m) so pins don't re-overlap.
    const R = 0.00022 + 0.00004 * Math.min(g.length, 6);
    const ang = (2 * Math.PI * idx) / g.length - Math.PI / 2;
    return { ...p, lat: p.lat + R * Math.cos(ang), lng: p.lng + R * Math.sin(ang) };
  });

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={true}
      zoomAnimation={animate}
      fadeAnimation={animate}
      markerZoomAnimation={animate}
      className="h-full w-full"
    >
      <TileLayer
        attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        maxNativeZoom={16}
        maxZoom={19}
      />
      <Fit points={withBadges} animate={animate} />
      <FlyTo focus={focus} animate={animate} />
      {/* Hoverable journey segments — a wide invisible hit-line catches the mouse
          reliably, with the thin dashed line drawn on top and the tooltip attached
          to the hit-line so hovering anywhere near the route shows the time. */}
      {segments?.map((s, i) => {
        const path = s.geom && s.geom.length > 1 ? s.geom : [s.from, s.to];
        return (
          <Fragment key={`seg-${i}`}>
            <Polyline
              positions={path}
              pathOptions={{ color: s.color, weight: 18, opacity: 0, lineCap: "round" }}
              bubblingMouseEvents={false}
            >
              <Tooltip sticky opacity={1} className="tr-journey-tip">
                <span style={{ fontWeight: 600 }}>{s.journey}</span>
                {s.fromLabel && s.toLabel && (
                  <span style={{ display: "block", opacity: 0.7, fontSize: "10px" }}>
                    {s.fromLabel} → {s.toLabel}
                  </span>
                )}
              </Tooltip>
            </Polyline>
            <Polyline
              positions={path}
              pathOptions={{ color: s.color, weight: 3.5, opacity: 0.9, dashArray: "2 8" }}
              interactive={false}
            />
          </Fragment>
        );
      })}
      {/* Per-day coloured routes (drawn under the pins). */}
      {lines?.map((ln, i) =>
        ln.coords.length > 1 ? (
          <Polyline
            key={`line-${i}`}
            positions={ln.coords}
            pathOptions={{
              color: ln.color,
              weight: 3,
              opacity: 0.85,
              dashArray: "2 8",
            }}
          />
        ) : null
      )}
      {line && !lines && !segments && withBadges.length > 1 && (
        <Polyline
          positions={withBadges.map((p) => [p.lat, p.lng])}
          pathOptions={{
            color: "#c65b3c",
            weight: 3,
            opacity: 0.8,
            dashArray: "2 8",
          }}
        />
      )}
      {withBadges.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={numberIcon(p.badge ?? "•", p.tone ?? tone, p.color)}
        >
          <Popup>
            <div className="overflow-hidden rounded-2xl">
              {p.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.photo}
                  alt={p.label}
                  className="h-28 w-full object-cover"
                  loading="lazy"
                />
              )}
              <div className="p-3">
              {(p.dayLabel || p.time) && (
                <p className="text-[10px] font-bold uppercase tracking-wide text-gold">
                  {[p.dayLabel, p.time].filter(Boolean).join(" · ")}
                </p>
              )}
              <h3 className="font-serif text-sm font-semibold text-tealdeep">
                {p.label}
              </h3>
              {p.dwell && (
                <p className="mt-0.5 text-[11px] font-semibold text-terracottadeep">
                  ⏱ Suggested stay: {p.dwell}
                </p>
              )}
              {p.blurb && (
                <p className="mt-1 text-xs leading-snug text-ink/75">
                  {p.blurb}
                </p>
              )}
              {p.maps && (
                <a
                  href={p.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block rounded-full bg-turquoise/20 px-2.5 py-1 text-[11px] font-semibold text-tealdeep hover:bg-turquoise/40"
                >
                  Google Maps ↗
                </a>
              )}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
