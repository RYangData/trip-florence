// Chinese translations of all data content (spots, food, itinerary, essentials, travel).
// Keyed to match the English source in lib/spots.ts, lib/food.ts, lib/itinerary.ts,
// lib/essentials.ts, and components/Travel.tsx. Itinerary/FAQ/packing/travel arrays are
// matched by index or id — keep them aligned with the English source.

import type { Lang } from "./types";

// ─────────────────────────── SPOTS ───────────────────────────
export const zhSpots: Record<string, { name: string; blurb: string; tip?: string; note?: string }> = {
  bluemosque: { name: "蓝色清真寺（苏丹艾哈迈德清真寺）", blurb: "伊斯坦布尔的标志性皇家清真寺，拥有六座宣礼塔，内部铺设两万块蓝色伊兹尼克瓷砖。至今仍是正常使用的清真寺，免费入内。", tip: "请避开每天五次礼拜时间前往。需着装得体，入口处提供头巾。" },
  hagiasophia: { name: "圣索菲亚大教堂", blurb: "一座穹顶承载一千五百年历史——曾是拜占庭大教堂、奥斯曼清真寺，如今是清真寺兼博物馆。金色马赛克与恢弘的中殿令人叹为观止。", tip: "上层回廊（需购票）拥有最精美的马赛克与穹顶视角；建议一早前往避开排队。" },
  suleymaniye: { name: "苏莱曼尼耶清真寺", blurb: "锡南巍立于第三山丘之上的杰作——堪称最美的皇家清真寺，庭院宁静，金角湾景色一览无余。", tip: "清真寺后方的露台是俯瞰金角湾的静谧观景点，人少清幽。" },
  rustempasha: { name: "鲁斯坦帕夏清真寺", blurb: "隐藏在埃及香料市场喧嚣之上的小巧瑰宝——每一处表面都覆盖着全城最精美的伊兹尼克瓷砖。容易错过，内部却令人难忘。", tip: "入口是市场街巷旁一道没有标识的楼梯——抬头寻找那道瓷砖门廊。" },
  chora: { name: "卡里耶清真寺（科拉教堂）", blurb: "位于埃迪尔内卡皮区——拥有举世无双的拜占庭马赛克与壁画，遍布每一座拱顶。虽需绕道，却震撼人心。", tip: "可结合附近色彩缤纷的巴拉特与费内尔街巷一同游览。" },
  ortakoy: { name: "奥尔塔科伊清真寺", blurb: "一座紧邻水畔、坐落于博斯普鲁斯大桥下的精致巴洛克式清真寺——经典的伊斯坦布尔明信片画面，黄金时刻尤为动人。", tip: "在广场买一份kumpir（配料丰富的烤土豆），欣赏洒在大桥上的光影。" },
  topkapi: { name: "托普卡帕宫", blurb: "奥斯曼苏丹们统治四百年的奢华宫廷——珍宝馆、后宫、铺满瓷砖的庭院，以及俯瞰博斯普鲁斯海峡的露台。", tip: "后宫需单独购票，非常值得一看。请预留2至3小时。" },
  basilicacistern: { name: "地下水宫（巴西利卡蓄水池）", blurb: "一座神秘而美丽的六世纪地下水宫——336根石柱在幽暗中被灯光点亮，还有著名的倒置美杜莎头像。", tip: "经修复后灯光氛围绝佳；人可能较多——建议预订分时段门票。" },
  grandbazaar: { name: "大巴扎", blurb: "世界上最古老、最大的室内市场之一——迷宫般的街巷间坐落着四千家店铺，出售地毯、灯具、陶瓷、黄金与皮具。", tip: "讨价还价是意料之中的事，也是乐趣所在。周日闭市。" },
  spicebazaar: { name: "埃及香料市场", blurb: "一座芳香四溢的L形市场，售卖香料、茶叶、干果、lokum（土耳其软糖）和藏红花。比大巴扎更小巧、更好逛。", tip: "周边街道（Hasırcılar Caddesi）才是当地人真正采购之处——更便宜也更热闹。" },
  galatatower: { name: "加拉塔塔", blurb: "耸立于贝伊奥卢区的中世纪热那亚瞭望塔，设有360度观景阳台——整座老城、金角湾与博斯普鲁斯海峡尽收眼底。", tip: "建议临近日落时登塔。网上预订可免去底层排队。" },
  galatabridge: { name: "加拉塔大桥", blurb: "横跨金角湾的双层大桥——上层垂钓者成排，下层是鱼餐馆，背景则是清真寺的天际线。是绝佳的日落漫步之地。" },
  dolmabahce: { name: "多尔玛巴赫切宫", blurb: "坐落于博斯普鲁斯海峡畔的19世纪奢华欧式宫殿，帝国末代苏丹们曾在此居住——水晶楼梯、世界最大的波希米亚水晶吊灯。", tip: "仅限导览参观；请网上购票。可结合贝西克塔什海滨漫步一同安排。" },
  maidenstower: { name: "少女塔", blurb: "位于于斯屈达尔海岸外一座小岛上的小塔，充满传说色彩。刚经修复——乘短程渡船前往，回望老城美景。" },
  balat: { name: "巴拉特与费内尔", blurb: "最上镜的老城区——彩虹般的房屋沿山坡层层叠叠，古董店与咖啡馆林立，沿金角湾还有历史悠久的希腊与犹太街区。", tip: "Merdivenli Yokuş阶梯街和Kiremit Caddesi上的彩色房屋是热门打卡街道。" },
  bosphorus: { name: "博斯普鲁斯海峡游船", blurb: "横亘于两大洲之间的海峡——宫殿、水畔宅邸（yalı）、堡垒与桥梁。乘渡船一路北上至黑海入海口，是性价比最高的观赏方式。", tip: "从埃米诺努出发的Şehir Hatları公共长途博斯普鲁斯渡船便宜又风景优美；也可选择短程日落游船。" },
  taksim: { name: "独立大街与塔克西姆", blurb: "现代伊斯坦布尔熙攘的步行主轴——怀旧的红色电车、拱廊商街、乐器店、糕点铺，以及通往加拉塔的小巷meyhane小酒馆。" },
  cemberlitas: { name: "Çemberlitaş 土耳其浴室", blurb: "位于苏丹艾哈迈德区、由锡南于1584年建造的浴室——大理石穹顶大厅美轮美奂，接待游客经验丰富。是初次体验历史浴室的经典之选。", note: "历史悠久 · 适合游客 · 易于预订" },
  cagaloglu: { name: "Cağaloğlu 土耳其浴室", blurb: "奥斯曼时代建造的最后一座宏伟浴室（1741年），通体巴洛克大理石——名列'人生必去的1000个地方'之一。恢弘而富有韵味。", note: "历史悠久 · 最为华丽 · 值得奢侈一回" },
  kilicalipasa: { name: "Kılıç Ali Paşa 土耳其浴室", blurb: "位于托普哈内/卡拉科伊区、修复极佳的锡南浴室——运营最出色的历史浴室，单座巨大穹顶，宁静而洁净。按性别分时段开放。", note: "历史悠久且精致 · 综合体验最佳" },
  hurremsultan: { name: "Hürrem Sultan 土耳其浴室", blurb: "这座双穹顶浴室建于1556年，正位于蓝色清真寺与圣索菲亚大教堂之间，为苏莱曼之妻而建。最奢华（也最昂贵）的选择，对称之美令人赞叹。", note: "奢华 · 无与伦比的地段 · 高端价位" },
  goremeview: { name: "格雷梅日出观景点", blurb: "位于格雷梅镇上方的全景观景点——在晨光初现时，观看数百只热气球从精灵烟囱上空升起的经典之地。", tip: "建议日出前约30分钟抵达。镇上许多洞穴酒店的露台拥有同样的视野，还可手捧咖啡欣赏。" },
  redvalleyview: { name: "红谷与玫瑰谷观景点", blurb: "位于格雷梅与恰乌辛之间的日落（及日出）观景点——红粉色的岩脊熠熠生辉，也是观赏热气球的绝佳角度。", tip: "山顶有一家著名的çay（红茶）茶摊，适合看日落。" },
  uchisarview: { name: "于奇萨尔城堡观景点", blurb: "卡帕多奇亚的最高点——登上蜂窝般的岩石城堡，360度俯瞰每一座山谷，热气球升空时更是如梦似幻。" },
  balloonride: { name: "热气球之旅", blurb: "飞越山谷的日出飞行，是此生必做之事。信誉良好的运营商：Butterfly Balloons、Royal Balloon、Voyager Balloons、Turkish Airlines / Kapadokya Balloons。预订'豪华'小吊篮航班，空间更宽敞。", note: "提前预订并保持行程灵活——航班会因风力或天气取消，请预留缓冲的一个早晨。" },
  goremeopenair: { name: "格雷梅露天博物馆", blurb: "一处联合国教科文组织认定的岩凿教堂修道院群，绘有鲜艳的拜占庭壁画——卡帕多奇亚唯一不可错过的文化胜地。", tip: "黑暗教堂（Karanlık Kilise）的壁画保存最为完好——需另购小额门票，值得一看。" },
  lovevalley: { name: "爱情谷", blurb: "拥有最高、最著名精灵烟囱的山谷——那些壮观的岩柱最宜徒步观赏，或从格雷梅至于奇萨尔公路旁的全景观景点眺望。" },
  rosevalley: { name: "玫瑰谷", blurb: "柔和粉色的峡谷间藏着洞穴教堂——最美的徒步山谷，日落时分熠熠生辉。一条轻松的1至2小时步道将其与红谷相连。", tip: "建议下午晚些时候走玫瑰谷→红谷这段路，最后在日落观景点收尾。" },
  redvalley: { name: "红谷", blurb: "赭红与深红交织的岩层褶皱与葡萄园，紧邻玫瑰谷——当低斜的阳光照射时，是所有山谷中色彩最浓郁的一处。" },
  pigeonvalley: { name: "鸽子谷", blurb: "连接格雷梅与于奇萨尔的山谷，散布着凿于软岩中的古老鸽舍，观景点处还有一棵著名的挂满蓝眼睛护身符的许愿树。" },
  devrent: { name: "德夫伦特谷（想象力谷）", blurb: "这里没有教堂，只有超现实的岩石造型——骆驼、海豹、龙。是一处短暂而有趣的停留点，可在岩石中寻找各种动物形象。" },
  pasabag: { name: "帕夏巴（修士谷）", blurb: "最负盛名的蘑菇状多头精灵烟囱群，其中一座岩石内还凿有一间隐士小教堂。四周游览十分轻松。" },
  uchisar: { name: "于奇萨尔城堡", blurb: "巨大的蜂窝状岩石堡垒，也是最适合作为落脚点的美丽小镇——登顶可饱览卡帕多奇亚最佳的全景。" },
  derinkuyu: { name: "代林库尤地下城", blurb: "已发掘的最深地下城——8层以上，深达60米，曾容纳两万人居住，设有马厩、礼拜堂、水井和巨大的滚石门。", tip: "位于格雷梅以南约40分钟车程。幽闭恐惧者慎入，但确实令人惊叹。" },
  kaymakli: { name: "凯马克勒地下城", blurb: "比代林库尤更宽阔、层高更低，行走稍显轻松——是游客最多的地下城，距格雷梅更近。" },
  horseriding: { name: "骑马（玫瑰谷日落骑行）", blurb: "卡帕多奇亚意为'骏马之乡'。格雷梅/阿瓦诺斯周边信誉良好的马场提供1至2小时及日落骑行，穿越玫瑰谷与红谷。可考虑Kirkit Voyage、Dalton Brothers Ranch、Yıldız Horse Riding。", note: "预订日落山谷骑行以捕捉最美光线。在向导带领下适合初学者。" },
};

export const zhSpotCategories: Record<string, string> = { mosque: "清真寺", historic: "历史古迹", bazaar: "巴扎市集", hammam: "土耳其浴室", view: "风光与博斯普鲁斯海峡", neighbourhood: "街区", balloon: "热气球之旅", viewpoint: "热气球观景点", valley: "山谷与精灵烟囱", underground: "地下城", horse: "骑马" };

// ─────────────────────────── FOOD ───────────────────────────
export const zhFood: Record<string, { name: string; area: string; blurb: string }> = {
  mikla: { name: "Mikla", area: "Beyoğlu · 屋顶餐厅", blurb: "位于 Marmara Pera 酒店顶层的地标性现代土耳其屋顶餐厅——精致的安纳托利亚料理，坐拥全城数一数二的天际线美景。适合特别场合的晚餐。" },
  neolokal: { name: "Neolokal", area: "Karaköy（SALT Galata 内）", blurb: "主厨 Maksut Aşkar 对安纳托利亚经典菜的现代演绎，坐落于历史建筑 SALT Galata 之中。获米其林认可，用心且注重时令。" },
  karakoylokantasi: { name: "Karaköy Lokantası", area: "Karaköy", blurb: "备受喜爱的瓷砖内饰 meyhane（酒馆）/lokanta——绝美的松石绿餐室、经典 meze（前菜）与烤鱼，午餐与晚餐都人气火爆。请提前订位。" },
  ciya: { name: "Çiya Sofrası", area: "Kadıköy（亚洲区）", blurb: "亚洲区赫赫有名的安纳托利亚家常菜馆——地方风味烤肉、野生香草、被遗忘的传统菜肴。美食爱好者的朝圣之地。可直接指着菜点，轻松方便。" },
  asitane: { name: "Asitane", area: "Edirnekapı（Chora 旁）", blurb: "奥斯曼宫廷料理，依据历史宫廷食谱考据并复原——在 Chora 清真寺旁享用一顿独一无二、精致讲究的美食。" },
  "meyhane-cukurcuma": { name: "Beyoğlu 酒馆之夜", area: "Nevizade / Çukurcuma", blurb: "最地道的伊斯坦布尔夜晚——一家 rakı（茴香酒）配 meze 的 meyhane（酒馆）。可以试试 Fıccın、Cumhuriyet Meyhanesi，或 Nevizade 巷弄里的小馆，享受前菜、烤鱼与现场音乐。" },
  ottorooftop: { name: "360 Istanbul / 屋顶小酌", area: "İstiklal · 屋顶", blurb: "俯瞰 Beyoğlu 的全景玻璃屋顶——去点一杯日落鸡尾酒，尽赏天际线。即便你在别处用餐，也很值得来喝上一杯。" },
  vankahvalti: { name: "Van Kahvaltı Evi", area: "Cihangir", blurb: "享用正宗土耳其早餐（kahvaltı）的好去处——各式奶酪、蜂巢蜜、鸡蛋、橄榄、果酱，以及喝不完的 çay（红茶）。不容错过的晨间仪式。" },
  karakoygulluoglu: { name: "Karaköy Güllüoğlu", area: "Karaköy", blurb: "土耳其最有名的 baklava（巴克拉瓦）——自 1949 年起，层层酥脆、满口黄油香、开心果满满。按重量点单，趁热站在柜台边吃最赞。" },
  hafizmustafa: { name: "Hafız Mustafa 1864", area: "Sirkeci / Eminönü", blurb: "美丽的百年甜点店，供应 baklava（巴克拉瓦）、künefe、土耳其软糖与米布丁——优雅的茶室环境，是甜蜜歇脚的好地方。" },
  // 街头美食与地道小吃
  balikekmek: { name: "Balık Ekmek（烤鱼三明治）", area: "Eminönü · 加拉塔大桥下", blurb: "最具伊斯坦布尔特色的街头小吃——埃米诺努码头摇曳的鱼船上现烤的鲭鱼三明治。最好站在加拉塔大桥下，面朝大海享用。" },
  simitci: { name: "Simit（芝麻圈面包）", area: "到处可见 · 码头与街边推车", blurb: "土耳其最受喜爱的街头小吃——芝麻外皮酥脆的圈形面包。每个码头、街角和渡轮码头都能找到。搭配红茶（çay）是正宗的伊斯坦布尔移动早餐。" },
  dondurma: { name: "Dondurma（土耳其冰淇淋）", area: "İstiklal 大街 · 街头小贩", blurb: "著名的有嚼劲、可拉伸的土耳其冰淇淋，由紫兰根粉和乳香制成——街头小贩在递给你时会表演一场戏剧性的花式秀。在独立大街上享受这份有趣的互动美食。" },
  freshjuice: { name: "鲜榨果汁摊", area: "Eminönü · 香料市场附近", blurb: "埃米诺努和香料市场周边遍布鲜榨石榴汁（nar）和橙汁摊。看他们把整颗石榴压榨成深红色果汁——清爽又健康。" },
  kebabci: { name: "传统烤肉店", area: "Sultanahmet · 当地烤肉馆", blurb: "正宗土耳其烤肉——羊肉串、鸡肉串，以及著名的陶罐烤肉（testi kebab）。可以试试 Tarihi Sultanahmet Köftecisi Selim Usta 的肉丸（köfte），或任何有炭火烤架的 lokanta 餐馆。" },
  mezze: { name: "Lokanta 前菜拼盘", area: "Karaköy · 当地小餐馆", blurb: "街区 lokanta 餐馆的土耳其前菜拼盘——鹰嘴豆泥、烟熏茄泥（baba ghanoush）、ezme、haydari 和时令蔬菜。指着玻璃柜台后面好看的菜点就行。" },
  manti: { name: "Mantı（土耳其饺子）", area: "Kadıköy · 亚洲区", blurb: "牛肉馅的迷你饺子，浇上酸奶酱、融化的黄油和阿勒颇辣椒片。是土耳其人喜爱的治愈美食。想吃好的 mantı，可以试试 Kadıköy 的 Çiya Mantı 或 Şemsipaşa Mantıcısı。" },
  balik: { name: "黑海海鲜", area: "Kumkapı · 鱼餐厅", blurb: "水边小酒馆供应新鲜烤鲈鱼（levrek）、鲷鱼和黑海鱼类。Kumkapı 和加拉塔大桥下层有很多平价鱼餐厅。按重量点，简单烤制配柠檬。" },
  turkishcoffee: { name: "土耳其咖啡与红茶", area: "到处可见 · çay bahçesi", blurb: "红茶（çay）装在标志性的郁金香形玻璃杯里，随处可见——每个茶园（çay bahçesi）和街角小店都有。土耳其咖啡（Türk kahvesi）浓稠醇厚，用小杯盛装，底部有咖啡渣。想喝好咖啡可以去 Beyoğlu 的 Mandabatmaz。" },
  seten: { name: "Seten Restaurant", area: "Göreme", blurb: "格雷梅的顶级餐桌——精致的安纳托利亚品鉴拼盘与慢炖羊肉，坐在宜人的露台上享用。卡帕多奇亚行程中的那顿特别晚餐。" },
  topdeck: { name: "Topdeck Cave Restaurant", area: "Göreme · 洞穴", blurb: "一家小巧的家族经营洞穴餐厅——家常土耳其菜与 testi（陶罐）烤肉，上桌时当场敲开陶罐。请提前订位，店小而深受喜爱。" },
  pumpkin: { name: "Pumpkin Göreme", area: "Göreme", blurb: "温馨私密的套餐晚餐小馆——热情的店主带来富有创意、注重时令、对素食友好的菜肴。务必提前预订。" },
  lilrose: { name: "Lil'a（Museum Hotel）", area: "Uçhisar · 露台", blurb: "在 Uçhisar 的 Museum Hotel 露台上享用高级餐饮——米其林水准的安纳托利亚料理，配上全区最佳的山谷全景。" },
  ziggy: { name: "Ziggy Café", area: "Ürgüp", blurb: "Ürgüp 时尚的露台人气之选——丰盛的 meze 拼盘、鸡尾酒与山谷景致。是悠闲享用优质午餐或看日落的好去处。" },
  "cappadocian-kahvalti": { name: "洞穴酒店露台早餐", area: "Göreme / Uçhisar", blurb: "多数洞穴酒店都会在面朝山谷的露台上摆出丰盛的土耳其早餐——是热气球之后的完美清晨。订房时不妨问问景观如何。" },
  "firin-express": { name: "Firin Express / 当地 gözleme", area: "Göreme 中心", blurb: "格雷梅一家干净、实惠、靠谱的午餐店，供应 pide（土耳其披萨）、gözleme（薄饼）与陶罐烤肉，适合不想正襟危坐大吃一顿时。是穿梭于各山谷之间补充能量的好选择。" },
};

export const zhFoodLabels = {
  tiers: { street: "街头小吃与地道美食", fine: "特别场合", modern: "现代与酒馆", casual: "休闲与早餐", sweet: "甜点与巴克拉瓦" },
  meals: { breakfast: "早餐", lunch: "午餐", dinner: "晚餐", drinks: "小酌", sweet: "甜点" },
};

// ─────────────────────────── ITINERARY ───────────────────────────
export const zhItinerary: Record<string, { title: string; summary: string; items: { time: string; title: string; detail: string }[] }> = {
  d1: {
    title: "抵达 · Sultanahmet 历史核心区",
    summary: "抵达伊斯坦布尔，在老城区安顿下来，从聚集在 Sultanahmet 的宏伟古迹开始慢慢进入状态——这些景点彼此都在步行可达的范围内。提示：这是比较充实的第一天；如果累了可以跳过地下水宫，或者干脆随意逛逛，吃点街头小吃（Eminönü 码头的烤鱼三明治 balık ekmek，或者配红茶的芝麻圈 simit）。",
    items: [
      { time: "中午", title: "抵达并入住", detail: "飞抵 IST（或 SAW）。前往 Sultanahmet 或 Beyoğlu 的酒店；先放下行李。" },
      { time: "下午3:00", title: "蓝色清真寺", detail: "从这座六座宣礼塔的标志性建筑开始慢慢进入状态。注意祈祷时间；着装需端庄。" },
      { time: "下午4:30", title: "圣索菲亚大教堂", detail: "就在广场对面——宏伟的穹顶与金色马赛克。" },
      { time: "下午6:00", title: "地下水宫", detail: "气氛迷人的地下石柱群——在傍晚光线下如梦似幻。" },
      { time: "晚上8:00", title: "欢迎晚宴", detail: "第一顿土耳其盛宴——在 Beyoğlu 的一家 meyhane（酒馆），或附近的奥斯曼料理。" },
    ],
  },
  d2: {
    title: "宫殿、集市与土耳其浴",
    summary: "重头戏之日——上午游托普卡帕宫，中午逛集市，随后在历史悠久的土耳其浴场中放松身心，最后在博斯普鲁斯海峡边享用晚餐。",
    items: [
      { time: "上午9:00", title: "托普卡帕宫", detail: "赶在人潮之前入场。加购后宫（Harem）门票。预留 2–3 小时。" },
      { time: "中午12:30", title: "大巴扎", detail: "在附近吃午餐，然后尽情迷失在有顶棚的巷弄之中。" },
      { time: "下午3:00", title: "Rüstem Pasha 清真寺 + 香料市场", detail: "隐藏其间的瓷砖清真寺，再到楼下香气四溢的香料市场（Spice Bazaar）。" },
      { time: "下午5:00", title: "土耳其浴（Hammam）", detail: "Kılıç Ali Paşa 或 Çemberlitaş——在锡南建造的浴场里搓澡、蒸浴。" },
      { time: "晚上8:00", title: "享景晚餐", detail: "屋顶餐厅或 Karaköy——Mikla、Neolokal 或 Karaköy Lokantası。" },
    ],
  },
  d3: {
    title: "博斯普鲁斯海峡、Galata 与日落",
    summary: "跨越金角湾的悠闲一天——苏莱曼尼耶清真寺、Galata 一带、博斯普鲁斯海峡游船，再看一场伊斯坦布尔的最后日落，为明天一早的航班做准备。",
    items: [
      { time: "上午9:30", title: "苏莱曼尼耶清真寺", detail: "锡南的杰作，以及俯瞰金角湾的静谧露台。" },
      { time: "上午11:30", title: "加拉塔塔与 Karaköy", detail: "走过加拉塔大桥；登塔远眺，再漫步 Karaköy 的咖啡馆。" },
      { time: "下午2:00", title: "博斯普鲁斯海峡游船", detail: "午后乘渡轮沿海峡而上——沿途宫殿、yalı（滨海豪宅）与堡垒。" },
      { time: "下午6:00", title: "金色时分的 Ortaköy", detail: "大桥下的海边清真寺；在广场上来一份 kumpir（烤馅料土豆）。" },
      { time: "傍晚", title: "收拾行李，早点休息", detail: "明天一早飞往卡帕多奇亚——把保暖衣物准备好，为热气球做打算。" },
    ],
  },
  d4: {
    title: "飞往卡帕多奇亚 · 山谷与日落",
    summary: "上午乘航班 IST→NAV/ASR（约 1 小时 20 分）。入住洞穴酒店，下午在仙人烟囱间游走，最后到山谷的日落观景点收尾。",
    items: [
      { time: "上午", title: "飞往卡帕多奇亚（IST → 卡帕多奇亚）", detail: "飞往 Nevşehir（NAV）或 Kayseri（ASR）。提前预订酒店接驳车前往 Göreme/Uçhisar。" },
      { time: "下午1:00", title: "入住 + 露台午餐", detail: "在洞穴酒店放下行李；享用一顿坐拥山谷美景的午餐。" },
      { time: "下午2:30", title: "格雷梅露天博物馆", detail: "凿岩而成的教堂与拜占庭壁画——不可错过的文化重头戏。" },
      { time: "下午4:30", title: "Paşabağ 与 Devrent", detail: "僧侣谷（Monks Valley）的蘑菇状烟囱，与想象谷（Imagination Valley）千姿百态的岩石形状。" },
      { time: "下午6:30", title: "红谷/玫瑰谷日落", detail: "在日落观景点喝杯 çay（红茶），看岩石在夕阳中泛起金光。热气球之前早点休息。" },
    ],
  },
  d5: {
    title: "日出热气球 · 地下城 · 骑马",
    summary: "行程的重头戏——日出热气球飞行（视天气而定），随后探访地下城，再来一场穿越山谷的日落骑马。热气球安排请保持灵活。",
    items: [
      { time: "凌晨4:45", title: "日出热气球", detail: "黎明前接客出发，飞越山谷上空。若因天气取消，就顺延到明天早上。" },
      { time: "上午9:00", title: "露台早餐", detail: "回来享用一顿当之无愧的土耳其早餐，看天空中最后几只热气球。" },
      { time: "上午11:00", title: "地下城", detail: "Derinkuyu（最深）或 Kaymaklı（较近）——令人惊叹的地下世界。" },
      { time: "下午3:00", title: "休息 / 泳池 / Uçhisar 城堡", detail: "悠闲的午后；登上 Uçhisar 城堡饱览壮阔全景。" },
      { time: "下午5:30", title: "日落骑马", detail: "在向导带领下穿越玫瑰谷与红谷——这里正是'美丽马匹之乡'。" },
    ],
  },
  d6: {
    title: "缓冲上午 · 爱之谷 · 飞回家",
    summary: "机动的一个上午——若第一次热气球被取消，可再尝试一次，或去山谷徒步、作最后一次远眺——然后踏上归途（经伊斯坦布尔转机）。",
    items: [
      { time: "日出", title: "热气球缓冲 / 睡个懒觉", detail: "若第 5 天热气球取消，这里是备用时段。否则就在露台上慢享清晨。" },
      { time: "上午9:30", title: "爱之谷与鸽子谷漫步", detail: "最后一次漫步于最高耸的仙人烟囱与鸽房之间。" },
      { time: "中午12:00", title: "最后的午餐与收拾行李", detail: "在格雷梅吃一顿陶罐烤肉午餐；离开途中顺道选购 Avanos 陶瓷。" },
      { time: "下午", title: "飞回家", detail: "前往 NAV/ASR；乘机返程（通常经伊斯坦布尔转机），踏上归途。" },
    ],
  },
};

export const zhSplitOptions: Record<string, { label: string; title: string; body: string }> = {
  "3-3": {
    label: "3 + 3（推荐）",
    title: "伊斯坦布尔 3 晚 → 卡帕多奇亚 3 晚",
    body: "均衡而从容。三天足以领略伊斯坦布尔的核心（历史半岛、集市、土耳其浴、博斯普鲁斯海峡），而卡帕多奇亚的三天则留出了至关重要的缓冲上午，以防热气球因天气取消——同时还有时间游山谷、探地下城、骑马。",
  },
  "3-2": {
    label: "3 + 2 + 赶路",
    title: "伊斯坦布尔 3 晚 → 卡帕多奇亚 2 晚（第 6 天赶路）",
    body: "若你想压缩卡帕多奇亚，可在那里住 2 晚，用第 6 天赶路回家。行程更紧凑，热气球的风险也更大——只有一个完整的上午，一旦因天气取消，可能会彻底错过飞行。可行，但请把热气球安排在卡帕多奇亚的第一个早上。",
  },
  reverse: {
    label: "先游卡帕多奇亚",
    title: "先卡帕多奇亚 → 最后收尾于伊斯坦布尔",
    body: "如果机票价格/时间更适合先在卡帕多奇亚附近落地，或想早点完成看天气的热气球以降低风险，就把行程倒过来，再回到伊斯坦布尔的餐厅与集市中悠然收尾。同样行得通；国内航段无论哪个方向都约 1 小时 20 分。",
  },
};

// ─────────────────────────── ESSENTIALS ───────────────────────────
export const zhFaqs: { q: string; a: string }[] = [
  { q: "钱的问题怎么解决？", a: "当地货币是土耳其里拉（₺，TRY）。在城市和酒店里刷卡很普遍；不过逛集市（bazaar）、小咖啡馆、给小费以及卡帕多奇亚（Cappadocia）的乡村地区时，最好带些现金。ATM 到处都有——建议直接取里拉，而不要用本国货币结算（跳过所谓的\"动态货币转换\"DCC）。里拉汇率波动很大，出发前记得查一下当前汇率。" },
  { q: "应该给多少小费？", a: "给小费（bahşiş）是习惯，但金额不高。餐厅：凑个整数或约 5–10%；先看看账单里是否已含服务费。土耳其浴（hammam）的按摩师、酒店客房清洁人员以及旅行团／热气球向导，都可以留一点小费。出租车：把车费凑成整数即可。" },
  { q: "在伊斯坦布尔怎么出行？", a: "办一张 İstanbulkart（可充值的交通卡，在机场／车站的自助机上购买），刷卡即可乘坐地铁、有轨电车、缆索列车、公交和公共渡轮——价格便宜，几乎涵盖所有交通方式。T1 有轨电车正好穿过苏丹艾哈迈德（Sultanahmet）老城区。出租车以及 BiTaksi／Uber 也可以用；上车前先讲好按表计费。乘渡轮横渡博斯普鲁斯海峡（Bosphorus）本身就是一种享受，同时也算作交通方式。" },
  { q: "怎么从伊斯坦布尔去卡帕多奇亚？", a: "坐国内航班——大约 1 小时 20 分钟。从伊斯坦布尔（IST 或 SAW）飞到内夫谢希尔（NAV）或开塞利（ASR）；开塞利航班更多，但离格雷梅（Göreme）约 1 小时车程，而内夫谢希尔约 45 分钟。Turkish Airlines、Pegasus 和 AJet 都有这条航线。机场→格雷梅／于奇萨尔（Uçhisar）这一段（约 45–75 分钟）建议提前预订酒店班车或接送。" },
  { q: "热气球——它们总会飞吗？", a: "不一定——飞行严格取决于天气，民航管理局会因大风或能见度差而停飞，冬天尤其如此。这正是行程里预留出一个\"缓冲早晨\"的原因。请提前预订口碑好的运营商，把时段安排在行程较早的日子，并把取消当作\"改期券\"来看待（会退款或改期）。" },
  { q: "参观清真寺有哪些礼仪？", a: "着装要得体：所有人都需遮住肩膀和膝盖；女性要用头巾（scarf）盖住头发（自己带一条，或在门口借用）。进入前脱鞋（现场提供鞋袋／鞋架）。避开每天五次礼拜的时间前往，保持轻声细语，不要拍摄正在礼拜的人。大多数清真寺免费。" },
  { q: "泡土耳其浴（hammam）有哪些礼仪？", a: "浴场按性别分开（要么分区，要么分时段）——工作人员会给你一条 peştemal（薄棉裹布），全程围着；当地人多数在裹布下裸身或只穿内衣，隐私会得到充分尊重。如果这样更自在，你也可以自带／穿泳衣——女性常常保留比基尼下装。你还会拿到一双木屐和一条毛巾。在私人更衣间脱衣，然后流程是：先在加热的大理石台（göbek taşı）上暖身，服务员用 kese 搓澡手套给你去角质，接着泡沫按摩，然后冲洗、休息，配上一杯 çay 茶。在公共区域要围好裹布，上大理石台前先冲个澡，给服务员小费（约 10–15%），如果不习惯高温就悠着点。旺季请提前预订。" },
  { q: "插头和电源呢？", a: "土耳其使用欧式 Type C／Type F 插座，电压 230V、50Hz。请带一个欧标转换插头（注意英标／美标设备都需要转换头）。大多数手机／笔记本充电器都能兼容 230V——看一下标签确认即可。" },
  { q: "不会土耳其语好应付吗？能教几句吗？", a: "旅游区普遍能讲英语，不过会几句土耳其语会让人倍感亲切：Merhaba（你好）、Teşekkürler／Teşekkür ederim（谢谢）、Lütfen（请）、Evet／Hayır（是／否）、Ne kadar?（多少钱？）、Afiyet olsun（用餐愉快）、Çay（茶）、Güle güle（再见）。字母\"C\"的发音类似英语里的\"j\"。" },
  { q: "什么时候去最好？天气怎么样？", a: "春季（4–5 月）和秋季（9–10 月）最理想——气候温和、天空更晴朗，适合坐热气球。夏天很热，伊斯坦布尔尤甚。卡帕多奇亚属于高原沙漠地带：全年清晨都冷（热气球吊篮里更是凉飕飕的！），冬天还会下雪。多穿几层、方便增减，是你的好帮手。" },
];

export const zhPacking: Record<string, { label: string; group: string }> = {
  scarf: { label: "轻薄头巾（参观清真寺时遮头发）", group: "清真寺着装" },
  modest: { label: "遮住肩膀的上衣；长裤／长裙", group: "清真寺着装" },
  slipon: { label: "方便穿脱的鞋（清真寺内需脱鞋）", group: "清真寺着装" },
  warm: { label: "看日出热气球时的保暖外层（上面很冷！）", group: "分层与天气" },
  layers: { label: "可分层穿的衣物——卡帕多奇亚清晨冷、正午暖", group: "分层与天气" },
  sun: { label: "太阳镜、遮阳帽和防晒霜", group: "分层与天气" },
  rain: { label: "轻便雨衣／可收纳冲锋衣", group: "分层与天气" },
  walkshoes: { label: "穿惯了的舒适步行鞋（应对石板路＋山谷）", group: "脚下功夫" },
  trainers: { label: "抓地力好的运动鞋／靴子，走山谷步道用", group: "脚下功夫" },
  adapter: { label: "欧标（Type C/F）转换插头", group: "实用物品" },
  powerbank: { label: "充电宝，应对整天观光", group: "实用物品" },
  cash: { label: "一些现金，用于集市、小费和 çay 茶", group: "实用物品" },
  meds: { label: "各类药品＋基础用品（别忘了水泡贴！）", group: "实用物品" },
  bottle: { label: "可重复使用的水瓶", group: "实用物品" },
  daybag: { label: "小型日用包／斜挎包", group: "实用物品" },
  swim: { label: "泳衣（土耳其浴 hammam 及酒店泳池）", group: "土耳其浴与其他" },
  camera: { label: "相机／手机，留足存储空间", group: "土耳其浴与其他" },
};

// ─────────────────────────── TRAVEL ───────────────────────────
// Matched by index to the `legs` array in components/Travel.tsx.
export const zhTravel: { title: string; body: string }[] = [
  { title: "抵达伊斯坦布尔", body: "飞抵伊斯坦布尔机场（IST，欧洲一侧，主要枢纽）或萨比哈·格克琴机场（SAW，亚洲一侧，廉价／Pegasus 航班更多）。从 IST 到老城约 45–60 分钟，可乘 HAVAIST 机场大巴、出租车或 M11 地铁；SAW 则稍远一些。" },
  { title: "伊斯坦布尔 → 卡帕多奇亚（国内航班，约 1 小时 20 分钟）", body: "这是关键的内陆行程段。飞往内夫谢希尔（NAV，约 45 分钟车程到格雷梅 Göreme）或开塞利（ASR，约 1 小时车程但航班更多）。Turkish Airlines、Pegasus 和 AJet 每天都有多班从 IST 和 SAW 出发。机场→洞穴酒店这一段建议预订酒店接送。" },
  { title: "在卡帕多奇亚周边", body: "可选择住在格雷梅（Göreme，位置居中、热闹）、于奇萨尔（Uçhisar，更安静、视野最佳）或于尔居普（Ürgüp，较大的镇子、有酒庄）。各地相距都不远。酒店可安排接送；当地旅行团（经典的\"红线\"和\"绿线\"团）会带你游览各个山谷和地下城，若想更灵活也可以雇司机／租车。" },
  { title: "回程", body: "大多数返程航班都经伊斯坦布尔中转，因此可按卡帕多奇亚 → NAV/ASR → IST/SAW → 回国来安排，或在搭乘长途航班前在伊斯坦布尔再住一晚。请在伊斯坦布尔预留充裕的转机缓冲时间。" },
];

// ─────────────────────────── RESOLVERS ───────────────────────────
// These merge English source objects with the Chinese override for the active
// language. English is always the fallback, so anything missing a translation
// still renders (never a blank).

type SpotLike = { id: string; name: string; blurb: string; tip?: string; note?: string; category: string };
export function localizeSpot<T extends SpotLike>(lang: Lang, s: T): T {
  if (lang !== "zh") return s;
  const z = zhSpots[s.id];
  if (!z) return s;
  return {
    ...s,
    name: z.name ?? s.name,
    blurb: z.blurb ?? s.blurb,
    ...(s.tip != null ? { tip: z.tip ?? s.tip } : {}),
    ...(s.note != null ? { note: z.note ?? s.note } : {}),
  };
}

export function localizeSpotCategories(
  lang: Lang,
  cats: Record<string, string>
): Record<string, string> {
  if (lang !== "zh") return cats;
  const out: Record<string, string> = {};
  for (const k of Object.keys(cats)) out[k] = zhSpotCategories[k] ?? cats[k];
  return out;
}

type FoodLike = { id: string; name: string; area: string; blurb: string };
export function localizeFood<T extends FoodLike>(lang: Lang, f: T): T {
  if (lang !== "zh") return f;
  const z = zhFood[f.id];
  if (!z) return f;
  return { ...f, name: z.name ?? f.name, area: z.area ?? f.area, blurb: z.blurb ?? f.blurb };
}

export function localizeTier(lang: Lang, tier: string, en: string): string {
  if (lang !== "zh") return en;
  return (zhFoodLabels.tiers as Record<string, string>)[tier] ?? en;
}

export function localizeMeal(lang: Lang, meal: string, en: string): string {
  if (lang !== "zh") return en;
  return (zhFoodLabels.meals as Record<string, string>)[meal] ?? en;
}

type DayLike = {
  id: string;
  title: string;
  summary: string;
  items: { time: string; title: string; detail: string; [k: string]: unknown }[];
};
export function localizeDay<T extends DayLike>(lang: Lang, d: T): T {
  if (lang !== "zh") return d;
  const z = zhItinerary[d.id];
  if (!z) return d;
  return {
    ...d,
    title: z.title ?? d.title,
    summary: z.summary ?? d.summary,
    items: d.items.map((it, i) => {
      const zi = z.items[i];
      return zi
        ? { ...it, time: zi.time ?? it.time, title: zi.title ?? it.title, detail: zi.detail ?? it.detail }
        : it;
    }),
  };
}

type SplitLike = { id: string; label: string; title: string; body: string; best?: boolean };
export function localizeSplit<T extends SplitLike>(lang: Lang, o: T): T {
  if (lang !== "zh") return o;
  const z = zhSplitOptions[o.id];
  if (!z) return o;
  return { ...o, label: z.label ?? o.label, title: z.title ?? o.title, body: z.body ?? o.body };
}

export function localizeFaqs(
  lang: Lang,
  faqs: { q: string; a: string }[]
): { q: string; a: string }[] {
  if (lang !== "zh") return faqs;
  return faqs.map((f, i) => zhFaqs[i] ?? f);
}

type PackingLike = { id: string; label: string; group: string };
export function localizePacking<T extends PackingLike>(lang: Lang, p: T): T {
  if (lang !== "zh") return p;
  const z = zhPacking[p.id];
  if (!z) return p;
  return { ...p, label: z.label ?? p.label, group: z.group ?? p.group };
}

export function localizeTravelLeg(
  lang: Lang,
  index: number,
  en: { title: string; body: string }
): { title: string; body: string } {
  if (lang !== "zh") return en;
  return zhTravel[index] ?? en;
}
