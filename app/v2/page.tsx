"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Glyph, type GlyphName } from "@/components/Glyph";
import { RouteMap, type MapPoint } from "@/components/map/RouteMap";
import { buildFlorenceMap } from "@/lib/florence-map";
import {
  days,
  sights,
  food,
  flights,
  bookingRef,
  pisaStay,
  florenceStay,
  musicEvents,
  passStrategy,
  passVerdict,
  photoFor,
  ticketFor,
  type DayItem,
  type ItemKind,
} from "@/lib/florence";
import { boardingPasses } from "@/lib/boarding-passes";
import { useLang, pick } from "@/lib/i18n/lang";
import { Masked } from "@/components/Masked";

const HERO = "/art/florence-duomo-dusk.jpg";
const VENUS = "/art/botticelli-venus.jpg";
const PRIMAVERA = "/art/botticelli-primavera.jpg";

function FlorentineLily() {
  return (
    <svg
      viewBox="0 0 60 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d="M30 60V25M30 7c-12 13-8 20 0 27 8-7 12-14 0-27ZM26 39C9 39 8 27 14 24c8-4 14 9 16 19M34 39c17 0 18-12 12-15-8-4-14 9-16 19M20 45h20M22 50h16M30 52c-1 8-8 10-12 8m12-8c1 8 8 10 12 8M30 58v7" />
      <path d="M16 19 12 14m32 5 4-5M30 2v2M5 32h4m42 0h4" />
    </svg>
  );
}
const NAV_GROUPS = [
  {
    en: "Plan",
    zh: "计划",
    items: [
      ["itinerary", "Itinerary", "行程"],
      ["bookings", "Trip essentials", "旅行信息"],
    ],
  },
  {
    en: "Explore",
    zh: "探索",
    items: [
      ["discover", "Discover", "探索"],
      ["music", "Music", "音乐"],
    ],
  },
] as const;
const SECTION_IDS = ["itinerary", "discover", "music", "bookings"];
const DAY_SUB: [string, string][] = [
  ["Arrival in Pisa", "抵达比萨"],
  ["Florence, day one", "佛罗伦萨，第一天"],
  ["Florence, day two", "佛罗伦萨，第二天"],
  ["One last espresso", "最后一杯浓缩"],
];
const DAY_DATE_ZH = [
  "9月4日 周五",
  "9月5日 周六",
  "9月6日 周日",
  "9月7日 周一",
];
const TOTAL_STOPS = days.reduce((n, d) => n + d.items.length, 0);

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

/* Primary call to action: shows the action, and on hover or focus the
   outcome. `win` must be built from real trip values. */
function WinButton({
  href,
  label,
  win,
  className = "",
}: {
  href: string;
  label: string;
  win: string;
  className?: string;
}) {
  return (
    <a className={`v-button ${className}`} href={href} aria-label={label}>
      <span className="v-win-labels">
        <span className="v-win-do">{label}</span>
        <span className="v-win-get" aria-hidden="true">
          {win}
        </span>
      </span>
      <span className="v-win-arrow">
        <Arrow />
      </span>
    </a>
  );
}
const KIND: Record<ItemKind, [string, string, GlyphName]> = {
  transport: ["Travel", "交通", "train"],
  accom: ["Stay", "住宿", "accom"],
  activity: ["Explore", "探索", "sight"],
  breakfast: ["Breakfast", "早餐", "breakfast"],
  lunch: ["Lunch", "午餐", "lunch"],
  dinner: ["Dinner", "晚餐", "food"],
  drinks: ["A little treat", "小食", "drinks"],
  free: ["Free time / work", "自由时间 / 工作", "free"],
};

/* Some labels in the trip data end in an arrow; the link draws its own. */
const plain = (label: string) => label.replace(/\s*[↗→]+\s*$/, "");

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}

function Photo({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      onError={() => setFailed(true)}
    />
  ) : (
    <div
      className={`v-photo-fallback ${className}`}
      role="img"
      aria-label={alt}
    >
      <Glyph name="sight" className="h-10 w-10" />
    </div>
  );
}

function External({
  href,
  children,
  className = "v-text-link",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <Arrow diagonal />
    </a>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="v-section-heading">
      <div>
        <p className="v-eyebrow">
          <span>{number}</span>
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p className="v-section-description">{description}</p>}
    </div>
  );
}

export default function FlorenceV2() {
  const { lang, toggle } = useLang();
  const p = (en: string, zh: string) => pick(lang, en, zh);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dayIndex, setDayIndex] = useState(1);
  const [wholeTrip, setWholeTrip] = useState(false);
  const [guide, setGuide] = useState<"sights" | "food">("sights");
  const [guideFilter, setGuideFilter] = useState("all");
  const day = days[dayIndex];
  const map = useMemo(
    () => buildFlorenceMap(wholeTrip ? days : [day], lang),
    [wholeTrip, day, lang],
  );
  const menuButton = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [found, setFound] = useState<string>();
  const [recent, setRecent] = useState<string[]>([]);
  const win = p(
    `${days.length} days · ${TOTAL_STOPS} stops`,
    `${days.length} 天 · ${TOTAL_STOPS} 站`,
  );

  // Cmd/Ctrl+K opens the palette from anywhere on the page.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Mark the section being read in the header navigation.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  function openGuide(value: "sights" | "food", filter = "all") {
    setGuide(value);
    setGuideFilter(filter);
  }

  const commands: Command[] = [
    ...NAV_GROUPS.flatMap((g) =>
      g.items.map(([id, en, zh]) => ({
        id: `page-${id}`,
        group: p("Pages", "页面"),
        label: p(en, zh),
        hint: p(g.en, g.zh),
        keywords: `${en} ${zh}`,
        run: () => scrollToId(id),
      })),
    ),
    {
      id: "page-route-map",
      group: p("Pages", "页面"),
      label: p("Route map", "路线地图"),
      hint: p("Plan", "计划"),
      keywords: "route map 地图 路线",
      run: () => scrollToId("route-map"),
    },
    ...days.map((d, i) => ({
      id: `day-${d.id}`,
      group: p("Days", "每日行程"),
      label: `${p(d.date, DAY_DATE_ZH[i])} · ${p(DAY_SUB[i][0], DAY_SUB[i][1])}`,
      hint: `${d.items.length} ${p("stops", "站")}`,
      keywords: `${d.date} ${DAY_SUB[i][0]} ${d.title} ${DAY_DATE_ZH[i]}`,
      run: () => {
        selectDay(i);
        scrollToId("itinerary");
      },
    })),
    {
      id: "action-language",
      group: p("Actions", "操作"),
      label: p("Switch to Chinese", "切换到英文"),
      hint: p("EN / 中文", "中文 / EN"),
      keywords: "language chinese english 中文 英文 语言",
      run: toggle,
    },
    {
      id: "action-whole-trip",
      group: p("Actions", "操作"),
      label: p("Show the whole trip on the map", "在地图上显示整个旅程"),
      hint: p("Map", "地图"),
      keywords: "whole trip map 整个旅程 地图",
      run: () => {
        setWholeTrip(true);
        scrollToId("route-map");
      },
    },
    {
      id: "action-passes",
      group: p("Actions", "操作"),
      label: p("Open everyone's boarding pass", "打开每个人的登机牌"),
      hint: "FR1413",
      keywords: "boarding pass flight 登机牌 航班",
      run: () => {
        document.getElementById("boarding-passes")?.setAttribute("open", "");
        scrollToId("boarding-passes");
      },
    },
    ...(["sights", "food"] as const).flatMap((mode) =>
      (mode === "sights" ? sights : food).map((place) => ({
        id: `place-${place.id}`,
        group:
          mode === "sights"
            ? p("Sights & experiences", "景点与体验")
            : p("Food & Michelin", "美食与米其林"),
        label: p(place.name, place.nameZh),
        hint: p(place.area, place.areaZh),
        keywords: `${place.name} ${place.nameZh} ${place.area}`,
        run: () => {
          openGuide(mode);
          setFound(place.id);
          // The guide re-renders for the chosen mode before we can scroll.
          window.setTimeout(() => scrollToId(`place-${place.id}`), 80);
        },
      })),
    ),
  ];
  function selectDay(index: number) {
    setDayIndex(index);
    setWholeTrip(false);
  }

  return (
    <>
      <a className="v-skip" href="#itinerary">
        {p("Skip to itinerary", "跳至行程")}
      </a>
      <header
        className="v-header"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="v-nav v-container">
          <a
            className="v-brand"
            href="#top"
            aria-label={p("Firenze home", "佛罗伦萨首页")}
          >
            <span className="v-brand-mark">
              <Glyph name="church" />
            </span>
            <span>
              firenze<span className="v-brand-dot">.</span>
            </span>
          </a>
          <nav
            className="v-desktop-nav"
            aria-label={p("Main navigation", "主导航")}
          >
            {NAV_GROUPS.map((g) => (
              <div className="v-nav-group" key={g.en}>
                <span className="v-nav-group-label">{p(g.en, g.zh)}</span>
                {g.items.map(([id, en, zh]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                  >
                    {p(en, zh)}
                  </a>
                ))}
              </div>
            ))}
          </nav>
          <div className="v-nav-actions">
            <button
              className="v-search"
              onClick={() => setPaletteOpen(true)}
              aria-label={p("Search the trip", "搜索旅程")}
              aria-keyshortcuts="Meta+K Control+K"
            >
              <SearchIcon />
              <span>{p("Search", "搜索")}</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              className="v-language"
              onClick={toggle}
              aria-label={p("Switch to Chinese", "切换到英文")}
            >
              {p("EN / 中文", "中文 / EN")}
            </button>
            <WinButton
              href="#itinerary"
              className="v-button-small v-nav-cta"
              label={p("Our itinerary", "我们的行程")}
              win={win}
            />
            <button
              ref={menuButton}
              className="v-menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="v-mobile-nav"
              aria-label={p(
                menuOpen ? "Close menu" : "Open menu",
                menuOpen ? "关闭菜单" : "打开菜单",
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d={
                    menuOpen
                      ? "M6 6l12 12M18 6 6 18"
                      : "M4 7h16M4 12h16M4 17h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="v-mobile-nav"
            className="v-mobile-nav"
            aria-label={p("Mobile navigation", "手机导航")}
          >
            {NAV_GROUPS.map((g) => (
              <div key={g.en}>
                <p className="v-nav-group-label">{p(g.en, g.zh)}</p>
                {g.items.map(([id, en, zh]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {p(en, zh)}
                    <Arrow />
                  </a>
                ))}
              </div>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <div className="v-palazzo">
          <section
            className="v-hero v-container"
            aria-labelledby="v-hero-title"
          >
            <div className="v-hero-copy">
              <p className="v-eyebrow">
                {p(
                  "FIRENZE · CULLA DEL RINASCIMENTO",
                  "佛罗伦萨 · 文艺复兴的摇篮",
                )}
              </p>
              <h1 id="v-hero-title">
                {p("Live a little", "走进一场")}
                <br />
                <em>{p("Renaissance.", "文艺复兴。")}</em>
              </h1>
              <p className="v-hero-intro">
                {p(
                  "Under painted ceilings. Through marble archways. Into the world of Botticelli and Brunelleschi. Four days of art, beauty and very good company.",
                  "在彩绘穹顶之下，穿过大理石拱廊，走进波提切利与布鲁内莱斯基的世界。四天，与最好的旅伴一起，沉浸于艺术与美。",
                )}
              </p>
              <div className="v-hero-buttons">
                <WinButton
                  href="#itinerary"
                  label={p("Explore our itinerary", "探索我们的行程")}
                  win={win}
                />
                <a className="v-quiet-button" href="#route-map">
                  {p("See the route", "查看路线")}
                  <Glyph name="activity" className="h-4 w-4" />
                </a>
              </div>
              <div className="v-travellers">
                <div className="v-avatars" aria-hidden="true">
                  <span>R</span>
                  <span>T</span>
                  <span>P</span>
                  <span>H</span>
                </div>
                <div>
                  <strong>{p("Better, together.", "一起，更美好。")}</strong>
                  <p>
                    {p(
                      "Richard, Tessie, Uncle Peter & Auntie Hope",
                      "Richard、Tessie、Peter 叔叔与 Hope 阿姨",
                    )}
                  </p>
                </div>
              </div>
            </div>
            <div className="v-hero-visual">
              <span className="v-arch-seal">
                <FlorentineLily />
              </span>
              <Photo
                src={HERO}
                alt={p(
                  "The Duomo and Florence rooftops seen from Piazzale Michelangelo at dusk",
                  "从米开朗基罗广场望向黄昏中的佛罗伦萨与大教堂",
                )}
                className="v-hero-image"
                eager
              />
              <span className="v-photo-label">
                <span />
                FIRENZE, TOSCANA
              </span>
              <div className="v-image-caption">
                <span>LA CITTÀ DEI SOGNI</span>
                <p>
                  {p("A window into another age.", "一扇通往另一个时代的窗。")}
                </p>
              </div>
              <div className="v-date-stamp">
                <span>SETTEMBRE</span>
                <strong>
                  04<span>—</span>07
                </strong>
                <span>2026 · {p("FOUR DAYS, TOGETHER", "四天，一起")}</span>
              </div>
            </div>
          </section>
          <div className="v-palazzo-caption">
            <span>SANDRO BOTTICELLI · PRIMAVERA</span>
            <span>FIRENZE · MMXXVI</span>
          </div>
        </div>

        <div className="v-sheet">
          <div className="v-trip-strip v-container">
            <div>
              <Glyph name="activity" />
              <span>
                {p("THE JOURNEY", "旅程")}
                <strong>
                  London <span>→</span> Pisa <span>→</span> Firenze
                </strong>
              </span>
            </div>
            <div>
              <Glyph name="accom" />
              <span>
                {p("OUR FLORENCE BASE", "佛罗伦萨的家")}
                <strong>San Marco, Firenze</strong>
              </span>
            </div>
            <div>
              <Glyph name="view" />
              <span>
                {p("THE PLAN", "计划")}
                <strong>
                  {p(
                    "Two big days. Plenty of little moments.",
                    "两个观光日，许多美好瞬间。",
                  )}
                </strong>
              </span>
            </div>
            <span className="v-trip-year">04 — 07 SEP ’26</span>
          </div>

          <section
            className="v-gallery v-container"
            aria-labelledby="v-gallery-title"
          >
            <div className="v-gallery-heading">
              <div>
                <p className="v-eyebrow">
                  {p("YOUR OWN LITTLE RENAISSANCE", "属于你的小小文艺复兴")}
                </p>
                <h2 id="v-gallery-title">
                  {p("Walk into the masterpiece.", "走进杰作之中。")}
                </h2>
              </div>
              <p>
                {p(
                  "Not just a city to visit. A world to step inside.",
                  "不只是一座值得到访的城，更是一个值得沉浸的世界。",
                )}
              </p>
            </div>
            <div className="v-art-gallery">
              <a
                href="#discover"
                className="v-artwork v-artwork-venus"
                onClick={() => openGuide("sights")}
              >
                <figure>
                  <div className="v-art-frame">
                    <Photo
                      src={VENUS}
                      alt={p(
                        "Botticelli's The Birth of Venus, with Venus standing on a shell",
                        "波提切利《维纳斯的诞生》，维纳斯站在贝壳上",
                      )}
                    />
                  </div>
                  <figcaption>
                    <span className="v-eyebrow">BOTTICELLI · UFFIZI</span>
                    <h3>{p("The birth of beauty.", "美的诞生。")}</h3>
                    <p>
                      {p(
                        "The Birth of Venus — myth, sea breeze and a little Florentine magic.",
                        "《维纳斯的诞生》——神话、海风与一点佛罗伦萨的魔法。",
                      )}
                    </p>
                    <span className="v-text-link">
                      {p("Find the Uffizi", "寻找乌菲兹")}
                      <Arrow diagonal />
                    </span>
                  </figcaption>
                </figure>
              </a>
              <a
                href="#discover"
                className="v-artwork v-artwork-dome"
                onClick={() => openGuide("sights")}
              >
                <figure>
                  <div className="v-art-frame">
                    <Photo
                      src={sights[0].photo}
                      alt={p(
                        "Brunelleschi's terracotta dome above Florence Cathedral",
                        "佛罗伦萨大教堂上方布鲁内莱斯基设计的红陶穹顶",
                      )}
                    />
                  </div>
                  <figcaption>
                    <span className="v-eyebrow">BRUNELLESCHI · IL DUOMO</span>
                    <h3>
                      {p("A city reaching for heaven.", "一座仰望天空的城。")}
                    </h3>
                    <p>
                      {p(
                        "Marble, geometry and the extraordinary dome that changed a skyline.",
                        "大理石、几何线条，与改变天际线的非凡穹顶。",
                      )}
                    </p>
                    <span className="v-text-link">
                      {p("Explore the Duomo", "探索大教堂")}
                      <Arrow diagonal />
                    </span>
                  </figcaption>
                </figure>
              </a>
              <a
                href="#discover"
                className="v-artwork v-artwork-spring"
                onClick={() => openGuide("sights")}
              >
                <figure>
                  <div className="v-art-frame">
                    <Photo
                      src={PRIMAVERA}
                      alt={p(
                        "Botticelli's Primavera, figures dancing in a flowering orange grove",
                        "波提切利《春》，人物在开满花的橘树林中起舞",
                      )}
                    />
                  </div>
                  <figcaption>
                    <span className="v-eyebrow">BOTTICELLI · UFFIZI</span>
                    <h3>{p("An everlasting spring.", "一个永恒的春天。")}</h3>
                    <p>
                      {p(
                        "Primavera — an orange grove, a thousand flowers, a world of wonder.",
                        "《春》——橘树林、繁花与充满惊奇的世界。",
                      )}
                    </p>
                    <span className="v-text-link">
                      {p("Step into the gallery", "走进美术馆")}
                      <Arrow diagonal />
                    </span>
                  </figcaption>
                </figure>
              </a>
            </div>
            <p className="v-art-credit">
              {p(
                "Paintings by Sandro Botticelli · Uffizi Galleries · Public-domain reproductions via Wikimedia Commons. Duomo photograph by Petar Milošević, CC BY-SA 4.0.",
                "桑德罗·波提切利画作 · 乌菲兹美术馆 · 维基共享资源提供的公有领域复制图。大教堂照片：Petar Milošević，CC BY-SA 4.0。",
              )}
            </p>
            <div className="v-gallery-ornament" aria-hidden="true">
              <span />
              <FlorentineLily />
              <span />
            </div>
          </section>

          <section
            className="v-container v-shortcuts"
            aria-label={p("Explore your trip", "探索旅程")}
          >
            <a
              className="v-shortcut v-shortcut-photo"
              href="#discover"
              onClick={() => openGuide("sights")}
            >
              <Photo src={sights[0].photo} alt="" />
              <div>
                <span className="v-eyebrow">
                  {p("THE RENAISSANCE, UP CLOSE", "近距离感受文艺复兴")}
                </span>
                <h2>{p("A city made for wonder.", "一座令人惊叹的城。")}</h2>
                <span className="v-shortcut-link">
                  {sights.length}{" "}
                  {p("sights worth slowing down for", "处值得慢慢欣赏的景点")}
                  <Arrow diagonal />
                </span>
              </div>
            </a>
            <a
              className="v-shortcut v-shortcut-food"
              href="#discover"
              onClick={() => openGuide("food")}
            >
              <span className="v-tile-icon">
                <Glyph name="food" />
              </span>
              <span className="v-eyebrow">
                {p("TASTE THE CITY", "品味这座城")}
              </span>
              <h2>{p("One more affogato?", "再来一杯 affogato？")}</h2>
              <p>
                {p(
                  "Schiacciata, trattorias & Michelin tables. Come hungry.",
                  "三明治、小馆与米其林餐厅。带上好胃口。",
                )}
              </p>
              <span className="v-shortcut-link">
                {food.length} {p("delicious stops", "个美味去处")}
                <Arrow diagonal />
              </span>
            </a>
            <a className="v-shortcut v-shortcut-stay" href="#bookings">
              <span className="v-tile-icon">
                <Glyph name="accom" />
              </span>
              <span className="v-eyebrow">
                {p("LESS ADMIN, MORE ITALY", "少些琐事，多些意大利")}
              </span>
              <h2>{p("All the little details.", "所有细节，都在这里。")}</h2>
              <p>
                {p(
                  "Flights, our two stays and everyone's boarding passes.",
                  "航班、两处住宿，以及每个人的登机牌。",
                )}
              </p>
              <span className="v-shortcut-link">
                {p("Open trip essentials", "打开旅行信息")}
                <Arrow diagonal />
              </span>
            </a>
          </section>

          <section id="itinerary" className="v-container v-section">
            <SectionHeading
              number="01"
              eyebrow={p("THE DAYS AHEAD", "每日安排")}
              title={p(
                "A good plan. Room to wander.",
                "计划周全，也留些随心。",
              )}
              description={p(
                "Saturday and Sunday are our main sightseeing days. Everything is grouped into walkable little neighbourhoods.",
                "周六与周日是主要观光日。景点已按街区归组，方便步行游览。",
              )}
            />
            <div
              className="v-day-tabs"
              role="tablist"
              aria-label={p("Choose a day", "选择日期")}
            >
              {days.map((d, i) => (
                <button
                  key={d.id}
                  id={`tab-${d.id}`}
                  role="tab"
                  aria-selected={dayIndex === i}
                  aria-controls="v-day-panel"
                  tabIndex={dayIndex === i ? 0 : -1}
                  onClick={() => selectDay(i)}
                  onKeyDown={(event) => {
                    const next =
                      event.key === "ArrowRight"
                        ? (i + 1) % days.length
                        : event.key === "ArrowLeft"
                          ? (i + days.length - 1) % days.length
                          : event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? days.length - 1
                              : null;
                    if (next !== null) {
                      event.preventDefault();
                      selectDay(next);
                      document.getElementById(`tab-${days[next].id}`)?.focus();
                    }
                  }}
                >
                  <span className="v-day-number">0{i + 1}</span>
                  <span>
                    <strong>{p(d.date, DAY_DATE_ZH[i])}</strong>
                    <small>{p(DAY_SUB[i][0], DAY_SUB[i][1])}</small>
                  </span>
                  {(i === 1 || i === 2) && (
                    <span className="v-main-day">{p("MAIN DAY", "重点")}</span>
                  )}
                </button>
              ))}
            </div>
            <div
              id="v-day-panel"
              role="tabpanel"
              aria-labelledby={`tab-${day.id}`}
              tabIndex={0}
            >
              <div className="v-day-heading">
                <span className="v-pill">
                  {p(day.dayLabel, day.dayLabelZh ?? day.dayLabel)}
                </span>
                <h3>{p(day.title, day.titleZh ?? day.title)}</h3>
                <p>
                  {p(day.summary ?? "", day.summaryZh ?? day.summary ?? "")}
                </p>
              </div>
              <div className="v-itinerary-grid">
                <div>
                  <div className="v-list-heading">
                    <span>
                      {p("THE DAY, MOMENT BY MOMENT", "一天，一个个美好瞬间")}
                    </span>
                    <span>
                      {day.items.length} {p("stops", "站")}
                    </span>
                  </div>
                  <ol className="v-timeline" key={day.id}>
                    {day.items.map((item, i) => (
                      <Stop
                        key={`${day.id}-${i}`}
                        item={item}
                        index={i}
                        onGuide={openGuide}
                      />
                    ))}
                  </ol>
                </div>
                <aside className="v-route-aside" id="route-map">
                  <div className="v-map-card">
                    <div className="v-map-heading">
                      <div>
                        <p className="v-eyebrow">
                          {p("FIND YOUR WAY", "找到方向")}
                        </p>
                        <h3>
                          {p(
                            wholeTrip
                              ? "The whole adventure"
                              : "Your day, mapped out",
                            wholeTrip ? "完整旅程地图" : "今日路线地图",
                          )}
                        </h3>
                      </div>
                      <Glyph name="activity" className="h-6 w-6" />
                    </div>
                    <div
                      className="v-map-switch"
                      role="group"
                      aria-label={p("Map scope", "地图范围")}
                    >
                      <button
                        aria-pressed={!wholeTrip}
                        onClick={() => setWholeTrip(false)}
                      >
                        {p("This day", "当天")}
                      </button>
                      <button
                        aria-pressed={wholeTrip}
                        onClick={() => setWholeTrip(true)}
                      >
                        {p("Whole trip", "整个旅程")}
                      </button>
                    </div>
                    <RouteMap
                      animate={false}
                      points={map.points}
                      segments={map.segments}
                      line={false}
                      className="v-route-map"
                    />
                    <div className="v-map-caption">
                      <span className="v-green-dot" />
                      {p(
                        "Numbered stops · Real street routes",
                        "编号停留点 · 真实街道路线",
                      )}
                    </div>
                    <p className="v-map-help">
                      {p(
                        "Tap a pin for details. Hover a route for walking or taxi times. The house marks our Airbnb.",
                        "点击图钉查看详情。悬停路线可看步行或出租车用时。房屋标记为我们的民宿。",
                      )}
                    </p>
                  </div>
                  <div className="v-note">
                    <Glyph
                      name={day.id === "mon" ? "free" : "accom"}
                      className="h-6 w-6"
                    />
                    <div>
                      <h4>
                        {p(
                          day.id === "mon"
                            ? "A slower Monday"
                            : "Our little home in Florence",
                          day.id === "mon"
                            ? "慢节奏的周一"
                            : "我们在佛罗伦萨的小家",
                        )}
                      </h4>
                      <p>
                        {p(
                          day.id === "mon"
                            ? "Richard & Tessie work from the flat. Peter & Hope explore nearby, with indoor picks for the 36°C day."
                            : "San Marco. Two minutes from David, four from the Duomo. A very good place to come back to.",
                          day.id === "mon"
                            ? "Richard 与 Tessie 在公寓工作。Peter 与 Hope 就近探索，36°C 的天气以室内景点为主。"
                            : "圣马可。离大卫两分钟，离大教堂四分钟。随时可以回来歇歇。",
                        )}
                      </p>
                      <a
                        href={day.id === "mon" ? "#discover" : "#bookings"}
                        className="v-text-link"
                        onClick={() =>
                          openGuide(
                            "sights",
                            day.id === "mon" ? "indoor" : "all",
                          )
                        }
                      >
                        {p(
                          day.id === "mon"
                            ? "Find indoor sights"
                            : "Stay details",
                          day.id === "mon" ? "寻找室内景点" : "住宿详情",
                        )}
                        <Arrow />
                      </a>
                    </div>
                  </div>
                  <div className="v-margin-note">
                    <span>la dolce vita</span>
                    <p>
                      {p(
                        "The best part of the plan? Who we're sharing it with.",
                        "计划中最美好的部分，是一起分享的人。",
                      )}
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <section id="discover" className="v-discover-section">
            <div className="v-container v-section">
              <SectionHeading
                number="02"
                eyebrow={p("FOLLOW YOUR CURIOSITY", "跟随好奇心")}
                title={p(
                  "The city, beyond the checklist.",
                  "不止打卡，更是感受。",
                )}
                description={p(
                  "The masterpieces, the little streets and the places we'll talk about on the way home.",
                  "杰作、小巷，以及回家路上还会念念不忘的地方。",
                )}
              />
              <div
                className="v-guide-tabs"
                role="group"
                aria-label={p("Choose a guide", "选择指南")}
              >
                <button
                  aria-pressed={guide === "sights"}
                  onClick={() => openGuide("sights")}
                >
                  <Glyph name="sight" className="h-5 w-5" />
                  {p("Sights & experiences", "景点与体验")}
                  <span>{sights.length}</span>
                </button>
                <button
                  aria-pressed={guide === "food"}
                  onClick={() => openGuide("food")}
                >
                  <Glyph name="food" className="h-5 w-5" />
                  {p("Food & Michelin", "美食与米其林")}
                  <span>{food.length}</span>
                </button>
              </div>
              <Discovery
                key={`${guide}-${guideFilter}`}
                mode={guide}
                initialFilter={guideFilter}
                found={found}
              />
              {guide === "sights" && (
                <details className="v-pass-strategy">
                  <summary>
                    <span>
                      <Glyph name="sight" className="h-5 w-5" />
                      {p(
                        "Make the most of your museum tickets",
                        "让博物馆门票更划算",
                      )}
                    </span>
                    <span>{p("Passes & prices", "通票与价格")} +</span>
                  </summary>
                  <div className="v-pass-content">
                    <p>{p(passVerdict.en, passVerdict.zh)}</p>
                    <div className="grid gap-4 md:grid-cols-2">
                      {passStrategy.map((pass) => (
                        <article className="v-pass" key={pass.id}>
                          <div className="v-card-topline">
                            <span className="v-pill">
                              {p(pass.validity, pass.validityZh)}
                            </span>
                            <strong>{pass.price}</strong>
                          </div>
                          <h3>{p(pass.name, pass.nameZh)}</h3>
                          <p>{p(pass.covers, pass.coversZh)}</p>
                          <p>{p(pass.why, pass.whyZh)}</p>
                          {pass.url && (
                            <External href={pass.url}>
                              {p("Official tickets", "官方门票")}
                            </External>
                          )}
                        </article>
                      ))}
                    </div>
                    <p className="v-fineprint">
                      {p(
                        "Original trip-planning estimates, per adult. Reconfirm prices, eligibility and opening times on official sites before booking.",
                        "原行程规划中的每成人估算价格。购票前请在官方网站确认价格、优惠资格与开放时间。",
                      )}
                    </p>
                  </div>
                </details>
              )}
            </div>
          </section>

          <section id="music" className="v-container v-section">
            <SectionHeading
              number="03"
              eyebrow={p("WHEN THE SUN GOES DOWN", "当太阳落下")}
              title={p("Give the evening a soundtrack.", "给夜晚配一首好曲。")}
              description={p(
                "From a candlelit church by the Ponte Vecchio to a very different kind of dance floor. Check venue listings before booking.",
                "从老桥旁的烛光教堂，到截然不同的舞池。预订前请查看场馆最新信息。",
              )}
            />
            <div className="v-music-grid">
              {musicEvents.map((event, i) => (
                <article
                  key={event.id}
                  className={`v-music-card ${!event.fits ? "v-music-outside" : ""}`}
                >
                  <div className="v-card-topline">
                    <span className="v-music-icon">
                      {i === 0 ? "♫" : i === 1 ? "♬" : "♪"}
                    </span>
                    <span className="v-pill">
                      {p(
                        event.fits ? "Fits our weekend" : "Outside our window",
                        event.fits ? "适合我们的周末" : "时间不合适",
                      )}
                    </span>
                  </div>
                  <p className="v-eyebrow">
                    {event.date} · {event.time}
                  </p>
                  <h3>{p(event.title, event.titleZh)}</h3>
                  <p className="v-venue">{p(event.venue, event.venueZh)}</p>
                  <p>{p(event.blurb, event.blurbZh)}</p>
                  <div className="v-card-links">
                    <External href={event.link}>
                      {plain(p(event.linkLabel, event.linkLabelZh))}
                    </External>
                    <External href={event.maps}>{p("Map", "地图")}</External>
                  </div>
                </article>
              ))}
            </div>
            <p className="v-fineprint">
              {p(
                "St. Mark's church opera and the Maggio Musicale opera season mostly begin 10 September or later, after our trip. The Sunday chamber concert is the option in our window.",
                "圣马可教堂歌剧与五月音乐节歌剧季大多在9月10日后开始，晚于我们的旅程。周日室内乐音乐会适合我们的时段。",
              )}
            </p>
          </section>

          <section id="bookings" className="v-essentials-section">
            <div className="v-container v-section">
              <SectionHeading
                number="04"
                eyebrow={p("THE PRACTICAL THINGS", "实用信息")}
                title={p(
                  "More holiday. Less hunting for emails.",
                  "多些假期，少翻邮件。",
                )}
                description={p(
                  "Our confirmed flights, a place to put our bags, and all four boarding passes. Right here when we need them.",
                  "已确认的航班、放行李的住处，以及四人的登机牌。需要的时候，都在这里。",
                )}
              />
              <div className="v-booking-grid">
                {flights.map((flight, i) => (
                  <article className="v-flight-card" key={flight.code}>
                    <div className="v-card-topline">
                      <span className="v-eyebrow">
                        {p(
                          i === 0 ? "OFF TO ITALY" : "HOMEWARD BOUND",
                          i === 0 ? "前往意大利" : "回家之路",
                        )}
                      </span>
                      <span className="v-confirmed">
                        {p("Confirmed", "已确认")}
                      </span>
                    </div>
                    <div className="v-flight-route">
                      <div>
                        <strong>{flight.from}</strong>
                        <span>{flight.dep}</span>
                      </div>
                      <div className="v-flight-line">
                        <Glyph name="transport" className="h-6 w-6" />
                        <span>RYANAIR · {flight.code}</span>
                      </div>
                      <div>
                        <strong>{flight.to}</strong>
                        <span>{flight.arr}</span>
                      </div>
                    </div>
                    <p className="v-flight-date">
                      {flight.date} · {p(flight.route, flight.routeZh)}
                    </p>
                    <p>{p(flight.note, flight.noteZh)}</p>
                  </article>
                ))}
              </div>
              <p className="v-fineprint">
                <Masked>{bookingRef}</Masked> ·{" "}
                {p("All flight times are local.", "航班时间均为当地时间。")}
              </p>
              <details className="v-boarding" id="boarding-passes">
                <summary>
                  <span>
                    <Glyph name="transport" className="h-5 w-5" />
                    {p("Everyone's boarding pass", "每个人的登机牌")}
                    <span className="v-pill">4</span>
                  </span>
                  <span>FR1413 +</span>
                </summary>
                <div className="v-boarding-content">
                  <p>
                    {p(
                      "Outbound FR1413, Friday 4 September. Gate closes 20:10. The passes are blurred here for privacy. Return FR587 passes appear in the Ryanair app closer to departure.",
                      "去程 FR1413，9月4日周五。登机口20:10关闭。出于隐私考虑，登机牌已作模糊处理。回程 FR587 登机牌将在出发临近时于瑞安 App 显示。",
                    )}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {boardingPasses.map((pass) => (
                      <article key={pass.who} className="v-boarding-card">
                        <h3>{pass.who}</h3>
                        <p>
                          {p("Seat", "座位")} <Masked>{pass.seat}</Masked> ·{" "}
                          {p(
                            pass.priority ? "Priority" : "Non-Priority",
                            pass.priority ? "优先" : "非优先",
                          )}
                        </p>
                        <a
                          href={pass.src}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={pass.src}
                            alt={`${pass.who} - FR1413 ${p("boarding pass, blurred for privacy", "登机牌，已作模糊处理")}`}
                            loading="lazy"
                          />
                        </a>
                        <small>
                          {p("Booking ref", "订座号")}:{" "}
                          <Masked>{pass.ref}</Masked>
                        </small>
                      </article>
                    ))}
                  </div>
                  <p className="v-fineprint">
                    {p(
                      "All four travellers on FR1413. Booking references and seats are hidden for privacy. Priority: Richard & Peter.",
                      "四位旅客同乘 FR1413。订座号与座位已隐藏以保护隐私。优先登机：Richard 与 Peter。",
                    )}
                  </p>
                </div>
              </details>
              <div className="v-booking-grid v-stays">
                {[pisaStay, florenceStay].map((stay, i) => (
                  <article className="v-stay-card" key={stay.name}>
                    <span className="v-tile-icon">
                      <Glyph name="accom" />
                    </span>
                    <div>
                      <p className="v-eyebrow">
                        {p(
                          i === 0
                            ? "FIRST, A NIGHT IN PISA"
                            : "THEN, OUR FLORENCE BASE",
                          i === 0 ? "第一晚，比萨" : "然后，佛罗伦萨的家",
                        )}
                      </p>
                      <h3>{stay.name}</h3>
                      <p className="v-address">
                        <Masked>{stay.area}</Masked>
                      </p>
                      <p>
                        {stay.checkIn} → {stay.checkOut}
                      </p>
                      <p>{stay.note}</p>
                      <External href={stay.maps}>
                        {p("Find our stay", "找到住处")}
                      </External>
                    </div>
                  </article>
                ))}
              </div>
              <p className="v-fineprint">
                {p(
                  "Flight and stay details are preserved from the original confirmations. Restaurant prices and hours elsewhere are estimates; always check the venue's own page.",
                  "航班与住宿信息保留自原确认单。餐厅价格与营业时间为估算，请以商家官方网站为准。",
                )}
              </p>
            </div>
          </section>
        </div>
        <section className="v-signoff">
          <p className="v-eyebrow">
            {p(
              "FOUR TRAVELLERS. ONE BEAUTIFUL MEMORY.",
              "四位旅人，一段美好的回忆。",
            )}
          </p>
          <h2>
            {p("Here's to getting a little lost.", "为偶尔迷路，干一杯。")}
            <br />
            <em>{p("In very good company.", "与最好的旅伴一起。")}</em>
          </h2>
          <WinButton
            href="#itinerary"
            label={p("Back to our days", "回到每日行程")}
            win={win}
          />
        </section>
      </main>
      <div className="v-footer-wrap">
        <footer className="v-footer v-container">
          <a className="v-brand" href="#top">
            <span>
              firenze<span className="v-brand-dot">.</span>
            </span>
          </a>
          <p>
            {p(
              "Made for Richard, Tessie, Peter & Hope. September 2026.",
              "为 Richard、Tessie、Peter 与 Hope 而作。2026年9月。",
            )}
          </p>
          <Link href="/itinerary">
            {p("Original itinerary", "原版行程")}
            <Arrow diagonal />
          </Link>
        </footer>
      </div>
      {paletteOpen && (
        <Palette
          commands={commands}
          recent={recent}
          onClose={() => setPaletteOpen(false)}
          onRun={(id) =>
            setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 4))
          }
        />
      )}
    </>
  );
}

function Stop({
  item,
  index,
  onGuide,
}: {
  item: DayItem;
  index: number;
  onGuide: (mode: "sights" | "food") => void;
}) {
  const { lang } = useLang();
  const p = (en: string, zh: string) => pick(lang, en, zh);
  const [en, zh, icon] = KIND[item.kind];
  const ticket = ticketFor(item.lat, item.lng);
  const photo = photoFor(item.lat, item.lng);
  const internalLinks: Record<string, string> = {
    "/tickets": "#bookings",
    "/sights": "#discover",
    "/food": "#discover",
    "/music": "#music",
    "/map": "#route-map",
    "/itinerary": "#itinerary",
  };
  return (
    <li className="v-stop">
      <div className="v-stop-rail">
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <article className="v-stop-card">
        <div className="v-stop-content">
          <div className="v-stop-meta">
            <time>{item.time}</time>
            <span className="v-kind">
              <Glyph name={icon} className="h-3.5 w-3.5" />
              {p(en, zh)}
            </span>
            {item.status === "confirmed" && (
              <span className="v-confirmed">{p("Confirmed", "已确认")}</span>
            )}
            {item.indoor && (
              <span className="v-pill">
                {p("Indoor / cool", "室内 / 凉爽")}
              </span>
            )}
            {item.offRoute && (
              <span className="v-pill">{p("Optional detour", "可选绕行")}</span>
            )}
          </div>
          <h4>{p(item.title, item.titleZh ?? item.title)}</h4>
          {item.detail && (
            <p>
              <Masked>{p(item.detail, item.detailZh ?? item.detail)}</Masked>
            </p>
          )}
          {item.ref && <small>{item.ref}</small>}
          <div className="v-card-links">
            {ticket && (
              <External href={ticket}>{p("Book tickets", "购票")}</External>
            )}
            {item.link &&
              (item.link.startsWith("http") ? (
                <External href={item.link}>
                  {plain(item.linkLabel ?? p("Details", "详情"))}
                </External>
              ) : (
                <a
                  className="v-text-link"
                  href={internalLinks[item.link] ?? item.link}
                  onClick={() => {
                    if (item.link === "/food" || item.link === "/sights")
                      onGuide(item.link === "/food" ? "food" : "sights");
                  }}
                >
                  {plain(item.linkLabel ?? p("Details", "详情"))}
                  <Arrow />
                </a>
              ))}
            {item.maps && (
              <External href={item.maps}>
                {p("Open in Maps", "在地图中打开")}
              </External>
            )}
          </div>
        </div>
        {photo && (
          <Photo
            src={photo}
            alt={p(item.title, item.titleZh ?? item.title)}
            className="v-stop-photo"
          />
        )}
      </article>
    </li>
  );
}

function Discovery({
  mode,
  initialFilter,
  found,
}: {
  mode: "sights" | "food";
  initialFilter: string;
  found?: string;
}) {
  const { lang } = useLang();
  const p = (en: string, zh: string) => pick(lang, en, zh);
  const [filter, setFilter] = useState(initialFilter);
  const [focus, setFocus] = useState<{
    lat: number;
    lng: number;
    zoom: number;
    nonce: number;
  }>();
  const [selected, setSelected] = useState<string>();
  const filters =
    mode === "sights"
      ? [
          ["all", "All sights", "全部景点"],
          ["indoor", "Indoor / cool", "室内 / 凉爽"],
          ["must", "Must-see", "必看"],
          ["great", "Great to cover", "值得一看"],
          ["church", "Churches", "教堂"],
          ["view", "Views", "观景"],
        ]
      : [
          ["all", "Everything", "全部"],
          ["sandwich", "Sandwiches", "三明治"],
          ["gelato", "Gelato & affogato", "冰淇淋与 affogato"],
          ["trattoria", "Trattorias", "小馆"],
          ["michelin", "Michelin", "米其林"],
          ["wine", "Wine & aperitivo", "葡萄酒与小酌"],
        ];
  const shown = useMemo(
    () =>
      mode === "sights"
        ? sights.filter(
            (s) =>
              filter === "all" ||
              (filter === "indoor" ? s.indoor : s.category === filter),
          )
        : food.filter((f) => filter === "all" || f.category === filter),
    [mode, filter],
  );
  const points: MapPoint[] = useMemo(
    () => [
      {
        id: "home",
        lat: florenceStay.lat,
        lng: florenceStay.lng,
        label: pick(lang, "Our Airbnb", "我们的民宿"),
        badge: "⌂",
        maps: florenceStay.maps,
        color: "#49604c",
      },
      ...shown.map((place, i) => ({
        id: place.id,
        lat: place.lat,
        lng: place.lng,
        label: pick(lang, place.name, place.nameZh),
        blurb: pick(lang, place.blurb, place.blurbZh),
        badge: String(i + 1),
        maps: place.maps,
        color: "#ad593c",
      })),
    ],
    [shown, lang],
  );

  return (
    <div className="v-discovery">
      <div
        className="v-filters"
        role="group"
        aria-label={p("Filter places", "筛选地点")}
      >
        {filters.map(([id, en, zh]) => (
          <button
            key={id}
            aria-pressed={filter === id}
            onClick={() => {
              setFilter(id);
              setFocus(undefined);
              setSelected(undefined);
            }}
          >
            {p(en, zh)}
          </button>
        ))}
        <span className="v-result-count" role="status">
          {shown.length} {p("places", "处地点")}
        </span>
      </div>
      <div id="discovery-map" className="v-discovery-map">
        <RouteMap
          animate={false}
          points={points}
          line={false}
          focus={focus}
          className="v-guide-map"
        />
        <p>
          {p(
            "Use 'Locate on map' on any card. The house marks our San Marco base.",
            "点击任意卡片的「在地图上定位」。房屋图标为圣马可的住处。",
          )}
        </p>
      </div>
      <div className="v-places-grid">
        {shown.map((place, i) => (
          <article
            className={`v-place-card ${selected === place.id || found === place.id ? "is-selected" : ""}`}
            key={place.id}
            id={`place-${place.id}`}
          >
            <div className="v-place-image">
              <Photo src={place.photo} alt={p(place.name, place.nameZh)} />
              <span className="v-place-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              {"indoor" in place && place.indoor && (
                <span className="v-place-badge">
                  {p("Indoor / cool", "室内 / 凉爽")}
                </span>
              )}
              {"mustTry" in place && place.mustTry && (
                <span className="v-place-badge">{p("A must-try", "必尝")}</span>
              )}
            </div>
            <div className="v-place-body">
              <p className="v-eyebrow">{p(place.area, place.areaZh)}</p>
              <h3>{p(place.name, place.nameZh)}</h3>
              {"dish" in place && (
                <p className="v-dish">{p(place.dish, place.dishZh)}</p>
              )}
              <p>{p(place.blurb, place.blurbZh)}</p>
              {"tip" in place && (
                <p className="v-place-tip">{p(place.tip, place.tipZh)}</p>
              )}
              {"tag" in place && (
                <span className="v-pill">{p(place.tag, place.tagZh)}</span>
              )}
              <div className="v-card-links">
                {"ticketUrl" in place && place.ticketUrl && (
                  <External href={place.ticketUrl}>
                    {p("Book tickets", "购票")}
                  </External>
                )}
                <External href={place.maps}>
                  {p("Google Maps", "谷歌地图")}
                </External>
                <button
                  className="v-text-link"
                  aria-pressed={selected === place.id}
                  onClick={() => {
                    setSelected(place.id);
                    setFocus({
                      lat: place.lat,
                      lng: place.lng,
                      zoom: 16,
                      nonce: Date.now(),
                    });
                    scrollToId("discovery-map");
                  }}
                >
                  {p("Locate on map", "在地图上定位")}
                  <Glyph name="activity" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

type Command = {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
};

/* Small fuzzy match: a direct substring scores best, then letters in order. */
function fuzzy(query: string, text: string) {
  const q = query.trim().toLowerCase();
  const t = text.toLowerCase();
  if (!q) return 1;
  const at = t.indexOf(q);
  if (at >= 0) return 1000 - at;
  let from = 0;
  let gaps = 0;
  for (const ch of q) {
    const next = t.indexOf(ch, from);
    if (next < 0) return 0;
    gaps += next - from;
    from = next + 1;
  }
  return Math.max(1, 500 - gaps);
}

function Palette({
  commands,
  recent,
  onClose,
  onRun,
}: {
  commands: Command[];
  recent: string[];
  onClose: () => void;
  onRun: (id: string) => void;
}) {
  const { lang } = useLang();
  const p = (en: string, zh: string) => pick(lang, en, zh);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // Grouped results, in the order they are shown and walked with the arrows.
  const groups = useMemo(() => {
    const out: { name: string; items: Command[] }[] = [];
    if (!query.trim() && recent.length)
      out.push({
        name: pick(lang, "Recent", "最近"),
        items: recent.flatMap((id) => commands.filter((c) => c.id === id)),
      });
    const scored = commands
      .map((c) => ({ c, score: fuzzy(query, `${c.label} ${c.keywords}`) }))
      .filter((x) => x.score > 0);
    if (query.trim()) scored.sort((a, b) => b.score - a.score);
    for (const { c } of scored) {
      const group = out.find((g) => g.name === c.group);
      if (group) group.items.push(c);
      else out.push({ name: c.group, items: [c] });
    }
    return out;
  }, [commands, recent, query, lang]);
  const flat = groups.flatMap((g) => g.items.map((c) => ({ g: g.name, c })));
  const current = Math.min(index, Math.max(flat.length - 1, 0));

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    input.current?.focus();
    return () => opener?.focus?.();
  }, []);
  useEffect(() => {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [current, query]);

  function run(command: Command) {
    onRun(command.id);
    onClose();
    // Let the dialog close and focus settle before the page scrolls.
    window.setTimeout(command.run, 0);
  }

  return (
    <div className="v-palette-scrim" onMouseDown={onClose}>
      <div
        className="v-palette"
        role="dialog"
        aria-modal="true"
        aria-label={p("Search the trip", "搜索旅程")}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            setIndex(flat.length ? (current + 1) % flat.length : 0);
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setIndex(
              flat.length ? (current + flat.length - 1) % flat.length : 0,
            );
          } else if (event.key === "Enter" && flat[current]) {
            event.preventDefault();
            run(flat[current].c);
          } else if (event.key === "Tab") {
            // One focusable control: keep focus inside the dialog.
            event.preventDefault();
          }
        }}
      >
        <div className="v-palette-field">
          <SearchIcon />
          <input
            ref={input}
            className="v-palette-input"
            role="combobox"
            aria-expanded="true"
            aria-controls="v-palette-list"
            aria-activedescendant={
              flat[current] ? `v-cmd-${current}` : undefined
            }
            aria-label={p(
              "Search days, sights, food and actions",
              "搜索日程、景点、美食与操作",
            )}
            placeholder={p(
              "Search days, sights, food…",
              "搜索日程、景点、美食…",
            )}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div
          className="v-palette-list"
          id="v-palette-list"
          role="listbox"
          ref={list}
        >
          {flat.length === 0 && (
            <p className="v-palette-empty" role="status">
              {p(
                "Nothing matches that. Try a sight, a dish or a day.",
                "没有匹配结果。试试景点、菜式或日期。",
              )}
            </p>
          )}
          {groups.map((group) => (
            <div
              className="v-palette-group"
              role="group"
              aria-label={group.name}
              key={group.name}
            >
              <p aria-hidden="true">{group.name}</p>
              {group.items.map((command) => {
                const i = flat.findIndex(
                  (f) => f.g === group.name && f.c === command,
                );
                return (
                  <div
                    className="v-palette-option"
                    role="option"
                    id={`v-cmd-${i}`}
                    aria-selected={i === current}
                    key={command.id}
                    onMouseMove={() => setIndex(i)}
                    onClick={() => run(command)}
                  >
                    <span>{command.label}</span>
                    <small>{command.hint}</small>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="v-palette-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            {p("Move", "移动")}
          </span>
          <span>
            <kbd>↵</kbd>
            {p("Open", "打开")}
          </span>
          <span>
            <kbd>Esc</kbd>
            {p("Close", "关闭")}
          </span>
          <span>
            <kbd>⌘K</kbd>
            {p("Search from anywhere", "随时搜索")}
          </span>
        </div>
      </div>
    </div>
  );
}
