---
name: Affresco
idea: A trip guide read on frosted parchment laid over Botticelli's Primavera. The painting is the wall; the plan is the paper pinned to it.
scope: The /v2 route only (app/v2, styled by app/v2/v2.css). The older routes (/, /itinerary, /sights, /food, /map, /music, /recipes, /tickets) keep their original theme.
fonts:
  display: Italiana 400 (one weight, no italic). SIL OFL 1.1, Google Fonts, loaded with next/font.
  text: Mulish (variable 200-1000; 400 and 700 used). SIL OFL 1.1, Google Fonts, loaded with next/font.
  note: font-synthesis is off, so Italiana is never faked into bold or italic. Emphasis in headings is a colour change (gold on green), not a slant. Italiana's ampersand is drawn like an Italian "e"; that is the font, not a bug. Chinese text falls back to the system Songti / PingFang faces.
  why: Italiana is modelled on Italian calligraphy and reads like an inscription, which suits a Renaissance trip; Mulish is a plain, open sans that stays legible at 14px on a phone in the sun. Not used by any of Richard's other apps.
colours:
  ink: "#2a221c  body text and headings (13.2:1 on paper, 11.4:1 at the darkest point of the sheet)"
  muted: "#4d3f34  secondary text (8.5:1 on paper, 7.4:1 worst case)"
  green: "#1a4a3c  doing: primary button, selected tab, active nav, pills (cream on green 8.3:1)"
  green-deep: "#143a2f  button hover; base tone of the hero scrim"
  rust: "#7a2a1b  knowing: labels, text links, times, icons (7:1 or better on the sheet)"
  gilt: "#b08a45  hairlines and ornaments only, never text"
  cream: "#fbf1d6  text on green"
  gold-text: "#f0cf8a  the second hero line, labels and the button on the green hero (ink on gold 10.4:1)"
  paper: "#f4ebd6  the parchment sheet, laid over the fresco at 93%"
  line: "ink at 14% for card borders and rules; ink at 28% for control borders"
type:
  display: Italiana, clamp(52px, 7.2vw, 104px), line-height 0.98 (16vw on phones)
  h1: Italiana, clamp(34px, 3.8vw, 52px), line-height 1.1 (section titles, sign-off)
  h2: Italiana, 28px, line-height 1.2 (card titles, day title, wordmark, flight codes)
  h3: Mulish 700, 17px, line-height 1.4 (stop titles, accordion rows, search field)
  body: Mulish 400, 16px, line-height 1.65
  caption: Mulish 14px, line-height 1.55; 700 when it is a link, nav item or time
  label: Mulish 700, 12px, uppercase, tracking 0.1em (eyebrows, pills, buttons, badges)
shape:
  card: "frosted parchment (#fffbf0 at 72%, blur 18px, saturate 1.3), 1px line border, 14px radius, 24px padding (20px on phones), 1px inner highlight plus a two-layer shadow"
  controls: 10px radius for buttons, tabs and inputs; 999px for pills and filter chips
  arch: the hero photograph sits in a round-headed arch with a 1px gold rule and a lily seal
motion:
  ui: 180 ms for colour, border and lift
  cta: the label cross-fades from the action to the outcome in 180 ms; the arrow nudges 5px on a 0.9 s loop while hovered
  reduced: all animation and transitions are off under prefers-reduced-motion; glass becomes solid under prefers-reduced-transparency
---

# Affresco

The Florence trip guide for 4 to 7 September 2026 (`/v2`). Same itinerary, sights, food, music, flights and stays as before. What changed is the look: the gilt double borders, the wine, blue and burgundy panels, the tiny 6 to 9px labels and the four different card treatments are gone.

## What makes it this page

1. Botticelli's Primavera is fixed behind the whole page. The hero shows it through a deep green scrim; every other section is a parchment sheet at 93%, so the figures stay faintly visible as you scroll.
2. The view of the Duomo at dusk sits in a round-headed arch with a lily seal, the one piece of ornament kept.
3. Italiana for every heading, with the second line of the hero and the sign-off in gold instead of italic.
4. One green button whose hover says what the click gets you, counted from the trip data ("4 days · 37 stops").

## Rules

- Seven text styles, listed above. Nothing else. Check with a font-size audit of the rendered page (a script that lists every rendered font size; not included in this repository).
- One card. Shortcuts, stops, the map panel, notes, places, concerts, flights, stays, the two accordions and the date stamp all share it. Emphasis comes from type and spacing. Items inside an accordion are separated by a rule, never by a second card.
- Green means something you can do; rust means something to read. Gilt is for lines.
- Glass only where the fresco is behind it (cards, header, palette). If text on glass drops below 7:1, raise the opacity, do not remove the blur.
- Navigation is two groups, Plan (Itinerary, Trip essentials) and Explore (Discover, Music), and marks the section in view.
- Cmd/Ctrl+K opens the palette from anywhere. It lists pages, days, actions, the 12 sights and the 14 food stops, all built from `lib/florence.ts`; add a place there and it appears.
- The button's hover text is computed from `days` in `lib/florence.ts`. Never type a number into it.
- Every tap target is at least 44px.

## Hidden for privacy

Booking references, seat numbers, street addresses and surnames are not in the deployed project. In the data they are a run of bullets, which `components/Masked.tsx` draws as a small dashed chip labelled "hidden for privacy" (class `.masked` in `app/globals.css`, shared by every route). Stays and home are pinned at the neighbourhood, with coordinates rounded to two decimal places, and route lines stop 350 m short of the real door. Boarding passes are pixelated, blurred copies made by `scripts/blur-private-images.mjs`; the originals sit in `_private/`, which is never deployed.

## Never

- Purple or blue gradients, glows, double borders, coloured card backgrounds, a second card style.
- Faked bold or italic Italiana.
- Hotlinked decoration. The hero photograph and both paintings live in `public/art`.
- Invented numbers, prices or copy about the trip.

## Known gaps

- Photographs of individual sights, restaurants and itinerary stops still load from Wikimedia Commons URLs held in `lib/florence.ts` (shared with the older routes). They have a drawn fallback if one fails. Moving them into the project is a separate job.
- The map tiles (Esri) and the background music (Wikimedia Commons) are loaded from their hosts, as before.

## Credits and licences

- Italiana by Santiago Orozco, SIL Open Font License 1.1.
- Mulish by Vernon Adams and contributors, SIL Open Font License 1.1.
- `public/art/botticelli-primavera.jpg`: Sandro Botticelli, Primavera (Uffizi). Public domain. https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project.jpg
- `public/art/botticelli-venus.jpg`: Sandro Botticelli, The Birth of Venus (Uffizi). Public domain. https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg
- `public/art/florence-duomo-dusk.jpg`: "Florence Duomo from Michelangelo hill" by Petar Milošević, CC BY-SA 4.0, 1280px rendition, unmodified. https://commons.wikimedia.org/wiki/File:Florence_Duomo_from_Michelangelo_hill.jpg
- Map data © OpenStreetMap contributors; tiles © Esri.
