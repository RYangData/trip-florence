// ─────────────────────────────────────────────────────────────────────────
// FLORENCE APP — data layer
// Trip: Fri 4 → Mon 7 Sept 2026 · Richard & Tessie (join Uncle Peter & Auntie Hope)
//
// Flights (Ryanair, PNR ••••••):
//   • Fri 4 Sep — FR1413 London Stansted 20:40 → Pisa 23:45
//   • Mon 7 Sep — FR587  Pisa 21:55 → London Stansted 23:15
// Stays:
//   • Fri night — Airbnb in PISA (fly into Pisa late)
//   • Sat & Sun & Mon nights — Airbnb in FLORENCE (San Marco)
//
// Sat + Sun = the MAIN sightseeing days (optimise here).
// Mon = Richard & Tessie WORK from the Florence Airbnb; Peter & Hope still
//       explore. 36°C forecast → Monday picks are INDOOR / air-conditioned and
//       CLOSE to the San Marco apartment. Evening flight home (21:55).
//
// HONESTY: flight + accommodation facts are from the user's confirmations.
// Restaurant/opening details are typical public info, not live-verified — prices
// show "≈" and every venue links out to Google Maps / its own site to confirm.
// ─────────────────────────────────────────────────────────────────────────

export type Lang = "en" | "zh";

const gmaps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// ── Item / day model (one linear itinerary, not competing plans) ───────────
export type ItemKind =
  | "transport"
  | "accom"
  | "activity"
  | "breakfast"
  | "lunch"
  | "dinner"
  | "drinks"
  | "free";

export type ItemStatus = "confirmed" | "todo";

export interface DayItem {
  time: string;
  kind: ItemKind;
  title: string;
  titleZh?: string;
  detail?: string;
  detailZh?: string;
  status: ItemStatus;
  lat?: number;
  lng?: number;
  maps?: string;
  ref?: string;
  link?: string;
  linkLabel?: string;
  indoor?: boolean; // flagged for the 36°C Monday (air-con / shade)
  offRoute?: boolean; // optional/alternative stop — shown as a pin but kept off the connecting route line
}

export interface Accom {
  name: string;
  area: string;
  lat: number;
  lng: number;
  checkIn?: string;
  checkOut?: string;
  ref?: string;
  note?: string;
  maps: string;
}

export interface Day {
  id: string;
  label: string; // "Day 1"
  date: string; // "Sat 5 Sep"
  dayLabel: string; // "Florence · Day 1"
  dayLabelZh?: string;
  title: string;
  titleZh?: string;
  summary?: string;
  summaryZh?: string;
  accom?: Accom;
  items: DayItem[];
}

// ── Accommodations ─────────────────────────────────────────────────────────
export const pisaStay: Accom = {
  name: "Airbnb — Pisa (arrival night)",
  area: "Street address •••••• · Pisa",
  lat: 43.7,
  lng: 10.4,
  checkIn: "Fri 4 Sep 2026 (late — land 23:45)",
  checkOut: "Sat 5 Sep 2026",
  note: "First night only — we fly into Pisa at 23:45, so we sleep in Pisa and move to Florence on Saturday.",
  maps: gmaps("Pisa"),
};

export const florenceStay: Accom = {
  name: "Airbnb — Florence (San Marco)",
  area: "Street address •••••• · San Marco, Florence",
  lat: 43.78,
  lng: 11.26,
  checkIn: "Sat 5 Sep 2026",
  checkOut: "Mon 7 Sep 2026 (work-from-here day, then evening flight)",
  note: "Sat, Sun & Mon nights. In San Marco — 2 min from the Accademia (David) and 4 min from the Duomo. Perfect base for the Monday indoor/close-by picks.",
  maps: gmaps("San Marco Firenze"),
};

export const homeOrigin = { lat: florenceStay.lat, lng: florenceStay.lng };

// ── Flights (confirmed) ─────────────────────────────────────────────────────
export interface Flight {
  code: string;
  route: string;
  routeZh: string;
  date: string;
  dep: string;
  arr: string;
  from: string;
  to: string;
  note: string;
  noteZh: string;
}

export const flights: Flight[] = [
  {
    code: "FR1413",
    route: "London Stansted → Pisa",
    routeZh: "伦敦斯坦斯特德 → 比萨",
    date: "Fri 4 Sep 2026",
    dep: "20:40",
    arr: "23:45",
    from: "STN",
    to: "PSA",
    note: "Ryanair. Richard has Priority & 2 cabin bags; Tessie standard. Land late — straight to the Pisa Airbnb for the night.",
    noteZh: "瑞安航空。Richard 含优先登机及 2 件手提行李；Tessie 标准票。深夜抵达——直接前往比萨的 Airbnb 过夜。",
  },
  {
    code: "FR587",
    route: "Pisa → London Stansted",
    routeZh: "比萨 → 伦敦斯坦斯特德",
    date: "Mon 7 Sep 2026",
    dep: "21:55",
    arr: "23:15",
    from: "PSA",
    to: "STN",
    note: "Ryanair. Evening flight home — leave Florence for Pisa airport (~1 hr by train/car) with plenty of buffer after the work day.",
    noteZh: "瑞安航空。傍晚航班回程——工作日结束后从佛罗伦萨前往比萨机场（火车/开车约 1 小时），留足缓冲时间。",
  },
];

export const bookingRef = "Ryanair PNR •••••• · Richard & Tessie";

// ── Sights (the pins on the Sights page + used in itinerary) ────────────────
export interface Sight {
  id: string;
  name: string;
  nameZh: string;
  emoji: string;
  category: "must" | "great" | "view" | "church";
  area: string;
  areaZh: string;
  lat: number;
  lng: number;
  blurb: string;
  blurbZh: string;
  indoor: boolean; // air-conditioned / shaded — good for the 36°C day
  tip: string;
  tipZh: string;
  maps: string;
  photo?: string; // optional vibe-reviewed Wikimedia Commons image
  ticketUrl?: string; // official booking site when a ticket is needed
}

export const sights: Sight[] = [
  {
    id: "duomo", name: "Duomo & Brunelleschi's Dome", nameZh: "圣母百花大教堂与穹顶", emoji: "⛪",
    ticketUrl: "https://tickets.duomo.firenze.it/en/",
    category: "must", area: "Piazza del Duomo", areaZh: "大教堂广场",
    lat: 43.773102, lng: 11.256574,
    blurb: "Florence's giant cathedral with Brunelleschi's terracotta dome — the city's symbol. Interior is free; the dome climb (463 steps) needs a timed ticket booked ahead.",
    blurbZh: "佛罗伦萨的巨型主教座堂，配布鲁内莱斯基的赤陶穹顶——城市的象征。入内免费；登顶（463 级台阶）需提前预约定时票。",
    indoor: true, tip: "Book the dome climb online well ahead; cathedral interior is free but queues.",
    tipZh: "登顶票需提前网上预约；教堂内部免费但排队。",
    maps: gmaps("Cattedrale di Santa Maria del Fiore Firenze"),
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Brunelleschi%27s_Dome%2C_Florence_Cathedral.jpg/1280px-Brunelleschi%27s_Dome%2C_Florence_Cathedral.jpg",
  },
  {
    id: "accademia", name: "Galleria dell'Accademia (David)", nameZh: "学院美术馆（大卫像）", emoji: "🗿",
    ticketUrl: "https://webshop.b-ticket.com/webshop/webticket/eventlist?production=4",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/%27David%27_by_Michelangelo_JBU0001.JPG/1280px-%27David%27_by_Michelangelo_JBU0001.JPG",
    category: "must", area: "San Marco — 2 min from the apartment", areaZh: "圣马可——距公寓 2 分钟",
    lat: 43.776917, lng: 11.258758,
    blurb: "Home of Michelangelo's David. Compact, air-conditioned and literally around the corner from the Florence Airbnb — a perfect hot-day / short-visit museum.",
    blurbZh: "米开朗基罗《大卫》的所在。展馆紧凑、有空调，就在佛罗伦萨 Airbnb 拐角处——炎热天/短时参观的完美之选。",
    indoor: true, tip: "Pre-book a timed slot to skip the line. ~1–1.5 hrs is plenty.",
    tipZh: "预约定时票免排队。约 1–1.5 小时足够。",
    maps: gmaps("Galleria dell'Accademia Firenze"),
  },
  {
    id: "uffizi", name: "Uffizi Gallery", nameZh: "乌菲兹美术馆", emoji: "🖼️",
    ticketUrl: "https://www.uffizi.it/en/tickets",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Galer%C3%ADa_Uffizi%2C_Florencia%2C_Italia%2C_2022-09-18%2C_DD_72.jpg/1280px-Galer%C3%ADa_Uffizi%2C_Florencia%2C_Italia%2C_2022-09-18%2C_DD_72.jpg",
    category: "must", area: "Piazzale degli Uffizi", areaZh: "乌菲兹广场",
    lat: 43.768313, lng: 11.255801,
    blurb: "One of the world's great art museums — Botticelli's Birth of Venus & Primavera, Leonardo, Raphael, Caravaggio. Big, air-conditioned; allow 2.5–3 hrs.",
    blurbZh: "世界顶级美术馆之一——波提切利《维纳斯的诞生》《春》，达·芬奇、拉斐尔、卡拉瓦乔。展馆大、有空调；预留 2.5–3 小时。",
    indoor: true, tip: "Timed ticket essential. Go early or late to dodge the worst crowds.",
    tipZh: "必须预约定时票。趁早或临近闭馆避开人潮。",
    maps: gmaps("Galleria degli Uffizi Firenze"),
  },
  {
    id: "ponte-vecchio", name: "Ponte Vecchio", nameZh: "老桥", emoji: "🌉",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Ponte_Vecchio_at_sunset_from_Piazzale_Michelangelo_Florence_2023_dllu.jpg/1280px-Ponte_Vecchio_at_sunset_from_Piazzale_Michelangelo_Florence_2023_dllu.jpg",
    category: "must", area: "Over the Arno", areaZh: "阿尔诺河上",
    lat: 43.768025, lng: 11.253158,
    blurb: "The medieval bridge lined with goldsmiths' shops — Florence's most photographed spot. Free to walk across; lovely at golden hour.",
    blurbZh: "两侧满是金匠店铺的中世纪石桥——佛罗伦萨最上镜之处。免费步行通过；黄昏时分尤美。",
    indoor: false, tip: "Busiest midday; come early morning or at sunset.",
    tipZh: "正午最挤；清晨或日落时前往。",
    maps: gmaps("Ponte Vecchio Firenze"),
  },
  {
    id: "signoria", name: "Piazza della Signoria & Palazzo Vecchio", nameZh: "领主广场与旧宫", emoji: "🏛️",
    ticketUrl: "https://ticketsmuseums.comune.fi.it/",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Palazzo_Vecchio_%28Florence%29.jpg/1280px-Palazzo_Vecchio_%28Florence%29.jpg",
    category: "must", area: "City centre", areaZh: "市中心",
    lat: 43.769574, lng: 11.255864,
    blurb: "Florence's open-air sculpture square — the Loggia dei Lanzi, a David copy, and the fortress-like Palazzo Vecchio town hall (climb the Arnolfo tower for views).",
    blurbZh: "佛罗伦萨的露天雕塑广场——兰齐敞廊、一尊《大卫》复制品，以及城堡般的旧宫市政厅（可登阿尔诺弗塔看景）。",
    indoor: false, tip: "The square & Loggia are free; Palazzo Vecchio interior is ticketed.",
    tipZh: "广场与敞廊免费；旧宫内部需购票。",
    maps: gmaps("Piazza della Signoria Firenze"),
  },
  {
    id: "bargello", name: "Bargello Museum", nameZh: "巴杰罗博物馆", emoji: "🗿",
    ticketUrl: "https://www.bargellomusei.it/en/",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Firenze_Museo_del_Bargello_Esterno_Cortile_Interno_02.jpg/1280px-Firenze_Museo_del_Bargello_Esterno_Cortile_Interno_02.jpg",
    category: "great", area: "Via del Proconsolo", areaZh: "Proconsolo 街",
    lat: 43.770379, lng: 11.258262,
    blurb: "Italy's top sculpture museum — Donatello's bronze David, Michelangelo & the Medici. Quieter, cool and indoors; an underrated hot-day pick close to the apartment.",
    blurbZh: "意大利顶级雕塑博物馆——多纳泰罗的青铜《大卫》、米开朗基罗与美第奇家族。人少、凉爽、室内；离公寓近，是被低估的避暑之选。",
    indoor: true, tip: "Rarely crowded — a calm indoor alternative to the Accademia.",
    tipZh: "很少排队——学院美术馆之外的静谧室内之选。",
    maps: gmaps("Museo Nazionale del Bargello Firenze"),
  },
  {
    id: "medici-chapels", name: "Medici Chapels & San Lorenzo", nameZh: "美第奇礼拜堂与圣洛伦佐", emoji: "⛪",
    ticketUrl: "https://www.b-ticket.com/b-ticket/firenzemusei/default_eng.aspx.html",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Basilica_of_San_Lorenzo%2C_15th_century%2C_Florence_%2848768716937%29.jpg/1280px-Basilica_of_San_Lorenzo%2C_15th_century%2C_Florence_%2848768716937%29.jpg",
    category: "great", area: "Piazza San Lorenzo — 5 min from apartment", areaZh: "圣洛伦佐广场——距公寓 5 分钟",
    lat: 43.775022, lng: 11.253374,
    blurb: "Michelangelo's marble Medici tombs and the Medici parish church. Cool, indoor and a 5-min walk from the Florence base — an ideal Monday pick.",
    blurbZh: "米开朗基罗设计的美第奇大理石陵墓与美第奇家族教堂。凉爽、室内，距佛罗伦萨住处步行 5 分钟——周一理想之选。",
    indoor: true, tip: "Close to the apartment and rarely mobbed. Great for the hot day.",
    tipZh: "离公寓近、少人潮。适合炎热的那天。",
    maps: gmaps("Cappelle Medicee Firenze"),
  },
  {
    id: "santa-croce", name: "Basilica di Santa Croce", nameZh: "圣十字圣殿", emoji: "⛪",
    ticketUrl: "https://www.santacroceopera.it/en/",
    category: "church", area: "Piazza Santa Croce", areaZh: "圣十字广场",
    lat: 43.768365, lng: 11.26302,
    blurb: "The Franciscan basilica where Michelangelo, Galileo & Machiavelli are buried — soaring, cool interior and Giotto frescoes.",
    blurbZh: "方济各会圣殿，米开朗基罗、伽利略与马基雅维利长眠于此——高敞凉爽的内部与乔托壁画。",
    indoor: true, tip: "Ticketed; the shaded interior is a relief from the heat.",
    tipZh: "需购票；阴凉的内部是避暑好去处。",
    maps: gmaps("Basilica di Santa Croce Firenze"),
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Basilica_di_Santa_Croce_%2812437%29.jpg/1280px-Basilica_di_Santa_Croce_%2812437%29.jpg",
  },
  {
    id: "smn", name: "Santa Maria Novella", nameZh: "新圣母大殿", emoji: "⛪",
    ticketUrl: "https://www.smn.it/en/",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Basilique_Santa_Maria_Novella_%28Florence%29_%281%29.jpg/1280px-Basilique_Santa_Maria_Novella_%28Florence%29_%281%29.jpg",
    category: "church", area: "By the station", areaZh: "火车站旁",
    lat: 43.774651, lng: 11.249373,
    blurb: "Stunning striped-marble façade and Masaccio's Trinity fresco. Its historic pharmacy (Officina Profumo) nearby is a cool, fragrant browse.",
    blurbZh: "惊艳的条纹大理石立面与马萨乔《圣三位一体》壁画。附近历史悠久的香水药房（Officina Profumo）凉爽芬芳，值得一逛。",
    indoor: true, tip: "The frescoed interior + adjacent pharmacy are both air-conditioned.",
    tipZh: "壁画内部与旁边的药房都有空调。",
    maps: gmaps("Basilica di Santa Maria Novella Firenze"),
  },
  {
    id: "pitti", name: "Palazzo Pitti & Boboli Gardens", nameZh: "皮蒂宫与波波里花园", emoji: "🏰",
    ticketUrl: "https://www.uffizi.it/en/tickets",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Palacio_Pitti%2C_Florencia%2C_Italia%2C_2022-09-19%2C_DD_04.jpg/1280px-Palacio_Pitti%2C_Florencia%2C_Italia%2C_2022-09-19%2C_DD_04.jpg",
    category: "great", area: "Oltrarno", areaZh: "阿尔诺河南岸",
    lat: 43.765281, lng: 11.250257,
    blurb: "The vast Medici palace (Palatine Gallery, royal apartments — indoor & cool) plus the sculpted Boboli Gardens behind (outdoor — save for a cooler hour).",
    blurbZh: "宏大的美第奇宫殿（帕拉蒂纳美术馆、皇家寓所——室内凉爽）与后方的波波里雕塑花园（户外——留到较凉时段）。",
    indoor: true, tip: "Do the palace galleries in the heat; save Boboli for late afternoon.",
    tipZh: "炎热时逛宫内展馆；波波里花园留到傍晚。",
    maps: gmaps("Palazzo Pitti Firenze"),
  },
  {
    id: "piazzale-michelangelo", name: "Piazzale Michelangelo", nameZh: "米开朗基罗广场", emoji: "🌇",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Florence_Duomo_from_Michelangelo_hill.jpg/1280px-Florence_Duomo_from_Michelangelo_hill.jpg",
    category: "view", area: "Above the Oltrarno", areaZh: "阿尔诺河南岸高处",
    lat: 43.762828, lng: 11.264993,
    blurb: "The classic panoramic terrace over the whole city and the Duomo — best at sunset. A uphill walk or a short taxi/bus.",
    blurbZh: "俯瞰全城与大教堂的经典全景平台——日落最佳。需上坡步行，或搭出租/公交。",
    indoor: false, tip: "Go for sunset; grab a gelato and watch the city glow.",
    tipZh: "日落时前往；买支冰淇淋，看城市染上金光。",
    maps: gmaps("Piazzale Michelangelo Firenze"),
  },
  {
    id: "mercato-centrale", name: "Mercato Centrale", nameZh: "中央市场", emoji: "🍽️",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Mercato_Centrale%2C_Florence_%2826016111394%29.jpg/1280px-Mercato_Centrale%2C_Florence_%2826016111394%29.jpg",
    category: "great", area: "San Lorenzo — 5 min from apartment", areaZh: "圣洛伦佐——距公寓 5 分钟",
    lat: 43.776585, lng: 11.253209,
    blurb: "The 19th-c. iron market hall: ground-floor food stalls and a buzzing upstairs food court. Cool, covered, close to the base — an easy hot-day lunch.",
    blurbZh: "19 世纪铁架市场大厅：一层是食材摊，二层是热闹的美食广场。凉爽、有顶棚、离住处近——炎热天的便捷午餐。",
    indoor: true, tip: "Upstairs food court is air-conditioned and open late.",
    tipZh: "楼上美食广场有空调，营业到很晚。",
    maps: gmaps("Mercato Centrale Firenze"),
  },
];

// ── Food & drink guide ──────────────────────────────────────────────────────
export interface Food {
  id: string;
  name: string;
  nameZh: string;
  emoji: string;
  category: "sandwich" | "gelato" | "trattoria" | "michelin" | "wine";
  area: string;
  areaZh: string;
  dish: string;
  dishZh: string;
  blurb: string;
  blurbZh: string;
  tag: string; // "≈ €" style / status
  tagZh: string;
  mustTry?: boolean;
  lat: number;
  lng: number;
  maps: string;
  photo?: string; // optional vibe-reviewed image
}

export const food: Food[] = [
  // ── The famous sandwich ──
  {
    id: "antico-vinaio", name: "All'Antico Vinaio", nameZh: "All'Antico Vinaio", emoji: "🥪",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/All%27AnticoVinaio_ottobre2025.jpg/1280px-All%27AnticoVinaio_ottobre2025.jpg",
    category: "sandwich", area: "Via dei Neri", areaZh: "Neri 街",
    dish: "Schiacciata sandwich (e.g. 'La Favolosa')", dishZh: "schiacciata 三明治（如「La Favolosa」）",
    blurb: "THE famous Florence sandwich shop — huge schiacciata flatbread stuffed with Tuscan cured meats, pecorino, truffle cream & grilled veg. Expect a queue down Via dei Neri; it moves fast.",
    blurbZh: "佛罗伦萨最出名的三明治店——巨大的 schiacciata 薄饼夹托斯卡纳腌肉、佩科里诺奶酪、松露酱与烤蔬菜。Neri 街上排长队；但走得很快。",
    tag: "≈ €8–10 · iconic", tagZh: "≈ €8–10 · 招牌", mustTry: true,
    lat: 43.768488, lng: 11.25738, maps: gmaps("All'Antico Vinaio Via dei Neri Firenze"),
  },
  // ── The affogato / gelato ──
  {
    id: "vivoli", name: "Vivoli", nameZh: "Vivoli", emoji: "🍨",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/The_gelateria_Perche_No%21%2C_as_seen_in_Jo_Walton%27s_forthcoming_MY_REAL_CHILDREN._%2813431862184%29.jpg/1280px-The_gelateria_Perche_No%21%2C_as_seen_in_Jo_Walton%27s_forthcoming_MY_REAL_CHILDREN._%2813431862184%29.jpg",
    category: "gelato", area: "Via Isola delle Stinche (Santa Croce)", areaZh: "Isola delle Stinche 街（圣十字）",
    dish: "Affogato — gelato 'drowned' in espresso", dishZh: "affogato——冰淇淋「淹」在浓缩咖啡里",
    blurb: "Florence's most historic gelateria (since 1930) and the classic affogato spot — a scoop of gelato drowned in hot espresso. Sit in the little courtyard.",
    blurbZh: "佛罗伦萨最具历史的冰淇淋店（1930 年至今），经典 affogato 之选——一勺冰淇淋淋上热浓缩咖啡。可坐在小院里。",
    tag: "≈ €4–6 · iconic affogato", tagZh: "≈ €4–6 · 招牌 affogato", mustTry: true,
    lat: 43.77003, lng: 11.260204, maps: gmaps("Vivoli gelateria Firenze"),
  },
  {
    id: "perche-no", name: "Perché No!", nameZh: "Perché No!", emoji: "🍦",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/The_gelateria_Perche_No%21%2C_as_seen_in_Jo_Walton%27s_forthcoming_MY_REAL_CHILDREN._%2813431862184%29.jpg/1280px-The_gelateria_Perche_No%21%2C_as_seen_in_Jo_Walton%27s_forthcoming_MY_REAL_CHILDREN._%2813431862184%29.jpg",
    category: "gelato", area: "Via dei Tavolini (centre)", areaZh: "Tavolini 街（市中心）",
    dish: "Artisan gelato — pistachio, saffron", dishZh: "手工冰淇淋——开心果、藏红花",
    blurb: "One of the oldest gelaterie in Florence (1939), famous for silky pistachio and unusual flavours. Central, a minute from the Duomo.",
    blurbZh: "佛罗伦萨最老的冰淇淋店之一（1939 年），以丝滑开心果与特色口味著称。位置居中，距大教堂一分钟。",
    tag: "≈ €3–5", tagZh: "≈ €3–5",
    lat: 43.770822, lng: 11.255491, maps: gmaps("Perché No gelateria Firenze"),
  },
  {
    id: "gelateria-santa-trinita", name: "Gelateria della Passera", nameZh: "Gelateria della Passera", emoji: "🍦",
    category: "gelato", area: "Oltrarno", areaZh: "阿尔诺河南岸",
    dish: "Small-batch gelato, no artificial colours", dishZh: "小批量冰淇淋，无人工色素",
    blurb: "A tiny, well-loved Oltrarno gelateria on the charming Piazza della Passera — natural flavours, great after crossing the Ponte Vecchio.",
    blurbZh: "阿尔诺河南岸迷人的 Passera 小广场上广受喜爱的小店——天然口味，过老桥后来一支正好。",
    tag: "≈ €3–5", tagZh: "≈ €3–5",
    lat: 43.767181, lng: 11.250644, maps: gmaps("Gelateria della Passera Firenze"),
  },
  // ── Trattorias ──
  {
    id: "trattoria-mario", name: "Trattoria Mario", nameZh: "Trattoria Mario", emoji: "🍝",
    photo: "https://upload.wikimedia.org/wikipedia/commons/1/12/Bistecca_alla_fiorentina-01.jpg",
    category: "trattoria", area: "By Mercato Centrale — 5 min from apartment", areaZh: "中央市场旁——距公寓 5 分钟",
    dish: "Bistecca alla Fiorentina, ribollita", dishZh: "佛罗伦萨大牛排、ribollita 面包菜汤",
    blurb: "A legendary no-frills lunch-only trattoria (since 1953) — shared tables, cash, and a proper Florentine T-bone. Lunch only, no reservations; go early.",
    blurbZh: "传奇的朴实午餐小馆（1953 年至今）——拼桌、收现金、地道佛罗伦萨大牛排。只做午市、不接受预订；请趁早。",
    tag: "≈ €15–40 · lunch only · cash", tagZh: "≈ €15–40 · 仅午市 · 现金", mustTry: true,
    lat: 43.776567, lng: 11.254545, maps: gmaps("Trattoria Mario Firenze"),
  },
  {
    id: "il-latini", name: "Trattoria il Latini", nameZh: "Trattoria il Latini", emoji: "🍖",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Antipasto_Toscano.jpg/1280px-Antipasto_Toscano.jpg",
    category: "trattoria", area: "Via dei Palchetti", areaZh: "Palchetti 街",
    dish: "Tuscan meats, bistecca, house wine", dishZh: "托斯卡纳肉食、大牛排、招牌葡萄酒",
    blurb: "Boisterous, hams-hanging-from-the-ceiling Tuscan institution — hearty set feasts and free-flowing Chianti. Book ahead or queue.",
    blurbZh: "热闹、天花板挂满火腿的托斯卡纳老字号——丰盛的套餐大餐与畅饮的基安蒂葡萄酒。请提前预订或排队。",
    tag: "≈ €30–45 · book ahead", tagZh: "≈ €30–45 · 需预订",
    lat: 43.771604, lng: 11.249303, maps: gmaps("Trattoria il Latini Firenze"),
  },
  {
    id: "trattoria-sostanza", name: "Trattoria Sostanza", nameZh: "Trattoria Sostanza", emoji: "🧈",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Antipasto_Toscano.jpg/1280px-Antipasto_Toscano.jpg",
    category: "trattoria", area: "Via del Porcellana", areaZh: "Porcellana 街",
    dish: "Butter chicken (petti di pollo al burro)", dishZh: "黄油鸡胸（petti di pollo al burro）",
    blurb: "Tiny 1869 trattoria famous for its outrageously buttery chicken breast and tortino di carciofi. Communal tables, cash, book by phone.",
    blurbZh: "1869 年的小馆，以浓郁到夸张的黄油鸡胸与洋蓟蛋饼闻名。拼桌、收现金、需电话预订。",
    tag: "≈ €25–40 · book by phone", tagZh: "≈ €25–40 · 电话预订",
    lat: 43.772674, lng: 11.24715, maps: gmaps("Trattoria Sostanza Firenze"),
  },
  {
    id: "osteria-santo-spirito", name: "Osteria Santo Spirito", nameZh: "Osteria Santo Spirito", emoji: "🧀",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/14_-_Basilica_di_Santo_Spirito%2C_Firenze.jpg/1280px-14_-_Basilica_di_Santo_Spirito%2C_Firenze.jpg",
    category: "trattoria", area: "Piazza Santo Spirito (Oltrarno)", areaZh: "圣灵广场（阿尔诺河南岸）",
    dish: "Truffle gnocchi, Tuscan classics", dishZh: "松露土豆团、托斯卡纳经典菜",
    blurb: "Lively osteria on the arty Santo Spirito square — famous for gooey baked truffle gnocchi. Nice for a relaxed Oltrarno dinner with piazza tables.",
    blurbZh: "文艺的圣灵广场上热闹的小馆——以浓香焗松露土豆团闻名。适合在广场露天座享受轻松的南岸晚餐。",
    tag: "≈ €25–40", tagZh: "≈ €25–40",
    lat: 43.766564, lng: 11.246822, maps: gmaps("Osteria Santo Spirito Firenze"),
  },
  // ── Wine / aperitivo ──
  {
    id: "procacci", name: "Procacci", nameZh: "Procacci", emoji: "🥂",
    category: "wine", area: "Via de' Tornabuoni", areaZh: "Tornabuoni 街",
    dish: "Truffle panini + a glass of Antinori wine", dishZh: "松露小三明治 + 一杯 Antinori 葡萄酒",
    blurb: "An elegant 1885 wine bar on the smart Tornabuoni shopping street — famous for tiny truffle-butter panini and Antinori wines. Cool, indoor, refined aperitivo.",
    blurbZh: "高雅的 1885 年葡萄酒吧，位于时尚的 Tornabuoni 购物街——以迷你松露黄油小三明治与 Antinori 葡萄酒著称。凉爽、室内、精致的餐前小酌。",
    tag: "≈ €15–25 · aperitivo", tagZh: "≈ €15–25 · 餐前酒",
    lat: 43.771781, lng: 11.251474, maps: gmaps("Procacci Firenze Tornabuoni"),
  },
  {
    id: "dei-frescobaldi", name: "Frescobaldi Firenze", nameZh: "Frescobaldi 佛罗伦萨", emoji: "🍷",
    category: "wine", area: "Piazza della Signoria", areaZh: "领主广场",
    dish: "Tuscan tasting menu + estate wines", dishZh: "托斯卡纳品鉴菜单 + 酒庄葡萄酒",
    blurb: "The Frescobaldi wine dynasty's flagship restaurant, steps from Palazzo Vecchio — polished Tuscan cooking paired with their own estate wines. Air-conditioned.",
    blurbZh: "Frescobaldi 葡萄酒世家的旗舰餐厅，紧邻旧宫——精致托斯卡纳菜配自家酒庄葡萄酒。有空调。",
    tag: "≈ €40–70", tagZh: "≈ €40–70",
    lat: 43.769976, lng: 11.256449, maps: gmaps("Frescobaldi Firenze Piazza Signoria"),
  },
  // ── Michelin ──
  {
    id: "gucci-osteria", name: "Gucci Osteria da Massimo Bottura", nameZh: "Gucci Osteria（Massimo Bottura）", emoji: "⭐",
    category: "michelin", area: "Piazza della Signoria", areaZh: "领主广场",
    dish: "Creative Italian tasting (1 Michelin star)", dishZh: "创意意式品鉴（米其林一星）",
    blurb: "Massimo Bottura's playful 1-Michelin-star osteria inside the Gucci Garden on Piazza della Signoria — the famous 'Emilia burger' and inventive Italian plates. Book well ahead.",
    blurbZh: "Massimo Bottura 在领主广场 Gucci Garden 内俏皮的米其林一星小馆——招牌「Emilia 汉堡」与充满巧思的意式菜。请尽早预订。",
    tag: "⭐ 1 Michelin · book ahead", tagZh: "⭐ 米其林一星 · 需预订", mustTry: true,
    lat: 43.769895, lng: 11.256804, maps: gmaps("Gucci Osteria Firenze"),
  },
  {
    id: "santa-elisabetta", name: "Ristorante Santa Elisabetta", nameZh: "Santa Elisabetta 餐厅", emoji: "⭐",
    category: "michelin", area: "Torre della Pagliazza (centre)", areaZh: "Pagliazza 塔（市中心）",
    dish: "Refined tasting menu (2 Michelin stars)", dishZh: "精致品鉴菜单（米其林二星）",
    blurb: "Two-Michelin-star fine dining inside a Byzantine tower — chef Rocco De Santis's intricate tasting menus. Intimate (few tables); reserve far ahead.",
    blurbZh: "藏于拜占庭古塔内的米其林二星精致餐厅——主厨 Rocco De Santis 的精巧品鉴菜单。座位极少；请远期预订。",
    tag: "⭐⭐ 2 Michelin · reserve early", tagZh: "⭐⭐ 米其林二星 · 需早订",
    lat: 43.771691, lng: 11.255863, maps: gmaps("Ristorante Santa Elisabetta Firenze"),
  },
  {
    id: "enoteca-pinchiorri", name: "Enoteca Pinchiorri", nameZh: "Enoteca Pinchiorri", emoji: "⭐",
    category: "michelin", area: "Via Ghibellina", areaZh: "Ghibellina 街",
    dish: "Grand tasting + legendary wine cellar", dishZh: "盛大品鉴 + 传奇酒窖",
    blurb: "Florence's most celebrated fine-dining institution — 3 Michelin stars and one of Europe's great wine cellars. A special-occasion splurge; jacket & booking essential.",
    blurbZh: "佛罗伦萨最负盛名的高级餐厅——米其林三星，拥有欧洲顶级酒窖之一。适合重要场合的奢享；需着正装并预订。",
    tag: "⭐⭐⭐ 3 Michelin · special occasion", tagZh: "⭐⭐⭐ 米其林三星 · 隆重场合",
    lat: 43.770031, lng: 11.262322, maps: gmaps("Enoteca Pinchiorri Firenze"),
  },
  {
    id: "ora-daria", name: "Ora d'Aria", nameZh: "Ora d'Aria", emoji: "⭐",
    category: "michelin", area: "Via dei Georgofili (by the Uffizi)", areaZh: "Georgofili 街（乌菲兹旁）",
    dish: "Modern Tuscan tasting (1 Michelin star)", dishZh: "现代托斯卡纳品鉴（米其林一星）",
    blurb: "A refined but relaxed 1-Michelin-star spot near the Uffizi — chef Marco Stabile's modern takes on Tuscan classics, with a good-value lunch tasting.",
    blurbZh: "乌菲兹附近精致却轻松的米其林一星餐厅——主厨 Marco Stabile 对托斯卡纳经典的现代演绎，午市品鉴性价比不错。",
    tag: "⭐ 1 Michelin · lunch deal", tagZh: "⭐ 米其林一星 · 午市优惠",
    lat: 43.768438, lng: 11.254826, maps: gmaps("Ora d'Aria ristorante Firenze"),
  },
];

// Coordinate → photo lookup, built from any sight/food that has a vibe-reviewed
// image. Lets the itinerary items and map pins reuse the same photos without
// duplicating URLs. Matches on coordinates rounded to ~11 m.
const _photoIndex: Record<string, string> = {};
const _pk = (lat: number, lng: number) => `${lat.toFixed(4)},${lng.toFixed(4)}`;
for (const s of sights) if (s.photo) _photoIndex[_pk(s.lat, s.lng)] = s.photo;
for (const f of food) if (f.photo) _photoIndex[_pk(f.lat, f.lng)] = f.photo;
// Extra vetted photos for itinerary/transport stops that aren't sights or food
// (each vision-reviewed for correct subject + vibe, ≥7/10, no watermark).
const _extraPhotos: Record<string, string> = {
  "43.7633,11.2499": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Jard%C3%ADn_de_B%C3%B3boli%2C_Florencia%2C_Italia%2C_2022-09-19%2C_DD_36.jpg/1280px-Jard%C3%ADn_de_B%C3%B3boli%2C_Florencia%2C_Italia%2C_2022-09-19%2C_DD_36.jpg", // Boboli Gardens
  "51.89,0.2615": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/London_Stansted_Airport_transit_station.jpg/1280px-London_Stansted_Airport_transit_station.jpg", // Stansted transit
  "51.5300,-0.1000": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/The_Angel%2C_Islington%2C_London_N1_-_geograph.org.uk_-_3762221.jpg/1280px-The_Angel%2C_Islington%2C_London_N1_-_geograph.org.uk_-_3762221.jpg", // Angel, Islington (leave home)
  "43.6839,10.3927": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Boeing_737-800_%E2%80%98EI-GJT%E2%80%99_Ryanair_%2853760657763%29.jpg/1280px-Boeing_737-800_%E2%80%98EI-GJT%E2%80%99_Ryanair_%2853760657763%29.jpg", // Ryanair 737 (both flight legs + Pisa airport)
  "43.7776,11.2474": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Florence%2C_Santa_Maria_Novella_railway_station%2C_Gruppo_Toscano%2C_1934_1.jpg/1280px-Florence%2C_Santa_Maria_Novella_railway_station%2C_Gruppo_Toscano%2C_1934_1.jpg", // Firenze S.M.N. station facade (train legs)
};
for (const [k, v] of Object.entries(_extraPhotos)) if (!_photoIndex[k]) _photoIndex[k] = v;
export function photoFor(lat?: number, lng?: number): string | undefined {
  if (lat == null || lng == null) return undefined;
  return _photoIndex[_pk(lat, lng)];
}

// Coordinate → official ticket URL, so itinerary stops can surface a booking
// link for the same ticketed sights shown on the Sights page.
const _ticketIndex: Record<string, string> = {};
for (const s of sights) if (s.ticketUrl) _ticketIndex[_pk(s.lat, s.lng)] = s.ticketUrl;
export function ticketFor(lat?: number, lng?: number): string | undefined {
  if (lat == null || lng == null) return undefined;
  return _ticketIndex[_pk(lat, lng)];
}

// ── Optimal pass & ticket strategy ───────────────────────────────────────────
// Researched from the official sellers (uffizi.it, tickets.duomo.firenze.it,
// firenzecard.it) — prices are approx and per adult; reconfirm at booking.
// KEY GOTCHA: the Duomo complex is run privately and is NEVER in any museum card.
export interface Pass {
  id: string;
  name: string;
  nameZh: string;
  price: string;          // approx, per adult
  validity: string;
  validityZh: string;
  covers: string;
  coversZh: string;
  why: string;
  whyZh: string;
  url: string;
  best?: boolean;         // headline recommendation
}

export const passStrategy: Pass[] = [
  {
    id: "duomo",
    name: "Brunelleschi Pass (Duomo complex)",
    nameZh: "布鲁内莱斯基通票（大教堂建筑群）",
    price: "≈ €30",
    validity: "3 days",
    validityZh: "3 天",
    covers: "Dome climb + Baptistery + Giotto's Bell Tower + Duomo Museum + Santa Reparata. (Cathedral nave is free.)",
    coversZh: "登顶穹顶 + 洗礼堂 + 乔托钟楼 + 大教堂博物馆 + 圣雷帕拉塔。（教堂正厅免费。）",
    why: "The ONLY way to climb the dome. Not included in any museum card. Book the dome time-slot first — it sells out weeks ahead.",
    whyZh: "登顶穹顶的唯一方式。不含在任何博物馆卡内。请最先预约登顶时段——常提前数周售罄。",
    url: "https://tickets.duomo.firenze.it/en/",
    best: true,
  },
  {
    id: "passepartout",
    name: "Uffizi + Pitti + Boboli — PassePartout 5-Day",
    nameZh: "乌菲兹 + 皮蒂宫 + 波波里花园 — 5 日联票",
    price: "≈ €38",
    validity: "5 consecutive days",
    validityZh: "连续 5 天",
    covers: "One priority entry to each of the Uffizi Gallery, Palazzo Pitti and the Boboli Gardens.",
    coversZh: "乌菲兹美术馆、皮蒂宫、波波里花园各一次优先入场。",
    why: "Bought separately these are ~€56 — the combined pass saves ~€18 and spans your whole Sat–Mon window. Reserve an Uffizi time-slot (first museum).",
    whyZh: "分开购买约 €56——联票省约 €18，且覆盖你们整个周六至周一。需预约乌菲兹入场时段（首个参观）。",
    url: "https://www.uffizi.it/en/tickets",
    best: true,
  },
  {
    id: "accademia-bargello",
    name: "Accademia (David) + Bargello — 48h combined",
    nameZh: "学院美术馆（大卫）+ 巴杰罗 — 48 小时联票",
    price: "≈ €26",
    validity: "48 hours",
    validityZh: "48 小时",
    covers: "Michelangelo's David at the Accademia + the Bargello sculpture museum on one ticket.",
    coversZh: "学院美术馆的米开朗基罗《大卫》+ 巴杰罗雕塑博物馆，一张票。",
    why: "The two big sculpture museums bundled. Pre-book an Accademia slot to skip the long David queue.",
    whyZh: "两大雕塑博物馆打包。请预约学院美术馆时段，免排《大卫》长队。",
    url: "https://webshop.b-ticket.com/webshop/webticket/eventlist?production=4",
    best: true,
  },
  {
    id: "individual",
    name: "Pay-as-you-go for the rest",
    nameZh: "其余单买",
    price: "≈ €8 each",
    validity: "per visit",
    validityZh: "按次",
    covers: "Medici Chapels (~€9), Palazzo Vecchio interior (~€12.50), Santa Croce (~€8), Santa Maria Novella (~€7.50).",
    coversZh: "美第奇礼拜堂（约€9）、旧宫内部（约€12.50）、圣十字圣殿（约€8）、新圣母大殿（约€7.50）。",
    why: "Buy these individually only if you actually go — no combined pass makes sense at your relaxed 2-day pace.",
    whyZh: "只在实际前往时单买——以你们轻松的两天节奏，联票并不划算。",
    url: "",
  },
];

// One-line verdict rendered above the pass cards.
export const passVerdict = {
  en: "Skip the €85 Firenzecard — it excludes the Duomo and only pays off at 6+ museums in 72h. Three targeted passes cover everything you want for ≈ €94/adult, fully flexible across Sat–Mon.",
  zh: "跳过 €85 的 Firenzecard——它不含大教堂，且只有在 72 小时内逛 6+ 家博物馆才划算。三张针对性通票即可覆盖你们想看的一切，约 €94/人，周六至周一灵活使用。",
};

// ── The itinerary (Fri arrival → Sat/Sun main → Mon work + Peter/Hope explore) ─
export const days: Day[] = [
  {
    id: "fri",
    label: "Day 0",
    date: "Fri 4 Sep",
    dayLabel: "Arrival · Pisa",
    dayLabelZh: "抵达 · 比萨",
    title: "Land in Pisa, sleep in Pisa",
    titleZh: "抵达比萨，宿比萨",
    summary:
      "Late Ryanair arrival into Pisa (23:45). Straight to the Pisa Airbnb for the night; move to Florence on Saturday morning.",
    summaryZh:
      "瑞安航空深夜抵达比萨（23:45）。直接前往比萨的 Airbnb 过夜；周六上午再前往佛罗伦萨。",
    accom: pisaStay,
    items: [
      {
        time: "5:45pm", kind: "transport",
        title: "Leave home — Angel, London → Stansted",
        titleZh: "出发 — 伦敦 Angel → 斯坦斯特德机场",
        detail:
          "Aim to leave the flat by ~5:45pm for the 20:40 flight (be airside ~1 hr before = 19:40). Fastest: walk/taxi to Liverpool Street (~15 min), then the Stansted Express train (~47 min, every 15 min). Or a direct cab ~1–1.5 hr (M11 traffic-dependent). Cabin bags only on Ryanair, so no bag drop — straight to security.",
        detailZh:
          "为 20:40 航班，约 17:45 前离开公寓（提前约 1 小时进入候机区 = 19:40）。最快：步行/打车到利物浦街站（约 15 分钟），再乘 Stansted Express（约 47 分钟，每 15 分钟一班）。或直接打车约 1–1.5 小时（视 M11 路况）。瑞安仅手提行李、无需托运——直接过安检。",
        status: "todo", lat: 51.53, lng: -0.1, maps: gmaps("Angel London"),
      },
      {
        time: "7:40pm", kind: "transport",
        title: "Arrive Stansted (STN) — ~1 hr before",
        titleZh: "抵达斯坦斯特德机场（STN）— 提前约 1 小时",
        detail:
          "Target arrival ~19:40 for the 20:40 departure. Ryanair closes the gate 30 min before; with cabin bags only, head straight through security to the gate.",
        detailZh:
          "目标约 19:40 抵达，赶 20:40 起飞。瑞安航空起飞前 30 分钟关闭登机口；仅手提行李可直接过安检去登机口。",
        status: "todo", lat: 51.8899889, lng: 0.2615077, maps: gmaps("London Stansted Airport"),
      },
      {
        time: "20:40 → 23:45", kind: "transport",
        title: "Flight London Stansted → Pisa (FR1413)",
        titleZh: "航班 伦敦斯坦斯特德 → 比萨 (FR1413)",
        detail: "Ryanair, PNR ••••••. Richard: Priority & 2 cabin bags. Tessie: standard. Lands Pisa 23:45.",
        detailZh: "瑞安航空，PNR ••••••。Richard：优先登机及 2 件手提行李。Tessie：标准票。23:45 抵达比萨。",
        status: "confirmed", lat: 43.6839, lng: 10.3927, maps: gmaps("Pisa Airport"),
        link: "/tickets", linkLabel: "Flight details ↗",
      },
      {
        time: "12:15am", kind: "accom",
        title: "Check in — Pisa Airbnb", titleZh: "入住 — 比萨 Airbnb",
        detail: "Pisa. First night only — a short taxi from the airport (~10 min). Sleep, then Florence in the morning.",
        detailZh: "比萨。仅住第一晚——离机场打车约 10 分钟。睡一晚，早上前往佛罗伦萨。",
        status: "confirmed", lat: pisaStay.lat, lng: pisaStay.lng, maps: pisaStay.maps,
      },
    ],
  },
  {
    id: "sat",
    label: "Day 1",
    date: "Sat 5 Sep",
    dayLabel: "Florence · Day 1 (main)",
    dayLabelZh: "佛罗伦萨 · 第1天（重点）",
    title: "Pisa → Florence + the Duomo, David & sunset (what we did)",
    titleZh: "比萨 → 佛罗伦萨 + 大教堂、大卫与日落（当日实际）",
    summary:
      "Late-ish start: morning train to Florence (~1 hr), drop bags at the San Marco Airbnb and lunch nearby. From 1pm the real day began — the Duomo complex (bell-tower climb, then the cathedral and the Santa Reparata crypt), Michelangelo's David at the Accademia, the Bargello sculpture museum, an affogato at Vivoli, then up to Piazzale Michelangelo for the sunset over the whole city.",
    summaryZh:
      "起得稍晚：上午乘火车到佛罗伦萨（约 1 小时），在圣马可的 Airbnb 放行李并就近午餐。真正的行程从下午 1 点开始——大教堂建筑群（登钟楼，再进主教座堂与圣雷帕拉塔地下墓室）、学院美术馆的米开朗基罗《大卫》、巴杰罗雕塑博物馆、Vivoli 的 affogato，随后登上米开朗基罗广场俯瞰全城日落。",
    accom: florenceStay,
    items: [
      {
        time: "8:30am", kind: "breakfast",
        title: "Breakfast & check out of Pisa",
        titleZh: "早餐并从比萨退房",
        detail: "Quick breakfast, pack up and check out of the Pisa Airbnb. It's ~10 min on foot / 5 min by taxi to Pisa Centrale station.",
        detailZh: "简单早餐，收拾行李，从比萨 Airbnb退房。到比萨中央站步行约 10 分钟 / 打车 5 分钟。",
        status: "confirmed", lat: pisaStay.lat, lng: pisaStay.lng, maps: pisaStay.maps,
      },
      {
        time: "10:00am", kind: "transport",
        title: "Train Pisa Centrale → Firenze S.M.N. (~1 hr)",
        titleZh: "火车 比萨中央站 → 佛罗伦萨 S.M.N.（约 1 小时）",
        detail: "Regional train Pisa Centrale → Firenze Santa Maria Novella (~50–80 min, ~€9–10). No booking needed — just turn up. A window seat for the Tuscan countryside.",
        detailZh: "比萨中央站 → 佛罗伦萨新圣母站的区域列车（约 50–80 分钟，约 €9–10）。无需预订，随到随走。选个靠窗座看托斯卡纳乡野。",
        status: "confirmed", lat: 43.777572, lng: 11.247418, maps: gmaps("Firenze Santa Maria Novella station"),
      },
      {
        time: "11:30am", kind: "accom",
        title: "Drop bags at the Florence Airbnb",
        titleZh: "在佛罗伦萨 Airbnb 放行李",
        detail: "Firenze S.M.N. is ~12 min on foot from the apartment (past the Duomo). San Marco base: 2 min from the Accademia, 4 min from the Duomo.",
        detailZh: "佛罗伦萨新圣母站到公寓步行约 12 分钟（经过大教堂）。圣马可住处：距学院美术馆 2 分钟、大教堂 4 分钟。",
        status: "confirmed", lat: florenceStay.lat, lng: florenceStay.lng, maps: florenceStay.maps,
        link: "/tickets", linkLabel: "Stay details ↗", indoor: true,
      },
      {
        time: "12:15pm", kind: "lunch",
        title: "Lunch near the flat",
        titleZh: "公寓附近午餐",
        detail: "A relaxed lunch before the afternoon — Trattoria Mario or the Mercato Centrale food hall, both ~5 min from the apartment.",
        detailZh: "下午行程前的轻松午餐——Trattoria Mario 或中央市场美食广场，均距公寓约 5 分钟。",
        status: "confirmed", lat: 43.776567, lng: 11.254545, maps: gmaps("Trattoria Mario Firenze"),
        link: "/food", linkLabel: "Food guide ↗",
      },
      {
        time: "1:00pm", kind: "activity",
        title: "Duomo complex — bell-tower climb, cathedral & crypt",
        titleZh: "大教堂建筑群 — 登钟楼、主教座堂与地下墓室",
        detail: "The afternoon's centrepiece (~1–3pm): climbed Giotto's bell tower first, then inside the cathedral, finishing in the Santa Reparata crypt beneath it. The Brunelleschi/Giotto Pass covers all of it.",
        detailZh: "下午的重头戏（约 1–3 点）：先登乔托钟楼，再进主教座堂，最后在其下方的圣雷帕拉塔地下墓室结束。布鲁内莱斯基/乔托通票即可全部涵盖。",
        status: "confirmed", lat: 43.773102, lng: 11.256574, maps: gmaps("Duomo Firenze"), indoor: true,
      },
      {
        time: "4:00pm", kind: "activity",
        title: "Galleria dell'Accademia (David)",
        titleZh: "学院美术馆（大卫像）",
        detail: "Two minutes from the flat — Michelangelo's David. Cool, compact and unforgettable.",
        detailZh: "距公寓两分钟——米开朗基罗《大卫》。凉爽、紧凑、难忘。",
        status: "confirmed", lat: 43.776917, lng: 11.258758, maps: gmaps("Galleria dell'Accademia Firenze"), indoor: true,
      },
      {
        time: "5:00pm", kind: "activity",
        title: "Bargello sculpture museum",
        titleZh: "巴杰罗雕塑博物馆",
        detail: "Italy's great sculpture museum — Donatello's bronze David, Michelangelo, Cellini. Calm and cool late in the day.",
        detailZh: "意大利顶级雕塑博物馆——多纳泰罗的青铜《大卫》、米开朗基罗、切利尼。傍晚时分安静又凉爽。",
        status: "confirmed", lat: 43.770379, lng: 11.258262, maps: gmaps("Museo Nazionale del Bargello Firenze"), indoor: true,
      },
      {
        time: "6:00pm", kind: "drinks",
        title: "🍨 Affogato at Vivoli",
        titleZh: "🍨 Vivoli 的 affogato",
        detail: "Florence's historic gelateria (since 1930) — a scoop of gelato drowned in hot espresso, in the little courtyard just east of the Bargello.",
        detailZh: "佛罗伦萨最具历史的冰淇淋店（1930 年至今）——一勺冰淇淋淋上热浓缩咖啡，就在巴杰罗以东的小院里。",
        status: "confirmed", lat: 43.77003, lng: 11.260204, maps: gmaps("Vivoli Firenze"),
        link: "/food", linkLabel: "Food guide ↗",
      },
      {
        time: "7:15pm", kind: "activity",
        title: "🌇 Sunset — Piazzale Michelangelo",
        titleZh: "🌇 日落 — 米开朗基罗广场",
        detail: "Across the river and up to the panoramic terrace over the whole city — the classic Florence sunset. A short taxi from the centre, or the uphill walk.",
        detailZh: "过河并登上俯瞰全城的全景平台——经典的佛罗伦萨日落。从市中心打短途出租，或上坡步行。",
        status: "confirmed", lat: 43.762828, lng: 11.264993, maps: gmaps("Piazzale Michelangelo Firenze"),
      },
      {
        time: "9:00pm", kind: "dinner",
        title: "Dinner",
        titleZh: "晚餐",
        detail: "Wind down after the sunset — an Oltrarno trattoria on the way back down, or back over the river near the flat. See the food guide.",
        detailZh: "日落后收尾——下山途中的南岸小馆，或过河回到公寓附近。详见美食指南。",
        status: "todo", lat: 43.766564, lng: 11.246822, maps: gmaps("Osteria Santo Spirito Firenze"),
        link: "/food", linkLabel: "Food & Michelin ↗",
      },
    ],
  },
  {
    id: "sun",
    label: "Day 2",
    date: "Sun 6 Sep",
    dayLabel: "Florence · Day 2 (main)",
    dayLabelZh: "佛罗伦萨 · 第2天（重点）",
    title: "Everything else — Uffizi, the Oltrarno & the group lunch",
    titleZh: "其余全部 — 乌菲兹、南岸与团体午餐",
    summary:
      "The second main day mops up everything not covered on Saturday. Start together at 11:30 in Piazza della Signoria, then split for lunch: Richard & Tessie with Bryan & Tassie at Frescobaldi on the square, while Peter & Hope grab a schiacciata at SchiacciaMatta and then explore as much as they like among Mercato Centrale, the Medici Chapels and Santa Croce. Everyone regroups at the Uffizi around 3pm, then crosses the Ponte Vecchio once into the Oltrarno for Pitti, Boboli, a Ponte-Vecchio sunset and dinner.",
    summaryZh:
      "第二个重点日把周六没走的全部补齐。11:30 全员在领主广场集合，然后分头午餐：Richard 与 Tessie 和 Bryan、Tassie 在广场边的 Frescobaldi，Peter 与 Hope 在 SchiacciaMatta 吃 schiacciata，随后在中央市场、美第奇礼拜堂与圣十字圣殿之间自由探索（想去几处都行）。约 3pm 全员在乌菲兹会合，再过一次老桥进入南岸，游皮蒂宫、波波里花园、老桥日落并晚餐。",
    accom: florenceStay,
    items: [
      {
        time: "11:30am", kind: "activity",
        title: "Everyone — Medici Chapels & San Lorenzo",
        titleZh: "全员 — 美第奇礼拜堂与圣洛伦佐",
        detail: "Start the day together 5 min from the flat — Michelangelo's marble Medici tombs and the Medici parish church. Cool, indoor and rarely mobbed first thing.",
        detailZh: "全员从公寓步行 5 分钟开启一天——米开朗基罗的美第奇大理石陵墓与美第奇家族教堂。一早前往凉爽、室内、少人潮。",
        status: "todo", lat: 43.775022, lng: 11.253374, maps: gmaps("Cappelle Medicee Firenze"), indoor: true,
      },
      {
        time: "12:15pm", kind: "activity",
        title: "Everyone — Mercato Centrale (food hall)",
        titleZh: "全员 — 中央市场（美食广场）",
        detail: "Two minutes on from the Medici Chapels — the 19th-c. iron market hall: ground-floor stalls and a buzzing air-conditioned food court upstairs. Everyone does this together before the split.",
        detailZh: "从美第奇礼拜堂步行两分钟——19 世纪铁架市场大厅：一层是食材摊，楼上是热闹、有空调的美食广场。分头行动前全员一起。",
        status: "todo", lat: 43.776585, lng: 11.253209, maps: gmaps("Mercato Centrale Firenze"), indoor: true,
      },
      {
        time: "1:00pm", kind: "free",
        title: "↔️ SPLIT — two groups, regroup at the Uffizi ~3pm",
        titleZh: "↔️ 分头行动 — 两组，约 3pm 乌菲兹会合",
        detail:
          "After the market, the group splits. Bryan & Tassie are in Florence, so lunch is with them: Richard & Tessie take the sit-down table at Frescobaldi. Peter & Hope grab a schiacciata, then explore however much they like among the options below. Both tracks regroup at the Uffizi around 3pm.",
        detailZh:
          "逛完市场后分头行动。Bryan 与 Tassie 也在佛罗伦萨，午餐与他们一起：Richard 与 Tessie 在 Frescobaldi 正式用餐。Peter 与 Hope 先吃 schiacciata，然后在下列选项中随意探索。两组约 3pm 在乌菲兹会合。",
        status: "todo",
      },
      {
        time: "1:00pm", kind: "lunch",
        title: "🍷 Richard, Tessie + Bryan & Tassie — lunch at Frescobaldi",
        titleZh: "🍷 Richard、Tessie + Bryan 与 Tassie — Frescobaldi 午餐",
        detail:
          "Table for 4 on Piazza della Signoria — the Frescobaldi wine family's flagship, polished Tuscan cooking and their own estate wines. Air-conditioned, open daily. ~€40–70pp. BOOK THIS — a Sunday table for 4 in the centre won't walk in. ~1½–2 hrs, then a 2-min stroll to the Uffizi.",
        detailZh:
          "领主广场上的 4 人餐桌——Frescobaldi 葡萄酒世家的旗舰店，精致托斯卡纳菜配自家酒庄葡萄酒。有空调，每日营业。人均约 €40–70。请务必预订——市中心周日的 4 人桌无法直接走入。约 1.5–2 小时，之后步行 2 分钟到乌菲兹。",
        status: "todo", lat: 43.769976, lng: 11.256449, maps: gmaps("Frescobaldi Firenze Piazza Signoria"), offRoute: true,
        link: "/food", linkLabel: "Food guide ↗",
      },
      {
        time: "1:00pm", kind: "lunch",
        title: "🥪 Peter & Hope — schiacciata at SchiacciaMatta",
        titleZh: "🥪 Peter 与 Hope — SchiacciaMatta 的 schiacciata",
        detail: "A cracking schiacciata sandwich spot east of the centre — fresh-baked flatbread stuffed to order with Tuscan cured meats and cheeses. Grab it to go, then pick from the options below.",
        detailZh: "市中心以东一家很棒的 schiacciata 三明治店——现烤薄饼、按需夹入托斯卡纳腌肉与奶酪。外带后，从下面的选项中自由选择。",
        status: "todo", lat: 43.7714394, lng: 11.2673437, maps: gmaps("SchiacciaMatta Firenze"), offRoute: true,
        link: "/food", linkLabel: "Food guide ↗",
      },
      {
        time: "1:30pm", kind: "free",
        title: "🧭 Peter & Hope — explore either / both, then head to the Uffizi",
        titleZh: "🧭 Peter 与 Hope — 任选或都走，之后前往乌菲兹",
        detail:
          "Free time — do as much or as little as you fancy. Pick from the stops below (in any order) and aim to reach the Uffizi by ~3pm to rejoin the others.",
        detailZh:
          "自由时间——想走多少都行。从下面的选项中任选（顺序随意），约 3pm 抵达乌菲兹与大家会合。",
        status: "todo",
      },
      {
        time: "option", kind: "activity",
        title: "  ① Piazza della Signoria & Palazzo Vecchio",
        titleZh: "  ① 领主广场与旧宫",
        detail: "Florence's open-air sculpture gallery: the Loggia dei Lanzi, a David copy and the fortress town hall. The square is free; the Palazzo Vecchio interior is ticketed. Right by the Uffizi for the regroup.",
        detailZh: "佛罗伦萨的露天雕塑长廊：兰齐敞廊、一尊《大卫》复制品与堡垒般的市政厅。广场免费；旧宫内部需购票。紧邻乌菲兹便于会合。",
        status: "todo", lat: 43.769574, lng: 11.255864, maps: gmaps("Piazza della Signoria Firenze"), offRoute: true,
      },
      {
        time: "option", kind: "activity",
        title: "  ② Basilica di Santa Croce",
        titleZh: "  ② 圣十字圣殿",
        detail: "Michelangelo, Galileo & Machiavelli are buried here — soaring, cool interior. Opens 2:00pm on Sundays, €10. Closest to SchiacciaMatta.",
        detailZh: "米开朗基罗、伽利略与马基雅维利长眠于此——高敞凉爽的内部。周日 14:00 开门，门票 €10。距 SchiacciaMatta 最近。",
        status: "todo", lat: 43.768365, lng: 11.26302, maps: gmaps("Basilica di Santa Croce Firenze"), indoor: true, offRoute: true,
      },
      {
        time: "3:00pm", kind: "activity",
        title: "Uffizi Gallery (everyone regroups)",
        titleZh: "乌菲兹美术馆（全员会合）",
        detail: "The whole group meets here — the world-class gallery you saved from Saturday: Botticelli's Birth of Venus & Primavera, Leonardo, Raphael, Caravaggio. Air-conditioned; pre-book a timed entry. ~2 hrs, and it sits right by the river for the crossing.",
        detailZh: "全员在此会合——从周六留到今天的世界级美术馆：波提切利《维纳斯的诞生》《春》、达·芬奇、拉斐尔、卡拉瓦乔。有空调；请预约定时票。约 2 小时，且紧邻河边便于过桥。",
        status: "todo", lat: 43.768313, lng: 11.255801, maps: gmaps("Uffizi Firenze"), indoor: true,
      },
      {
        time: "4:45pm", kind: "activity",
        title: "Ponte Vecchio — the one river-crossing",
        titleZh: "老桥 — 当天唯一一次过河",
        detail: "Straight out of the Uffizi onto the goldsmiths' bridge as the light softens — Florence's most photographed spot. Your single crossing of the day; everything from here stays south and keeps heading west.",
        detailZh: "出乌菲兹即上金匠云集的老桥，光线正柔——佛罗伦萨最上镜之处。今天唯一一次过河；之后都留在南岸并继续向西。",
        status: "todo", lat: 43.768025, lng: 11.253158, maps: gmaps("Ponte Vecchio Firenze"),
      },
      {
        time: "5:15pm", kind: "activity",
        title: "Palazzo Pitti (galleries) — cool indoors",
        titleZh: "皮蒂宫（展馆）— 室内避暑",
        detail: "Just across the bridge — the vast Medici palace: the Palatine Gallery's picture-crammed rooms and royal apartments, all air-conditioned.",
        detailZh: "过桥即到——宏大的美第奇宫殿：帕拉蒂纳美术馆挂满画作的厅室与皇家寓所，全程有空调。",
        status: "todo", lat: 43.765281, lng: 11.250257, maps: gmaps("Palazzo Pitti Firenze"), indoor: true,
      },
      {
        time: "6:15pm", kind: "activity",
        title: "Boboli Gardens (early evening)",
        titleZh: "波波里花园（傍晚）",
        detail: "Right behind Pitti — sculpted terraces, the amphitheatre and the Egyptian obelisk as the day cools. Same PassePartout ticket as Pitti + Uffizi. (Check the seasonal closing time.)",
        detailZh: "就在皮蒂宫后方——雕塑台地、圆形剧场与埃及方尖碑，正值天气转凉。与皮蒂宫、乌菲兹同属 PassePartout 联票。（请留意季节性闭园时间。）",
        status: "todo", lat: 43.763278, lng: 11.249899, maps: gmaps("Giardino di Boboli Firenze"),
      },
      {
        time: "7:45pm", kind: "activity",
        title: "🌇 Sunset over the Ponte Vecchio — Borgo San Jacopo",
        titleZh: "🌇 老桥日落 — Borgo San Jacopo",
        detail: "A Florence friend's tip: walk east along Borgo San Jacopo on the Oltrarno bank to the little riverside terraces that look straight at the Ponte Vecchio as the sun drops behind it — a quieter, more local alternative to the Piazzale. On the way to dinner.",
        detailZh: "佛罗伦萨朋友的推荐：沿南岸的 Borgo San Jacopo 向东走到临河的小平台，正对着老桥，看夕阳在其后落下——比米开朗基罗广场更清静、更本地的选择。顺路前往晚餐。",
        status: "todo", lat: 43.767897, lng: 11.251261, maps: "https://maps.app.goo.gl/sVbctFUqs9aJ8cuh7",
      },
      {
        time: "8:30pm", kind: "dinner",
        title: "Dinner — Oltrarno (Santo Spirito) or the Michelin night",
        titleZh: "晚餐 — 南岸（圣灵广场）或米其林之夜",
        detail: "A short walk west to Piazza Santo Spirito (truffle gnocchi) — you finish the day right where dinner is. Or make it the big Michelin table if you saved it (Gucci Osteria / Santa Elisabetta). Book ahead — see the food guide.",
        detailZh: "向西步行片刻到圣灵广场（松露土豆团）——正好在晚餐地点收尾。或安排为米其林大餐（Gucci Osteria / Santa Elisabetta）。请提前预订——详见美食指南。",
        status: "todo", lat: 43.766564, lng: 11.246822, maps: gmaps("Osteria Santo Spirito Firenze"),
        link: "/food", linkLabel: "Food & Michelin ↗",
      },
    ],
  },
  {
    id: "mon",
    label: "Day 3",
    date: "Mon 7 Sep",
    dayLabel: "Florence · Day 3 (work day)",
    dayLabelZh: "佛罗伦萨 · 第3天（工作日）",
    title: "Work from the flat · Peter & Hope explore (indoor, 36°C) · evening flight",
    titleZh: "在公寓工作 · Peter 与 Hope 出游（室内，36°C）· 傍晚航班",
    summary:
      "Richard & Tessie work from the San Marco Airbnb. It's forecast 36°C, so the picks for Uncle Peter & Auntie Hope are INDOOR / air-conditioned and CLOSE to the apartment — no long walks in the heat. Everyone leaves for Pisa airport late afternoon for the 21:55 flight home.",
    summaryZh:
      "Richard 与 Tessie 在圣马可的 Airbnb 工作。预报 36°C，因此为 Peter 叔叔与 Hope 阿姨挑选的都是室内/有空调且靠近公寓的去处——不必在高温中长途步行。傍晚一同前往比萨机场，赶 21:55 回程航班。",
    accom: florenceStay,
    items: [
      {
        time: "9:00am", kind: "free",
        title: "💻 Richard & Tessie — work from the Airbnb",
        titleZh: "💻 Richard 与 Tessie — 在 Airbnb 工作",
        detail: "Work-from-home day at the Airbnb. Good wifi base; cafés nearby for a change of scene. Peter & Hope do the light indoor loop below.",
        detailZh: "在 Airbnb 居家工作。网络稳定；附近有咖啡馆可换换环境。Peter 与 Hope 走下面的轻松室内路线。",
        status: "todo", indoor: true,
      },
      {
        time: "9:30am", kind: "activity",
        title: "Peter & Hope — Palazzo Medici Riccardi (5 min walk)",
        titleZh: "Peter 与 Hope — 美第奇-里卡尔迪宫（步行 5 分钟）",
        detail: "The first Medici palace, 5 min from the flat — the dazzling Chapel of the Magi frescoes and the Mirror Gallery. Cool and indoor. Cost: €15 full / €10 reduced (18–25); under-18 free (Via Cavour 3, closed Wed).",
        detailZh: "第一座美第奇宫殿，距公寓 5 分钟——绚烂的三王礼拜堂壁画与镜厅。凉爽室内。票价：全票 €15 / 优惠 €10（18–25 岁）；18 岁以下免费（Via Cavour 3，周三闭馆）。",
        status: "todo", lat: 43.775673, lng: 11.255545, maps: gmaps("Palazzo Medici Riccardi Firenze"), indoor: true,
      },
      {
        time: "11:00am", kind: "activity",
        title: "Peter & Hope — Piazza della Signoria & Palazzo Vecchio",
        titleZh: "Peter 与 Hope — 领主广场与旧宫",
        detail: "Walk down to the civic heart — the open-air Loggia dei Lanzi sculptures and the fortress town hall. Cost: the square & Loggia are FREE; Palazzo Vecchio interior €18 (or €20 with the Arnolfo Tower), under-18 free.",
        detailZh: "步行到市政中心——露天的兰齐敞廊雕塑与堡垒般的市政厅。票价：广场与敞廊免费；旧宫内部 €18（含阿尔诺弗塔 €20），18 岁以下免费。",
        status: "todo", lat: 43.769574, lng: 11.255864, maps: gmaps("Piazza della Signoria Firenze"),
      },
      {
        time: "1:00pm", kind: "lunch",
        title: "Peter & Hope — lunch at SchiacciaMatta",
        titleZh: "Peter 与 Hope — SchiacciaMatta 午餐",
        detail: "The schiacciata sandwich spot east of the centre — fresh flatbread stuffed to order. Cost: ≈ €7–9 per sandwich (cash/card). A few minutes from Santa Croce.",
        detailZh: "市中心以东的 schiacciata 三明治店——现烤薄饼按需夹料。费用：每份约 €7–9（现金/刷卡）。距圣十字圣殿几分钟。",
        status: "todo", lat: 43.7714394, lng: 11.2673437, maps: gmaps("SchiacciaMatta Firenze"), indoor: true,
        link: "/food", linkLabel: "Food guide ↗",
      },
      {
        time: "2:00pm", kind: "activity",
        title: "Peter & Hope — Basilica di Santa Croce",
        titleZh: "Peter 与 Hope — 圣十字圣殿",
        detail: "Michelangelo, Galileo & Machiavelli are buried here — soaring, cool interior and Giotto frescoes. Cost: €10 full / €8 reduced; under-11 free. A short walk from SchiacciaMatta, then back to the flat to pack.",
        detailZh: "米开朗基罗、伽利略与马基雅维利长眠于此——高敞凉爽的内部与乔托壁画。票价：全票 €10 / 优惠 €8；11 岁以下免费。距 SchiacciaMatta 很近，之后回公寓收拾行李。",
        status: "todo", lat: 43.768365, lng: 11.26302, maps: gmaps("Basilica di Santa Croce Firenze"), indoor: true,
      },
      {
        time: "5:15pm", kind: "transport",
        title: "Leave the apartment → walk to Firenze S.M.N.",
        titleZh: "离开公寓 → 步行至佛罗伦萨新圣母站",
        detail:
          "Wrap up work, grab bags and leave the Airbnb by ~5:15pm. Firenze Santa Maria Novella station is ~12 min on foot (or a 5-min taxi). Target: be airside at Pisa ~1.5 hrs before the 21:55 flight = ~8:25pm.",
        detailZh:
          "结束工作、拿好行李，约 17:15 前离开 Airbnb。到佛罗伦萨新圣母站步行约 12 分钟（或打车 5 分钟）。目标：在 21:55 航班前约 1.5 小时（约 20:25）进入比萨候机区。",
        status: "todo", lat: 43.777572, lng: 11.247418, maps: gmaps("Firenze Santa Maria Novella station"),
      },
      {
        time: "5:45pm", kind: "transport",
        title: "Train Firenze S.M.N. → Pisa Centrale (~1 hr)",
        titleZh: "火车 佛罗伦萨新圣母站 → 比萨中央站（约 1 小时）",
        detail:
          "Catch the ~5:45–6:00pm regional train (~50–80 min, ~€9–10, 2–3 per hour). Aim to be on one no later than ~6:15pm to keep the 1.5-hr airport buffer. Buy at the machine/app and validate paper tickets.",
        detailZh:
          "乘约 17:45–18:00 的区域列车（约 50–80 分钟，约 €9–10，每小时 2–3 班）。最晚约 18:15 上车，以保留 1.5 小时的机场缓冲。自助机/app 购票，纸质票记得打票。",
        status: "todo", lat: 43.708457, lng: 10.398344, maps: gmaps("Pisa Centrale railway station"),
      },
      {
        time: "7:00pm", kind: "transport",
        title: "PisaMover → Pisa Airport (PSA) · airside by ~8:25pm",
        titleZh: "PisaMover → 比萨机场（PSA）· 约 20:25 进入候机区",
        detail:
          "At Pisa Centrale hop on the PisaMover automated shuttle to the airport (~5 min, every ~5–8 min, ~€5). That lands you at PSA ~7:15pm — comfortably ~1.5 hrs before the 21:55 flight. Ryanair closes the gate 30 min before; cabin bags only, so straight through security. (A direct taxi/car Florence→Pisa airport is ~1.5 hr if you prefer door-to-door — leave by ~6:15pm.)",
        detailZh:
          "在比萨中央站换乘 PisaMover 自动摆渡到机场（约 5 分钟，每 5–8 分钟一班，约 €5），约 19:15 抵达 PSA——从容地在 21:55 航班前约 1.5 小时。瑞安起飞前 30 分钟关闭登机口；仅手提行李，直接过安检。（若想门到门，佛罗伦萨→比萨机场直接打车/开车约 1.5 小时——约 18:15 出发。）",
        status: "todo", lat: 43.6839, lng: 10.3927, maps: gmaps("Pisa Airport"),
      },
      {
        time: "21:55 → 23:15", kind: "transport",
        title: "Flight Pisa → London Stansted (FR587)",
        titleZh: "航班 比萨 → 伦敦斯坦斯特德 (FR587)",
        detail: "Ryanair home, PNR ••••••. Depart Pisa 21:55, land Stansted 23:15.",
        detailZh: "瑞安航空回程，PNR ••••••。比萨 21:55 起飞，23:15 抵达斯坦斯特德。",
        status: "confirmed", lat: 43.6839, lng: 10.3927, maps: gmaps("Pisa Airport"),
        link: "/tickets", linkLabel: "Flight details ↗",
      },
    ],
  },
];

// Day colours (match the Istanbul palette: teal / burnt-orange / violet / gold).
export const DAY_COLORS = ["#1b7a72", "#c1440e", "#6a4c93", "#9a7d0a"];

// ── Live music / performances during the trip window (researched & verified) ──
// Dates are 12+ months out, so specifics are provisional — every entry links to
// the official source to reconfirm nearer the time. NOT fabricated: each is from
// the venue's own published 2026 calendar as of sourcing.
export interface MusicEvent {
  id: string;
  day: "fri" | "sat" | "sun";
  date: string;
  time: string;
  title: string;
  titleZh: string;
  venue: string;
  venueZh: string;
  blurb: string;
  blurbZh: string;
  genre: "classical" | "opera" | "festival";
  fits: boolean; // does it fit the Sat/Sun window when they're free?
  lat: number;
  lng: number;
  maps: string;
  link: string;
  linkLabel: string;
  linkLabelZh: string;
}

export const musicEvents: MusicEvent[] = [
  {
    id: "odcf-sun",
    day: "sun",
    date: "Sun 6 Sep 2026",
    time: "18:00",
    title: "Vivaldi's Four Seasons, Air & A Little Night Music",
    titleZh: "维瓦尔第《四季》、《G弦上的咏叹调》与《小夜曲》",
    venue: "Orchestra da Camera Fiorentina · Auditorium Santo Stefano al Ponte",
    venueZh: "佛罗伦萨室内乐团 · 圣斯特凡诺教堂音乐厅",
    blurb:
      "A candlelit chamber concert of Vivaldi's Four Seasons plus Bach's Air and Mozart's Eine kleine Nachtmusik, in a deconsecrated church right beside the Ponte Vecchio — a perfect, atmospheric Sunday-evening pick 5 min from the David loop. ~1 hr, no interval. Smart-casual.",
    blurbZh:
      "在紧邻老桥的一座已退圣的教堂里，烛光中的室内乐音乐会：维瓦尔第《四季》、巴赫《咏叹调》与莫扎特《小夜曲》——氛围绝佳，是周日傍晚的完美之选，距《大卫》一线仅 5 分钟。约 1 小时，无中场。着装休闲得体即可。",
    genre: "classical", fits: true,
    lat: 43.768719, lng: 11.254096, maps: gmaps("Auditorium Santo Stefano al Ponte Firenze"),
    link: "https://florenceconcerts.it/", linkLabel: "Tickets & dates ↗", linkLabelZh: "购票与日期 ↗",
  },
  {
    id: "decibel-sat",
    day: "sat",
    date: "Sat 5 Sep 2026",
    time: "from ~14:00",
    title: "Decibel Open Air — electronic festival",
    titleZh: "Decibel Open Air 电子音乐节",
    venue: "Parco delle Cascine (big open-air festival, 18+)",
    venueZh: "卡希内公园（大型露天音乐节，18+）",
    blurb:
      "Florence's biggest electronic/dance festival runs Sat 5–Sun 6 Sep at the Cascine park. A completely different vibe to the classical scene — techno & Italian rap headliners (past editions: Benny Benassi, Capo Plaza). Only if you fancy a big party; 18+ and ticketed.",
    blurbZh:
      "佛罗伦萨最大的电子/舞曲音乐节，9 月 5–6 日在卡希内公园举行。与古典乐完全不同的氛围——Techno 与意大利说唱压轴（往届：Benny Benassi、Capo Plaza）。想热闹派对再考虑；18+、需购票。",
    genre: "festival", fits: true,
    lat: 43.780, lng: 11.226, maps: gmaps("Parco delle Cascine Firenze"),
    link: "https://www.songkick.com/festivals/1549929-decibel-open-air", linkLabel: "Lineup & tickets ↗", linkLabelZh: "阵容与购票 ↗",
  },
  {
    id: "opera-lirica-fri",
    day: "fri",
    date: "Fri 4 Sep 2026",
    time: "18:00",
    title: "Opera Lirica — arias & duets (you'll miss this one)",
    titleZh: "歌剧咏叹调之夜（这场赶不上）",
    venue: "Zeffirelli Museum, Piazza San Firenze",
    venueZh: "泽菲雷利博物馆，圣菲伦泽广场",
    blurb:
      "There's an opera-arias evening on Fri 4 Sep at 18:00 — but your flight only lands in Pisa at 23:45, so this one isn't reachable. Noted for completeness; the Sunday chamber concert is the one that fits.",
    blurbZh:
      "9 月 4 日（周五）18:00 有一场歌剧咏叹调之夜——但你们的航班 23:45 才落地比萨，赶不上。此处仅作完整记录；真正合适的是周日的室内乐音乐会。",
    genre: "opera", fits: false,
    lat: 43.769668, lng: 11.257814, maps: gmaps("Museo Zeffirelli Firenze"),
    link: "https://florenceconcerts.it/", linkLabel: "Details ↗", linkLabelZh: "详情 ↗",
  },
];
