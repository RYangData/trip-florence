// Minimal gilt line-icons — replaces the tacky emoji tiles with sleek strokes.
type GlyphName =
  | "transport" | "train" | "accom" | "activity"
  | "breakfast" | "lunch" | "dinner" | "drinks" | "free"
  | "sight" | "church" | "view" | "food";

const PATHS: Record<GlyphName, string> = {
  // simple, consistent 24px stroke icons
  transport: "M2 16l20-5-8 8-3-4-4 1zM10 12l4-6",
  train: "M6 3h12v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM6 9h12M9 21l-2 0M17 21l-2 0M9.5 13h.01M14.5 13h.01",
  accom: "M3 21V8l9-5 9 5v13M3 21h18M9 21v-5h6v5",
  activity: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zM12 8v4M10 10h4",
  breakfast: "M4 8h12v3a6 6 0 0 1-12 0zM16 9h3a2 2 0 0 1 0 4h-3M4 20h14",
  lunch: "M5 3v8M5 11a2 2 0 0 0 2-2V3M9 3v18M18 3c-2 0-3 2-3 5s1 4 3 4v9",
  dinner: "M12 3a5 5 0 0 0-5 5c0 3 5 5 5 5s5-2 5-5a5 5 0 0 0-5-5zM12 13v8",
  drinks: "M6 3h12l-2 9H8zM12 12v6M8 21h8",
  free: "M3 5h18v12H3zM3 17l6 4M21 17l-6 4M8 9l3 3-3 3M14 12h3",
  sight: "M4 21h16M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 12h.01M15 12h.01",
  church: "M12 2v6M9 5h6M6 21V11l6-4 6 4v10M6 21h12M10 21v-4h4v4",
  view: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  food: "M5 3v8M5 11a2 2 0 0 0 2-2V3M9 3v18M18 3c-2 0-3 2-3 5s1 4 3 4v9",
};

export function Glyph({ name, className = "" }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

export type { GlyphName };
