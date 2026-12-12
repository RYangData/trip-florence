# Florence and Pisa trip companion

A web app for a long weekend in Florence with family, flying into Pisa: a day plan, a map, sights, food, a few Tuscan recipes, a music page and the travel documents (shown blurred). A later redesign at `/v2` sets the guide over Renaissance paintings.

Live: https://florence-app-zeta.vercel.app

## Features

- Pages for the itinerary, map, sights, food, recipes, music and tickets
- Day plan with travel times between stops (precomputed from OSRM)
- Interactive Leaflet map
- English / Chinese language toggle
- Boarding passes shown only as pixelated, blurred images; references and seats masked
- Background music player (Wikimedia Commons recordings)
- A redesign at `/v2` with a Cmd/Ctrl+K command palette

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Leaflet / react-leaflet, motion, gsap, three.js. Deployed on Vercel.

## Run it

Needs Node.js 20 or later. No environment variables or API keys are required.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How it works

- **Content is data.** Places, days, food and logistics live as typed arrays in `lib/*.ts`; the pages map over them, so adding a place is a data edit, not a layout change.
- **Maps are client-only.** Leaflet is loaded through a `"use client"` dynamic import with `ssr: false`, so the static pages build without a browser. Tiles come from free, keyless providers (Esri, OpenStreetMap); there are no API keys anywhere in the app.
- **Personal details stay out of the source.** Booking references, seats and street addresses are a run of bullets that `components/Masked.tsx` draws as a dashed chip; the original boarding passes and tickets are not in this repository.
- **Travel times are precomputed** by `scripts/route-segments.py` (public OSRM router) into `scripts/segment-times.json`.
- **Blurred documents.** `scripts/blur-private-images.mjs` shrinks each boarding pass to 24 pixels wide, scales it back up and blurs it, so no text or barcode survives; only those copies are in `public/boarding/`. It needs `sharp`, which is not a dependency of the app, and the originals it reads are not in this repository.

## How it was built

Built with coding agents, starting from my Turkey trip app and re-themed, with `DESIGN.md` as the design spec for the current look.

- `DESIGN.md`: the design spec, including the privacy rules for masked values

## Known limits

- No automated tests. `npm run build` passes; `npm run lint` currently crashes inside the ESLint config loader ("Converting circular structure to JSON" from the `eslint-config-next` compat setup), so lint is not part of the check yet.
- Content is specific to one weekend in 2026.

## Credits and licence

Code: MIT, see `LICENSE`. Photographs, fonts and map data belong to their authors; see `CREDITS.md`.
