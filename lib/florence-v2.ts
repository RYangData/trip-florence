// ─────────────────────────────────────────────────────────────────────────
//  V2 — editorial content layer for the "digital travel journal" redesign.
//
//  This file adds ONLY what v2 needs and v1 has no concept of: chapter
//  framing, a family-logistics block, a romantic-highlights block, and short
//  map labels.
//
//  It deliberately does NOT restate the itinerary. Times, titles, details and
//  coordinates are all read back out of `lib/florence.ts`, which stays the
//  single source of truth — change a time there and v1 and v2 both move.
//
//  Every new string is bilingual, because v1 is bilingual and v2 must not
//  regress that.
// ─────────────────────────────────────────────────────────────────────────

import { days, photoFor, type Day, type DayItem, type Lang } from "./florence";

// ── Bilingual helper ──────────────────────────────────────────────────────
export interface Bi {
  en: string;
  zh: string;
}
const bi = (en: string, zh: string): Bi => ({ en, zh });
export const t = (lang: Lang, v: Bi): string => (lang === "zh" ? v.zh : v.en);

// ── Locating real itinerary items ─────────────────────────────────────────
// Pins reference itinerary items by a distinctive substring of their title, so
// coordinates always come from the real data instead of being copied.

function itemIn(dayId: string, titleContains: string): DayItem | undefined {
  return days
    .find((d) => d.id === dayId)
    ?.items.find((i) => i.title.includes(titleContains));
}

export interface MapPin {
  key: string;
  label: Bi;
  lat: number;
  lng: number;
  /** Rendered larger and labelled rather than as a bare dot. */
  major?: boolean;
  /** The second track of the Sunday split — drawn as a dashed branch. */
  branch?: boolean;
  photo?: string;
  time?: string;
}

interface PinSpec {
  match: string;
  label: Bi;
  major?: boolean;
  branch?: boolean;
}

function buildPins(dayId: string, specs: PinSpec[]): MapPin[] {
  const out: MapPin[] = [];
  for (const spec of specs) {
    const item = itemIn(dayId, spec.match);
    if (!item) {
      // Loud, not silent: a renamed itinerary title should be noticed, but it
      // must never take the page down.
      console.warn(
        `[florence-v2] no item on "${dayId}" matching "${spec.match}" — pin skipped`,
      );
      continue;
    }
    if (item.lat == null || item.lng == null) continue;
    out.push({
      key: `${dayId}:${spec.match}`,
      label: spec.label,
      lat: item.lat,
      lng: item.lng,
      major: spec.major,
      branch: spec.branch,
      photo: photoFor(item.lat, item.lng),
      time: item.time,
    });
  }
  return out;
}

// ── Walking distance, computed rather than guessed ─────────────────────────
// Haversine between consecutive pins, scaled by 1.25 because Florentine
// streets are not straight lines. Always presented with a "~".

function haversineKm(a: MapPin, b: MapPin): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function walkingKm(pins: MapPin[]): number {
  let km = 0;
  for (let i = 1; i < pins.length; i++) km += haversineKm(pins[i - 1], pins[i]);
  return km * 1.25;
}

// ── Chapter model ─────────────────────────────────────────────────────────

export interface LedgerRow {
  label: Bi;
  value: Bi;
  note?: Bi;
}

export interface Reservation {
  place: Bi;
  window: Bi;
  state: "held" | "to book";
  detail: Bi;
}

export interface Moment {
  time: string;
  title: Bi;
  body: Bi;
}

export interface Chapter {
  /** Matches a `Day.id` in lib/florence.ts. */
  id: string;
  numeral: string;
  kicker: Bi;
  title: Bi;
  standfirst: Bi;
  weather?: Bi;
  /** High-legibility block, written for Peter & Hope. */
  family: {
    meet: LedgerRow;
    route: LedgerRow[];
    routeNote: Bi;
    reservations: Reservation[];
    dress?: { places: Bi; rule: Bi };
    caution?: Bi;
  };
  /** The quieter block — Richard & Tessie. */
  intimate: {
    heading: Bi;
    blurb: Bi;
    moments: Moment[];
  };
  /** "away" dims the Florence map because we are not in the city yet. */
  mapMode: "away" | "city";
  awayNote?: Bi;
  pins: MapPin[];
}

const DRESS_RULE = bi(
  "Shoulders and knees covered — no vest tops, no shorts above the knee, hats off inside. It is enforced at the door, and they will turn you away.",
  "需遮住肩膀与膝盖——不可穿背心、不可穿及膝以上短裤，入内请脱帽。门口会严格查验，不符合者会被拒绝入场。",
);

export const chapters: Chapter[] = [
  // ── I ──────────────────────────────────────────────────────────────────
  {
    id: "fri",
    numeral: "I",
    kicker: bi("Friday, the fourth of September", "九月四日，星期五"),
    title: bi("A late landing", "深夜抵达"),
    standfirst: bi(
      "The trip begins in the wrong city and at the wrong hour. Ryanair puts all four of us down in Pisa at a quarter to midnight, so Friday is not a day of sightseeing but a day of getting there — a train-and-taxi evening that buys us two whole days in Florence on the other side of it.",
      "旅程从「错误的城市、错误的时辰」开始。瑞安航空把我们四个人在午夜前十五分钟放到比萨，所以周五不是观光日，而是赶路日——一个火车加出租车的夜晚，换来的是之后在佛罗伦萨完整的两天。",
    ),
    family: {
      meet: {
        label: bi("Leave the flat", "离开公寓"),
        value: bi("17:45", "17:45"),
        note: bi(
          "Angel, London. Cabin bags only, so there is no bag drop to queue for — but the gate shuts 30 minutes before departure, and Ryanair mean it.",
          "伦敦 Angel。只带手提行李，无需排队托运——但登机口在起飞前 30 分钟关闭，瑞安航空绝不通融。",
        ),
      },
      route: [
        {
          label: bi("Angel → Liverpool Street", "Angel → 利物浦街站"),
          value: bi("15 min", "15 分钟"),
          note: bi("on foot or a short cab", "步行或短程出租车"),
        },
        {
          label: bi("Stansted Express", "斯坦斯特德快线"),
          value: bi("47 min", "47 分钟"),
          note: bi("every 15 minutes", "每 15 分钟一班"),
        },
        {
          label: bi("Airside at STN", "进入 STN 候机区"),
          value: bi("19:40", "19:40"),
          note: bi("one hour before the 20:40 push-back", "20:40 起飞前一小时"),
        },
        {
          label: bi("Pisa airport → the Airbnb", "比萨机场 → 民宿"),
          value: bi("10 min", "10 分钟"),
          note: bi(
            "taxi at the rank; the flat is a short ride away",
            "出租车候车处上车；公寓车程很近",
          ),
        },
      ],
      routeNote: bi(
        "No walking of any consequence today. The only tight moment is Liverpool Street, and the train runs four times an hour.",
        "今天几乎不需要步行。唯一略紧的是赶到利物浦街站，而那班火车每小时有四趟。",
      ),
      reservations: [
        {
          place: bi("Ryanair FR1413 · Stansted → Pisa", "瑞安 FR1413 · 斯坦斯特德 → 比萨"),
          window: bi("20:40 → 23:45", "20:40 → 23:45"),
          state: "held",
          detail: bi(
            "PNR ••••••. Richard has Priority and two cabin bags; Tessie standard. Peter and Hope are on the same aircraft on ref •••••• — all four boarding passes are in the tickets section.",
            "订座号 ••••••。Richard 含优先登机及两件手提行李；Tessie 为标准票。Peter 与 Hope 同机，订座号 ••••••——四张登机牌都在「航班与住宿」页。",
          ),
        },
        {
          place: bi("Airbnb · Pisa", "民宿 · 比萨"),
          window: bi("check-in from 00:15", "00:15 起可入住"),
          state: "held",
          detail: bi(
            "Pisa. One night only. Message the host from the plane so somebody is expecting a midnight arrival.",
            "比萨，只住一晚。在飞机上就给房东发消息，让对方知道有人会在午夜抵达。",
          ),
        },
      ],
    },
    intimate: {
      heading: bi("Just the two of us", "只属于我们两个"),
      blurb: bi(
        "Nothing is planned, which is rather the point of a first night.",
        "什么都没安排——第一晚本来就该是这样。",
      ),
      moments: [
        {
          time: "00:30",
          title: bi("Pisa, empty", "空无一人的比萨"),
          body: bi(
            "The walk from the taxi to the door takes four minutes and there will be nobody else on the street. Tuscany in the small hours smells of warm stone. Do not rush it.",
            "从出租车到门口只要四分钟，街上不会有别人。凌晨的托斯卡纳闻起来像被晒过的石头。别急着走完。",
          ),
        },
      ],
    },
    mapMode: "away",
    awayNote: bi(
      "Tonight we are 80 km west of this map, in Pisa.",
      "今晚我们在这张地图以西 80 公里的比萨。",
    ),
    pins: [],
  },

  // ── II ─────────────────────────────────────────────────────────────────
  {
    id: "sat",
    numeral: "II",
    kicker: bi("Saturday, the fifth of September", "九月五日，星期六"),
    title: bi("Into the Renaissance core", "走进文艺复兴的核心"),
    standfirst: bi(
      "A morning train east, bags down in San Marco by eleven, and then the whole of Saturday spent inside one tight walking loop north of the river. Duomo, Bargello, the Signoria, the Uffizi — none of them more than eight minutes from the last. We cross the Arno exactly once, at golden hour, on the way to dinner.",
      "上午向东的火车，十一点前把行李放到 San Marco，然后整个周六都在河北岸一个紧凑的步行环线里度过。大教堂、巴杰罗、领主广场、乌菲兹——每一站离上一站都不超过八分钟。全天只过一次阿尔诺河，就在黄昏、去吃晚餐的路上。",
    ),
    weather: bi(
      "Hot and bright. Every afternoon stop below is air-conditioned by design.",
      "炎热晴朗。下面每一个下午的停留点都刻意选了有空调的地方。",
    ),
    family: {
      meet: {
        label: bi("Breakfast, then check out of Pisa", "早餐，然后从比萨退房"),
        value: bi("08:30", "08:30"),
        note: bi(
          "Bags packed the night before. Pisa Centrale is ten minutes on foot, five in a taxi.",
          "行李前一晚就收好。到比萨中央站步行十分钟，打车五分钟。",
        ),
      },
      route: [
        {
          label: bi("Pisa Centrale → Firenze S.M.N.", "比萨中央站 → 佛罗伦萨新圣母站"),
          value: bi("09:45", "09:45"),
          note: bi(
            "regional train, 50–80 min, ~€9–10, two or three an hour — no booking needed",
            "区域列车，50–80 分钟，约 €9–10，每小时两到三班——无需预订",
          ),
        },
        {
          label: bi("Station → the apartment", "车站 → 公寓"),
          value: bi("12 min flat", "12 分钟，全程平路"),
          note: bi(
            "San Marco, straight past the Duomo. A 5-min taxi if the heat is unkind.",
            "San Marco，正好路过大教堂。若天气太热，打车五分钟。",
          ),
        },
        { label: bi("Apartment → Duomo", "公寓 → 大教堂"), value: bi("4 min", "4 分钟") },
        { label: bi("Duomo → Bargello", "大教堂 → 巴杰罗"), value: bi("6 min", "6 分钟") },
        {
          label: bi("Bargello → Piazza della Signoria", "巴杰罗 → 领主广场"),
          value: bi("4 min", "4 分钟"),
        },
        { label: bi("Signoria → Uffizi", "领主广场 → 乌菲兹"), value: bi("2 min", "2 分钟") },
        { label: bi("Uffizi → Ponte Vecchio", "乌菲兹 → 老桥"), value: bi("5 min", "5 分钟") },
      ],
      routeNote: bi(
        "Entirely flat, entirely paved, and every leg is short enough to abandon halfway if anyone has had enough. There are no stairs anywhere on the route unless you choose the dome climb.",
        "全程平坦、全程铺装路面，每一段都短到随时可以中途放弃。除了自选的登穹顶，整条路线没有任何台阶。",
      ),
      reservations: [
        {
          place: bi("Uffizi Gallery", "乌菲兹美术馆"),
          window: bi("target entry 16:45", "目标入场 16:45"),
          state: "to book",
          detail: bi(
            "Timed entry — book the slot, not a day pass. Roughly two hours inside, which puts us on the bridge for the light. Closed Mondays, so Saturday is the day it has to happen.",
            "定时入场——要预约具体时段，而不是买当日通票。馆内约两小时，正好赶上老桥的光线。周一闭馆，所以只能安排在周六。",
          ),
        },
        {
          place: bi("Duomo · dome climb (optional)", "大教堂 · 登穹顶（可选）"),
          window: bi("timed, 463 steps", "定时，463 级台阶"),
          state: "to book",
          detail: bi(
            "Only if two or three of us actually want it. The cathedral interior itself is free and needs no ticket. Skip the climb and nothing about the day changes.",
            "只有真的有两三个人想爬才订。教堂内部本身免费、无需门票。不爬穹顶，这一天的其他安排完全不受影响。",
          ),
        },
        {
          place: bi("Dinner · Oltrarno or the Michelin table", "晚餐 · 南岸或米其林"),
          window: bi("20:30", "20:30"),
          state: "to book",
          detail: bi(
            "Osteria Santo Spirito across the bridge for a relaxed first night, or make this the big one — Gucci Osteria and Santa Elisabetta are both back on the north bank. Either way a Saturday needs booking.",
            "过桥去 Osteria Santo Spirito 度过轻松的第一晚，或者把今晚当成重头戏——Gucci Osteria 与 Santa Elisabetta 都在北岸。无论选哪个，周六都必须预订。",
          ),
        },
      ],
      dress: { places: bi("Duomo, Baptistery, San Lorenzo", "大教堂、洗礼堂、圣洛伦佐"), rule: DRESS_RULE },
      caution: bi(
        "Confirm the Bargello's afternoon closing time when you book the Uffizi — its hours move seasonally, and an early close is the one thing that would unpick this order.",
        "订乌菲兹时顺便确认巴杰罗的下午闭馆时间——它的开放时间随季节变动，提早闭馆是唯一会打乱这个顺序的因素。",
      ),
    },
    intimate: {
      heading: bi("Just the two of us", "只属于我们两个"),
      blurb: bi(
        "Two windows worth stealing, both at the edges of the day.",
        "两个值得偷来的时段，都在一天的边缘。",
      ),
      moments: [
        {
          time: "07:15",
          title: bi("The first espresso, standing up", "站着喝的第一杯意式浓缩"),
          body: bi(
            "Before Pisa, before the train. Order at the bar, drink it in ninety seconds, pay a euro. Sitting down costs three times as much and takes an hour — this is the version the city actually runs on.",
            "在离开比萨、在赶火车之前。在吧台点单，九十秒喝完，付一欧元。坐下来要贵三倍、花一小时——站着喝才是这座城市真正的日常。",
          ),
        },
        {
          time: "18:45",
          title: bi("Ponte Vecchio as the light turns", "光线转金时的老桥"),
          body: bi(
            "Straight out of the Uffizi and west onto the old bridge. The goldsmiths' windows catch it first, then the whole Arno goes the colour of the shopfronts. Peter and Hope will be happy to sit; take ten minutes on the parapet.",
            "从乌菲兹出来直接往西上老桥。金匠店的橱窗最先被照亮，接着整条阿尔诺河都染上店面的颜色。Peter 与 Hope 会乐意坐着歇会儿；你们在桥栏边待十分钟。",
          ),
        },
        {
          time: "19:30",
          title: bi("The courtyard at Palazzo Vecchio", "旧宫的中庭"),
          body: bi(
            "Free, almost always empty, and thirty seconds off the main square. Frescoed walls, a fountain, and a complete absence of anybody else — the best-hidden cool room in the centre of Florence.",
            "免费、几乎永远没人，离主广场只有三十秒。壁画墙、一座喷泉，以及完全没有其他人——佛罗伦萨市中心最隐蔽的一处清凉。",
          ),
        },
      ],
    },
    mapMode: "city",
    pins: buildPins("sat", [
      { match: "Florence Airbnb", label: bi("San Marco", "San Marco"), major: true },
      { match: "Trattoria Mario", label: bi("Lunch · Mario", "午餐 · Mario") },
      { match: "Duomo & Baptistery", label: bi("Duomo", "大教堂"), major: true },
      { match: "Bargello", label: bi("Bargello", "巴杰罗") },
      { match: "Piazza della Signoria", label: bi("Signoria", "领主广场") },
      { match: "Uffizi", label: bi("Uffizi", "乌菲兹"), major: true },
      { match: "Ponte Vecchio", label: bi("Ponte Vecchio", "老桥"), major: true },
      { match: "Dinner", label: bi("Dinner · Oltrarno", "晚餐 · 南岸") },
    ]),
  },

  // ── III ────────────────────────────────────────────────────────────────
  {
    id: "sun",
    numeral: "III",
    kicker: bi("Sunday, the sixth of September", "九月六日，星期日"),
    title: bi("David, the split, and the long light", "大卫、分头行动，与漫长的光"),
    standfirst: bi(
      "The best day, and the only complicated one. David first thing from two minutes away, then the Medici tombs — and at a quarter to one the four of us become two pairs for an hour and three quarters. Bryan and Tassie are in the city, so lunch is with them. Everybody converges again on a gelateria courtyard at 14:45, and from there we cross the river together and stay south until dark.",
      "最好的一天，也是唯一复杂的一天。一早从两分钟外去看《大卫》，接着是美第奇陵墓——然后在十二点四十五分，四个人分成两组，各自行动一小时四十五分钟。Bryan 与 Tassie 也在城里，所以午餐和他们一起。14:45 大家在一家冰淇淋店的小院重新会合，之后一起过河，天黑前都留在南岸。",
    ),
    weather: bi(
      "The hottest stretch falls between two and five — which is exactly when we are inside Palazzo Pitti.",
      "最热的时段是下午两点到五点——而那正是我们待在皮蒂宫里面的时间。",
    ),
    family: {
      meet: {
        label: bi("Accademia, first slot", "学院美术馆，首场"),
        value: bi("09:00", "09:00"),
        note: bi(
          "Two minutes from the front door. Being first in means seeing David down an empty hall rather than over shoulders.",
          "离家门口两分钟。第一批进场，才能在空荡的长厅尽头看到《大卫》，而不是从人头缝里看。",
        ),
      },
      route: [
        { label: bi("Apartment → Accademia", "公寓 → 学院美术馆"), value: bi("2 min", "2 分钟") },
        {
          label: bi("Accademia → Medici Chapels", "学院美术馆 → 美第奇礼拜堂"),
          value: bi("5 min shaded", "5 分钟，有遮荫"),
        },
        {
          label: bi("Chapels → All'Antico Vinaio", "礼拜堂 → All'Antico Vinaio"),
          value: bi("9 min", "9 分钟"),
          note: bi("Peter & Hope", "Peter 与 Hope"),
        },
        {
          label: bi("Sandwich → Santa Croce", "三明治 → 圣十字圣殿"),
          value: bi("5 min", "5 分钟"),
          note: bi("Peter & Hope", "Peter 与 Hope"),
        },
        {
          label: bi("Santa Croce → Vivoli", "圣十字圣殿 → Vivoli"),
          value: bi("3 min", "3 分钟"),
          note: bi("the rejoin", "会合点"),
        },
        {
          label: bi("Vivoli → Ponte Vecchio", "Vivoli → 老桥"),
          value: bi("10 min", "10 分钟"),
          note: bi("everyone, together", "全员同行"),
        },
        { label: bi("Bridge → Palazzo Pitti", "老桥 → 皮蒂宫"), value: bi("6 min", "6 分钟") },
        { label: bi("Pitti → Boboli", "皮蒂宫 → 波波里"), value: bi("2 min", "2 分钟") },
      ],
      routeNote: bi(
        "The one uphill of the whole trip is Piazzale Michelangelo at 19:15, and it is entirely optional on foot — a taxi from the Oltrarno takes eight minutes and drops you at the terrace wall.",
        "整趟旅程唯一的上坡是 19:15 的米开朗基罗广场，而且完全不必走上去——从南岸打车八分钟，直接停在观景平台的矮墙边。",
      ),
      reservations: [
        {
          place: bi("Galleria dell'Accademia", "学院美术馆"),
          window: bi("first slot, 09:00 entry", "首场，09:00 入场"),
          state: "to book",
          detail: bi(
            "Book the earliest available. An hour to ninety minutes inside. Closed Mondays — this is the only morning it works.",
            "订最早的场次。馆内一小时到一小时半。周一闭馆——这是唯一可行的上午。",
          ),
        },
        {
          place: bi("Frescobaldi · Piazza della Signoria", "Frescobaldi · 领主广场"),
          window: bi("13:00, table for four", "13:00，四人桌"),
          state: "to book",
          detail: bi(
            "Richard, Tessie, Bryan and Tassie. The wine family's flagship — polished Tuscan cooking, their own estate bottles, air-conditioned, open daily 12:00–23:00. Around €40–70 a head. A Sunday one o'clock table for four in the centre will not walk in.",
            "Richard、Tessie、Bryan 与 Tassie。葡萄酒世家的旗舰店——精致托斯卡纳菜、自家酒庄的酒、有空调，每日 12:00–23:00 营业。人均约 €40–70。周日下午一点、市中心的四人桌，不可能直接走进去有位。",
          ),
        },
        {
          place: bi("Basilica di Santa Croce", "圣十字圣殿"),
          window: bi("opens 14:00 on Sundays", "周日 14:00 开门"),
          state: "to book",
          detail: bi(
            "€10 at the door. Note the Sunday timing — Monday to Saturday it opens at 09:30, but on a Sunday not until two, which is why Peter and Hope eat first and go second. Michelangelo, Galileo and Machiavelli are all buried inside.",
            "门票 €10，现场购买。注意周日的时间差——周一至周六 09:30 开门，周日要到下午两点，这正是 Peter 与 Hope 先吃饭、后进教堂的原因。米开朗基罗、伽利略与马基雅维利都葬在里面。",
          ),
        },
        {
          place: bi("Dinner · Oltrarno", "晚餐 · 南岸"),
          window: bi("21:00", "21:00"),
          state: "to book",
          detail: bi(
            "Back on the south bank after the sunset. Osteria Santo Spirito, or Sostanza's butter chicken if you fancy re-crossing the river.",
            "看完日落回到南岸。Osteria Santo Spirito，或者再过一次河去吃 Sostanza 的黄油鸡。",
          ),
        },
      ],
      dress: {
        places: bi("Santa Croce, San Lorenzo, the Medici Chapels", "圣十字圣殿、圣洛伦佐、美第奇礼拜堂"),
        rule: DRESS_RULE,
      },
      caution: bi(
        "Santa Croce's 14:00 Sunday opening is the single hard constraint in the day. Everything after the rejoin is built backwards from it.",
        "圣十字圣殿周日 14:00 开门是这一天唯一的硬性限制。会合之后的所有安排都是从这个时间倒推出来的。",
      ),
    },
    intimate: {
      heading: bi("Just the two of us", "只属于我们两个"),
      blurb: bi(
        "Sunday is the day the trip is actually for. Four of these are ours alone.",
        "周日才是这趟旅程真正的目的。下面这四件事只属于我们。",
      ),
      moments: [
        {
          time: "08:20",
          title: bi("Espresso in San Marco before David", "看《大卫》之前，San Marco 的浓缩"),
          body: bi(
            "The street is a hundred metres long and at twenty past eight it belongs to the people who live on it. Forty minutes before the Accademia opens, which is exactly enough for two coffees and a pastry eaten standing at the counter.",
            "这条街只有一百米长，八点二十分时它属于住在这儿的人。距学院美术馆开门还有四十分钟——刚好够站在吧台喝两杯咖啡、吃一个甜点。",
          ),
        },
        {
          time: "13:00",
          title: bi("Lunch at Frescobaldi, with Bryan and Tassie", "和 Bryan、Tassie 在 Frescobaldi 午餐"),
          body: bi(
            "A proper sit-down table on the Signoria, an hour and a half, estate wine, nowhere to be. Then a six-minute walk east to collect the others — the pleasant kind of splitting up, where both halves get the thing they actually wanted.",
            "领主广场上一张正式的餐桌，一个半小时，酒庄自酿的酒，无处可赶。然后向东走六分钟去接其他人——这是那种让人愉快的分头行动：两边都拿到了自己真正想要的东西。",
          ),
        },
        {
          time: "14:45",
          title: bi("The courtyard at Vivoli", "Vivoli 的小院"),
          body: bi(
            "Gelato drowned in hot espresso — an affogato, and the reason this is the meeting point rather than the bridge. Vivoli has been doing it since 1930. Sit in the little courtyard round the side, which almost nobody finds.",
            "冰淇淋淋上滚烫的浓缩咖啡——affogato，也是我们把会合点定在这里而不是老桥的原因。Vivoli 从 1930 年就在做这件事。坐到侧面那个几乎没人找得到的小院里。",
          ),
        },
        {
          time: "19:15",
          title: bi("Piazzale Michelangelo, facing north", "米开朗基罗广场，面朝北"),
          body: bi(
            "The whole city below and slightly gold, the dome exactly where it should be, and about forty minutes of light left. The classic Florence sunset, and worth the taxi.",
            "整座城市在脚下，微微泛金，穹顶就在它该在的位置，还剩大约四十分钟的光。经典的佛罗伦萨日落，值得那趟出租车。",
          ),
        },
      ],
    },
    mapMode: "city",
    pins: buildPins("sun", [
      { match: "Accademia", label: bi("Accademia · David", "学院 · 大卫"), major: true },
      { match: "Medici Chapels", label: bi("Medici Chapels", "美第奇礼拜堂") },
      { match: "Frescobaldi", label: bi("Lunch · Frescobaldi", "午餐 · Frescobaldi"), major: true },
      { match: "All'Antico Vinaio", label: bi("The sandwich", "三明治"), branch: true },
      { match: "Santa Croce", label: bi("Santa Croce", "圣十字圣殿"), branch: true },
      { match: "Vivoli", label: bi("Vivoli · the rejoin", "Vivoli · 会合"), major: true },
      { match: "Ponte Vecchio", label: bi("Ponte Vecchio", "老桥") },
      { match: "Palazzo Pitti", label: bi("Palazzo Pitti", "皮蒂宫"), major: true },
      { match: "Boboli", label: bi("Boboli", "波波里") },
      { match: "Piazzale Michelangelo", label: bi("Sunset terrace", "日落平台"), major: true },
      { match: "Dinner", label: bi("Dinner · Oltrarno", "晚餐 · 南岸") },
    ]),
  },

  // ── IV ─────────────────────────────────────────────────────────────────
  {
    id: "mon",
    numeral: "IV",
    kicker: bi("Monday, the seventh of September", "九月七日，星期一"),
    title: bi("A working morning, and the way home", "工作的上午，与回家的路"),
    standfirst: bi(
      "Thirty-six degrees is forecast, so Monday has been built around shade. Richard and Tessie work from the apartment; Peter and Hope get a short, entirely indoor loop, none of it more than nine minutes from the front door. Everybody regroups for an air-conditioned lunch, and then the long, unhurried business of getting to Pisa for a nine-fifty-five flight.",
      "预报 36°C，所以整个周一都是围绕「阴凉」设计的。Richard 与 Tessie 在公寓工作；Peter 与 Hope 走一条短的、全程室内的路线，每一站离家门口都不超过九分钟。中午大家在有空调的地方会合吃饭，然后是从容不迫地前往比萨，赶 21:55 的航班。",
    ),
    weather: bi(
      "36 °C. Nothing on today's list is outdoors for more than nine minutes at a stretch.",
      "36°C。今天清单上没有任何一段连续户外时间超过九分钟。",
    ),
    family: {
      meet: {
        label: bi("Peter & Hope set off", "Peter 与 Hope 出发"),
        value: bi("09:30", "09:30"),
        note: bi(
          "Before the worst of the heat. Air-conditioned rooms the whole way; the apartment is never more than nine minutes behind you if it gets too much.",
          "在最热的时段之前出门。全程都是有空调的室内；万一撑不住，公寓永远在九分钟以内。",
        ),
      },
      route: [
        { label: bi("Apartment → Medici Chapels", "公寓 → 美第奇礼拜堂"), value: bi("5 min", "5 分钟") },
        {
          label: bi("Chapels → Bargello", "礼拜堂 → 巴杰罗"),
          value: bi("8 min shaded", "8 分钟，有遮荫"),
        },
        { label: bi("Bargello → Mercato Centrale", "巴杰罗 → 中央市场"), value: bi("9 min", "9 分钟") },
        {
          label: bi("Mercato → Santa Maria Novella", "中央市场 → 新圣母大殿"),
          value: bi("7 min", "7 分钟"),
        },
        {
          label: bi("Apartment → Firenze S.M.N.", "公寓 → 佛罗伦萨新圣母站"),
          value: bi("12 min", "12 分钟"),
          note: bi("with bags — or a 5-min taxi", "带行李——或打车 5 分钟"),
        },
      ],
      routeNote: bi(
        "Deliberately the lightest day of the four. Every stop is cool, close and skippable; if the heat wins, the Mercato has air-conditioning and a chair, and that is a perfectly good Monday.",
        "刻意安排成四天里最轻松的一天。每一站都凉爽、就近、可以跳过；如果热得受不了，中央市场有空调也有椅子——那样的周一也完全没问题。",
      ),
      reservations: [
        {
          place: bi("Ryanair FR587 · Pisa → Stansted", "瑞安 FR587 · 比萨 → 斯坦斯特德"),
          window: bi("21:55 → 23:15", "21:55 → 23:15"),
          state: "held",
          detail: bi(
            "PNR ••••••. Leave San Marco by 17:15, the 17:45 train from S.M.N., PisaMover across to the terminal, airside by about 19:15 — roughly ninety minutes of slack before the gate.",
            "订座号 ••••••。17:15 前离开 San Marco，搭 17:45 从新圣母站出发的火车，再换 PisaMover 到航站楼，约 19:15 进入候机区——距登机还有大约九十分钟的余量。",
          ),
        },
        {
          place: bi("Lunch · Mercato Centrale", "午餐 · 中央市场"),
          window: bi("13:00", "13:00"),
          state: "to book",
          detail: bi(
            "No booking taken and none needed — the upstairs food hall is casual, air-conditioned and five minutes from the flat. Listed here because it is where all four of us meet in the middle of a working day.",
            "不接受预订也不需要预订——楼上的美食广场随意、有空调，距公寓五分钟。列在这里，是因为这是工作日中间四个人会合的地方。",
          ),
        },
      ],
      dress: { places: bi("Santa Maria Novella", "新圣母大殿"), rule: DRESS_RULE },
      caution: bi(
        "Both the Uffizi and the Accademia close on Mondays. That is not an oversight in this day — it is the reason Monday is chapels, sculpture and a market.",
        "乌菲兹与学院美术馆周一都闭馆。这不是安排上的疏漏——正因为如此，周一才是礼拜堂、雕塑与市场。",
      ),
    },
    intimate: {
      heading: bi("Just the two of us", "只属于我们两个"),
      blurb: bi("Two small things around the edges of a work day.", "工作日边缘的两件小事。"),
      moments: [
        {
          time: "08:00",
          title: bi("The last one at the bar", "吧台上的最后一杯"),
          body: bi(
            "Same counter, same euro, one final time before the laptops come out. Four days is long enough for a barista to start recognising you, which is the nicest thing a city can do.",
            "同一个吧台、同样一欧元，在打开电脑之前的最后一次。四天足够让咖啡师开始认得你——这是一座城市能给的最好的东西。",
          ),
        },
        {
          time: "16:30",
          title: bi("The cloister at Santa Maria Novella", "新圣母大殿的回廊"),
          body: bi(
            "If work finishes early, walk down before the bags. The Green Cloister is silent, shaded and almost always empty, and the 1612 perfumery next door still sells what the Dominican friars were making. A quiet last half-hour that costs almost nothing.",
            "如果工作提前结束，在收行李之前走过去。绿色回廊安静、有荫、几乎永远没人；隔壁 1612 年的香水药房至今仍在卖多明我会修士当年调制的东西。几乎不花钱的、安静的最后半小时。",
          ),
        },
      ],
    },
    mapMode: "city",
    pins: buildPins("mon", [
      { match: "Medici Chapels", label: bi("Medici Chapels", "美第奇礼拜堂"), major: true },
      { match: "Bargello", label: bi("Bargello", "巴杰罗"), major: true },
      { match: "Mercato Centrale", label: bi("Lunch · Mercato", "午餐 · 中央市场"), major: true },
      { match: "Santa Maria Novella +", label: bi("S. M. Novella", "新圣母大殿") },
      { match: "walk to Firenze S.M.N.", label: bi("Station · home", "车站 · 回家"), major: true },
    ]),
  },
];

// ── Trip-level facts for the cover + the overture ──────────────────────────

export const tripMeta = {
  place: bi("Firenze", "佛罗伦萨"),
  region: bi("Toscana, Italia", "意大利，托斯卡纳"),
  window: bi("4 — 7 September 2026", "2026 年 9 月 4 — 7 日"),
  nights: bi("3 nights", "3 晚"),
  travellers: bi("Richard & Tessie · Uncle Peter & Auntie Hope", "Richard 与 Tessie · Peter 叔叔与 Hope 阿姨"),
  joining: bi("Bryan & Tassie join for Sunday lunch", "Bryan 与 Tassie 周日午餐加入"),
  base: bi("San Marco, Florence", "佛罗伦萨圣马可"),
  coords: "43.78° N, 11.26° E",
};

export const overture: Bi[] = [
  bi(
    "Four people, four days, and one apartment on a hundred-metre street between the Accademia and the cathedral. It is a short trip, so it has been planned as a short trip: two full sightseeing days that barely move, one arrival night in the wrong city, and a working Monday that ends at an airport.",
    "四个人、四天，以及一间位于学院美术馆与大教堂之间、那条一百米长街道上的公寓。这是一趟短途旅行，所以就照短途来安排：两个几乎不移动的完整观光日、一个落在「错误城市」的抵达夜，以及一个在机场结束的工作周一。",
  ),
  bi(
    "Almost everything below sits north of the Arno within about a kilometre of the front door. We cross the river once on Saturday, at golden hour, and once on Sunday, after gelato — and both times we stay on the far side until dark. Nobody is asked to walk more than a few minutes at a stretch, and every afternoon has somewhere cool to be.",
    "下面几乎所有安排都在阿尔诺河以北、离家门口约一公里的范围内。周六在黄昏过一次河，周日吃完冰淇淋后过一次河——两次都在对岸待到天黑。没有人需要连续走超过几分钟，而每个下午都有一个凉爽的去处。",
  ),
];

/** Day-level facts for the sticky rail, derived from the real itinerary. */
export function chapterStats(chapter: Chapter): LedgerRow[] {
  const day: Day | undefined = days.find((d) => d.id === chapter.id);
  const rows: LedgerRow[] = [];
  if (day) {
    rows.push({ label: bi("Date", "日期"), value: bi(day.date, day.date) });
    rows.push({ label: bi("Stops", "站点"), value: bi(String(day.items.length), String(day.items.length)) });
    if (day.accom) {
      const where = day.accom.name.replace(/^Airbnb — /, "");
      rows.push({ label: bi("Sleeping", "住宿"), value: bi(where, where) });
    }
  }
  if (chapter.pins.length > 1) {
    const km = `~${walkingKm(chapter.pins).toFixed(1)} km`;
    rows.push({
      label: bi("On foot", "步行"),
      value: bi(km, km),
      note: bi("across the whole day", "全天累计"),
    });
  }
  return rows;
}

/** Itinerary rows for a chapter, straight from the source of truth. */
export function chapterItems(chapterId: string): DayItem[] {
  return days.find((d) => d.id === chapterId)?.items ?? [];
}

/* ── Boarding passes ───────────────────────────────────────────────────────
   The four real Ryanair mobile passes for the outbound FR1413. Seats, queues
   and refs are transcribed from the passes themselves; the images live in
   /public/boarding.                                                        */

export { boardingPasses, type BoardingPass } from "./boarding-passes";
