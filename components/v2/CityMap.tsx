"use client";

import { useMemo, useState } from "react";
import { type MapPin, t } from "@/lib/florence-v2";
import { useLang, pick } from "@/lib/i18n/lang";

/* ── The stylised vector city ──────────────────────────────────────────────
   Hand-drawn Florence: the Arno, the line of the old walls on the north bank,
   and the day's stops. No tiles, no labels but ours — the point is that it
   reads like a plate in a printed guide rather than a screenshot of a map.

   Everything is projected from real coordinates (equirectangular, with the
   cos(lat) correction), so the geometry is true even though the drawing is not
   literal.                                                                  */

const VB_W = 100;
const VB_H = 74;
const PAD = 9;

// The Arno through the centre, west to east, taken off the bridge positions.
const ARNO: [number, number][] = [
  [43.7742, 11.2318],
  [43.7735, 11.235],
  [43.7715, 11.2408], // Ponte Amerigo Vespucci
  [43.7697, 11.2454], // Ponte alla Carraia
  [43.7686, 11.2497], // Ponte Santa Trinita
  [43.7679, 11.2531], // Ponte Vecchio
  [43.7666, 11.2591], // Ponte alle Grazie
  [43.7639, 11.2685], // Ponte San Niccolò
  [43.762, 11.2755],
];

// The viali, which follow the demolished 14th-century walls on the north bank.
const WALLS_N: [number, number][] = [
  [43.7745, 11.241],
  [43.779, 11.247],
  [43.781, 11.2545],
  [43.7785, 11.2645],
  [43.7735, 11.27],
  [43.769, 11.2665],
];

interface Proj {
  x: (lng: number) => number;
  y: (lat: number) => number;
  unitsPerKm: number;
}

function project(frame: MapPin[]): Proj {
  // The frame is the union of every chapter's pins plus the drawn geography, so
  // the sticky map holds still as the chapters change beneath it.
  const lats = [
    ...frame.map((p) => p.lat),
    ...ARNO.map((a) => a[0]),
    ...WALLS_N.map((w) => w[0]),
  ];
  const lngs = [
    ...frame.map((p) => p.lng),
    ...ARNO.map((a) => a[1]),
    ...WALLS_N.map((w) => w[1]),
  ];
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const kx = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
  const gw = Math.max(1e-6, (maxLng - minLng) * kx);
  const gh = Math.max(1e-6, maxLat - minLat);
  const s = Math.min((VB_W - 2 * PAD) / gw, (VB_H - 2 * PAD) / gh);
  const offX = (VB_W - gw * s) / 2;
  const offY = (VB_H - gh * s) / 2;

  return {
    x: (lng) => offX + (lng - minLng) * kx * s,
    y: (lat) => offY + (maxLat - lat) * s,
    unitsPerKm: s / 111.32,
  };
}

function path(pts: [number, number][], p: Proj): string {
  return pts
    .map((c, i) => `${i === 0 ? "M" : "L"}${p.x(c[1]).toFixed(2)} ${p.y(c[0]).toFixed(2)}`)
    .join(" ");
}

export function CityMap({
  pins,
  frame,
  mode = "city",
  awayNote,
  caption,
}: {
  pins: MapPin[];
  /** Every pin across the whole trip — keeps the projection stable. */
  frame: MapPin[];
  mode?: "away" | "city";
  awayNote?: string;
  caption?: string;
}) {
  const { lang } = useLang();
  const [hover, setHover] = useState<string | null>(null);
  const p = useMemo(() => project(frame.length ? frame : pins), [frame, pins]);

  const main = pins.filter((pin) => !pin.branch);
  const branch = pins.filter((pin) => pin.branch);

  // The Sunday split: bracket the branch stops with the main stop either side,
  // so the dashed line leaves and rejoins the route at the right places.
  let branchPath = "";
  if (branch.length) {
    const firstBranchIdx = pins.findIndex((pin) => pin.branch);
    const before = [...pins.slice(0, firstBranchIdx)].reverse().find((pin) => !pin.branch);
    const after = pins.slice(firstBranchIdx).find((pin) => !pin.branch);
    const chain = [
      ...(before ? [before] : []),
      ...branch,
      ...(after ? [after] : []),
    ];
    branchPath = path(
      chain.map((pin) => [pin.lat, pin.lng] as [number, number]),
      p,
    );
  }

  // Labels: majors always, plus whatever is hovered. A label block is the time
  // line plus the name, so it is nearly six units tall in this viewBox; anything
  // closer than that overprints. Push each one down until it clears every label
  // already placed within reach horizontally, then draw a leader back to the dot.
  const labelled = pins.filter((pin) => pin.major || pin.key === hover);
  const placed: {
    pin: MapPin;
    x: number;
    y: number;
    dotY: number;
    left: boolean;
  }[] = [];
  for (const pin of [...labelled].sort((a, b) => p.y(a.lat) - p.y(b.lat))) {
    const x = p.x(pin.lng);
    const dotY = p.y(pin.lat);
    let y = dotY;
    const left = x > VB_W * 0.66;
    for (let guard = 0; guard < 24; guard += 1) {
      let moved = false;
      for (const prev of placed) {
        if (Math.abs(prev.x - x) > 34) continue;
        // A timed block is two lines tall (time above the name), so two of them
        // need the height of both, not of one.
        const gap = prev.pin.time && pin.time ? 7.4 : prev.pin.time || pin.time ? 6.2 : 4.2;
        if (Math.abs(prev.y - y) < gap) {
          y = prev.y + gap;
          moved = true;
        }
      }
      if (!moved) break;
    }
    // Keep the block inside the plate.
    y = Math.min(y, VB_H - 2.5);
    placed.push({ pin, x, y, dotY, left });
  }

  const scaleUnits = p.unitsPerKm * 0.5; // a 500 m bar
  const walls = [
    ...WALLS_N,
    ...[...ARNO].reverse().filter((a) => a[1] <= 11.2665 && a[1] >= 11.24),
  ];

  return (
    <figure className="v2-vmap" style={{ margin: 0 }}>
      <div
        className={`v2-vmap__plate ${mode === "away" ? "v2-vmap--away" : ""}`}
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          role="img"
          aria-label={pick(
            lang,
            "Stylised map of central Florence showing the day's stops",
            "佛罗伦萨市中心示意地图，标出当天的停留点",
          )}
        >
          <defs>
            <path id="v2-arno-path" d={path(ARNO, p)} fill="none" />
          </defs>

          {/* Faint plate grid */}
          <g className="vm-grid">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={`h${i}`}
                x1={0}
                x2={VB_W}
                y1={(VB_H / 5) * i}
                y2={(VB_H / 5) * i}
              />
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line
                key={`v${i}`}
                y1={0}
                y2={VB_H}
                x1={(VB_W / 6) * i}
                x2={(VB_W / 6) * i}
              />
            ))}
          </g>

          {/* The historic centre, north of the river */}
          <path className="vm-walls" d={`${path(walls, p)} Z`} />

          {/* The Arno */}
          <path className="vm-water" d={path(ARNO, p)} />
          <path className="vm-water-line" d={path(ARNO, p)} />
          <text className="vm-river-name">
            <textPath href="#v2-arno-path" startOffset="58%">
              Arno
            </textPath>
          </text>

          {/* The day's route */}
          {main.length > 1 && (
            <path
              className="vm-route"
              d={path(
                main.map((pin) => [pin.lat, pin.lng] as [number, number]),
                p,
              )}
            />
          )}
          {branchPath && <path className="vm-branch" d={branchPath} />}

          {/* Stops */}
          {pins.map((pin) => (
            <g
              key={pin.key}
              className="vm-pin"
              data-major={pin.major ? "true" : "false"}
              data-on={hover === pin.key ? "true" : "false"}
              onMouseEnter={() => setHover(pin.key)}
              onMouseLeave={() => setHover((h) => (h === pin.key ? null : h))}
            >
              <title>{`${pin.time ? `${pin.time} — ` : ""}${t(lang, pin.label)}`}</title>
              {/* Generous invisible hit area — the drawn dots are tiny. */}
              <circle
                cx={p.x(pin.lng)}
                cy={p.y(pin.lat)}
                r={3.2}
                fill="transparent"
                stroke="none"
              />
              <circle
                cx={p.x(pin.lng)}
                cy={p.y(pin.lat)}
                r={pin.major ? 1.5 : 1.05}
              />
            </g>
          ))}

          {/* Labels */}
          {placed.map(({ pin, x, y, dotY, left }) => (
            <g key={`lbl-${pin.key}`}>
              {Math.abs(y - dotY) > 1.2 && (
                <path
                  className="vm-leader"
                  d={`M${(x + (left ? -1.6 : 1.6)).toFixed(2)} ${dotY.toFixed(
                    2,
                  )} L${(x + (left ? -2.4 : 2.4)).toFixed(2)} ${y.toFixed(2)}`}
                />
              )}
              {pin.time && (
                <text
                  className="vm-time"
                  x={left ? x - 2.6 : x + 2.6}
                  y={y - 1.5}
                  textAnchor={left ? "end" : "start"}
                >
                  {pin.time}
                </text>
              )}
              <text
                className={`vm-label ${hover === pin.key ? "vm-label--on" : ""}`}
                x={left ? x - 2.6 : x + 2.6}
                y={y + 1.5}
                textAnchor={left ? "end" : "start"}
              >
                {t(lang, pin.label)}
              </text>
            </g>
          ))}

          {/* Compass */}
          <g transform={`translate(${VB_W - 8.5} 8.5)`}>
            <circle className="vm-compass" r={4.4} />
            <path className="vm-compass" d="M0 -3.3 L0 3.3 M-1.5 -1.9 L0 -3.3 L1.5 -1.9" />
            <text className="vm-compass-n" x={0} y={-5.6} textAnchor="middle">
              N
            </text>
          </g>

          {/* Scale */}
          <g transform={`translate(6 ${VB_H - 5})`}>
            <path
              className="vm-scale"
              d={`M0 0 L0 -1.6 M0 0 L${scaleUnits.toFixed(2)} 0 M${scaleUnits.toFixed(
                2,
              )} 0 L${scaleUnits.toFixed(2)} -1.6`}
            />
            <text className="vm-scale-t" x={0} y={3}>
              500 m
            </text>
          </g>
        </svg>

        {mode === "away" && awayNote && (
          <div className="v2-vmap__away">
            <p className="v2-vmap__awaytext">{awayNote}</p>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="v2-vmap__cap">
          <span className="mono">{caption}</span>
          <span className="mono mono--ink" style={{ opacity: 0.75 }}>
            {pins.length
              ? pick(lang, `${pins.length} stops`, `${pins.length} 站`)
              : pick(lang, "in transit", "在路上")}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
