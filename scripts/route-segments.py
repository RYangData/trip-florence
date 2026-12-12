#!/usr/bin/env python3
"""
Route point-pairs through OSRM and append real road/foot geometry + travel
times into scripts/segment-times.json for the Türkiye trip maps.

Reads a JSON array of pairs from --pairs (default /tmp/pairs.json), each:
  { "key": "lat,lng|lat,lng", "from": [lat,lng], "to": [lat,lng],
    "fromLabel": "...", "toLabel": "..." }

For each MISSING key it decides walk vs drive by straight-line distance:
  • < 2 km   -> foot router (routing.openstreetmap.de/routed-foot), walk time.
  • >= 2 km  -> driving router (router.project-osrm.org), taxi/drive time.
  • > 120 km -> treated as a flight (no geometry, straight line, "✈️ flight").
Geometry is simplified with Ramer–Douglas–Peucker (~5 m tolerance) to keep the
JSON small. Times are written as bilingual EN/ZH strings.

Idempotent: existing keys are left untouched unless --force is passed.

Usage:
  python scripts/route-segments.py --pairs /tmp/v1_missing.json
  python scripts/route-segments.py --pairs /tmp/pairs.json --force
"""
import argparse, json, math, time, urllib.request, os

SEG_PATH = os.path.join(os.path.dirname(__file__), "segment-times.json")
UA = {"User-Agent": "turkey-app/1.0 (trip planner map segments)"}


def haversine_km(a, b):
    R = 6371
    dlat = math.radians(b[0] - a[0]); dlng = math.radians(b[1] - a[1])
    x = (math.sin(dlat/2)**2 + math.cos(math.radians(a[0]))
         * math.cos(math.radians(b[0])) * math.sin(dlng/2)**2)
    return 2 * R * math.asin(math.sqrt(x))


def osrm(profile_url, frm, to):
    url = (f"{profile_url}/{frm[1]},{frm[0]};{to[1]},{to[0]}"
           f"?overview=full&geometries=geojson")
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read())


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    def pld(p, a, b):
        (x, y), (x1, y1), (x2, y2) = p, a, b
        dx, dy = x2 - x1, y2 - y1
        if dx == 0 and dy == 0:
            return math.hypot(x - x1, y - y1)
        t = max(0, min(1, ((x-x1)*dx + (y-y1)*dy) / (dx*dx + dy*dy)))
        return math.hypot(x - (x1+t*dx), y - (y1+t*dy))
    dmax, idx = 0, 0
    for i in range(1, len(pts)-1):
        d = pld(pts[i], pts[0], pts[-1])
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        return rdp(pts[:idx+1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pairs", default="/tmp/pairs.json")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    pairs = json.load(open(args.pairs))
    seg = json.load(open(SEG_PATH))
    DRIVE = "https://router.project-osrm.org/route/v1/driving"
    FOOT = "https://routing.openstreetmap.de/routed-foot/route/v1/foot"

    added = 0
    for p in pairs:
        key = p["key"]
        if key in seg and not args.force:
            continue
        frm, to = p["from"], p["to"]
        straight = haversine_km(frm, to)
        if straight > 120:  # flight — no geometry, straight line
            seg[key] = {"en": "✈️ flight", "zh": "✈️ 航班",
                        "km": round(straight, 1), "drive_min": 0, "walk_min": 0}
            added += 1
            continue
        walk = straight < 2.0
        try:
            d = osrm(FOOT if walk else DRIVE, frm, to)
            route = d["routes"][0]
            km = round(route["distance"] / 1000, 1)
            g = [[round(c[1], 6), round(c[0], 6)]
                 for c in route["geometry"]["coordinates"]]
            g = rdp(g, 0.00005) if len(g) > 2 else g
        except Exception as e:
            print("ERR", key, e)
            continue
        if walk:
            wmin = max(3, round(route["duration"] / 60))
            en, zh = f"🚶 ≈ {wmin} min walk", f"🚶 约 {wmin} 分钟步行"
            seg[key] = {"en": en, "zh": zh, "km": km,
                        "drive_min": 0, "walk_min": wmin, "geom": g}
        else:
            dmin = max(5, round(route["duration"] / 60))
            word = "drive" if km > 8 else "taxi/tram"
            zword = "车程" if km > 8 else "出租/电车"
            en = f"🚕 ≈ {dmin} min {word} · {km} km"
            zh = f"🚕 约 {dmin} 分钟{zword} · {km} 公里"
            seg[key] = {"en": en, "zh": zh, "km": km,
                        "drive_min": dmin, "walk_min": 0, "geom": g}
        added += 1
        time.sleep(0.4)

    json.dump(seg, open(SEG_PATH, "w"), ensure_ascii=False)
    print(f"added/updated {added} legs; total {len(seg)}")


if __name__ == "__main__":
    main()
