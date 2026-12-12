import type { Lang } from "./types";

// UI chrome strings (buttons, headings, labels) that live in components.
// Data content (spot blurbs, food, itinerary, FAQs) is translated in lib/i18n/content.ts.

type Dict = Record<string, { en: string; zh: string }>;

const dict: Dict = {
  // ── Nav / tabs ──
  "nav.brand": { en: "together", zh: "同游" },
  "tab.istanbul": { en: "Istanbul", zh: "伊斯坦布尔" },
  "tab.cappadocia": { en: "Cappadocia", zh: "卡帕多奇亚" },
  "tab.plan": { en: "Plan & logistics", zh: "行程与交通" },
  "lang.toggle": { en: "中文", zh: "EN" },
  "lang.label": { en: "Language", zh: "语言" },

  // ── Hero ──
  "hero.eyebrow": {
    en: "6 days · İstanbul & Kapadokya · dates TBD",
    zh: "6 天 · 伊斯坦布尔和卡帕多奇亚 · 日期待定",
  },
  "hero.title1": { en: "Türkiye", zh: "土耳其" },
  "hero.title2": { en: "together", zh: "同游" },
  "hero.intro.pre": { en: "Ideas for six days with ", zh: "与 " },
  "hero.intro.and": { en: " & ", zh: "、" },
  "hero.intro.mid": { en: " ", zh: " 一起的六天行程构想 " },
  "hero.intro.body": {
    en: "The great mosques, bazaars and a hammam in Istanbul; sunrise balloons, fairy chimneys and underground cities in Cappadocia. Browse the ideas, then we'll lock in the plan.",
    zh: "伊斯坦布尔的宏伟清真寺、集市与土耳其浴；卡帕多奇亚的日出热气球、精灵烟囱与地下城。先浏览这些构想，然后我们再敲定计划。",
  },
  "hero.cta.explore": { en: "Explore the ideas →", zh: "浏览构想 →" },
  "hero.cta.plan": { en: "See a 6-day plan", zh: "查看 6 天计划" },
  "hero.stat.istanbul": { en: "🕌 Istanbul · 3 days", zh: "🕌 伊斯坦布尔 · 3 天" },
  "hero.stat.cappadocia": { en: "🎈 Cappadocia · 3 days", zh: "🎈 卡帕多奇亚 · 3 天" },
  "hero.stat.hop": { en: "✈️ Domestic hop ~1h20", zh: "✈️ 国内航班约 1 小时 20 分" },

  // ── Section bands ──
  "band.istanbul": { en: "Istanbul · the imperial city", zh: "伊斯坦布尔 · 帝国之城" },
  "band.cappadocia": {
    en: "Cappadocia · the land of fairy chimneys",
    zh: "卡帕多奇亚 · 精灵烟囱之乡",
  },
  "band.plan": { en: "Plan the six days", zh: "规划这六天" },

  // ── Istanbul sections ──
  "sec.ist.map.eyebrow": { en: "Mosques & historic sites", zh: "清真寺与历史古迹" },
  "sec.ist.map.title": { en: "The map of Istanbul", zh: "伊斯坦布尔地图" },
  "sec.ist.map.intro": {
    en: "Every must-see on one map — the great mosques, the palaces and cisterns, the bazaars, and the hammams. Click a pin or a card and they move together; save favourites with a ★ and tick off what you've seen.",
    zh: "所有必看景点尽在一张地图上——宏伟的清真寺、宫殿与地下水宫、集市和土耳其浴。点击图钉或卡片，二者会联动；用 ★ 收藏，并勾选你已看过的地方。",
  },
  "sec.ist.hammam.eyebrow": { en: "Turkish baths", zh: "土耳其浴" },
  "sec.ist.hammam.title": { en: "Where to have a hammam", zh: "哪里体验土耳其浴" },
  "sec.ist.hammam.intro": {
    en: "The historic bathhouse is a Tessie must-do. These are the four best options, from tourist-friendly classics to full-luxury — all mapped above under the ♨️ filter.",
    zh: "历史悠久的浴场是 Tessie 的必体验项目。这是四个最佳选择，从适合游客的经典浴场到全套奢华体验——全部标注在上方地图的 ♨️ 筛选项中。",
  },
  "sec.ist.food.eyebrow": { en: "Where to eat & sip", zh: "吃喝去处" },
  "sec.ist.food.title": { en: "Istanbul food guide", zh: "伊斯坦布尔美食指南" },
  "sec.ist.food.intro": {
    en: "Clean, modern, quality spots — landmark rooftops, proper meyhane nights, Ottoman-palace cuisine, the best baklava. No dodgy street stalls. See them all on the map, then filter by what you're in the mood for.",
    zh: "干净、现代、高品质的去处——地标级屋顶餐厅、地道的 meyhane 酒馆之夜、奥斯曼宫廷菜、最好的巴克拉瓦。没有不靠谱的街边摊。先在地图上查看，再按当下心情筛选。",
  },

  // ── Cappadocia sections ──
  "sec.cap.map.eyebrow": {
    en: "Balloons, valleys & underground cities",
    zh: "热气球、山谷与地下城",
  },
  "sec.cap.map.title": { en: "The map of Cappadocia", zh: "卡帕多奇亚地图" },
  "sec.cap.map.intro": {
    en: "Sunrise balloon viewpoints AND ride operators, the fairy-chimney valleys, the underground cities, and where to ride horses. Filter with the chips; click a pin or card to sync them.",
    zh: "日出热气球观景点以及乘坐运营商、精灵烟囱山谷、地下城，还有骑马去处。用标签筛选；点击图钉或卡片即可联动。",
  },
  "sec.cap.balloon.eyebrow": { en: "The bucket-list morning", zh: "此生必体验的清晨" },
  "sec.cap.balloon.title": { en: "Hot-air balloons", zh: "热气球" },
  "sec.cap.balloon.intro": {
    en: "Two ways to enjoy them — watch from a viewpoint at sunrise, or ride one yourself. Either way, the balloon morning is weather-dependent, so build in a buffer.",
    zh: "两种享受方式——在观景点看日出热气球，或亲自乘坐一次。无论哪种，热气球清晨都取决于天气，所以要预留缓冲时间。",
  },
  "sec.cap.food.eyebrow": { en: "Cave restaurants & terraces", zh: "洞穴餐厅与露台" },
  "sec.cap.food.title": { en: "Cappadocia food guide", zh: "卡帕多奇亚美食指南" },
  "sec.cap.food.intro": {
    en: "Cave restaurants, valley-view terraces and testi (pottery) kebab — same quality bar as Istanbul. See them on the map, and book the special dinners ahead; they're small.",
    zh: "洞穴餐厅、山谷景观露台和 testi（陶罐）烤肉——品质标准与伊斯坦布尔一致。在地图上查看，并提前预订特色晚餐；这些餐厅规模都不大。",
  },

  // ── Plan sections ──
  "sec.plan.itin.eyebrow": { en: "A proposed shape", zh: "行程草案" },
  "sec.plan.itin.title": { en: "6-day itinerary ideas", zh: "6 天行程构想" },
  "sec.plan.itin.intro": {
    en: "A draft day-by-day for the trip, plus a few ways to split the time. Nothing is booked — this is here to react to and refine.",
    zh: "逐日行程草稿，以及几种时间分配方案。尚未预订任何东西——这只是供参考和完善的初稿。",
  },
  "sec.plan.travel.eyebrow": { en: "Getting there & around", zh: "如何抵达与出行" },
  "sec.plan.travel.title": { en: "Flights & transfers", zh: "航班与接送" },
  "sec.plan.travel.intro": {
    en: "The flights in, the crucial Istanbul→Cappadocia domestic hop, and how to get around once you land. Airport links included.",
    zh: "抵达的航班、关键的伊斯坦布尔→卡帕多奇亚国内短途航班，以及落地后如何出行。含机场链接。",
  },
  "sec.plan.ess.eyebrow": { en: "Before you go", zh: "出发前" },
  "sec.plan.ess.title": { en: "Good to know & packing", zh: "实用须知与行李清单" },
  "sec.plan.ess.intro": {
    en: "Money, tipping, transport, mosque etiquette, plugs, a little Turkish — and a packing list that saves as you tick (including modest mosque clothes and a warm layer for the balloon).",
    zh: "货币、小费、交通、清真寺礼仪、插座、一点土耳其语——还有一份可勾选保存的行李清单（包括进清真寺的得体衣物和乘热气球的保暖衣物）。",
  },

  // ── Hammam note ──
  "hammam.note": {
    en: "Full details and locations are on the",
    zh: "完整信息和位置见上方的",
  },
  "hammam.note.map": { en: "Mosques & historic sites", zh: "清真寺与历史古迹" },
  "hammam.note.after": {
    en: "map above — pick the ♨️ filter.",
    zh: "地图——选择 ♨️ 筛选项。",
  },
  "hammam.cemberlitas": { en: "(1584, classic & easy)", zh: "（1584 年，经典易上手）" },
  "hammam.cagaloglu": { en: "(1741, most ornate)", zh: "（1741 年，最华丽）" },
  "hammam.kilicali": {
    en: "(beautifully restored, best all-round)",
    zh: "（修复精美，综合最佳）",
  },
  "hammam.hurrem": {
    en: "(luxury, between the Blue Mosque & Hagia Sophia)",
    zh: "（奢华，位于蓝色清真寺与圣索菲亚之间）",
  },

  // ── Balloon note ──
  "balloon.watch.title": { en: "🌄 Watch from a viewpoint", zh: "🌄 在观景点观赏" },
  "balloon.watch.body": {
    en: "Free and magical — the Göreme panorama point, the Red/Rose Valley sunset point, or Uçhisar Castle. Many cave-hotel terraces have the same view with coffee in hand. Arrive ~30 min before sunrise.",
    zh: "免费又梦幻——格雷梅全景点、红谷/玫瑰谷日落点，或于奇萨尔城堡。许多洞穴酒店的露台也有同样的景观，还能手捧咖啡欣赏。请在日出前约 30 分钟到达。",
  },
  "balloon.ride.title": { en: "🎈 Ride one yourself", zh: "🎈 亲自乘坐一次" },
  "balloon.ride.body": {
    en: "Reputable operators: Butterfly Balloons, Royal Balloon, Voyager Balloons and Turkish Airlines / Kapadokya Balloons. Book ahead and take an early-in-your-stay slot. Flights are grounded for wind/weather, so leave a buffer morning — a cancellation is refunded or rebooked.",
    zh: "口碑良好的运营商：Butterfly Balloons、Royal Balloon、Voyager Balloons 以及土耳其航空 / Kapadokya Balloons。提前预订，并选在行程较早的时段。遇大风/恶劣天气会停飞，所以要预留一个缓冲清晨——取消可退款或改期。",
  },

  // ── Map explorer ──
  "map.loading": { en: "Loading the map…", zh: "地图加载中……" },
  "map.all": { en: "All", zh: "全部" },
  "map.favs": { en: "★ Favourites", zh: "★ 收藏" },
  "map.mylocation": { en: "📍 My location", zh: "📍 我的位置" },
  "map.empty": {
    en: "No spots match — try clearing the favourites filter.",
    zh: "没有匹配的地点——试试清除收藏筛选。",
  },
  "map.err.geo": {
    en: "Geolocation isn't available on this device.",
    zh: "此设备无法使用定位功能。",
  },
  "map.err.denied": {
    en: "Couldn't get your location (permission denied?).",
    zh: "无法获取你的位置（是否拒绝了权限？）。",
  },

  // ── Food guide ──
  "food.everything": { en: "Everything", zh: "全部" },
  "food.filter.auntiepicks": { en: "Auntie Hope's Picks", zh: "阿姨精选" },
  "food.map.legend": {
    en: "🍽️ Special occasion · 🍷 Modern & meyhane · 🥙 Casual & breakfast · 🍮 Sweets — tap a pin for the photo & Google Maps.",
    zh: "🍽️ 特别场合 · 🍷 现代与 meyhane 酒馆 · 🥙 休闲与早餐 · 🍮 甜点——点击图钉查看照片和谷歌地图。",
  },
  "food.link.maps": { en: "Maps ↗", zh: "地图 ↗" },
  "food.link.youtube": { en: "▶ YouTube", zh: "▶ YouTube" },
  "food.link.book": { en: "Book ↗", zh: "预订 ↗" },

  // ── Itinerary ──
  "itin.draft.label": { en: "Draft proposal", zh: "行程草案" },
  "itin.draft.body": {
    en: " — this is a suggested shape for the six days, not a booking. Play with it, tell me what to change, and we'll turn it into the real itinerary once flights & hotels are locked in.",
    zh: "——这是六天行程的建议框架，并非预订。随意调整，告诉我要改什么，等航班和酒店定下来后，我们就把它变成正式行程。",
  },
  "itin.nomap": { en: "A travel / rest day — no map needed. ✈️", zh: "旅途 / 休整日——无需地图。✈️" },
  "itin.openmaps": { en: "Open in Google Maps ↗", zh: "在谷歌地图中打开 ↗" },

  // ── Essentials ──
  "ess.faq.title": { en: "Good to know", zh: "实用须知" },
  "ess.packing.title": { en: "Packing list", zh: "行李清单" },
  "ess.packing.count": { en: "packed", zh: "已打包" },

  // ── Auntie Hope's Picks ──
  "auntie.title": { en: "Auntie Hope's Must-Try List", zh: "阿姨希望的必尝清单" },
  "auntie.subtitle": { en: "Hope's VIP Picks", zh: "阿姨精选" },
  "auntie.intro": {
    en: "The essential foods and drinks you absolutely can't miss in Istanbul — from street snacks to sweets. Check them off as you go!",
    zh: "在伊斯坦布尔绝对不能错过的美食和饮品——从街头小吃到甜品。边吃边打勾！",
  },
  "auntie.cat.street": { en: "Street Snacks", zh: "街头小吃" },
  "auntie.cat.mains": { en: "Main Dishes", zh: "正餐经典" },
  "auntie.cat.sweets": { en: "Sweets & Drinks", zh: "甜品饮品" },

  // ── Footer ──
  "footer.tagline": { en: "İyi yolculuklar — happy travels. 🇹🇷", zh: "İyi yolculuklar — 一路顺风。🇹🇷" },
  "footer.credit": {
    en: "For Tessie, Hope & Peter. Ideas today, itinerary soon.",
    zh: "献给 Tessie、Hope 和 Peter。今天是构想，行程即将成型。",
  },
};

export function t(lang: Lang, key: string): string {
  const entry = dict[key];
  if (!entry) return key;
  return entry[lang];
}
